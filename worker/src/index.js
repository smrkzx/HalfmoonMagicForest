// Booking API for halfmoonmagicforest.app
//   GET    /bookings              public: which dates are pending or confirmed (no customer details)
//   POST   /auth/google           public: sign in with Google (the account is created on first sign-in)
//   GET    /auth/me               customer: who am I
//   POST   /auth/logout           customer: sign out
//   POST   /bookings              customer: ask for a date; it is stored as "pending"
//   GET    /my/bookings           customer: my own requests and their status
//   GET    /admin/bookings        staff: every request with its details
//   POST   /admin/bookings        staff: add a booking by hand (phone, WhatsApp, walk-in)
//   POST   /admin/bookings/:id    staff: set status to pending | confirmed | rejected
//   DELETE /admin/bookings/:id    staff: remove a request for good
//   GET    /admin/users           staff: customer accounts
//   POST   /admin/users/:id       staff: block or unblock an account
// Customers send "Authorization: Bearer <session token>"; staff send "Authorization: Bearer <ADMIN_PASSWORD>".

const ORIGINS = ["https://halfmoonmagicforest.app", "https://www.halfmoonmagicforest.app", "http://localhost:4173"];
const MON = "(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)";
const DAY = "([1-9]|[12]\\d|3[01])";
const DATE_KEY = new RegExp(`^${MON} ${DAY}(–(${MON} )?${DAY})?$`);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STATUSES = ["pending", "confirmed", "rejected"];
const LIMITS = { book: [5, 3600], login: [20, 900], admin: [10, 900] };   // per visitor: [how many, within seconds]
const MAX_WEB_PER_DAY = 60;                              // booking requests from all customers together
const SESSION_DAYS = 30;

const clean = (v, max) => (typeof v === "string" ? v.replace(/[\u0000-\u0008\u000b-\u001f]/g, "").trim().slice(0, max) : "");
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const unhex = (s) => new Uint8Array(s.match(/../g).map((h) => parseInt(h, 16)));
const random = (bytes) => hex(crypto.getRandomValues(new Uint8Array(bytes)));
const sha = async (text) => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));
const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };

// ---- Google sign-in: check the ID token Google gave the browser ----
let googleKeys = null, googleKeysAt = 0;
async function googleKey(env, kid) {
  if (env.TEST_GOOGLE_JWKS) return JSON.parse(env.TEST_GOOGLE_JWKS).keys.find((k) => k.kid === kid);   // local tests only
  if (!googleKeys || Date.now() - googleKeysAt > 3600000 || !googleKeys.find((k) => k.kid === kid)) {
    const r = await fetch("https://www.googleapis.com/oauth2/v3/certs");
    if (!r.ok) throw new Error("google certs " + r.status);
    googleKeys = (await r.json()).keys; googleKeysAt = Date.now();
  }
  return googleKeys.find((k) => k.kid === kid);
}
const b64url = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
async function verifyGoogle(env, credential) {
  const parts = typeof credential === "string" ? credential.split(".") : [];
  if (parts.length !== 3) return null;
  let head, claims;
  try { head = JSON.parse(new TextDecoder().decode(b64url(parts[0]))); claims = JSON.parse(new TextDecoder().decode(b64url(parts[1]))); } catch (e) { return null; }
  if (head.alg !== "RS256" || !head.kid) return null;
  const jwk = await googleKey(env, head.kid);
  if (!jwk) return null;
  const key = await crypto.subtle.importKey("jwk", { kty: jwk.kty, n: jwk.n, e: jwk.e, alg: "RS256", ext: true }, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  const good = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64url(parts[2]), new TextEncoder().encode(parts[0] + "." + parts[1]));
  const now = Date.now() / 1000;
  if (!good || claims.aud !== env.GOOGLE_CLIENT_ID || !["accounts.google.com", "https://accounts.google.com"].includes(claims.iss)) return null;
  if (!(claims.exp > now - 30) || !(claims.iat < now + 300)) return null;
  if (claims.email_verified !== true && claims.email_verified !== "true") return null;
  if (!EMAIL.test(claims.email || "")) return null;
  return { email: String(claims.email).toLowerCase().slice(0, 160), name: clean(claims.name || "", 120) };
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

// rate limits: limited() asks, hit() counts one use
async function limited(env, kind, who) {
  const [max, secs] = LIMITS[kind];
  const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM hits WHERE kind = ? AND ip_hash = ? AND at > ?").bind(kind, who, Math.floor(Date.now() / 1000) - secs).first();
  return row.n >= max;
}
async function hit(env, kind, who) {
  const now = Math.floor(Date.now() / 1000);
  await env.DB.batch([
    env.DB.prepare("INSERT INTO hits (ip_hash, kind, at) VALUES (?, ?, ?)").bind(who, kind, now),
    env.DB.prepare("DELETE FROM hits WHERE at < ?").bind(now - 86400)
  ]);
}

const bearer = (req) => (req.headers.get("Authorization") || "").replace(/^Bearer /, "");

async function isStaff(req, env) {
  if (!env.ADMIN_PASSWORD) return false;
  const [a, b] = await Promise.all([sha("pw:" + bearer(req)), sha("pw:" + env.ADMIN_PASSWORD)]);
  return same(a, b);
}

async function customerOf(req, env) {
  const token = bearer(req);
  if (!/^[0-9a-f]{64}$/.test(token)) return null;
  return await env.DB.prepare("SELECT u.id, u.email, u.name, u.disabled FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ?")
    .bind(await sha("s:" + token), Date.now()).first();
}
async function openSession(env, userId) {
  const token = random(32);
  await env.DB.batch([
    env.DB.prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)").bind(await sha("s:" + token), userId, Date.now() + SESSION_DAYS * 86400000),
    env.DB.prepare("DELETE FROM sessions WHERE expires_at < ?").bind(Date.now())
  ]);
  return token;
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

// tell the team about a new request; does nothing until an email binding is configured
async function notify(env, b) {
  if (!env.ALERT || !env.ALERT_TO || !env.ALERT_FROM) return;
  try {
    const lines = ["A new booking request arrived on halfmoonmagicforest.app.", "", "Date: " + b.date_text, "Venue: " + b.zone, "Customer: " + b.name, "Contact: " + b.contact];
    if (b.guests) lines.push("Guests: " + b.guests);
    if (b.notes) lines.push("Notes: " + b.notes);
    lines.push("", "Confirm or reject it here: https://halfmoonmagicforest.app/admin.html");
    await env.ALERT.send({ to: env.ALERT_TO, from: env.ALERT_FROM, subject: "New booking request: " + b.date_text + " (" + b.zone + ")", text: lines.join("\n") });
  } catch (err) { console.error("alert failed", err); }
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(req) });
    try {
      const ip = await sha("ip:" + (req.headers.get("CF-Connecting-IP") || "local") + ":" + (env.ADMIN_PASSWORD || ""));
      const body = req.method === "POST" ? await req.json().catch(() => null) : null;
      if (req.method === "POST" && (!body || typeof body !== "object")) return json(req, { error: "bad_request" }, 400);

      if (path === "/bookings" && req.method === "GET")
        return json(req, { dates: await publicDates(env) }, 200, { "Cache-Control": "public, max-age=20" });

      // ---- customer accounts ----
      if (path === "/auth/google" && req.method === "POST") {
        if (!env.GOOGLE_CLIENT_ID) return json(req, { error: "not_configured" }, 503);
        if (await limited(env, "login", ip)) return json(req, { error: "too_many" }, 429);
        await hit(env, "login", ip);
        const g = await verifyGoogle(env, body.credential);
        if (!g) return json(req, { error: "bad_login" }, 401);
        let u = await env.DB.prepare("SELECT id, email, name, disabled FROM users WHERE email = ?").bind(g.email).first();
        if (!u) {
          const r = await env.DB.prepare("INSERT INTO users (email, name, pass_hash, salt, created_at) VALUES (?, ?, '', '', ?)").bind(g.email, g.name, new Date().toISOString()).run();
          u = { id: r.meta.last_row_id, email: g.email, name: g.name, disabled: 0 };
        }
        if (u.disabled) return json(req, { error: "blocked" }, 403);
        return json(req, { token: await openSession(env, u.id), user: { email: u.email, name: u.name } });
      }
      if (path === "/auth/me" || path === "/auth/logout" || path === "/my/bookings" || (path === "/bookings" && req.method === "POST")) {
        const me = await customerOf(req, env);
        if (!me) return json(req, { error: "need_login" }, 401);
        if (me.disabled) return json(req, { error: "blocked" }, 403);

        if (path === "/auth/me" && req.method === "GET") return json(req, { user: { email: me.email, name: me.name } });
        if (path === "/auth/logout" && req.method === "POST") {
          await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(await sha("s:" + bearer(req))).run();
          return json(req, { ok: true });
        }
        if (path === "/my/bookings" && req.method === "GET") {
          const { results } = await env.DB.prepare("SELECT date_key, date_text, zone, status, created_at FROM bookings WHERE user_id = ? ORDER BY id DESC LIMIT 50").bind(me.id).all();
          return json(req, { bookings: results });
        }
        if (path === "/bookings" && req.method === "POST") {
          if (clean(body.website, 50)) return json(req, { ok: true });   // hidden field only robots fill in: pretend it worked
          const b = readBooking(body);
          b.name = b.name || me.name || me.email;
          b.contact = me.email + (b.contact ? " · " + b.contact : "");
          if (!b.date_text || !b.zone) return json(req, { error: "need_date" }, 400);
          if (b.date_key) {
            const taken = await env.DB.prepare("SELECT 1 FROM bookings WHERE date_key = ? AND status = 'confirmed' LIMIT 1").bind(b.date_key).first();
            if (taken) return json(req, { error: "taken" }, 409);
          }
          const today = await env.DB.prepare("SELECT COUNT(*) AS n FROM bookings WHERE source = 'web' AND created_at > ?").bind(new Date(Date.now() - 86400000).toISOString()).first();
          if (today.n >= MAX_WEB_PER_DAY || (await limited(env, "book", "u" + me.id))) return json(req, { error: "too_many" }, 429);
          await hit(env, "book", "u" + me.id);
          await env.DB.prepare("INSERT INTO bookings (created_at, date_key, date_text, zone, name, contact, guests, notes, lang, status, source, ip_hash, user_id) VALUES (?,?,?,?,?,?,?,?,?,'pending','web',?,?)")
            .bind(new Date().toISOString(), b.date_key, b.date_text, b.zone, b.name, b.contact, b.guests, b.notes, b.lang, ip, me.id).run();
          ctx.waitUntil(notify(env, b));
          return json(req, { ok: true, marked: !!b.date_key, dates: await publicDates(env) }, 201);
        }
      }

      // ---- staff ----
      if (path.startsWith("/admin/")) {
        if (!env.ADMIN_PASSWORD) return json(req, { error: "no_password_set" }, 503);
        if (await limited(env, "admin", ip)) return json(req, { error: "too_many" }, 429);
        if (!(await isStaff(req, env))) { await hit(env, "admin", ip); return json(req, { error: "unauthorized" }, 401); }

        if (path === "/admin/bookings" && req.method === "GET") {
          const { results } = await env.DB.prepare("SELECT b.id, b.created_at, b.date_key, b.date_text, b.zone, b.name, b.contact, b.guests, b.notes, b.lang, b.status, b.source, u.email AS account FROM bookings b LEFT JOIN users u ON u.id = b.user_id ORDER BY b.id DESC LIMIT 1000").all();
          return json(req, { bookings: results });
        }
        if (path === "/admin/bookings" && req.method === "POST") {
          const b = readBooking(body);
          const status = STATUSES.includes(body.status) ? body.status : "confirmed";
          if (!b.date_key) return json(req, { error: "need_date" }, 400);
          await env.DB.prepare("INSERT INTO bookings (created_at, date_key, date_text, zone, name, contact, guests, notes, lang, status, source) VALUES (?,?,?,?,?,?,?,?,?,?,'staff')")
            .bind(new Date().toISOString(), b.date_key, b.date_text, b.zone || "—", b.name || "—", b.contact || "—", b.guests, b.notes, b.lang, status).run();
          return json(req, { ok: true }, 201);
        }
        const m = path.match(/^\/admin\/bookings\/(\d+)$/);
        if (m && req.method === "POST") {
          if (!STATUSES.includes(body.status)) return json(req, { error: "bad_status" }, 400);
          const r = await env.DB.prepare("UPDATE bookings SET status = ? WHERE id = ?").bind(body.status, +m[1]).run();
          return json(req, { ok: r.meta.changes === 1 }, r.meta.changes === 1 ? 200 : 404);
        }
        if (m && req.method === "DELETE") {
          const r = await env.DB.prepare("DELETE FROM bookings WHERE id = ?").bind(+m[1]).run();
          return json(req, { ok: r.meta.changes === 1 }, r.meta.changes === 1 ? 200 : 404);
        }
        if (path === "/admin/users" && req.method === "GET") {
          const { results } = await env.DB.prepare("SELECT u.id, u.email, u.name, u.created_at, u.disabled, (SELECT COUNT(*) FROM bookings b WHERE b.user_id = u.id) AS requests FROM users u ORDER BY u.id DESC LIMIT 1000").all();
          return json(req, { users: results });
        }
        const um = path.match(/^\/admin\/users\/(\d+)$/);
        if (um && req.method === "POST") {
          const id = +um[1];
          if (!(await env.DB.prepare("SELECT 1 FROM users WHERE id = ?").bind(id).first())) return json(req, { error: "not_found" }, 404);
          if (typeof body.disabled === "boolean") {
            await env.DB.batch([
              env.DB.prepare("UPDATE users SET disabled = ? WHERE id = ?").bind(body.disabled ? 1 : 0, id),
              env.DB.prepare("DELETE FROM sessions WHERE user_id = ? AND ? = 1").bind(id, body.disabled ? 1 : 0)
            ]);
          }
          return json(req, { ok: true });
        }
      }
      return json(req, { error: "not_found" }, 404);
    } catch (err) {
      console.error(err);
      return json(req, { error: "server_error" }, 500);
    }
  }
};
