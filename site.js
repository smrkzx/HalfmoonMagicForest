// Halfmoon Magic Forest — venue rental site: language, zone map, calendar, enquiry builder, offline.
(function () {
  let lang = "en";
  let calFilter = "all";
  let selectedDate = "Jan 15–16, 2027 (Full 2-Day Festival)";
  let selectedZone = "full";

  const CONTACT_EMAIL = "tripical@halfmoonfestival.com";
  const CONTACT_WA = "66969897895";

  const ZONES = {
    cave: {
      img: "the_cave",
      en: {
        name: "The Cave — Intimate Private Zone",
        badge: "20–100 Guests • Neon Magenta Jungle",
        hours: "21:30–Sunrise or Custom Private Hours",
        desc: "Tucked inside Magic Forest for ultra-private parties, VIP after-hours, artist showcases, and boutique brand gatherings.",
        specs: ["Capacity: 20–100 guests", "Private bar & acoustic jungle enclosure", "Seamless add-on to G-Floor or standalone rental", "Full Halfmoon entry & security perimeter"]
      },
      th: {
        name: "The Cave — โซนปาร์ตี้ส่วนตัวสุดเอ็กซ์คลูซีฟ",
        badge: "20–100 ท่าน • พื้นที่ป่าส่วนตัว",
        hours: "21:30–เช้า หรือกำหนดเวลาส่วนตัวได้",
        desc: "พื้นที่ส่วนตัวใจกลาง Magic Forest เหมาะสำหรับไพรเวทปาร์ตี้ วีไอพีอาฟเตอร์ปาร์ตี้ และงานเอ็กซ์คลูซีฟแบรนด์",
        specs: ["รองรับ 20–100 ท่าน", "บาร์ส่วนตัวพร้อมบรรยากาศธรรมชาติรอบด้าน", "เช่าแยกเดี่ยวหรือเช่าร่วมกับ G-Floor ได้", "ระบบทางเข้าและรักษาความปลอดภัยมาตรฐาน Halfmoon"]
      }
    },
    gfloor: {
      img: "gfloor_lasers",
      en: {
        name: "G-Floor — Bamboo Arch Boutique Stage",
        badge: "200–1,000 Guests • Emerald Bamboo Stage",
        hours: "21:30–Sunrise (Official Concept or Private)",
        desc: "Signature illuminated bamboo arch stage engineered for Melodic Techno, Afro House, Deep House showcases, and boutique label nights.",
        specs: ["Capacity: 200–1,000 guests", "Iconic LED-mapped Bamboo Arch & laser rig", "Dedicated DJ booth, bar cluster & chill lounges", "Available on 5 official G-Floor dates or custom dates"]
      },
      th: {
        name: "G-Floor — เวทีซุ้มไม้ไผ่บูทีค",
        badge: "200–1,000 ท่าน • เวทีซุ้มไม้ไผ่",
        hours: "21:30–เช้า (รอบทางการหรือจัดส่วนตัว)",
        desc: "เวทีซุ้มไม้ไผ่ประดับแสงเลเซอร์อันเป็นเอกลักษณ์ ออกแบบมาเพื่อดนตรี House, Melodic, Afro และเลเบลไนท์ระดับบูทีค",
        specs: ["รองรับ 200–1,000 ท่าน", "โครงสร้างซุ้มไม้ไผ่พร้อมระบบไฟและเลเซอร์", "บูธดีเจ บาร์เครื่องดื่ม และโซนพักผ่อนครบครัน", "เปิดให้เช่าทั้งรอบ G-Floor ทางการและวันกำหนดเอง"]
      }
    },
    prime: {
      img: "prime_canopy",
      en: {
        name: "Prime Stage — Concert & EDM Main Stage",
        badge: "1,500–3,500+ Guests • Gold Star Canopy",
        hours: "21:30–Sunrise",
        desc: "Flagship open-air concert arena featuring the iconic white Star Canopy, festival-grade sound/lighting, and elevated VIP A & VIP B decks.",
        specs: ["Iconic white Star Canopy & main festival rig", "Elevated VIP A & VIP B table decks with bottle service", "Dedicated artist backstage, FOH & main bar array", "Supports international DJs, EDM & scaled Psytrance heritage"]
      },
      th: {
        name: "Prime Stage — เวทีคอนเสิร์ตและ EDM หลัก",
        badge: "1,500–3,500+ ท่าน • เวทีหลัก Star Canopy",
        hours: "21:30–เช้า",
        desc: "เวทีหลักกลางป่าพร้อมหลังคา Star Canopy สีขาวอันโด่งดัง ระบบเสียงและแสงระดับเฟสติวัล พร้อมโซน VIP A และ VIP B ยกระดับ",
        specs: ["หลังคา Star Canopy สีขาวและระบบโปรดักชันเต็มรูปแบบ", "โซนโต๊ะ VIP A & VIP B ยกระดับพร้อมบริการครบวงจร", "ห้องพักศิลปิน FOH และบาร์หลักขนาดใหญ่", "รองรับดีเจระดับโลก งานคอนเสิร์ต และ Psytrance ดั้งเดิม"]
      }
    },
    full: {
      img: "night_aerial",
      en: {
        name: "Full Magic Forest Takeover (All 3 Stages)",
        badge: "4,000–5,000 Capacity • Flagship Reference",
        hours: "21:30–Sunrise (Official Halfmoon Night)",
        desc: "Complete command of Prime Stage + G-Floor + The Cave + Food Court + VIP Decks + Full Parking & Entry Complex with built-in global Halfmoon audience.",
        specs: ["Venue Only from 3,000,000 THB (7-Day Window) | +~1M Standard of Halfmoon Prod", "Includes official calendar listing & IG/FB co-promotion", "Shared real-time ticketing & POS dashboards (T+5–7)", "4 Protection Clauses incl. scaled Psytrance heritage"]
      },
      th: {
        name: "เช่าเหมาทั้ง Magic Forest (ครบทั้ง 3 เวที)",
        badge: "4,000–5,000 ท่าน • แฟลกชิปหลัก",
        hours: "21:30–เช้า (คืนเทศกาล Halfmoon ทางการ)",
        desc: "ครอบคลุมทั้ง Prime Stage + G-Floor + The Cave + โซนอาหาร + VIP Decks + ลานจอดรถและระบบทางเข้าทั้งหมด พร้อมฐานผู้ชม Halfmoon",
        specs: ["เช่าทั้งป่าเฉพาะ Venue เริ่มต้น 3,000,000 บาท (รวม 7 วัน) | +~1 ล้าน โปรดักชัน", "รวมลงปฏิทินเว็บไซต์ทางการและโปรโมตร่วมทาง IG/FB", "แดชบอร์ดขายบัตรและ POS แบบเรียลไทม์ (ชำระภายใน T+5–7)", "เงื่อนไขคุ้มครอง 4 ข้อ รวมถึงการคงอัตลักษณ์ Psytrance"]
      }
    },
    beach: {
      img: "beach_club",
      en: {
        name: "Harmony Beach Club — Secondary Daily Beachfront",
        badge: "Open Daily • 3 Sub-Zones • Tropical Ban Tai Bay",
        hours: "08:00–12:00 Wellness | 12:00–00:00 Beach Club",
        desc: "Secondary oceanfront option available EVERY DAY — book standalone or pair as Day 1 before Magic Forest. Finns Beach Club Bali-style sunset parties, wellness, or private events.",
        specs: ["08:00–12:00: Sunrise, yoga, breathwork & longevity events", "12:00–00:00: 3 rentable sub-zones (Pool, Beachfront, Lounge)", "Ideal for sunset DJ parties, weddings & family milestones", "Available 365 days/year independently of jungle dates"]
      },
      th: {
        name: "Harmony Beach Club — ทางเลือกเสริมริมหาดเปิดทุกวัน",
        badge: "เปิดให้เช่าทุกวัน • 3 โซนย่อย • อ่าวบ้านใต้",
        hours: "08:00–12:00 เวลเนส | 12:00–00:00 บีชคลับ",
        desc: "ทางเลือกเสริมริมทะเลเปิดให้เช่าทุกวัน จองเดี่ยวหรือจับคู่เป็น Day 1 ก่อนเข้าป่าได้ เหมาะสำหรับปาร์ตี้ริมหาดสไตล์ Finns Bali เวลเนส และงานครอบครัว",
        specs: ["08:00–12:00: กิจกรรมรับแสงอาทิตย์ โยคะ และ Longevity", "12:00–00:00: เช่าได้ 3 โซนย่อย (สระว่ายน้ำ ริมหาด เลานจ์)", "เหมาะกับปาร์ตี้ดีเจยามเย็น งานแต่งงาน และงานสังสรรค์ส่วนตัว", "เปิดให้เช่าได้ทุกวันตลอดปี แยกจากรอบป่าได้อิสระ"]
      }
    }
  };

  const DATES_2027 = [
    ["Jan 3–4", "full"], ["Jan 15–16", "full"], ["Jan 30–31", "full"],
    ["Feb 13–14", "full"], ["Feb 28–Mar 1", "full"], ["Mar 14–15", "full"],
    ["Mar 29–30", "full"], ["Apr 11–12", "full"], ["Apr 28–29", "full"],
    ["May 13", "gfloor"], ["May 27", "gfloor"], ["Jun 12", "gfloor"],
    ["Jun 27", "gfloor"], ["Jul 11–12", "full"], ["Jul 25–26", "full"],
    ["Aug 9–10", "full"], ["Aug 24–25", "full"], ["Sep 8–9", "full"],
    ["Sep 22–23", "full"], ["Oct 5–6", "full"], ["Oct 23", "gfloor"],
    ["Nov 6", "beach"], ["Nov 21", "beach"], ["Dec 5–6", "full"],
    ["Dec 20–21", "full"], ["Custom 2027 Date", "custom"], ["Daily Beach Club", "custom"]
  ];

  const TYPE_LABELS = {
    full: { en: "Full 2-Day Festival", th: "เฟสติวัลเต็ม 2 วัน" },
    gfloor: { en: "G-Floor Concept", th: "G-Floor คอนเซปต์" },
    beach: { en: "Beach Club Special", th: "บีชคลับสเปเชียล" },
    custom: { en: "Custom / Daily", th: "กำหนดเอง / รายวัน" }
  };

  // English and Thai are written into the page. Other languages load from lang/<code>.json.
  const LANGS = ["en", "th", "zh", "hi", "es", "fr", "ar", "pt", "ru", "de", "ja", "ko", "it", "id", "he"];
  const RTL = ["he", "ar"];
  const WIDE = ["he", "ar", "zh", "ja", "ko", "hi"];          // scripts where tight letter-spacing and all-caps styling do not apply
  const LONG = ["ru", "de", "es", "fr", "pt", "it", "id"];    // languages that run longer than English
  const packs = {};
  let pack = null;      // the loaded translation in use, or null for English / Thai
  let english = null;   // the page's original English text, kept so we can switch back
  const base = () => (lang === "th" ? "th" : "en");   // language of the enquiry draft and form values

  async function setLang(newLang, remember) {
    let next = LANGS.includes(newLang) ? newLang : "en";
    if (next !== "en" && next !== "th" && !packs[next]) {
      try { const r = await fetch("lang/" + next + ".json"); if (!r.ok) throw 0; packs[next] = await r.json(); }
      catch (e) { next = "en"; }
    }
    lang = next;
    pack = packs[lang] || null;
    const spans = document.querySelectorAll(".t-en[data-i]");
    if (!english) { english = {}; spans.forEach((el) => { if (!(el.dataset.i in english)) english[el.dataset.i] = el.innerHTML; }); }
    spans.forEach((el) => { const i = +el.dataset.i; el.innerHTML = (pack && pack.html[i]) || english[i]; });
    document.body.dataset.lang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = RTL.includes(lang) ? "rtl" : "ltr";
    document.body.classList.toggle("wide", WIDE.includes(lang));
    document.body.classList.toggle("long", LONG.includes(lang));
    document.getElementById("langSelect").value = lang;
    document.getElementById("draftNote").textContent = pack ? pack.misc.emailNote : "";
    if (remember) { try { localStorage.setItem("lang", lang); } catch (e) {} }
    renderZone(selectedZone);
    renderCalendar();
    updateEmailPreview();
  }

  const typeLabel = (type) => (pack ? pack.types[type] : TYPE_LABELS[type][lang]);
  // "Jan 3–4" / "Feb 28–Mar 1" shown in the reader's language; the English form stays the value sent in the enquiry
  function showDate(dt) {
    if (!pack) return dt;
    if (dt === "Custom 2027 Date") return pack.misc.customDate;
    if (dt === "Daily Beach Club") return pack.misc.dailyBeach;
    const EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const dot = lang === "de" ? "." : "";
    const one = (p) => { const m = p.match(/^([A-Z][a-z]{2}) (\d+)$/); return m ? { d: m[2] + dot, mon: pack.months[EN.indexOf(m[1])] } : { d: p + dot }; };
    const [a, b] = dt.split("–").map(one);
    if (lang === "zh" || lang === "ja" || lang === "ko") {   // month first: 1月3–4日
      const day = lang === "ko" ? "일" : "日", sp = lang === "ko" ? " " : "";
      if (!b) return a.mon + sp + a.d + day;
      return b.mon ? a.mon + sp + a.d + day + "–" + b.mon + sp + b.d + day : a.mon + sp + a.d + "–" + b.d + day;
    }
    if (!b) return a.d + " " + a.mon;
    return b.mon ? a.d + " " + a.mon + "–" + b.d + " " + b.mon : a.d + "–" + b.d + " " + a.mon;
  }

  function renderZone(key) {
    selectedZone = key;
    const z = ZONES[key];
    if (!z) return;
    const data = pack ? pack.zones[key] : z[lang];
    document.querySelectorAll(".zone-tab").forEach((t) => t.classList.toggle("active", t.dataset.zone === key));
    document.querySelectorAll(".map-node").forEach((n) => n.classList.toggle("active", n.dataset.zone === key));
    const imgEl = document.getElementById("zoneImg");
    if (imgEl) imgEl.src = "img/" + z.img + ".jpg";
    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setText("zoneName", data.name);
    setText("zoneBadge", data.badge);
    setText("zoneHours", data.hours);
    setText("zoneDesc", data.desc);
    const ul = document.getElementById("zoneSpecs");
    if (ul) ul.innerHTML = data.specs.map((s) => `<li>${s}</li>`).join("");
  }

  // ---- Booking status -------------------------------------------------------
  // Every day of 2027 can be rented. To mark a date as taken, add it here.
  // Halfmoon dates use the same text as in DATES_2027; any other day is written like "Mar 5":
  //   "Jan 15–16": "confirmed"   → red    (confirmed booking)
  //   "Feb 13–14": "pending"     → yellow (booked, not yet confirmed)
  //   "Mar 5": "confirmed"
  // Days not listed are shown green (available).
  const BOOKINGS = {
  };

  const CAL_TEXT = {
    en: { available: "Available", pending: "Booked · unconfirmed", confirmed: "Confirmed booking", day1: "Day 1 · Halfmoon on the Beach", day2: "Day 2 · Magic Forest" },
    th: { available: "ว่าง", pending: "จองแล้ว · รอยืนยัน", confirmed: "ยืนยันการจองแล้ว", day1: "วันที่ 1 · Halfmoon on the Beach", day2: "วันที่ 2 · Magic Forest" }
  };
  const calText = (k) => (pack && pack.misc.cal && pack.misc.cal[k]) || CAL_TEXT[base()][k];
  const EN_MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const MDAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];   // 2027
  const HOURS = {
    full: [["14:30–00:00", "day1", "d1"], ["21:30–Sunrise", "day2", "d2"]],
    gfloor: [["21:30–Sunrise", "G-Floor + The Cave", "gfloor"]],
    beach: [["08:00–00:00", "Harmony Beach Club", "beach"]],
    custom: [["08:00–00:00", "Harmony Beach Club", "beach"], ["21:30–Sunrise", "Magic Forest", "d2"]]
  };
  const statusOf = (dt) => BOOKINGS[dt] || "available";
  // every calendar day that belongs to an official date: "month-day" → { dt, type, part }
  const DAYMAP = {};
  const EVENTS = DATES_2027.filter(([, t]) => t !== "custom").map(([dt, type]) => {
    const [l, r] = dt.split("–");
    const lm = l.match(/^([A-Z][a-z]{2}) (\d+)$/);
    const days = [[EN_MON.indexOf(lm[1]), +lm[2]]];
    if (r) { const rm = r.match(/^([A-Z][a-z]{2}) (\d+)$/); days.push(rm ? [EN_MON.indexOf(rm[1]), +rm[2]] : [days[0][0], +r]); }
    days.forEach(([m, d], i) => { DAYMAP[m + "-" + d] = { dt, type, part: type === "full" ? i + 1 : 0 }; });
    return { dt, type, month: days[0][0] };
  });
  let selectedKey = "Jan 15–16";
  let viewMonth = 0;
  const dotClass = (type, part) => (type === "full" ? "d" + part : type);

  function pickDate(dt, type) {
    selectedKey = dt;
    selectedDate = dt + ", 2027 (" + TYPE_LABELS[type][base()] + ")";
    const dateInput = document.getElementById("inqDate");
    if (dateInput) dateInput.value = selectedDate;
    const badge = document.getElementById("calSelectedLabel");
    if (badge) badge.textContent = selectedDate;
    renderCalendar();
    updateEmailPreview();
  }

  function renderCalendar() {
    const grid = document.getElementById("calGrid");
    const side = document.getElementById("calSide");
    if (!grid || !side) return;
    const fmt = (opts) => new Intl.DateTimeFormat(lang, Object.assign({ timeZone: "UTC" }, opts));
    let monLong, monShort, wk;
    try { monLong = fmt({ month: "long" }); monShort = fmt({ month: "short" }); wk = fmt({ weekday: "short" }); }
    catch (e) { const en = (o) => new Intl.DateTimeFormat("en", Object.assign({ timeZone: "UTC" }, o)); monLong = en({ month: "long" }); monShort = en({ month: "short" }); wk = en({ weekday: "short" }); }
    const utc = (m, d) => new Date(Date.UTC(2027, m, d));
    const shown = (type) => calFilter === "all" || calFilter === type;

    // month strip: one button per month, with a dot for each official date in it
    const strip = EN_MON.map((_, m) => {
      const dots = EVENTS.filter((e) => e.month === m).map((e) => '<i class="st-' + statusOf(e.dt) + (shown(e.type) ? "" : " off") + '"></i>').join("");
      return '<button type="button" class="cal-mon' + (m === viewMonth ? " active" : "") + '" data-month="' + m + '"><span>' + monShort.format(utc(m, 1)) + '</span><span class="cal-mon-dots">' + dots + "</span></button>";
    }).join("");

    const heads = [4, 5, 6, 7, 8, 9, 10].map((d) => "<span>" + wk.format(utc(0, d)) + "</span>").join("");   // 4 Jan 2027 is a Monday
    const lead = (utc(viewMonth, 1).getUTCDay() + 6) % 7;
    let cells = "";
    for (let i = 0; i < lead; i++) cells += '<span class="cal-day blank"></span>';
    for (let d = 1; d <= MDAYS[viewMonth]; d++) {
      const ev = DAYMAP[viewMonth + "-" + d];
      if (ev) {
        const st = statusOf(ev.dt);
        const label = d + " " + monLong.format(utc(viewMonth, d)) + " — " + (ev.part ? calText("day" + ev.part) : typeLabel(ev.type)) + " — " + calText(st);
        cells += '<button type="button" class="cal-day ev st-' + st + (ev.dt === selectedKey ? " selected" : "") + (shown(ev.type) ? "" : " dim") + '" data-date="' + ev.dt + '" data-type="' + ev.type + '" aria-label="' + label + '" title="' + label + '"><span class="n">' + d + '</span><i class="moon ' + dotClass(ev.type, ev.part) + '"></i></button>';
      } else {
        const dt = EN_MON[viewMonth] + " " + d;
        const ost = statusOf(dt), olabel = d + " " + monLong.format(utc(viewMonth, d)) + " — " + calText(ost);
        cells += '<button type="button" title="' + olabel + '" aria-label="' + olabel + '" class="cal-day open st-' + ost + (dt === selectedKey ? " selected" : "") + '" data-date="' + dt + '" data-type="custom"><span class="n">' + d + "</span></button>";
      }
    }
    grid.innerHTML =
      '<div class="cal-months">' + strip + "</div>" +
      '<div class="cal-head"><h3><b>' + monLong.format(utc(viewMonth, 1)) + '</b> 2027</h3><div class="cal-nav">' +
      '<button type="button" id="calPrev" aria-label="Previous month"' + (viewMonth === 0 ? " disabled" : "") + '>&#8249;</button>' +
      '<button type="button" id="calNext" aria-label="Next month"' + (viewMonth === 11 ? " disabled" : "") + ">&#8250;</button></div></div>" +
      '<div class="cal-week">' + heads + "</div>" +
      '<div class="cal-days">' + cells + "</div>";

    // side panel: the selected date, then the key
    const selEv = EVENTS.find((e) => e.dt === selectedKey);
    const type = selEv ? selEv.type : "custom";
    const st = /\d$/.test(selectedKey) ? statusOf(selectedKey) : "";
    const rows = HOURS[type].map(([h, what, dot]) => '<li><span class="h">' + h + '</span><i class="moon ' + dot + '"></i><span>' + (what === "day1" || what === "day2" ? calText(what) : what) + "</span></li>").join("");
    const count = (s) => { let n = 0; MDAYS.forEach((len, m) => { for (let d = 1; d <= len; d++) { const ev = DAYMAP[m + "-" + d]; if (statusOf(ev ? ev.dt : EN_MON[m] + " " + d) === s) n++; } }); return n; };   // days of the year
    side.innerHTML =
      '<div class="cal-card-glass"><div class="cal-sel-top"><span class="cal-moon" aria-hidden="true"></span><div><div class="cal-sel-date">' + showDate(selectedKey) + (/\d/.test(selectedKey.slice(-1)) ? ", 2027" : "") + '</div><div class="cal-sel-type">' + typeLabel(type) + "</div></div></div>" +
      (st ? '<div class="cal-status st-' + st + '"><i></i>' + calText(st) + "</div>" : "") +
      '<ul class="cal-rows">' + rows + "</ul></div>" +
      '<div class="cal-card-glass"><ul class="cal-key">' +
      ["available", "pending", "confirmed"].map((s) => '<li><i class="sw st-' + s + '"></i><span>' + calText(s) + "</span><b>" + count(s) + "</b></li>").join("") +
      '</ul><ul class="cal-key dots">' +
      '<li><i class="moon d1"></i><span>' + calText("day1") + "</span></li>" +
      '<li><i class="moon d2"></i><span>' + calText("day2") + "</span></li>" +
      '<li><i class="moon gfloor"></i><span>' + typeLabel("gfloor") + "</span></li>" +
      '<li><i class="moon beach"></i><span>' + typeLabel("beach") + "</span></li></ul></div>" +
      '<div class="cal-extra">' + ["Custom 2027 Date", "Daily Beach Club"].map((dt) => '<button type="button" class="chip' + (dt === selectedKey ? " active" : "") + '" data-date="' + dt + '" data-type="custom">' + showDate(dt) + "</button>").join("") + "</div>";

    document.querySelectorAll("#calGrid [data-date], #calSide [data-date]").forEach((btn) => btn.addEventListener("click", () => pickDate(btn.dataset.date, btn.dataset.type)));
    grid.querySelectorAll(".cal-mon").forEach((btn) => btn.addEventListener("click", () => { viewMonth = +btn.dataset.month; renderCalendar(); }));
    document.getElementById("calPrev").addEventListener("click", () => { viewMonth = Math.max(0, viewMonth - 1); renderCalendar(); });
    document.getElementById("calNext").addEventListener("click", () => { viewMonth = Math.min(11, viewMonth + 1); renderCalendar(); });
  }

  // big tap buttons that stand in for a dropdown or text box
  function syncPicks() {
    document.querySelectorAll(".pick[data-for]").forEach((b) => {
      const on = document.getElementById(b.dataset.for).value === b.dataset.value;
      b.classList.toggle("active", on);
      b.setAttribute("aria-checked", on);
    });
  }

  function updateEmailPreview() {
    syncPicks();
    const val = (id) => (document.getElementById(id) ? document.getElementById(id).value : "");
    const name = val("inqName") || (lang !== "th" ? "[Your Name / Company]" : "[ชื่อ / บริษัทของคุณ]");
    const dt = val("inqDate") || selectedDate;
    const zone = val("inqZone");
    const hours = val("inqHours");
    const guests = val("inqGuests") || (lang !== "th" ? "TBD" : "รอประเมิน");
    const model = val("inqModel");
    const mgmt = val("inqMgmt");
    const notes = val("inqNotes").trim();
    const qs = Array.from(document.querySelectorAll(".qa-check:checked")).map((c) => `- ${c.dataset[base()]}`);

    const subject = lang !== "th"
      ? `Halfmoon 2027 Venue Rental Inquiry — ${zone} | ${dt}`
      : `สอบถามการเช่าสถานที่ Halfmoon 2027 — ${zone} | ${dt}`;

    const body = lang !== "th"
      ? `Dear Mr. Pi Pattanasiri (Jao aka Tripical),\n\nWe would like to inquire about renting your venue in Koh Phangan for 2027:\n\n• Promoter / Brand: ${name}\n• Preferred Date(s): ${dt}\n• Stage / Zone Scale: ${zone}\n• Operating Hours: ${hours}\n• Expected Attendance: ${guests}\n• Preferred Business Model: ${model}\n• Management Plan: ${mgmt}\n${qs.length ? `\nQuestions & Information Requested:\n${qs.join("\n")}\n` : ""}${notes ? `\nAdditional Notes:\n${notes}\n` : ""}\nPlease share availability, tailored pricing based on our scale and management plan, and next steps for a call or site visit.\n\nBest regards,\n${name}`
      : `เรียน คุณพี พัฒนศิริ (นาย พี พัฒนศิริ — Jao aka Tripical),\n\nทางเรามีความประสงค์สอบถามรายละเอียดการเช่าสถานที่บนเกาะพะงัน ประจำปี 2027 ดังนี้:\n\n• ผู้จัดงาน / แบรนด์: ${name}\n• วันที่ต้องการจัดงาน: ${dt}\n• โซน / ขนาดเวที: ${zone}\n• ช่วงเวลาจัดงาน: ${hours}\n• จำนวนผู้เข้าร่วมโดยประมาณ: ${guests}\n• โมเดลธุรกิจที่สนใจ: ${model}\n• แผนการบริหารจัดการ: ${mgmt}\n${qs.length ? `\nหัวข้อที่ต้องการสอบถามเพิ่มเติม:\n${qs.join("\n")}\n` : ""}${notes ? `\nรายละเอียดเพิ่มเติม:\n${notes}\n` : ""}\nรบกวนแจ้งตารางวันว่าง ข้อเสนอราคาตามขนาดงานและแผนการบริหารจัดการ รวมถึงขั้นตอนการนัดพูดคุยหรือเข้าชมสถานที่\n\nขอแสดงความนับถือ,\n${name}`;

    const preview = document.getElementById("emailPreview");
    if (preview) {
      const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      preview.dataset.text = `To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${body}`;
      preview.innerHTML = '<div class="mail-head"><div><span>To</span><b>' + esc(CONTACT_EMAIL) + '</b></div><div><span>Subject</span><b>' + esc(subject) + '</b></div></div><div class="mail-body">' + esc(body) + "</div>";
    }
    const mailto = document.getElementById("mailtoBtn");
    if (mailto) mailto.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const waBtn = document.getElementById("whatsappBtn");
    if (waBtn) {
      const waText = `${subject}\n\n${body}`;
      waBtn.href = `https://wa.me/${CONTACT_WA}?text=${encodeURIComponent(waText)}`;
    }
  }

  function init() {
    document.getElementById("langSelect").addEventListener("change", (e) => setLang(e.target.value, true));

    // Small-screen menu
    const nav = document.getElementById("nav");
    const menuBtn = document.getElementById("menuBtn");
    const closeMenu = () => { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); };
    menuBtn.addEventListener("click", () => menuBtn.setAttribute("aria-expanded", String(nav.classList.toggle("open"))));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) closeMenu(); });

    // Highlight the section being read: whichever one crosses the middle of the screen
    if ("IntersectionObserver" in window) {
      const links = Array.from(nav.querySelectorAll("a"));
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const key = en.target.dataset.nav;
          links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + key));
        });
      }, { rootMargin: "-45% 0px -45% 0px" });
      document.querySelectorAll("section").forEach((s) => obs.observe(s));
    }

    document.querySelectorAll(".zone-tab, .map-node").forEach((el) => el.addEventListener("click", () => renderZone(el.dataset.zone)));
    document.getElementById("selectZoneForInquiry").addEventListener("click", () => {
      document.getElementById("inqZone").value = ZONES[selectedZone].en.name;
      updateEmailPreview();
      document.getElementById("enquire").scrollIntoView();
    });

    document.querySelectorAll(".pick[data-for]").forEach((b) => b.addEventListener("click", () => {
      document.getElementById(b.dataset.for).value = b.dataset.value;
      updateEmailPreview();
    }));

    document.querySelectorAll(".cal-filter").forEach((btn) => btn.addEventListener("click", () => {
      calFilter = btn.dataset.filter;
      document.querySelectorAll(".cal-filter").forEach((b) => b.classList.toggle("active", b === btn));
      const first = EVENTS.find((e) => e.type === calFilter);
      if (first && !EVENTS.some((e) => e.type === calFilter && e.month === viewMonth)) viewMonth = first.month;
      renderCalendar();
    }));

    // Hovering a photo shows a small site map with a ping where the photo was taken
    (function () {
      // photo file → [zone box, ping x, ping y, label] on the 760 × 440 site plan
      const SPOTS = {
        gfloor_lasers: ["gfloor", 425, 266, "G-Floor · Bamboo Arch"],
        gfloor_bamboo: ["gfloor", 425, 266, "G-Floor · Bamboo Garden"],
        the_cave: ["cave", 425, 116, "The Cave"],
        prime_canopy: ["prime", 632, 170, "Prime Stage · Star Canopy"],
        prime_vip: ["prime", 632, 262, "Prime Stage · VIP A & B"],
        night_aerial: ["forest", 380, 196, "Halfmoon Magic Forest"],
        drone_wide: ["forest", 380, 196, "Halfmoon Magic Forest"],
        drone_center: ["gfloor", 425, 186, "Central Stages & Bars"],
        drone_parking: ["parking", 84, 116, "Parking & Entry"],
        security: ["entry", 247, 116, "Entry & Security"],
        beach_club: ["beach", 380, 388, "Harmony Beach Club"],
        beach_pool_night: ["beach", 250, 388, "Harmony Beach Club · Pool"],
        beach_day_party: ["beach", 380, 388, "Harmony Beach Club · Beachfront"],
        beach_dj_live: ["beach", 470, 388, "Harmony Beach Club · DJ Booth"],
        beach_fire_show: ["beach", 560, 388, "Harmony Beach Club · Beachfront"],
        beach_drone_map: ["beach", 380, 388, "Harmony Beach Club · Ban Tai Bay"]
      };
      const box = (id, x, y, w, h, t, fs) => '<g data-box="' + id + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/><text x="' + (x + w / 2) + '" y="' + (y + h / 2 + fs * 0.36) + '" font-size="' + fs + '">' + t + "</text></g>";
      const pop = document.createElement("div");
      pop.className = "spot-pop";
      pop.setAttribute("aria-hidden", "true");
      pop.innerHTML = '<div class="spot-title"><i></i><b></b></div><svg viewBox="0 0 760 440" xmlns="http://www.w3.org/2000/svg">' +
        '<rect class="spot-forest" data-box="forest" x="10" y="42" width="740" height="304" rx="18"/>' +
        '<text class="spot-cap" x="24" y="30">HALFMOON MAGIC FOREST</text>' +
        box("parking", 24, 56, 120, 120, "PARKING", 22) + box("entry", 172, 56, 150, 120, "ENTRY", 24) +
        box("cave", 350, 56, 150, 120, "THE CAVE", 24) + box("gfloor", 350, 196, 150, 140, "G-FLOOR", 25) +
        box("prime", 528, 56, 208, 280, "PRIME STAGE", 26) + box("open", 24, 196, 298, 140, "JUNGLE GROUNDS", 22) +
        box("beach", 24, 362, 712, 62, "HARMONY BEACH CLUB · BAN TAI BAY", 22) +
        '<g class="spot-pin"><circle class="ring" r="26"/><circle class="ring r2" r="26"/><circle class="core" r="11"/></g></svg>';
      document.body.appendChild(pop);
      const pin = pop.querySelector(".spot-pin"), title = pop.querySelector(".spot-title b");
      const canHover = window.matchMedia("(hover: hover)").matches;
      let current = null;
      const place = (x, y) => {
        const w = pop.offsetWidth, h = pop.offsetHeight, pad = 12;
        let left = x + 22, top = y + 22;
        if (left + w + pad > innerWidth) left = x - w - 22;
        if (top + h + pad > innerHeight) top = y - h - 22;
        pop.style.left = Math.max(pad, left) + "px";
        pop.style.top = Math.max(pad, top) + "px";
      };
      const show = (frame, x, y) => {
        const img = frame.querySelector("img.photo");
        const key = img && (img.getAttribute("src") || "").replace(/^.*\//, "").replace(/\.jpg.*$/, "");
        const s = SPOTS[key];
        if (!s) return hide();
        if (current !== frame) {
          current = frame;
          pop.querySelectorAll("[data-box]").forEach((g) => g.classList.toggle("on", g.dataset.box === s[0]));
          pin.setAttribute("transform", "translate(" + s[1] + " " + s[2] + ")");
          title.textContent = s[3];
          pop.classList.add("show");
        }
        place(x, y);
      };
      const hide = () => { current = null; pop.classList.remove("show"); };
      document.querySelectorAll(".frame").forEach((frame) => {
        if (canHover) {
          frame.addEventListener("mousemove", (e) => show(frame, e.clientX, e.clientY));
          frame.addEventListener("mouseleave", hide);
        }
        frame.addEventListener("focus", () => { if (frame.matches(":focus-visible")) { const r = frame.getBoundingClientRect(); show(frame, r.left + r.width / 2, r.top + r.height / 2); } });
        frame.addEventListener("blur", hide);
        frame.addEventListener("click", hide);
      });
      window.addEventListener("scroll", hide, { passive: true });
    })();

    // Photos: blurred backdrop behind each framed photo, and click to view it full size
    const setBackdrop = (img) => { const f = img.closest(".frame"); if (f) f.style.setProperty("--bg", 'url("' + img.getAttribute("src") + '")');
      // the zone photo changes shape with the zone: fit the frame to it (no narrower than 3:4)
      if (f && img.id === "zoneImg" && img.naturalWidth) f.style.aspectRatio = String(Math.max(img.naturalWidth / img.naturalHeight, 0.75));
    };
    document.querySelectorAll(".frame img").forEach(setBackdrop);
    document.addEventListener("load", (e) => { if (e.target.matches && e.target.matches(".frame img")) setBackdrop(e.target); }, true);

    const lb = document.getElementById("lightbox");
    const frames = [...document.querySelectorAll(".frame")];
    let lbIndex = 0, lbFrom = null;
    const lbShow = (i) => {
      lbIndex = (i + frames.length) % frames.length;
      const f = frames[lbIndex], img = f.querySelector("img"), cap = f.parentElement.querySelector("figcaption");
      document.getElementById("lbImg").src = img.getAttribute("src");
      document.getElementById("lbImg").alt = img.alt;
      document.getElementById("lbCap").textContent = cap ? cap.innerText.trim() : img.alt;
      document.getElementById("lbCount").textContent = (lbIndex + 1) + " / " + frames.length;
    };
    const lbClose = () => { lb.classList.remove("open"); if (lbFrom) lbFrom.focus({ preventScroll: true }); lbFrom = null; };
    frames.forEach((f, i) => {
      const open = () => { lbFrom = f; lbShow(i); lb.classList.add("open"); document.getElementById("lbClose").focus(); };
      f.addEventListener("click", open);
      f.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
    document.getElementById("lbClose").addEventListener("click", lbClose);
    document.getElementById("lbPrev").addEventListener("click", () => lbShow(lbIndex - 1));
    document.getElementById("lbNext").addEventListener("click", () => lbShow(lbIndex + 1));
    lb.addEventListener("click", (e) => { if (e.target === lb) lbClose(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") lbClose();
      if (e.key === "ArrowLeft") lbShow(lbIndex - 1);
      if (e.key === "ArrowRight") lbShow(lbIndex + 1);
    });

    const poster = document.getElementById("posterModal");
    document.getElementById("openPosterBtn").addEventListener("click", () => poster.classList.add("open"));
    document.getElementById("closePosterBtn").addEventListener("click", () => poster.classList.remove("open"));
    poster.addEventListener("click", (e) => { if (e.target === poster) poster.classList.remove("open"); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") { poster.classList.remove("open"); closeMenu(); } });

    ["inqName", "inqDate", "inqZone", "inqHours", "inqGuests", "inqModel", "inqMgmt", "inqNotes"].forEach((id) => {
      document.getElementById(id).addEventListener("input", updateEmailPreview);
      document.getElementById(id).addEventListener("change", updateEmailPreview);
    });
    document.querySelectorAll(".qa-check").forEach((c) => c.addEventListener("change", updateEmailPreview));
    const copyBtn = document.getElementById("copyEmailBtn");
    copyBtn.addEventListener("click", () => {
      navigator.clipboard?.writeText(document.getElementById("emailPreview").dataset.text || "");
      const orig = copyBtn.innerHTML;
      copyBtn.textContent = pack ? pack.misc.copied : lang === "en" ? "Copied" : "คัดลอกแล้ว";
      setTimeout(() => { copyBtn.innerHTML = orig; }, 1600);
    });

    // Background light rays: forest green beams with gold dust; fewer particles on small screens
    const raysEl = document.getElementById("raysBg");
    if (raysEl && window.ParticleRays) {
      window.ParticleRays(raysEl, { color: "#104911", particleColor: "#ffd449", angle: 0, spread: 1, sparkle: 1, rippleStrength: 1, intro: true,
        particleCount: window.innerWidth < 700 ? 7000 : 16500 });
    }

    // Printing shows every answer, not just the open one
    document.getElementById("printBtn").addEventListener("click", () => window.print());
    window.addEventListener("beforeprint", () => document.querySelectorAll(".faq details").forEach((d) => { d.open = true; }));

    // Offline reading: the service worker saves the whole site on the first visit
    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
      const chip = document.getElementById("offlineChip");
      navigator.serviceWorker.addEventListener("message", (e) => {
        if (e.data === "offline-ready") chip.classList.add("ready");
      });
      navigator.serviceWorker.register("sw.js")
        .then(() => navigator.serviceWorker.ready)
        .then((reg) => reg.active && reg.active.postMessage("status"))
        .catch(() => {});
    }

    let saved = null;
    try { saved = localStorage.getItem("lang"); } catch (e) {}
    // First visit: use the browser's language if we have it ("iw" is the old code for Hebrew)
    const wanted = (navigator.languages || [navigator.language || "en"]).map((l) => l.toLowerCase().slice(0, 2).replace("iw", "he"));
    setLang(saved || wanted.find((l) => LANGS.includes(l)) || "en");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
