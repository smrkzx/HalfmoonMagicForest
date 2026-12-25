// Booking API for halfmoonmagicforest.app
//   GET    /bookings              public: which dates are pending or confirmed (no customer details)
//   POST   /bookings              public: a customer asks for a date; it is stored as "pending"
//   GET    /admin/bookings        staff: every request with its details
//   POST   /admin/bookings        staff: add a booking by hand (phone, WhatsApp, walk-in)
//   POST   /admin/bookings/:id    staff: set status to pending | confirmed | rejected
//   DELETE /admin/bookings/:id    staff: remove a request for good
// Staff calls carry "Authorization: Bearer <password>"; the password is the ADMIN_PASSWORD secret.

const ORIGINS = ["https://halfmoonmagicforest.app", "https://www.halfmoonmagicforest.app", "http://localhost:4173"];
const MON = "(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)";
const DAY = "([1-9]|[12]\\d|3[01])";
const DATE_KEY = new RegExp(`^${MON} ${DAY}(–(${MON} )?${DAY})?$`);
const STATUSES = ["pending", "confirmed", "rejected"];
const LIMITS = { book: [5, 3600], login: [10, 900] };   // per visitor: [how many, within seconds]
const MAX_WEB_PER_DAY = 60;                              // all visitors together

const clean = (v, max) => (typeof v === "string" ? v.replace(/[\u0000-\u0008\u000b-\u001f]/g, "").trim().slice(0, max) : "");

async function sha(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function cors(req) {
  const o = req.headers.get("Origin");
  return {
    "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0],
    "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}
const json = (req, body, status = 200, extra = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...cors(req), ...extra } });

// true when this visitor is still under the limit; every call counts as one use
async function allow(env, kind, ipHash) {
  const [max, secs] = LIMITS[kind];
  const now = Math.floor(Date.now() / 1000);
  const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM hits WHERE kind = ? AND ip_hash = ? AND at > ?").bind(kind, ipHash, now - secs).first();
  if (row.n >= max) return false;
  await env.DB.batch([
    env.DB.prepare("INSERT INTO hits (ip_hash, kind, at) VALUES (?, ?, ?)").bind(ipHash, kind, now),
    env.DB.prepare("DELETE FROM hits WHERE at < ?").bind(now - 86400)
  ]);
  return true;
}

async function isStaff(req, env) {
  if (!env.ADMIN_PASSWORD) return false;
  const given = (req.headers.get("Authorization") || "").replace(/^Bearer /, "");
  const [a, b] = await Promise.all([sha("pw:" + given), sha("pw:" + env.ADMIN_PASSWORD)]);
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function publicDates(env) {
  const { results } = await env.DB.prepare(
    "SELECT date_key, MAX(CASE status WHEN 'confirmed' THEN 2 ELSE 1 END) AS s FROM bookings WHERE date_key IS NOT NULL AND status IN ('pending','confirmed') GROUP BY date_key"
  ).all();
  const dates = {};
  for (const r of results) dates[r.date_key] = r.s === 2 ? "confirmed" : "pending";
  return dates;
}

function readBooking(body) {
  const key = clean(body.date_key, 20);
  return {
    date_key: DATE_KEY.test(key) ? key : null,
    date_text: clean(body.date_text, 120) || key,
    zone: clean(body.zone, 120),
    name: clean(body.name, 120),
    contact: clean(body.contact, 160),
    guests: clean(body.guests, 60),
    notes: clean(body.notes, 2000),
    lang: clean(body.lang, 5) || "en"
  };
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(req) });
    try {
      const ipHash = await sha("ip:" + (req.headers.get("CF-Connecting-IP") || "local") + ":" + (env.ADMIN_PASSWORD || ""));

      if (path === "/bookings" && req.method === "GET")
        return json(req, { dates: await publicDates(env) }, 200, { "Cache-Control": "public, max-age=20" });

      if (path === "/bookings" && req.method === "POST") {
        const body = await req.json().catch(() => null);
        if (!body || typeof body !== "object") return json(req, { error: "bad_request" }, 400);
        if (clean(body.website, 50)) return json(req, { ok: true });   // hidden field only robots fill in: pretend it worked
        const b = readBooking(body);
        if (!b.name) return json(req, { error: "need_name" }, 400);
        if (b.contact.replace(/\D/g, "").length < 7 && !/^\S+@\S+\.\S+$/.test(b.contact)) return json(req, { error: "need_contact" }, 400);
        if (!b.date_text || !b.zone) return json(req, { error: "need_date" }, 400);
        if (b.date_key) {
          const taken = await env.DB.prepare("SELECT 1 FROM bookings WHERE date_key = ? AND status = 'confirmed' LIMIT 1").bind(b.date_key).first();
          if (taken) return json(req, { error: "taken" }, 409);
        }
        const today = await env.DB.prepare("SELECT COUNT(*) AS n FROM bookings WHERE source = 'web' AND created_at > ?").bind(new Date(Date.now() - 86400000).toISOString()).first();
        if (today.n >= MAX_WEB_PER_DAY || !(await allow(env, "book", ipHash))) return json(req, { error: "too_many" }, 429);
        await env.DB.prepare("INSERT INTO bookings (created_at, date_key, date_text, zone, name, contact, guests, notes, lang, status, source, ip_hash) VALUES (?,?,?,?,?,?,?,?,?,'pending','web',?)")
          .bind(new Date().toISOString(), b.date_key, b.date_text, b.zone, b.name, b.contact, b.guests, b.notes, b.lang, ipHash).run();
        return json(req, { ok: true, marked: !!b.date_key, dates: await publicDates(env) }, 201);
      }

      if (path.startsWith("/admin/")) {
        if (!env.ADMIN_PASSWORD) return json(req, { error: "no_password_set" }, 503);
        if (!(await isStaff(req, env))) {
          if (!(await allow(env, "login", ipHash))) return json(req, { error: "too_many" }, 429);
          return json(req, { error: "unauthorized" }, 401);
        }
        if (path === "/admin/bookings" && req.method === "GET") {
          const { results } = await env.DB.prepare("SELECT id, created_at, date_key, date_text, zone, name, contact, guests, notes, lang, status, source FROM bookings ORDER BY id DESC LIMIT 1000").all();
          return json(req, { bookings: results });
        }
        if (path === "/admin/bookings" && req.method === "POST") {
          const body = await req.json().catch(() => ({}));
          const b = readBooking(body);
          const status = STATUSES.includes(body.status) ? body.status : "confirmed";
          if (!b.date_key) return json(req, { error: "need_date" }, 400);
          await env.DB.prepare("INSERT INTO bookings (created_at, date_key, date_text, zone, name, contact, guests, notes, lang, status, source) VALUES (?,?,?,?,?,?,?,?,?,?,'staff')")
            .bind(new Date().toISOString(), b.date_key, b.date_text, b.zone || "—", b.name || "—", b.contact || "—", b.guests, b.notes, b.lang, status).run();
          return json(req, { ok: true }, 201);
        }
        const m = path.match(/^\/admin\/bookings\/(\d+)$/);
        if (m && req.method === "POST") {
          const body = await req.json().catch(() => ({}));
          if (!STATUSES.includes(body.status)) return json(req, { error: "bad_status" }, 400);
          const r = await env.DB.prepare("UPDATE bookings SET status = ? WHERE id = ?").bind(body.status, +m[1]).run();
          return json(req, { ok: r.meta.changes === 1 }, r.meta.changes === 1 ? 200 : 404);
        }
        if (m && req.method === "DELETE") {
          const r = await env.DB.prepare("DELETE FROM bookings WHERE id = ?").bind(+m[1]).run();
          return json(req, { ok: r.meta.changes === 1 }, r.meta.changes === 1 ? 200 : 404);
        }
      }
      return json(req, { error: "not_found" }, 404);
    } catch (err) {
      console.error(err);
      return json(req, { error: "server_error" }, 500);
    }
  }
};
