// Booking API for halfmoonmagicforest.app
//   GET    /bookings              public: which dates are pending or confirmed (no customer details)
//   POST   /auth/google           public: sign in with Google (the account is created on first sign-in)
//   GET    /auth/me               customer: who am I, with my profile
//   POST   /auth/me               customer: save my profile (name, company, phone, country, about, photo)
//   POST   /auth/delete-request   customer: ask staff to delete my account, or take that request back
//   POST   /auth/logout           customer: sign out
//   POST   /auth/logout-all       customer: sign out on every device
//   POST   /bookings              customer: ask for a date; it is stored as "pending"
//   GET    /my/bookings           customer: my own requests and their status
//   DELETE /my/bookings/:id       customer: cancel a request of mine that is still unconfirmed
//   GET    /admin/bookings        staff: every request with its details
//   POST   /admin/bookings        staff: add a booking by hand (phone, WhatsApp, walk-in)
//   POST   /admin/bookings/:id    staff: set status to pending | confirmed | rejected
//   DELETE /admin/bookings/:id    staff: remove a request for good
//   GET    /admin/users           staff: customer accounts
//   POST   /admin/users/:id       staff: block or unblock an account, approve or deny its deletion request;
//                                 owner only: make it an admin or take that away
// Customers send "Authorization: Bearer <session token>".
// Staff are either the owner, who sends "Authorization: Bearer <ADMIN_PASSWORD>", or a signed-in customer account
// that the owner has made an admin (role = 'admin'). Only the owner can hand out or remove the admin role.

const ORIGINS = ["https://halfmoonmagicforest.app", "https://www.halfmoonmagicforest.app", "http://localhost:4173"];
const MON = "(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)";
const DAY = "([1-9]|[12]\\d|3[01])";
const DATE_KEY = new RegExp(`^${MON} ${DAY}(–(${MON} )?${DAY})?$`);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];   // 2027
// every single day a calendar key covers: "Jan 15–16" → ["Jan 15", "Jan 16"], "Jan 31–Feb 1" → ["Jan 31", "Feb 1"]
function daysOf(key) {
  const m = typeof key === "string" && key.match(DATE_KEY); if (!m) return [];
  const m1 = MONTHS.indexOf(m[1]), d1 = +m[2];
  if (!m[3]) return [m[1] + " " + d1];
  const m2 = m[5] ? MONTHS.indexOf(m[5]) : m1, d2 = +m[6], out = [];
  for (let mo = m1, d = d1; out.length < 62; d++) {
    if (d > MONTH_DAYS[mo]) { mo++; d = 1; if (mo > 11) break; }
    out.push(MONTHS[mo] + " " + d);
    if (mo === m2 && d === d2) break;
  }
  return out;
}
// the day a date typed by hand names, where it can be read ("15 January", "Jan 15, 2027"); [] when it cannot
function typedDays(text) {
  const year = text.match(/\b(20\d\d)\b/); if (year && year[1] !== "2027") return [];
  const lead = text.match(new RegExp(`^${MON} ${DAY}(–(${MON} )?${DAY})?(?!\\d)`)); if (lead) return daysOf(lead[0]);
  const mon = "(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?";
  let m = text.match(new RegExp("\\b" + mon + "\\s+(\\d{1,2})\\b", "i")), name, day;
  if (m) { name = m[1]; day = +m[2]; } else { m = text.match(new RegExp("\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+" + mon, "i")); if (!m) return []; day = +m[1]; name = m[2]; }
  const i = MONTHS.findIndex((x) => x.toLowerCase() === name.toLowerCase());
  return i < 0 || day < 1 || day > MONTH_DAYS[i] ? [] : [MONTHS[i] + " " + day];
}
const STATUSES = ["pending", "confirmed", "rejected"];
const EXPERIENCE = ["New to events", "1–3 years", "3–10 years", "10+ years"];                                  // the choices the enquiry form offers
const SCALE = ["No events yet", "Under 200 guests", "200–1,000 guests", "1,000–5,000 guests", "5,000+ guests"];
const LIMITS = { book: [5, 3600], login: [20, 900], admin: [10, 900], profile: [30, 3600] };   // per visitor: [how many, within seconds]
const MAX_WEB_PER_DAY = 60;                              // booking requests from all customers together
const SESSION_DAYS = 30;
const PHOTO = /^data:image\/(jpeg|webp|png);base64,[A-Za-z0-9+/=]+$/;   // a small picture the browser has already shrunk
const PHOTO_MAX = 90000;
const GOOGLE_PHOTO = /^https:\/\/lh\d\.googleusercontent\.com\/[\w\-\/=.]+$/;
const PHONE = /^\+?[\d\s().-]{8,24}$/;
const phoneOk = (v) => { const n = v.replace(/\D/g, "").length; return PHONE.test(v) && n >= 8 && n <= 15; };
const USER_COLS = "u.id, u.email, u.name, u.disabled, u.role, u.delete_requested_at, u.phone, u.company, u.country, u.about, u.photo, u.created_at";
const profileOf = (u) => ({ email: u.email, name: u.name, phone: u.phone || "", company: u.company || "", country: u.country || "", about: u.about || "", photo: u.photo || "", since: u.created_at || "", admin: u.role === "admin", deleteRequested: u.delete_requested_at || "" });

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
  const picture = typeof claims.picture === "string" && claims.picture.length < 400 && GOOGLE_PHOTO.test(claims.picture) ? claims.picture : "";
  return { email: String(claims.email).toLowerCase().slice(0, 160), name: clean(claims.name || "", 120), picture };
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

// "owner" for the staff password, "admin" for an account the owner made an admin, otherwise ""
async function staffOf(req, env) {
  if (!env.ADMIN_PASSWORD) return "";
  const [a, b] = await Promise.all([sha("pw:" + bearer(req)), sha("pw:" + env.ADMIN_PASSWORD)]);
  if (same(a, b)) return "owner";
  const me = await customerOf(req, env);
  return me && !me.disabled && me.role === "admin" ? "admin" : "";
}

async function customerOf(req, env) {
  const token = bearer(req);
  if (!/^[0-9a-f]{64}$/.test(token)) return null;
  return await env.DB.prepare("SELECT " + USER_COLS + " FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ?")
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
    experience: clean(body.experience, 60),
    scale: clean(body.scale, 60),
    portfolio: clean(body.portfolio, 300),
    lang: clean(body.lang, 5) || "en"
  };
}

// Tell the CEO about a new request by email, through Cloudflare Email Sending (the ALERT binding in wrangler.jsonc).
// It stays quiet until the sending domain is set up in the Cloudflare dashboard; a failed alert never blocks the request itself.
async function notify(env, b, id) {
  if (!env.ALERT || !env.ALERT_TO || !env.ALERT_FROM) return;
  try {
    const rows = [["Date", b.date_text], ["Venue", b.zone], ["Customer", b.name], ["Contact", b.contact], ["Guests", b.guests || "Not sure yet"],
      ["Industry experience", b.experience], ["Largest event run", b.scale], ["Portfolio / past events", b.portfolio], ["Notes", b.notes]].filter((r) => r[1]);
    const link = "https://halfmoonmagicforest.app/staff";
    const text = ["A new date request arrived on halfmoonmagicforest.app" + (id ? " (#" + id + ")." : "."), "", ...rows.map((r) => r[0] + ": " + r[1]), "",
      "It shows as booked, unconfirmed, on the calendar. Confirm or decline it in the staff panel:", link].join("\n");
    const esc = (v) => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    const html = '<div style="font:16px/1.5 Arial,sans-serif;color:#1a1a1a"><p>A new date request arrived on halfmoonmagicforest.app' + (id ? " (#" + id + ")" : "") + '.</p><table cellpadding="6" style="border-collapse:collapse">'
      + rows.map((r) => '<tr><td style="color:#666;vertical-align:top;white-space:nowrap">' + esc(r[0]) + '</td><td style="white-space:pre-wrap"><b>' + esc(r[1]) + "</b></td></tr>").join("")
      + '</table><p>It shows as booked, unconfirmed, on the calendar.</p><p><a href="' + link + '" style="display:inline-block;padding:12px 22px;background:#c9a24a;color:#111;text-decoration:none;border-radius:8px;font-weight:bold">Open the staff panel</a></p></div>';
    await env.ALERT.send({ to: env.ALERT_TO, from: env.ALERT_FROM, subject: "New date request: " + b.date_text + " · " + b.zone + " · " + b.name, text, html });
  } catch (err) { console.error("alert failed", err && (err.code || err.message || err)); }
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
        let u = await env.DB.prepare("SELECT " + USER_COLS + " FROM users u WHERE u.email = ?").bind(g.email).first();
        if (!u) {
          const at = new Date().toISOString();
          const r = await env.DB.prepare("INSERT INTO users (email, name, pass_hash, salt, created_at, photo) VALUES (?, ?, '', '', ?, ?)").bind(g.email, g.name, at, g.picture).run();
          u = { id: r.meta.last_row_id, email: g.email, name: g.name, disabled: 0, photo: g.picture, created_at: at };
        }
        if (u.disabled) return json(req, { error: "blocked" }, 403);
        return json(req, { token: await openSession(env, u.id), user: profileOf(u) });
      }
      if (path === "/auth/me" || path === "/auth/logout" || path === "/auth/logout-all" || path === "/auth/delete-request" || path.startsWith("/my/bookings") || (path === "/bookings" && req.method === "POST")) {
        const me = await customerOf(req, env);
        if (!me) return json(req, { error: "need_login" }, 401);
        if (me.disabled) return json(req, { error: "blocked" }, 403);

        if (path === "/auth/me" && req.method === "GET") return json(req, { user: profileOf(me) });
        if (path === "/auth/me" && req.method === "POST") {
          if (await limited(env, "profile", "u" + me.id)) return json(req, { error: "too_many" }, 429);
          await hit(env, "profile", "u" + me.id);
          let photo = me.photo || "";
          if (body.photo === "") photo = "";
          else if (typeof body.photo === "string" && body.photo !== me.photo) {
            if (body.photo.length > PHOTO_MAX || !PHOTO.test(body.photo)) return json(req, { error: "bad_photo" }, 400);
            photo = body.photo;
          }
          if (clean(body.name, 120).length < 2) return json(req, { error: "need_name" }, 400);
          if (clean(body.phone, 40) && !phoneOk(clean(body.phone, 40))) return json(req, { error: "bad_phone" }, 400);
          const p = { name: clean(body.name, 120), phone: clean(body.phone, 40), company: clean(body.company, 120), country: clean(body.country, 80), about: clean(body.about, 1000) };
          await env.DB.prepare("UPDATE users SET name = ?, phone = ?, company = ?, country = ?, about = ?, photo = ? WHERE id = ?").bind(p.name, p.phone, p.company, p.country, p.about, photo, me.id).run();
          return json(req, { user: profileOf({ ...me, ...p, photo }) });
        }
        if (path === "/auth/delete-request" && req.method === "POST") {
          // the account is only removed once staff approve the request
          const at = body.cancel === true ? "" : me.delete_requested_at || new Date().toISOString();
          await env.DB.prepare("UPDATE users SET delete_requested_at = ? WHERE id = ?").bind(at, me.id).run();
          return json(req, { user: profileOf({ ...me, delete_requested_at: at }) });
        }
        if (path === "/auth/logout-all" && req.method === "POST") {
          await env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(me.id).run();
          return json(req, { ok: true });
        }
        if (path === "/auth/logout" && req.method === "POST") {
          await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(await sha("s:" + bearer(req))).run();
          return json(req, { ok: true });
        }
        if (path === "/my/bookings" && req.method === "GET") {
          const { results } = await env.DB.prepare("SELECT id, date_key, date_text, zone, guests, notes, status, created_at FROM bookings WHERE user_id = ? ORDER BY id DESC LIMIT 100").bind(me.id).all();
          return json(req, { bookings: results });
        }
        const mine = path.match(/^\/my\/bookings\/(\d+)$/);
        if (mine && req.method === "DELETE") {
          const r = await env.DB.prepare("DELETE FROM bookings WHERE id = ? AND user_id = ? AND status = 'pending'").bind(+mine[1], me.id).run();
          return json(req, { ok: r.meta.changes === 1, dates: await publicDates(env) }, r.meta.changes === 1 ? 200 : 404);
        }
        if (path === "/bookings" && req.method === "POST") {
          if (clean(body.website, 50)) return json(req, { ok: true });   // hidden field only robots fill in: pretend it worked
          const b = readBooking(body);
          if (b.contact && !phoneOk(b.contact)) return json(req, { error: "bad_phone" }, 400);
          b.name = b.name || me.company || me.name || me.email;
          b.contact = me.email + (b.contact || me.phone ? " · " + (b.contact || me.phone) : "");
          if (!b.date_text || !b.zone) return json(req, { error: "need_date" }, 400);
          if (!EXPERIENCE.includes(b.experience)) return json(req, { error: "need_experience" }, 400);
          if (!SCALE.includes(b.scale)) return json(req, { error: "need_scale" }, 400);
          if (b.portfolio.length < 3) return json(req, { error: "need_portfolio" }, 400);
          // a date that is already booked (unconfirmed) or confirmed cannot be asked for again, whether it was picked or typed
          const wanted = b.date_key ? daysOf(b.date_key) : typedDays(b.date_text);
          if (wanted.length) {
            const { results: held } = await env.DB.prepare("SELECT DISTINCT date_key FROM bookings WHERE date_key IS NOT NULL AND status IN ('pending','confirmed')").all();
            const busy = new Set(held.flatMap((r) => daysOf(r.date_key)));
            if (wanted.some((d) => busy.has(d))) return json(req, { error: "taken" }, 409);
          }
          const today = await env.DB.prepare("SELECT COUNT(*) AS n FROM bookings WHERE source = 'web' AND created_at > ?").bind(new Date(Date.now() - 86400000).toISOString()).first();
          const staff = me.role === "admin";   // the team can test and enter as many requests as it needs; the limits are for customers
          if (!staff && (today.n >= MAX_WEB_PER_DAY || (await limited(env, "book", "u" + me.id)))) return json(req, { error: "too_many" }, 429);
          if (!staff) await hit(env, "book", "u" + me.id);
          const saved = await env.DB.prepare("INSERT INTO bookings (created_at, date_key, date_text, zone, name, contact, guests, notes, experience, scale, portfolio, lang, status, source, ip_hash, user_id) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,'pending','web',?,?)")
            .bind(new Date().toISOString(), b.date_key, b.date_text, b.zone, b.name, b.contact, b.guests, b.notes, b.experience, b.scale, b.portfolio, b.lang, ip, me.id).run();
          ctx.waitUntil(notify(env, b, saved.meta && saved.meta.last_row_id));
          return json(req, { ok: true, marked: !!b.date_key, dates: await publicDates(env) }, 201);
        }
      }

      // ---- staff ----
      if (path.startsWith("/admin/")) {
        if (!env.ADMIN_PASSWORD) return json(req, { error: "no_password_set" }, 503);
        if (await limited(env, "admin", ip)) return json(req, { error: "too_many" }, 429);
        const staff = await staffOf(req, env);
        if (!staff) { await hit(env, "admin", ip); return json(req, { error: "unauthorized" }, 401); }
        const meId = staff === "admin" ? (await customerOf(req, env)).id : 0;   // 0 for the owner, who has no customer account here

        if (path === "/admin/bookings" && req.method === "GET") {
          const { results } = await env.DB.prepare("SELECT b.id, b.created_at, b.date_key, b.date_text, b.zone, b.name, b.contact, b.guests, b.notes, b.experience, b.scale, b.portfolio, b.lang, b.status, b.source, u.email AS account FROM bookings b LEFT JOIN users u ON u.id = b.user_id ORDER BY b.id DESC LIMIT 1000").all();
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
          const { results } = await env.DB.prepare("SELECT u.id, u.email, u.name, u.phone, u.company, u.country, u.about, u.created_at, u.disabled, u.role, u.delete_requested_at, (SELECT COUNT(*) FROM bookings b WHERE b.user_id = u.id) AS requests FROM users u ORDER BY (u.delete_requested_at = '') ASC, u.id DESC LIMIT 1000").all();
          return json(req, { users: results, owner: staff === "owner", me: meId });
        }
        const um = path.match(/^\/admin\/users\/(\d+)$/);
        if (um && req.method === "POST") {
          const id = +um[1];
          const target = await env.DB.prepare("SELECT role FROM users WHERE id = ?").bind(id).first();
          if (!target) return json(req, { error: "not_found" }, 404);
          // an admin cannot act on their own account or on another admin's: that is for the owner
          if (staff === "admin" && (id === meId || target.role === "admin")) return json(req, { error: "owner_only" }, 403);
          if (body.role !== undefined) {
            if (staff !== "owner") return json(req, { error: "owner_only" }, 403);
            if (body.role !== "admin" && body.role !== "") return json(req, { error: "bad_role" }, 400);
            await env.DB.prepare("UPDATE users SET role = ? WHERE id = ?").bind(body.role, id).run();
          }
          if (body.delete_request === "deny") await env.DB.prepare("UPDATE users SET delete_requested_at = '' WHERE id = ?").bind(id).run();
          if (body.delete_request === "approve") {
            const asked = await env.DB.prepare("SELECT delete_requested_at AS at FROM users WHERE id = ?").bind(id).first();
            if (!asked.at) return json(req, { error: "no_request" }, 409);
            // confirmed bookings stay with the team (without the account); everything else of this customer goes
            await env.DB.batch([
              env.DB.prepare("DELETE FROM bookings WHERE user_id = ? AND status != 'confirmed'").bind(id),
              env.DB.prepare("UPDATE bookings SET user_id = NULL WHERE user_id = ?").bind(id),
              env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(id),
              env.DB.prepare("DELETE FROM users WHERE id = ?").bind(id)
            ]);
            return json(req, { ok: true, deleted: true });
          }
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
