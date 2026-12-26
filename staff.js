// Staff panel. Loaded by the main site only when someone opens it: an Admin account from the account menu,
// or the owner at /#staff with the staff password. Everything it shows comes from the /admin/ routes of the
// booking service, which check on every call that the caller really is staff.
(function () {
  "use strict";
  const H = window.HMF;
  if (!H || window.HMFStaff) return;

  const TEXT = {
    en: {
      title: "Staff panel", owner: "Owner", admin: "Admin", refresh: "Refresh", close: "Close",
      ownerIn: "Owner sign-in", ownerOut: "Leave owner mode", password: "Staff password", signIn: "Sign in", cancel: "Cancel",
      signTitle: "Staff sign-in", signLead: "This area is for the Halfmoon team.",
      signAdmin: "Admins: close this, sign in with Google at the top of the page, then open Staff panel from your account menu.",
      signOwner: "Owner: enter the staff password.",
      optAdmin: "Team member", optAdminLead: "Sign in with the Google account that has the Admin role. The panel opens by itself.",
      notStaff: "You are signed in as {email}. This account does not have the Admin role yet. Ask the owner to add it.",
      optOwner: "Owner", optOwnerLead: "Enter the staff password.", or: "or",
      year: "2027 at a glance", allMonths: "Show all months", monthHint: "Press a month to see only its requests.", noDate: "No calendar date",
      tabReq: "Booking requests", tabUsers: "Customers", tabAdd: "Add a booking",
      pending: "Unconfirmed", confirmed: "Confirmed", rejected: "Rejected", all: "All",
      sCust: "Customers", sDel: "Delete requests",
      search: "Search name, email, phone, venue…", searchUsers: "Search name, email, phone, company…",
      sortEvent: "Soonest event first", sortNew: "Newest request first",
      none: "Nothing here.", noUsers: "No customers match.",
      customer: "Customer", contact: "Contact", account: "Account", venue: "Venue", guests: "Guests", experience: "Experience", scale: "Largest event run", portfolio: "Portfolio", askedFor: "Asked for", notes: "Notes", received: "Received",
      byStaff: "added by staff", byWeb: "website", noCal: "Date typed by hand, not shown on the calendar",
      confirm: "Confirm", reject: "Reject", unconfirm: "Back to unconfirmed", holdDelete: "Hold to delete", deleted: "Deleted",
      holdHint: "Press and hold for 2 seconds", working: "Working…", saved: "Done.",
      chipAdmin: "Admin", chipYou: "You", chipBlocked: "Blocked", chipDelete: "Asked to delete account",
      requests: "request(s)", joined: "Joined", askedOn: "Asked on",
      holdApprove: "Hold to delete account", keep: "Keep account", holdAdmin: "Hold to make admin", madeAdmin: "Now an admin", removeAdmin: "Remove admin",
      block: "Block", unblock: "Unblock",
      ownerOnly: "Only the owner can give or remove the Admin role.",
      adminHow: "To give someone the Admin role, press Owner sign-in at the top and enter the staff password.",
      adminMeans: "Admins can see and manage every booking request and customer. Only the owner can give or remove the role, or block an Admin.",
      delMeans: "Approving deletes the account and its unconfirmed requests for good. Confirmed bookings stay.",
      date: "Date (2027)", status: "Status", stConfirmed: "Confirmed (red on the calendar)", stPending: "Unconfirmed (yellow on the calendar)",
      name: "Customer name", contactOpt: "Phone or email (optional)", venueOpt: "Venue (optional)", guestsOpt: "Guests (optional)", notesOpt: "Notes (optional)",
      addBtn: "Add booking", addNote: "A booking on either day of a two-day Halfmoon date marks the whole date on the public calendar.",
      needName: "Please enter the customer's name.", needDate: "Please choose a date in 2027.", added: "Booking added.",
      e401pw: "Wrong password.", e401: "Your staff access has ended. Sign in again.", e403: "Only the owner can do that.", e404: "That item no longer exists. The list has been refreshed.",
      e409: "This customer has withdrawn the delete request.", e429: "Too many tries. Wait 15 minutes.", e503: "No staff password has been set on the server yet.",
      eNet: "Could not reach the booking server. Check your connection and try again.", eOther: "Something went wrong. Please try again."
    },
    th: {
      title: "แผงควบคุมพนักงาน", owner: "เจ้าของ", admin: "ผู้ดูแล", refresh: "โหลดใหม่", close: "ปิด",
      ownerIn: "เข้าสู่ระบบเจ้าของ", ownerOut: "ออกจากโหมดเจ้าของ", password: "รหัสผ่านพนักงาน", signIn: "เข้าสู่ระบบ", cancel: "ยกเลิก",
      signTitle: "เข้าสู่ระบบพนักงาน", signLead: "ส่วนนี้สำหรับทีมงาน Halfmoon เท่านั้น",
      signAdmin: "ผู้ดูแล: ปิดหน้าต่างนี้ เข้าสู่ระบบด้วย Google ที่ด้านบนของหน้า แล้วเปิด แผงควบคุมพนักงาน จากเมนูบัญชี",
      signOwner: "เจ้าของ: กรอกรหัสผ่านพนักงาน",
      optAdmin: "ทีมงาน", optAdminLead: "เข้าสู่ระบบด้วยบัญชี Google ที่ได้รับสิทธิ์ผู้ดูแล แผงควบคุมจะเปิดเอง",
      notStaff: "คุณเข้าสู่ระบบด้วย {email} บัญชีนี้ยังไม่ได้รับสิทธิ์ผู้ดูแล กรุณาแจ้งเจ้าของให้เพิ่มสิทธิ์",
      optOwner: "เจ้าของ", optOwnerLead: "กรอกรหัสผ่านพนักงาน", or: "หรือ",
      year: "ภาพรวมปี 2027", allMonths: "แสดงทุกเดือน", monthHint: "กดที่เดือนเพื่อดูเฉพาะคำขอของเดือนนั้น", noDate: "ไม่มีวันในปฏิทิน",
      tabReq: "คำขอจอง", tabUsers: "ลูกค้า", tabAdd: "เพิ่มการจอง",
      pending: "รอยืนยัน", confirmed: "ยืนยันแล้ว", rejected: "ปฏิเสธ", all: "ทั้งหมด",
      sCust: "ลูกค้า", sDel: "คำขอลบบัญชี",
      search: "ค้นหาชื่อ อีเมล เบอร์โทร สถานที่…", searchUsers: "ค้นหาชื่อ อีเมล เบอร์โทร บริษัท…",
      sortEvent: "วันงานที่ใกล้ที่สุดก่อน", sortNew: "คำขอล่าสุดก่อน",
      none: "ไม่มีรายการ", noUsers: "ไม่พบลูกค้า",
      customer: "ลูกค้า", contact: "ติดต่อ", account: "บัญชี", venue: "สถานที่", guests: "จำนวนแขก", experience: "ประสบการณ์", scale: "งานใหญ่ที่สุดที่เคยจัด", portfolio: "ผลงาน", askedFor: "วันที่ขอ", notes: "หมายเหตุ", received: "ได้รับเมื่อ",
      byStaff: "พนักงานเพิ่ม", byWeb: "เว็บไซต์", noCal: "วันที่พิมพ์เอง ไม่แสดงในปฏิทิน",
      confirm: "ยืนยัน", reject: "ปฏิเสธ", unconfirm: "กลับเป็นรอยืนยัน", holdDelete: "กดค้างเพื่อลบ", deleted: "ลบแล้ว",
      holdHint: "กดค้างไว้ 2 วินาที", working: "กำลังดำเนินการ…", saved: "เรียบร้อย",
      chipAdmin: "ผู้ดูแล", chipYou: "คุณ", chipBlocked: "ถูกบล็อก", chipDelete: "ขอลบบัญชี",
      requests: "คำขอ", joined: "สมัครเมื่อ", askedOn: "ขอเมื่อ",
      holdApprove: "กดค้างเพื่อลบบัญชี", keep: "เก็บบัญชีไว้", holdAdmin: "กดค้างเพื่อตั้งเป็นผู้ดูแล", madeAdmin: "เป็นผู้ดูแลแล้ว", removeAdmin: "ถอดผู้ดูแล",
      block: "บล็อก", unblock: "ปลดบล็อก",
      ownerOnly: "เฉพาะเจ้าของเท่านั้นที่ให้หรือถอดสิทธิ์ผู้ดูแลได้",
      adminHow: "หากต้องการให้สิทธิ์ผู้ดูแล กด เข้าสู่ระบบเจ้าของ ที่ด้านบน แล้วกรอกรหัสผ่านพนักงาน",
      adminMeans: "ผู้ดูแลเห็นและจัดการคำขอจองและลูกค้าทั้งหมดได้ เฉพาะเจ้าของเท่านั้นที่ให้หรือถอดสิทธิ์นี้ หรือบล็อกผู้ดูแลได้",
      delMeans: "เมื่ออนุมัติ บัญชีและคำขอที่ยังไม่ยืนยันจะถูกลบถาวร การจองที่ยืนยันแล้วจะยังอยู่",
      date: "วันที่ (ปี 2027)", status: "สถานะ", stConfirmed: "ยืนยันแล้ว (สีแดงในปฏิทิน)", stPending: "รอยืนยัน (สีเหลืองในปฏิทิน)",
      name: "ชื่อลูกค้า", contactOpt: "เบอร์โทรหรืออีเมล (ไม่บังคับ)", venueOpt: "สถานที่ (ไม่บังคับ)", guestsOpt: "จำนวนแขก (ไม่บังคับ)", notesOpt: "หมายเหตุ (ไม่บังคับ)",
      addBtn: "เพิ่มการจอง", addNote: "การจองวันใดวันหนึ่งของงาน Halfmoon แบบ 2 วัน จะทำเครื่องหมายทั้งช่วงวันในปฏิทินสาธารณะ",
      needName: "กรุณากรอกชื่อลูกค้า", needDate: "กรุณาเลือกวันที่ในปี 2027", added: "เพิ่มการจองแล้ว",
      e401pw: "รหัสผ่านไม่ถูกต้อง", e401: "สิทธิ์พนักงานของคุณสิ้นสุดแล้ว กรุณาเข้าสู่ระบบอีกครั้ง", e403: "เฉพาะเจ้าของเท่านั้นที่ทำได้", e404: "ไม่มีรายการนี้แล้ว รายการถูกโหลดใหม่",
      e409: "ลูกค้ารายนี้ถอนคำขอลบบัญชีแล้ว", e429: "ลองหลายครั้งเกินไป กรุณารอ 15 นาที", e503: "ยังไม่ได้ตั้งรหัสผ่านพนักงานบนเซิร์ฟเวอร์",
      eNet: "เชื่อมต่อเซิร์ฟเวอร์การจองไม่ได้ ตรวจสอบอินเทอร์เน็ตแล้วลองอีกครั้ง", eOther: "เกิดข้อผิดพลาด กรุณาลองอีกครั้ง"
    }
  };
  const t = (k) => (TEXT[H.lang() === "th" ? "th" : "en"][k]) || TEXT.en[k] || k;
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const VENUES = ["Full Magic Forest Takeover (All 3 Stages)", "Prime Stage", "G-Floor", "The Cave", "Harmony Beach Club", "2-Day Combo (Beach Club + Magic Forest)"];
  // a portfolio that is a web address becomes a link; anything else stays plain text
  const folioNode = (v) => {
    const m = v.match(/^(https?:\/\/)?(?:[\w-]+\.)+[a-z]{2,}(?:\/\S*)?$/i); if (!m) return v;
    const a = document.createElement("a"); a.href = (m[1] ? "" : "https://") + v; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = v; return a;
  };
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const pwGet = () => { try { return sessionStorage.getItem("hmf-admin") || ""; } catch (e) { return ""; } };
  const pwSet = (v) => { try { if (v) sessionStorage.setItem("hmf-admin", v); else sessionStorage.removeItem("hmf-admin"); } catch (e) {} };

  let dlg = null, body = null, rows = [], users = [], owner = false, me = 0, tab = "requests", filter = "pending", query = "", userQuery = "", sort = "event", msg = "", msgOk = false, askPw = false, holdN = 0, month = -1;
  const ICON = {"pending":"<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8.500\"/><path d=\"M12 7.500V12l3 2\"/></svg>","confirmed":"<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"4\" y=\"5.500\" width=\"16\" height=\"14.500\" rx=\"2.500\"/><path d=\"M4 10h16M8.500 3.500v4M15.500 3.500v4M9.200 14.800l2 2 3.600-3.800\"/></svg>","people":"<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"8.500\" r=\"3.500\"/><path d=\"M2.500 20c0-3.500 2.900-5.500 6.500-5.500s6.500 2 6.500 5.500M16 5.200a3.500 3.500 0 0 1 0 6.600M18.500 14.900c1.900.700 3 2.300 3 5.100\"/></svg>","remove":"<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"10\" cy=\"8.500\" r=\"3.500\"/><path d=\"M3.500 20c0-3.500 2.900-5.500 6.500-5.500 1.200 0 2.300.200 3.300.600M16 15.500l5 5M21 15.500l-5 5\"/></svg>"};
  const monthOf = (r) => { const m = /^([A-Z][a-z]{2}) \d+/.exec(r.date_key || ""); return m ? MON.indexOf(m[1]) : -1; };
  const monthName = (i, long) => new Date(2027, i, 1).toLocaleString(H.lang() === "th" ? "th-TH" : "en-GB", { month: long ? "long" : "short" });

  // The owner's password wins while it is set for this browser tab; otherwise the signed-in account is used.
  async function call(method, path, payload, withPw) {
    const cred = withPw || pwGet() || H.token();
    let r;
    try { r = await fetch(H.API + path, { method, headers: { "Content-Type": "application/json", Authorization: "Bearer " + cred }, body: payload ? JSON.stringify(payload) : undefined }); }
    catch (e) { throw { net: true }; }
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw { status: r.status, code: data.error || "" };
    return data;
  }
  const explain = (e, pwTry) => e.net ? t("eNet") : e.status === 401 ? t(pwTry ? "e401pw" : "e401") : e.status === 403 ? t("e403") : e.status === 404 ? t("e404") : e.status === 409 ? t("e409") : e.status === 429 ? t("e429") : e.status === 503 ? t("e503") : t("eOther");

  async function load(withPw) {
    const [b, u] = await Promise.all([call("GET", "/admin/bookings", null, withPw), call("GET", "/admin/users", null, withPw)]);
    rows = b.bookings; users = u.users; owner = !!u.owner; me = u.me || 0;
    if (H.setStaffCount) H.setStaffCount(rows.filter((r) => r.status === "pending").length + users.filter((x) => x.delete_requested_at).length);
  }
  const say = (text, ok) => { msg = text || ""; msgOk = !!ok; const m = dlg && dlg.querySelector(".st-msg"); if (m) { m.textContent = msg; m.className = "st-msg book-msg " + (msgOk ? "ok" : "err"); } };

  // One staff action: do it, load the fresh lists, redraw, and bring the public calendar up to date.
  async function act(fn, done) {
    say("");
    try { await fn(); await load(); say(done || "", true); }
    catch (e) {
      if (e.status === 401) { pwSet(""); try { await load(); } catch (e2) { return signInView(explain(e)); } }
      else if (e.status === 404 || e.status === 409) { try { await load(); } catch (e2) {} }
      say(explain(e));
    }
    draw(); H.reloadBookings();
  }

  // "Jan 15–16" -> a number that sorts by the day of the event
  const eventOrder = (r) => { const m = /^([A-Z][a-z]{2}) (\d+)/.exec(r.date_key || ""); return m ? MON.indexOf(m[1]) * 100 + +m[2] : 9999; };
  const hay = (parts) => parts.filter(Boolean).join(" ").toLowerCase();
  const when = (iso, time) => { const d = new Date(iso); if (isNaN(d)) return ""; const loc = H.lang() === "th" ? "th-TH" : "en-GB"; return time ? d.toLocaleString(loc, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : d.toLocaleDateString(loc, { day: "numeric", month: "short", year: "numeric" }); };

  function contactLinks(text) {
    const box = document.createDocumentFragment();
    String(text || "").split(" · ").forEach((c, i) => {
      if (i) box.appendChild(document.createTextNode(" · "));
      if (/^\S+@\S+\.\S+$/.test(c)) { const a = el("a", "", c); a.href = "mailto:" + c; box.appendChild(a); }
      else if (/^\+?[\d\s().-]+$/.test(c) && c.replace(/\D/g, "").length >= 7) {
        // WhatsApp needs the country code; a number written the local way (leading 0) gets a phone link instead
        const a = el("a", "", c), digits = c.replace(/\D/g, "");
        if (/^\s*0/.test(c)) a.href = "tel:" + digits; else { a.href = "https://wa.me/" + digits; a.target = "_blank"; a.rel = "noopener"; }
        box.appendChild(a);
      }
      else box.appendChild(document.createTextNode(c));
    });
    return box;
  }

  function hold(idle, done, onHold, danger) {
    const b = el("button"); b.id = "stHold" + (++holdN);
    H.holdButton(b, { text: { idle, done, hint: t("holdHint") }, size: "sm", holdTime: 2000, onHold: () => setTimeout(onHold, 700),
      onTap: () => { b.classList.remove("st-shake"); void b.offsetWidth; b.classList.add("st-shake"); say(t("holdHint")); } });
    if (danger) b.classList.add("st-hold-danger");
    return b;
  }
  const btn = (label, cls, fn) => { const b = el("button", "btn btn-sm " + cls, label); b.type = "button"; b.addEventListener("click", async () => { b.disabled = true; await fn(); }); return b; };

  function shell() {
    dlg = el("dialog", "staff"); dlg.id = "staffDlg"; dlg.setAttribute("aria-labelledby", "staffTitle");
    const head = el("header", "st-head");
    const left = el("div", "st-head-l"); const h = el("h2", "", ""); h.id = "staffTitle";
    const mark = el("img", "st-mark"); mark.src = "img/halfmoon-mark-white.png"; mark.alt = ""; mark.width = 30; mark.height = 30;
    left.append(mark, h, el("span", "st-role"));
    const right = el("div", "st-head-r");
    const x = el("button", "profile-x", "×"); x.type = "button"; x.addEventListener("click", () => dlg.close());
    right.append(x);
    head.append(left, right);
    body = el("div", "st-body");
    dlg.append(head, body);
    dlg.addEventListener("close", () => { if (location.hash === "#staff") history.replaceState(null, "", location.pathname + location.search); });
    document.body.appendChild(dlg);
  }

  function drawHead(signedIn) {
    dlg.querySelector("#staffTitle").textContent = t("title");
    const role = dlg.querySelector(".st-role"); role.textContent = signedIn ? t(owner ? "owner" : "admin") : ""; role.hidden = !signedIn; role.classList.toggle("is-owner", owner);
    const right = dlg.querySelector(".st-head-r"), x = right.querySelector(".profile-x");
    x.setAttribute("aria-label", t("close"));
    right.textContent = "";
    if (signedIn) {
      if (!owner) right.append(btn(t("ownerIn"), "btn-line", async () => { askPw = !askPw; draw(); const i = dlg.querySelector("#stPw"); if (i) i.focus(); }));
      else if (H.account() && H.account().admin) right.append(btn(t("ownerOut"), "btn-line", async () => { pwSet(""); await act(async () => {}); }));
      right.append(btn(t("refresh"), "btn-line", () => act(async () => {})));
    }
    right.append(x);
  }

  function pwForm(onDone, lead) {
    const f = el("form", "st-pw");
    const field = el("div", "field"); const lab = el("label", "", t("password")); lab.htmlFor = "stPw";
    const inp = el("input"); inp.type = "password"; inp.id = "stPw"; inp.autocomplete = "current-password"; inp.required = true;
    field.append(lab, inp);
    const go = el("button", "btn btn-gold btn-sm", t("signIn")); go.type = "submit";
    const out = el("p", "book-msg err"); out.setAttribute("role", "alert");
    if (lead) out.textContent = lead;
    f.append(field, go, out);
    f.addEventListener("submit", async (e) => {
      e.preventDefault(); go.disabled = true; out.textContent = "";
      try { await load(inp.value); pwSet(inp.value); askPw = false; onDone(); }
      catch (err) { out.textContent = explain(err, true); go.disabled = false; inp.select(); }
    });
    return f;
  }

  function signInView(lead) {
    drawHead(false);
    body.textContent = "";
    const box = el("div", "st-sign");
    const seal = el("img", "st-sign-seal"); seal.src = "img/halfmoon-seal.png"; seal.alt = "";
    const team = el("div", "st-opt"); team.append(el("h4", "", t("optAdmin")));
    const acc = H.account();
    if (acc) team.append(el("p", "st-muted", t("notStaff").replace("{email}", acc.email)));
    else { team.append(el("p", "st-muted", t("optAdminLead")), el("div", "g-btn")); }
    const own = el("div", "st-opt"); own.append(el("h4", "", t("optOwner")), el("p", "st-muted", t("optOwnerLead")), pwForm(() => draw(), lead));
    box.append(seal, el("h3", "", t("signTitle")), el("p", "st-muted", t("signLead")), team, el("div", "st-or", t("or")), own);
    body.append(box);
    if (!acc && H.google) H.google();   // draws the Google button into the box above
  }

  function draw() {
    if (!dlg) return;
    drawHead(true);
    const keepScroll = body.scrollTop;
    body.textContent = "";
    if (askPw && !owner) { const wrap = el("div", "st-owner"); wrap.append(el("p", "st-muted", t("signOwner")), pwForm(() => { say(""); draw(); })); body.append(wrap); }

    const count = (s) => rows.filter((r) => r.status === s).length, asking = users.filter((u) => u.delete_requested_at).length;
    const stats = el("div", "st-stats");
    const stat = (n, label, cls, icon, go) => {
      const b = el("button", "st-stat " + cls); b.type = "button";
      const ico = el("i", "st-stat-ico"); ico.innerHTML = ICON[icon];
      const txt = el("span", "st-stat-txt"); txt.append(el("b", "", String(n)), el("span", "", label));
      b.append(ico, txt); b.addEventListener("click", go); stats.append(b);
    };
    stat(count("pending"), t("pending"), "is-pending", "pending", () => { tab = "requests"; filter = "pending"; month = -1; draw(); });
    stat(count("confirmed"), t("confirmed"), "is-confirmed", "confirmed", () => { tab = "requests"; filter = "confirmed"; month = -1; draw(); });
    stat(users.length, t("sCust"), "", "people", () => { tab = "users"; userQuery = ""; draw(); });
    stat(asking, t("sDel"), asking ? "is-alert" : "", "remove", () => { tab = "users"; userQuery = ""; draw(); });
    body.append(stats, yearStrip());

    const tabs = el("div", "profile-tabs st-tabs"); tabs.setAttribute("role", "tablist");
    [["requests", t("tabReq")], ["users", t("tabUsers")], ["add", t("tabAdd")]].forEach(([k, label]) => {
      const b = el("button", "", label); b.type = "button"; b.setAttribute("role", "tab"); b.setAttribute("aria-selected", String(k === tab));
      b.addEventListener("click", () => { tab = k; say(""); draw(); }); tabs.append(b);
    });
    body.append(tabs);
    const m = el("p", "st-msg book-msg " + (msgOk ? "ok" : "err"), msg); m.setAttribute("role", "status"); m.setAttribute("aria-live", "polite"); body.append(m);

    if (tab === "requests") drawRequests(); else if (tab === "users") drawUsers(); else drawAdd();
    body.scrollTop = keepScroll;
  }

  // The year in twelve boxes, in the public calendar's colours: one dot per booking. Pressing a month shows only its requests.
  function yearStrip() {
    const box = el("section", "st-year");
    const head = el("div", "st-year-head"); head.append(el("b", "", t("year")));
    const key = (cls, label) => { const k = el("span", "st-key " + cls); k.append(el("i"), document.createTextNode(label)); return k; };
    head.append(key("is-confirmed", t("confirmed")), key("is-pending", t("pending")));
    if (month >= 0) { const all = el("button", "link-btn", t("allMonths")); all.type = "button"; all.addEventListener("click", () => { month = -1; draw(); }); head.append(all); }
    const grid = el("div", "st-months");
    for (let i = 0; i < 12; i++) {
      const live = rows.filter((r) => monthOf(r) === i && r.status !== "rejected");
      const b = el("button", "st-month" + (live.length ? " has" : "") + (i === month ? " active" : "")); b.type = "button"; b.setAttribute("aria-pressed", String(i === month));
      b.setAttribute("aria-label", monthName(i, true) + ": " + live.filter((r) => r.status === "confirmed").length + " " + t("confirmed") + ", " + live.filter((r) => r.status === "pending").length + " " + t("pending"));
      const dots = el("span", "st-dots");
      live.sort((a, c) => eventOrder(a) - eventOrder(c)).slice(0, 8).forEach((r) => dots.append(el("i", "is-" + r.status)));
      if (live.length > 8) dots.append(el("em", "", "+" + (live.length - 8)));
      b.append(el("span", "", monthName(i)), dots);
      b.addEventListener("click", () => { month = month === i ? -1 : i; tab = "requests"; if (month >= 0) filter = "all"; say(""); draw(); });
      grid.append(b);
    }
    box.append(head, grid, el("p", "st-muted", t("monthHint")));
    return box;
  }

  function searchBox(value, placeholder, onInput) {
    const i = el("input", "st-search"); i.type = "search"; i.value = value; i.placeholder = placeholder; i.setAttribute("aria-label", placeholder);
    i.addEventListener("input", () => onInput(i.value));
    return i;
  }

  function drawRequests() {
    const bar = el("div", "st-bar");
    const chips = el("div", "st-chips");
    const inMonth = month < 0 ? rows : rows.filter((r) => monthOf(r) === month);
    ["pending", "confirmed", "rejected", "all"].forEach((f) => {
      const n = inMonth.filter((r) => f === "all" || r.status === f).length;
      const c = el("button", "chip" + (f === filter ? " active" : ""), t(f) + " (" + n + ")"); c.type = "button"; c.setAttribute("aria-pressed", String(f === filter));
      c.addEventListener("click", () => { filter = f; draw(); }); chips.append(c);
    });
    const list = el("div", "st-list");
    const fill = () => {
      list.textContent = "";
      const q = query.trim().toLowerCase();
      const shown = inMonth.filter((r) => (filter === "all" || r.status === filter) && (!q || hay([r.name, r.contact, r.account, r.zone, r.date_key, r.date_text, r.notes, r.portfolio, "#" + r.id]).includes(q)));
      shown.sort((a, b) => sort === "event" ? eventOrder(a) - eventOrder(b) || b.id - a.id : b.id - a.id);
      if (!shown.length) list.append(el("p", "st-muted st-empty", t("none")));
      let at = -2;
      shown.forEach((r) => {
        if (sort === "event" && monthOf(r) !== at) { at = monthOf(r); list.append(el("h3", "st-month-head", at < 0 ? t("noDate") : monthName(at, true) + " 2027")); }
        list.append(requestCard(r));
      });
    };
    const sel = el("select", "st-sort"); sel.setAttribute("aria-label", t("sortEvent"));
    [["event", t("sortEvent")], ["new", t("sortNew")]].forEach(([v, label]) => { const o = el("option", "", label); o.value = v; sel.append(o); });
    sel.value = sort; sel.addEventListener("change", () => { sort = sel.value; fill(); });
    bar.append(chips, searchBox(query, t("search"), (v) => { query = v; fill(); }), sel);
    body.append(bar, list);
    fill();
  }

  function requestCard(r) {
    const card = el("article", "st-card is-" + r.status);
    const top = el("div", "st-card-top");
    top.append(el("span", "st-date", r.date_key ? r.date_key + ", 2027" : r.date_text), el("span", "st-badge is-" + r.status, t(r.status)));
    card.append(top);
    if (r.zone && r.zone !== "—") card.append(el("p", "st-venue", r.zone));
    if (!r.date_key) card.append(el("p", "st-muted", t("noCal")));
    const dl = el("dl");
    const add = (k, v) => { if (!v || v === "—") return; dl.append(el("dt", "", k)); const dd = el("dd"); dd.append(typeof v === "string" ? document.createTextNode(v) : v); dl.append(dd); };
    add(t("customer"), r.name); add(t("contact"), r.contact && r.contact !== "—" ? contactLinks(r.contact) : ""); add(t("account"), r.account); add(t("guests"), r.guests);
    if (r.date_key && r.date_text && r.date_text !== r.date_key && r.date_text !== r.date_key + ", 2027") add(t("askedFor"), r.date_text);
    add(t("experience"), r.experience); add(t("scale"), r.scale); add(t("portfolio"), r.portfolio ? folioNode(r.portfolio) : "");
    add(t("notes"), r.notes);
    add(t("received"), when(r.created_at, true) + " · " + t(r.source === "staff" ? "byStaff" : "byWeb") + " · #" + r.id);
    card.append(dl);
    const acts = el("div", "st-acts");
    const set = (status) => () => act(() => call("POST", "/admin/bookings/" + r.id, { status }));
    if (r.status !== "confirmed") acts.append(btn(t("confirm"), "btn-gold", set("confirmed")));
    if (r.status !== "rejected") acts.append(btn(t("reject"), "btn-line", set("rejected")));
    if (r.status !== "pending") acts.append(btn(t("unconfirm"), "btn-line", set("pending")));
    acts.append(hold(t("holdDelete"), t("deleted"), () => act(() => call("DELETE", "/admin/bookings/" + r.id)), true));
    card.append(acts);
    return card;
  }

  function drawUsers() {
    const bar = el("div", "st-bar");
    const list = el("div", "st-users");
    const fill = () => {
      list.textContent = "";
      const q = userQuery.trim().toLowerCase();
      const shown = users.filter((u) => !q || hay([u.email, u.name, u.company, u.phone, u.country]).includes(q));
      if (!shown.length) list.append(el("p", "st-muted st-empty", t("noUsers")));
      shown.forEach((u) => list.append(userRow(u)));
    };
    bar.append(searchBox(userQuery, t("searchUsers"), (v) => { userQuery = v; fill(); }));
    body.append(bar, el("p", "st-muted st-note", t("adminMeans") + (owner ? "" : " " + t("adminHow"))));
    if (users.some((u) => u.delete_requested_at)) body.append(el("p", "st-muted st-note", t("delMeans")));
    body.append(list);
    fill();
  }

  function userRow(u) {
    const row = el("article", "st-user" + (u.disabled ? " is-off" : "") + (u.delete_requested_at ? " is-asking" : ""));
    const who = u.name || u.email.split("@")[0];
    const av = el("i", "avatar", who.trim().charAt(0).toUpperCase());
    const info = el("div", "st-user-info");
    const line = el("div", "st-user-name"); line.append(el("b", "", who));
    if (u.role === "admin") line.append(el("span", "st-badge is-admin", t("chipAdmin")));
    if (u.id === me) line.append(el("span", "st-badge", t("chipYou")));
    if (u.disabled) line.append(el("span", "st-badge is-rejected", t("chipBlocked")));
    if (u.delete_requested_at) line.append(el("span", "st-badge is-confirmed", t("chipDelete")));
    const contact = el("div", "st-user-contact"); contact.append(contactLinks([u.email, u.phone].filter(Boolean).join(" · ")));
    info.append(line, contact);
    const extra = [u.company, u.country].filter(Boolean).join(" · "); if (extra) info.append(el("div", "st-muted", extra));
    if (u.about) info.append(el("div", "st-muted st-about", u.about));
    const meta = el("div", "st-muted");
    const req = el("button", "link-btn", u.requests + " " + t("requests")); req.type = "button"; req.addEventListener("click", () => { tab = "requests"; filter = "all"; month = -1; query = u.email; draw(); });
    meta.append(req, document.createTextNode(" · " + t("joined") + " " + when(u.created_at)));
    if (u.delete_requested_at) meta.append(document.createTextNode(" · " + t("askedOn") + " " + when(u.delete_requested_at)));
    info.append(meta);
    const acts = el("div", "st-acts");
    const post = (payload) => () => act(() => call("POST", "/admin/users/" + u.id, payload));
    const mine = owner || (u.role !== "admin" && u.id !== me);   // admins leave their own and other admins' accounts to the owner
    if (!mine) { row.append(av, info); return row; }
    if (u.delete_requested_at) {
      acts.append(hold(t("holdApprove"), t("deleted"), post({ delete_request: "approve" }), true));
      acts.append(btn(t("keep"), "btn-line", post({ delete_request: "deny" })));
    }
    if (owner) acts.append(u.role === "admin" ? btn(t("removeAdmin"), "btn-line", post({ role: "" })) : hold(t("holdAdmin"), t("madeAdmin"), post({ role: "admin" })));
    acts.append(btn(t(u.disabled ? "unblock" : "block"), "btn-line" + (u.disabled ? "" : " st-warn"), post({ disabled: !u.disabled })));
    row.append(av, info, acts);
    return row;
  }

  function drawAdd() {
    const f = el("form", "st-add"); f.noValidate = true;
    const field = (label, control, wide) => { const d = el("div", "field" + (wide ? " st-wide" : "")); const l = el("label", "", label); control.id = "stAdd" + (++holdN); l.htmlFor = control.id; d.append(l, control); f.append(d); return control; };
    const date = el("input"); date.type = "date"; date.min = "2027-01-01"; date.max = "2027-12-31"; field(t("date"), date);
    const status = el("select"); [["confirmed", t("stConfirmed")], ["pending", t("stPending")]].forEach(([v, label]) => { const o = el("option", "", label); o.value = v; status.append(o); }); field(t("status"), status);
    const text = (label, max, wide) => { const i = el("input"); i.type = "text"; i.maxLength = max; return field(label, i, wide); };
    const name = text(t("name"), 120), contact = text(t("contactOpt"), 160), venue = text(t("venueOpt"), 120), guests = text(t("guestsOpt"), 40);
    const dl = el("datalist"); dl.id = "stVenues"; VENUES.forEach((v) => { const o = el("option"); o.value = v; dl.append(o); }); venue.setAttribute("list", "stVenues"); f.append(dl);
    const notes = el("textarea"); notes.maxLength = 600; notes.rows = 3; field(t("notesOpt"), notes, true);
    const go = el("button", "btn btn-gold st-wide", t("addBtn")); go.type = "submit";
    f.append(go, el("p", "st-muted st-wide", t("addNote")));
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const m = /^2027-(\d\d)-(\d\d)$/.exec(date.value);
      if (!m) { say(t("needDate")); date.focus(); return; }
      if (name.value.trim().length < 2) { say(t("needName")); name.focus(); return; }
      const key = MON[+m[1] - 1] + " " + (+m[2]);
      go.disabled = true; say("");
      // on a failure the form stays as typed
      try { await call("POST", "/admin/bookings", { date_key: key, date_text: key + ", 2027", name: name.value.trim(), contact: contact.value.trim(), zone: venue.value.trim(), guests: guests.value.trim(), notes: notes.value.trim(), status: status.value }); }
      catch (err) { say(explain(err)); go.disabled = false; return; }
      filter = status.value; tab = "requests"; query = ""; month = -1;
      await act(async () => {}, t("added"));
    });
    body.append(f);
  }

  async function open() {
    if (!dlg) shell();
    if (!dlg.open) dlg.showModal();
    if (location.hash !== "#staff") history.replaceState(null, "", "#staff");
    drawHead(false); body.textContent = ""; body.append(el("p", "st-muted", t("working")));
    // only the owner (password) or an Admin account asks the service; anyone else gets the sign-in box straight away
    await H.ready;
    if (!pwGet() && !(H.account() && H.account().admin)) return signInView();
    try { await load(); say(""); draw(); }
    catch (e) {
      if (e.status === 401 && pwGet()) { pwSet(""); return open(); }
      signInView(e.status === 401 ? "" : explain(e));
    }
  }

  window.HMFStaff = { open, account: () => { if (dlg && dlg.open && dlg.querySelector(".st-sign")) open(); }, redraw: () => { if (dlg && dlg.open) { if (dlg.querySelector(".st-sign")) signInView(); else draw(); } } };
})();
