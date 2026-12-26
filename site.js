// Halfmoon Magic Forest — venue rental site: language, zone map, calendar, enquiry builder, offline.
(function () {
  let lang = "en";
  // Harmony Beach Club map: the owner's aerial photo (768 x 1364) with the two rentable areas, traced from the owner's marked copy of it.
  // Each area: key, name, section it opens, outline, and where its name tag sits (x, y, width).
  const BEACH_AREAS = [
    ["sunrise", "Sunrise Deck", "#sunrise-deck", "M515 777 C518 794 523 816 515 831 C507 845 486 858 465 864 C444 870 410 866 389 867 C369 868 356 868 343 868 C330 869 321 869 312 870 C302 871 295 872 287 872 C279 873 271 873 264 873 C257 873 250 873 242 873 C235 873 228 873 220 873 C212 873 205 873 195 873 C186 874 178 873 164 875 C150 877 132 883 110 886 C88 889 50 897 32 891 C14 886 8 867 3 852 C-1 837 4 817 4 800 C4 783 3 768 3 751 C4 735 0 717 5 702 C10 687 19 672 31 662 C44 651 64 645 79 639 C94 633 108 628 121 624 C134 621 147 618 159 616 C171 614 183 613 194 613 C205 612 215 612 225 613 C235 614 245 615 255 617 C265 618 274 619 284 621 C293 623 302 625 312 628 C322 631 331 633 342 637 C353 640 364 643 377 647 C389 651 403 656 417 663 C430 670 447 677 460 688 C473 699 487 712 496 727 C505 742 511 759 515 777Z", 258, 700, 344],
    ["green", "Green Room", "#green-room", "M767 816 C767 826 767 835 767 845 C767 855 767 866 767 877 C767 889 767 901 767 917 C767 932 767 947 767 970 C767 992 772 1029 765 1051 C759 1072 744 1092 727 1100 C711 1108 685 1101 666 1097 C646 1093 627 1085 610 1076 C593 1068 578 1057 563 1048 C549 1038 535 1028 524 1017 C513 1006 499 999 496 981 C493 964 504 933 509 914 C513 895 519 881 522 870 C525 858 524 852 524 844 C524 837 524 830 524 823 C524 817 524 810 524 804 C524 797 524 791 524 784 C524 777 524 770 523 762 C523 753 523 745 522 733 C521 722 518 708 518 692 C517 675 516 655 520 634 C523 614 528 588 539 571 C549 555 566 544 582 534 C599 525 619 517 637 514 C656 512 677 516 695 520 C714 524 737 523 749 538 C760 553 764 585 767 608 C770 631 767 658 767 677 C767 696 767 708 767 722 C767 735 767 746 767 757 C767 768 767 777 767 787 C767 797 767 806 767 816Z", 618, 610, 292]
  ];
  // links: true on the zone map (pressing an area opens its section); false in the enquiry form, where it only shows the chosen area
  function beachMapSvg(links) {
    const one = (a) => {
      const body = '<path class="bm-area" d="' + a[3] + '"/><g class="bm-tag" transform="translate(' + a[4] + " " + a[5] + ')"><rect x="' + (-a[6] / 2) + '" y="-32" width="' + a[6] + '" height="64" rx="32"/><text y="1">' + a[1] + "</text></g>";
      return links ? '<a class="bm-' + a[0] + '" href="' + a[2] + '" aria-label="' + a[1] + '">' + body + "</a>" : '<g class="bm-' + a[0] + '" data-area="' + a[0] + '">' + body + "</g>";
    };
    return '<svg class="bm-svg" viewBox="0 0 768 1364" xmlns="http://www.w3.org/2000/svg"><image href="img/beach_aerial_map.jpg" x="0" y="0" width="768" height="1364"/>' + BEACH_AREAS.map(one).join("") + "</svg>";
  }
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
        badge: "20–100 Guests • Neon Magenta Magic Forest",
        hours: "21:30–Sunrise or Custom Private Hours",
        desc: "Tucked inside Magic Forest for ultra-private parties, VIP after-hours, artist showcases, and boutique brand gatherings.",
        specs: ["Capacity: 20–100 guests", "Private bar & acoustic Magic Forest enclosure", "Seamless add-on to G-Floor or standalone rental", "Full Halfmoon entry & security perimeter"]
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
      img: "forest_aerial_day",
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
      img: "beach_performers",
      en: {
        name: "Harmony Beach Club — Secondary Daily Beachfront",
        badge: "Open Daily • 3 Sub-Zones • Tropical Ban Tai Bay",
        hours: "08:00–12:00 Wellness | 12:00–00:00 Beach Club",
        desc: "Secondary oceanfront option available EVERY DAY — book standalone or pair as Day 1 before Magic Forest. Finns Beach Club Bali-style sunset parties, wellness, or private events.",
        specs: ["08:00–12:00: Sunrise, yoga, breathwork & longevity events", "12:00–00:00: 3 rentable sub-zones (Pool, Beachfront, Lounge)", "Ideal for sunset DJ parties, weddings & family milestones", "Available 365 days/year independently of Magic Forest dates"]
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
    applyBookText();
    if (window.HMFStaff) window.HMFStaff.redraw();
    fitHeader();
    fillCountries();
    loadMine();
    drawGoogle();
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
    { const sv = document.getElementById("forestMap"); if (sv) { sv.classList.toggle("is-full", key === "full"); sv.style.display = key === "beach" ? "none" : ""; } const bm = document.getElementById("beachMap"); if (bm) { bm.hidden = key !== "beach"; if (key === "beach" && !bm.dataset.loaded) { bm.dataset.loaded = "1"; bm.innerHTML = beachMapSvg(true); } } }
    document.querySelectorAll(".map-node").forEach((n) => n.classList.toggle("active", n.dataset.zone === key || (key === "full" && n.classList.contains("area")) || (key !== "beach" && n.classList.contains("shared"))));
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
  // Live bookings: the booking API fills BOOKINGS; the last answer is kept for offline visits.
  const API = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? "http://127.0.0.1:8787" : "https://api.halfmoonmagicforest.app";
  function setBookings(dates, keep) {
    Object.keys(BOOKINGS).forEach((k) => { delete BOOKINGS[k]; });
    Object.keys(dates || {}).forEach((k) => { if (dates[k] === "pending" || dates[k] === "confirmed") BOOKINGS[k] = dates[k]; });
    if (keep) { try { localStorage.setItem("bookings", JSON.stringify(BOOKINGS)); } catch (e) {} }
    indexBookedDays();
    renderCalendar();
    const dateBox = document.getElementById("inqDate");
    if (dateBox && dateBox.getAttribute("aria-invalid") === "true") checkField("inqDate");   // the calendar changed: a date flagged as taken may be free again
  }
  async function loadBookings() {
    try { const r = await fetch(API + "/bookings"); if (!r.ok) throw 0; setBookings((await r.json()).dates, true); } catch (e) {}
  }
  const BOOK_TEXT = { en: {"btn":"Request this date","sending":"Sending…","ok":"Request received. The date now shows as booked, unconfirmed, until our team confirms it with you.","okNoDate":"Request received. Our team will contact you to confirm the date.","needName":"Please enter your name or company.","needDate":"Please choose a date first.","taken":"This date is already booked. Please choose another date.","tooMany":"Too many requests just now. Please try again later, or send your message directly.","fail":"We could not save your request. Please send your message by WhatsApp or email instead.","note":"No payment is taken on this website.","orSend":"Or send your message directly","needAccount":"Sign in with Google to request a date. Enquiries by WhatsApp or email need no account.","signIn":"Sign in","signedInAs":"Signed in as","signOut":"Sign out","waOptional":"WhatsApp number (optional)","yourRequests":"Your requests","blocked":"This account has been blocked. Please contact us.","signInFail":"Sign-in did not work. Please try again.","profile":"My profile","save":"Save","saved":"Saved.","saveFail":"Could not save. Please try again.","pName":"Your name","pCompany":"Company or brand","pPhone":"Phone / WhatsApp","pCountry":"Country","pAbout":"About your events (optional)","pEmail":"Email","photoChange":"Change photo","photoRemove":"Remove photo","photoFail":"This picture could not be used. Please try another one.","noPassword":"You sign in with Google, so there is no password to set here. To change your password, use your Google account.","googleSecurity":"Open Google account security","account":"Account","signOutAll":"Sign out on all devices","deleteAcct":"Delete my account","deleteAsk":"Ask us to delete your account? Our team reviews every request. Once approved, your profile and unconfirmed requests are removed for good. Confirmed bookings stay with our team.","deleteYes":"Send request","cancel":"Cancel","myBookings":"My bookings","upcoming":"Upcoming","past":"Past","noBookings":"No bookings yet.","requestedOn":"Requested on","cancelReq":"Cancel request","cancelYes":"Yes, cancel it","declined":"Declined","guestsLabel":"Guests","keepIt":"Keep it","staffPage":"Staff panel","deletePending":"You asked us to delete this account. Our team will review your request.","deleteWithdraw":"Withdraw request","badName":"Please enter at least 2 characters.","badPhone":"Please enter a valid phone number, for example +66 81 234 5678.","badCountry":"Please enter a country name.","holdToSend":"Hold to send request","requestSent":"Request sent","holdHint":"Press and hold for 2 seconds to confirm","holdToCancel":"Hold to cancel","cancelled":"Cancelled","expLabel":"Your experience in the events industry","exp0":"New to events","exp1":"1–3 years","exp2":"3–10 years","exp3":"10+ years","scaleLabel":"The largest event you have run","scale0":"None yet","scale1":"Under 200","folioLabel":"Your portfolio or past events","folioHint":"A website, Instagram page, or a few words about events you have run.","needExp":"Please choose your experience.","needScale":"Please choose the largest event you have run.","needFolio":"Please tell us where we can see your past work.","sendHead":"First, send your message","sendFirst":"Before you request the date, send your message by WhatsApp or email with the buttons above.","sentConfirm":"I have sent my message by WhatsApp or email","needSent":"Please send your message by WhatsApp or email first, then tick the box.","understandTitle":"Thank you for your booking request","understandBody":"Please note: if you have not yet messaged Jao (Founder) by WhatsApp or email, your booking will most likely be rejected or deleted. Please make sure you have contacted him before making a booking.","understandHold":"Hold to confirm I understand","understood":"Understood","understandBack":"Go back and message Jao first"}, th: {"btn":"ขอจองวันนี้","sending":"กำลังส่ง…","ok":"ได้รับคำขอแล้ว วันที่นี้จะแสดงเป็น “จองแล้ว · รอยืนยัน” จนกว่าทีมงานจะยืนยันกับคุณ","okNoDate":"ได้รับคำขอแล้ว ทีมงานจะติดต่อคุณเพื่อยืนยันวันที่","needName":"กรุณากรอกชื่อหรือบริษัทของคุณ","needDate":"กรุณาเลือกวันที่ก่อน","taken":"วันที่นี้มีผู้จองแล้ว กรุณาเลือกวันอื่น","tooMany":"มีคำขอมากเกินไปในขณะนี้ กรุณาลองใหม่ภายหลัง หรือส่งข้อความถึงเราโดยตรง","fail":"ไม่สามารถบันทึกคำขอได้ กรุณาส่งข้อความทาง WhatsApp หรืออีเมลแทน","note":"เว็บไซต์นี้ไม่มีการเรียกเก็บเงิน","orSend":"หรือส่งข้อความถึงเราโดยตรง","needAccount":"เข้าสู่ระบบด้วย Google เพื่อขอจองวันที่ การสอบถามทาง WhatsApp หรืออีเมลไม่ต้องมีบัญชี","signIn":"เข้าสู่ระบบ","signedInAs":"เข้าสู่ระบบในชื่อ","signOut":"ออกจากระบบ","waOptional":"เบอร์ WhatsApp (ไม่บังคับ)","yourRequests":"คำขอของคุณ","blocked":"บัญชีนี้ถูกระงับ กรุณาติดต่อเรา","signInFail":"เข้าสู่ระบบไม่สำเร็จ กรุณาลองใหม่อีกครั้ง","profile":"โปรไฟล์ของฉัน","save":"บันทึก","saved":"บันทึกแล้ว","saveFail":"บันทึกไม่สำเร็จ กรุณาลองใหม่อีกครั้ง","pName":"ชื่อของคุณ","pCompany":"บริษัทหรือแบรนด์","pPhone":"โทรศัพท์ / WhatsApp","pCountry":"ประเทศ","pAbout":"เกี่ยวกับงานของคุณ (ไม่บังคับ)","pEmail":"อีเมล","photoChange":"เปลี่ยนรูป","photoRemove":"ลบรูป","photoFail":"ไม่สามารถใช้รูปนี้ได้ กรุณาลองรูปอื่น","noPassword":"คุณเข้าสู่ระบบด้วย Google จึงไม่มีรหัสผ่านให้ตั้งที่นี่ หากต้องการเปลี่ยนรหัสผ่าน กรุณาใช้บัญชี Google ของคุณ","googleSecurity":"เปิดหน้าความปลอดภัยของบัญชี Google","account":"บัญชี","signOutAll":"ออกจากระบบทุกอุปกรณ์","deleteAcct":"ลบบัญชีของฉัน","deleteAsk":"ต้องการขอให้เราลบบัญชีของคุณหรือไม่? ทีมงานจะตรวจสอบทุกคำขอ เมื่ออนุมัติแล้ว โปรไฟล์และคำขอที่ยังไม่ยืนยันจะถูกลบถาวร การจองที่ยืนยันแล้วจะยังอยู่กับทีมงาน","deleteYes":"ส่งคำขอ","cancel":"ยกเลิก","myBookings":"การจองของฉัน","upcoming":"ที่กำลังจะมาถึง","past":"ที่ผ่านมา","noBookings":"ยังไม่มีการจอง","requestedOn":"ขอเมื่อ","cancelReq":"ยกเลิกคำขอ","cancelYes":"ใช่ ยกเลิก","declined":"ถูกปฏิเสธ","guestsLabel":"จำนวนผู้เข้าร่วม","keepIt":"เก็บไว้","staffPage":"แผงควบคุมพนักงาน","deletePending":"คุณได้ขอให้เราลบบัญชีนี้แล้ว ทีมงานจะตรวจสอบคำขอของคุณ","deleteWithdraw":"ถอนคำขอ","badName":"กรุณากรอกอย่างน้อย 2 ตัวอักษร","badPhone":"กรุณากรอกเบอร์โทรศัพท์ที่ถูกต้อง เช่น +66 81 234 5678","badCountry":"กรุณากรอกชื่อประเทศ","holdToSend":"กดค้างเพื่อส่งคำขอ","requestSent":"ส่งคำขอแล้ว","holdHint":"กดค้างไว้ 2 วินาทีเพื่อยืนยัน","holdToCancel":"กดค้างเพื่อยกเลิก","cancelled":"ยกเลิกแล้ว","expLabel":"ประสบการณ์ของคุณในวงการจัดงาน","exp0":"เพิ่งเริ่มต้น","exp1":"1–3 ปี","exp2":"3–10 ปี","exp3":"มากกว่า 10 ปี","scaleLabel":"งานที่ใหญ่ที่สุดที่คุณเคยจัด","scale0":"ยังไม่เคย","scale1":"ต่ำกว่า 200 คน","folioLabel":"ผลงานหรืองานที่ผ่านมาของคุณ","folioHint":"เว็บไซต์ หน้า Instagram หรือเล่าสั้น ๆ เกี่ยวกับงานที่คุณเคยจัด","needExp":"กรุณาเลือกประสบการณ์ของคุณ","needScale":"กรุณาเลือกงานที่ใหญ่ที่สุดที่คุณเคยจัด","needFolio":"กรุณาบอกเราว่าดูผลงานที่ผ่านมาของคุณได้ที่ไหน","sendHead":"ขั้นแรก ส่งข้อความของคุณ","sendFirst":"ก่อนขอจองวันที่ กรุณาส่งข้อความทาง WhatsApp หรืออีเมลด้วยปุ่มด้านบน","sentConfirm":"ฉันได้ส่งข้อความทาง WhatsApp หรืออีเมลแล้ว","needSent":"กรุณาส่งข้อความทาง WhatsApp หรืออีเมลก่อน แล้วติ๊กช่องนี้","understandTitle":"ขอบคุณสำหรับคำขอจองของคุณ","understandBody":"โปรดทราบ: หากคุณยังไม่ได้ส่งข้อความถึง Jao (ผู้ก่อตั้ง) ทาง WhatsApp หรืออีเมล คำขอจองของคุณมีแนวโน้มสูงที่จะถูกปฏิเสธหรือถูกลบ กรุณาติดต่อเขาก่อนทำการจอง","understandHold":"กดค้างเพื่อยืนยันว่าเข้าใจแล้ว","understood":"เข้าใจแล้ว","understandBack":"กลับไปส่งข้อความถึง Jao ก่อน"} };
  const bookText = (k) => (pack && pack.misc.book && pack.misc.book[k]) || BOOK_TEXT[base()][k];
  function applyBookText() {
    document.querySelectorAll("[data-book]").forEach((el) => { el.textContent = bookText(el.dataset.book); });
    document.querySelectorAll(".book-msg").forEach((msg) => { if (msg.dataset.key) msg.textContent = bookText(msg.dataset.key); });
  }
  // ---- customer account: sign in with Google; only signed-in customers can request a date ----
  const GOOGLE_CLIENT_ID = "76748494467-ense490tb8ropp4s1c20s1ckf0fqisul.apps.googleusercontent.com";   // the public "Client ID" of the Google sign-in set up for this site
  let account = null, googleState = "";   // "", "loading", "ready"
  const token = () => { try { return localStorage.getItem("hmf-token") || ""; } catch (e) { return ""; } };
  const setToken = (t) => { try { if (t) localStorage.setItem("hmf-token", t); else localStorage.removeItem("hmf-token"); } catch (e) {} };
  async function api(method, path, body) {
    const headers = { "Content-Type": "application/json" };
    if (token()) headers.Authorization = "Bearer " + token();
    const r = await fetch(API + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
    const data = await r.json().catch(() => ({}));
    return { ok: r.ok, status: r.status, data };
  }
  const say = (id, key, ok) => { const msg = document.getElementById(id); msg.dataset.key = key || ""; msg.textContent = key ? bookText(key) : ""; msg.className = "book-msg " + (ok ? "ok" : "err"); };
  const sayAuth = (key) => document.querySelectorAll(".auth-msg").forEach((msg) => { msg.dataset.key = key || ""; msg.textContent = key ? bookText(key) : ""; });
  const ERR = { taken: "taken", too_many: "tooMany", need_name: "needName", need_date: "needDate", blocked: "blocked", bad_phone: "badPhone", need_experience: "needExp", need_scale: "needScale", need_portfolio: "needFolio" };
  // ---- validation: every box is checked when you leave it and again before anything is sent ----
  const phoneOk = (v) => { const n = v.replace(/\D/g, "").length; return /^\+?[\d\s().-]{8,24}$/.test(v) && n >= 8 && n <= 15; };
  const COUNTRY_CODES = "AF AX AL DZ AS AD AO AI AG AR AM AW AU AT AZ BS BH BD BB BY BE BZ BJ BM BT BO BA BW BR BN BG BF BI KH CM CA CV KY CF TD CL CN CO KM CG CD CK CR CI HR CU CW CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FK FO FJ FI FR GF PF GA GM GE DE GH GI GR GL GD GP GU GT GG GN GW GY HT HN HK HU IS IN ID IR IQ IE IM IL IT JM JP JE JO KZ KE KI KP KR KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MQ MR MU YT MX FM MD MC MN ME MS MA MZ MM NA NR NP NL NC NZ NI NE NG NU MK MP NO OM PK PW PS PA PG PY PE PH PL PT PR QA RE RO RU RW WS SM ST SA SN RS SC SL SG SX SK SI SB SO ZA SS ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TC TV UG UA AE GB US UY UZ VU VA VE VN VG VI YE ZM ZW".split(" ");
  const countryEn = (() => { try { const d = new Intl.DisplayNames(["en"], { type: "region" }); return (c) => d.of(c); } catch (e) { return (c) => c; } })();
  const COUNTRIES = COUNTRY_CODES.map(countryEn);   // what is saved: the English name
  // the country list, shown in the visitor's language and sorted for it
  function fillCountries() {
    const sel = document.getElementById("pCountry"); if (!sel) return;
    const keep = sel.value || sel.dataset.value || "";
    let local = countryEn;
    try { const d = new Intl.DisplayNames([lang], { type: "region" }); local = (c) => d.of(c) || countryEn(c); } catch (e) {}
    const rows = COUNTRY_CODES.map((c) => [countryEn(c), local(c)]);
    try { rows.sort((a, b) => a[1].localeCompare(b[1], lang)); } catch (e) { rows.sort((a, b) => (a[1] < b[1] ? -1 : 1)); }
    sel.textContent = "";
    const first = document.createElement("option"); first.value = ""; first.textContent = "—"; sel.appendChild(first);
    rows.forEach(([en, shown]) => { const o = document.createElement("option"); o.value = en; o.textContent = shown; sel.appendChild(o); });
    if (keep && !COUNTRIES.includes(keep)) { const o = document.createElement("option"); o.value = keep; o.textContent = keep; sel.appendChild(o); }   // an older free-text entry
    sel.value = keep;
  }
  const nameRule = (v) => (!v ? "needName" : v.length < 2 || !/[\p{L}\p{N}]/u.test(v) ? "badName" : "");
  const phoneRule = (v) => (v && !phoneOk(v) ? "badPhone" : "");
  const RULES = {
    inqName: nameRule, inqDate: (v) => (!v ? "needDate" : dateTaken(v) ? "taken" : ""), inqContact: phoneRule,
    inqExp: (v) => (!v ? "needExp" : ""), inqScale: (v) => (!v ? "needScale" : ""), inqFolio: (v) => (v.length < 3 || !/[\p{L}\p{N}]/u.test(v) ? "needFolio" : ""),
    pName: nameRule, pPhone: phoneRule, pCompany: (v) => (v && v.length < 2 ? "badName" : ""),
    pCountry: (v) => (v && !COUNTRIES.includes(v) ? "badCountry" : "")
  };
  // A date typed by hand, read as a calendar day where it can be ("15 January", "Jan 15, 2027"); "" when it cannot.
  function typedKey(v) {
    const year = v.match(/\b(20\d\d)\b/); if (year && year[1] !== "2027") return "";
    const mon = "(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?";
    let m = v.match(new RegExp("\\b" + mon + "\\s+(\\d{1,2})\\b", "i")), name, day;
    if (m) { name = m[1]; day = +m[2]; } else { m = v.match(new RegExp("\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+" + mon, "i")); if (!m) return ""; day = +m[1]; name = m[2]; }
    const i = EN_MON.findIndex((x) => x.toLowerCase() === name.toLowerCase());
    if (i < 0 || day < 1 || day > MDAYS[i]) return "";
    const ev = DAYMAP[i + "-" + day];
    return ev ? ev.dt : EN_MON[i] + " " + day;
  }
  // true when the date in the form is already booked (unconfirmed) or confirmed on the calendar
  function dateTaken(v) {
    const key = /\d$/.test(selectedKey) && v === selectedDate ? selectedKey : typedKey(v);
    return !!key && statusOf(key) !== "available";
  }
  const ASKED = ["inqName", "inqDate", "inqExp", "inqScale", "inqFolio"];   // what every enquiry must answer, whichever way it is sent
  function checkField(id) {
    const el = document.getElementById(id); if (!el) return true;
    const key = RULES[id](el.value.trim()), box = el.closest(".field") || el.parentNode;
    let msg = box.querySelector(".field-err");
    if (!msg) { msg = document.createElement("p"); msg.className = "book-msg err field-err"; msg.id = id + "Err"; msg.setAttribute("role", "alert"); box.appendChild(msg); el.setAttribute("aria-describedby", msg.id); }
    msg.dataset.key = key; msg.textContent = key ? bookText(key) : "";
    el.setAttribute("aria-invalid", key ? "true" : "false");
    return !key;
  }
  // true when all are fine; otherwise puts the cursor in the first box that is not
  function checkAll(ids) {
    const bad = ids.filter((id) => !checkField(id));
    if (bad.length) {
      let el = document.getElementById(bad[0]);
      if (el.type === "hidden") el = (el.closest(".field") || el.parentNode).querySelector(".pick") || el;   // a row of choices: go to its first button
      el.scrollIntoView({ block: "center", behavior: "smooth" }); el.focus({ preventScroll: true });
    }
    return !bad.length;
  }
  function setupValidation() {
    Object.keys(RULES).forEach((id) => {
      const el = document.getElementById(id); if (!el) return;
      el.addEventListener("blur", () => { if (el.value.trim() || el.getAttribute("aria-invalid") === "true") checkField(id); });
      el.addEventListener("input", () => { if (el.getAttribute("aria-invalid") === "true") checkField(id); });
    });
    // phone boxes only take the characters a phone number can have
    ["inqContact", "pPhone"].forEach((id) => {
      const el = document.getElementById(id); if (!el) return;
      el.addEventListener("input", () => { const v = el.value.replace(/[^\d+\s().-]/g, "").replace(/(?!^)\+/g, ""); if (v !== el.value) el.value = v; });
    });
    const country = document.getElementById("pCountry");
    if (country) country.addEventListener("change", () => checkField("pCountry"));
    // long text boxes show how much room is left
    ["inqNotes", "pAbout"].forEach((id) => {
      const el = document.getElementById(id); if (!el) return;
      const c = document.createElement("span"); c.className = "char-count"; (el.closest(".field") || el.parentNode).appendChild(c);
      const draw = () => { c.textContent = el.value.length + " / " + el.maxLength; c.classList.toggle("near", el.value.length > el.maxLength * 0.9); };
      el.addEventListener("input", draw); el.addEventListener("focus", draw); draw();
    });
    // WhatsApp, email and copy only go ahead with a name and a date
    const row = document.querySelector(".send-row");
    if (row) row.addEventListener("click", (e) => { if (e.target.closest("a, button") && !checkAll(ASKED)) { e.preventDefault(); e.stopPropagation(); } }, true);
  }
  function drawGoogle() {
    if (googleState !== "ready" || account) return;
    document.querySelectorAll(".g-btn").forEach((box) => {
      if (!box.offsetParent) return;   // not on screen yet (closed panel)
      box.textContent = "";
      window.google.accounts.id.renderButton(box, { theme: "filled_black", size: "large", shape: "pill", text: "signin_with", locale: lang, width: Math.max(200, Math.min(320, box.clientWidth)) });
    });
  }
  function loadGoogle() {
    if (googleState || !GOOGLE_CLIENT_ID) { drawGoogle(); return; }
    googleState = "loading";
    const s = document.createElement("script");
    s.src = "https://accounts.google.com/gsi/client"; s.async = true;
    s.onload = () => { window.google.accounts.id.initialize({ client_id: GOOGLE_CLIENT_ID, callback: onGoogle }); googleState = "ready"; drawGoogle(); };
    s.onerror = () => { googleState = ""; sayAuth("signInFail"); };
    document.head.appendChild(s);
  }
  async function onGoogle(resp) {
    try {
      const r = await api("POST", "/auth/google", { credential: resp.credential });
      if (r.ok) { setToken(r.data.token); account = r.data.user; sayAuth(""); say("bookMsg", ""); renderAccount(); loadMine(); }
      else sayAuth(ERR[r.data.error] || "signInFail");
    } catch (e) { sayAuth("signInFail"); }
  }
  function renderAccount() {
    document.getElementById("authBox").hidden = !!account;
    document.getElementById("bookForm").hidden = !account;
    document.getElementById("acctOut").hidden = !!account;
    document.getElementById("acctIn").hidden = !account;
    document.querySelectorAll(".auth-who").forEach((el) => { el.textContent = account ? account.email : ""; });
    const btn = document.getElementById("acctBtn"), label = document.getElementById("acctLabel");
    btn.classList.toggle("in", !!account);
    if (account) { delete label.dataset.book; label.textContent = account.name || account.email.split("@")[0]; } else label.dataset.book = "signIn";
    const av = document.getElementById("acctAvatar");
    av.hidden = !account; btn.querySelector("svg").style.display = account ? "none" : "";
    document.querySelectorAll(".staff-link").forEach((a) => { a.hidden = !(account && account.admin); });
    refreshStaffCount();
    if (window.HMFStaff && window.HMFStaff.account) window.HMFStaff.account();   // a sign-in made inside the staff panel carries on by itself
    if (account) { drawAvatar(av, account.photo); prefillBooking(); }
    applyBookText();
    fitHeader();
    drawGoogle();
  }
  // the top bar: when the links no longer fit beside the name and buttons, they move into the menu button
  function fitHeader() {
    const root = document.documentElement, wrap = document.querySelector(".site-header .wrap"), nav = document.getElementById("nav"), brand = document.querySelector(".brand-name");
    if (!wrap || !nav || !brand) return;
    root.classList.remove("nav-compact");
    if (getComputedStyle(nav).position === "absolute") return;   // already a menu on small screens
    const gap = Math.abs(nav.getBoundingClientRect().left - brand.getBoundingClientRect().right), rtl = getComputedStyle(wrap).direction === "rtl";
    const clash = rtl ? brand.getBoundingClientRect().left - nav.getBoundingClientRect().right < 20 : nav.getBoundingClientRect().left - brand.getBoundingClientRect().right < 20;
    if (clash || wrap.scrollWidth > wrap.clientWidth + 1 || gap < 20) root.classList.add("nav-compact"); else nav.classList.remove("open");
  }
  // ---- profile: name, photo, phone and details of the signed-in customer ----
  let newPhoto;   // undefined = not changed, "" = removed, otherwise the new picture
  function drawAvatar(el, photo) {
    const letter = ((account && (account.name || account.email)) || "?").trim().charAt(0).toUpperCase();
    el.textContent = "";
    if (!photo) { el.textContent = letter; return; }
    const img = new Image();
    img.alt = ""; img.referrerPolicy = "no-referrer";
    img.onerror = () => { el.textContent = letter; };
    img.src = photo; el.appendChild(img);
  }
  function prefillBooking() {
    const set = (id, v) => { const el = document.getElementById(id); if (el && !el.value.trim() && v) { el.value = v; return true; } return false; };
    set("inqContact", account.phone);
    set("inqFolio", (account.about || "").replace(/\s+/g, " ").slice(0, 300));
    if (set("inqName", account.company || account.name)) updateEmailPreview();
  }
  // shrink a chosen picture to a small square before it is saved
  function shrinkPhoto(file) {
    return new Promise((done, fail) => {
      const img = new Image(), url = URL.createObjectURL(file);
      img.onload = () => {
        const side = Math.min(img.naturalWidth, img.naturalHeight), c = document.createElement("canvas");
        c.width = c.height = 256;
        c.getContext("2d").drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, 256, 256);
        URL.revokeObjectURL(url);
        done(c.toDataURL("image/jpeg", 0.85));
      };
      img.onerror = () => { URL.revokeObjectURL(url); fail(); };
      img.src = url;
    });
  }
  // ---- "My bookings" tab: upcoming and past, with the status of each ----
  let mine = [];
  const isPast = (b) => {
    if (!b.date_key) return false;                      // a date still to be agreed
    const parts = b.date_key.split("–"), last = parts[parts.length - 1].match(/^(?:([A-Z][a-z]{2}) )?(\d+)$/), first = parts[0].match(/^([A-Z][a-z]{2})/);
    if (!last || !first) return false;
    return new Date(2027, EN_MON.indexOf(last[1] || first[1]), +last[2] + 1, 12) < new Date();   // the party runs until sunrise of the next day
  };
  function renderBookings() {
    const up = document.getElementById("bookUpcoming"), past = document.getElementById("bookPast");
    if (!up) return;
    const make = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
    const fill = (box, rows) => {
      const list = box.querySelector("ul"); list.textContent = ""; box.hidden = !rows.length;
      rows.forEach((b) => {
        const li = make("li", "bk st-" + b.status), head = make("div", "bk-head");
        head.append(make("b", "", b.date_key ? showDate(b.date_key) + ", 2027" : b.date_text), make("span", "bk-status", b.status === "rejected" ? bookText("declined") : calText(b.status)));
        li.append(head, make("div", "bk-zone", b.zone));
        const bits = [];
        if (b.guests) bits.push(bookText("guestsLabel") + ": " + b.guests);
        let when = ""; try { when = new Date(b.created_at).toLocaleDateString(lang, { day: "numeric", month: "short", year: "numeric" }); } catch (e) { when = b.created_at.slice(0, 10); }
        bits.push(bookText("requestedOn") + " " + when);
        li.append(make("div", "bk-meta", bits.join(" · ")));
        if (b.notes) li.append(make("div", "bk-notes", b.notes));
        if (b.status === "pending" && !isPast(b)) {
          const row = make("div", "bk-acts"), ask = make("button", "link-btn danger", bookText("cancelReq")); ask.type = "button";
          ask.addEventListener("click", () => {
            const yes = make("button"), no = make("button", "btn btn-line btn-sm", bookText("keepIt")), hint = make("p", "hold-hint", bookText("holdHint")); no.type = "button";
            yes.id = "bkHold" + b.id; hint.dataset.book = "holdHint";
            row.textContent = ""; row.append(yes, no, hint);
            no.addEventListener("click", renderBookings);
            // held for 2 seconds: the request is cancelled
            holdButton(yes, { idle: "holdToCancel", done: "cancelled", hint: "holdHint", holdTime: 2000,
              onTap: () => { hint.classList.remove("nudge"); void hint.offsetWidth; hint.classList.add("nudge"); },
              onHold: () => setTimeout(async () => {
                try {
                  const r = await api("DELETE", "/my/bookings/" + b.id);
                  if (r.ok) { if (r.data.dates) setBookings(r.data.dates, true); say("bookPaneMsg", ""); }
                  else say("bookPaneMsg", "saveFail");
                } catch (e) { say("bookPaneMsg", "saveFail"); }
                loadMine();
              }, 900) });
          });
          row.append(ask); li.append(row);
        }
        list.appendChild(li);
      });
    };
    // upcoming: soonest first; past: finished dates and declined requests, latest first
    const at = (b) => { const m = (b.date_key || "").match(/^([A-Z][a-z]{2}) (\d+)/); return m ? EN_MON.indexOf(m[1]) * 100 + +m[2] : 9999; };
    const old = (b) => isPast(b) || b.status === "rejected";
    fill(up, mine.filter((b) => !old(b)).sort((x, y) => at(x) - at(y)));
    fill(past, mine.filter(old).sort((x, y) => at(y) - at(x)));
    document.getElementById("bookEmpty").hidden = mine.length > 0;
    document.getElementById("bookCount").textContent = mine.length ? String(mine.length) : "";
  }
  function showTab(name) {
    const books = name === "bookings";
    document.getElementById("profileForm").hidden = books;
    document.getElementById("bookPane").hidden = !books;
    document.getElementById("tabProfile").setAttribute("aria-selected", !books);
    document.getElementById("tabBookings").setAttribute("aria-selected", books);
    if (books) loadMine();
  }
  function openProfile(e) {
    if (!account) return;
    showTab(e && e.currentTarget && e.currentTarget.dataset ? e.currentTarget.dataset.tab : "profile");
    const dlg = document.getElementById("profileDlg");
    document.getElementById("pCountry").dataset.value = account.country || "";
    fillCountries();
    [["pName", "name"], ["pCompany", "company"], ["pPhone", "phone"], ["pCountry", "country"], ["pAbout", "about"], ["pEmail", "email"]].forEach(([id, k]) => { document.getElementById(id).value = account[k] || ""; });
    newPhoto = undefined;
    drawAvatar(document.getElementById("profileAvatar"), account.photo);
    document.getElementById("profilePhotoRemove").hidden = !account.photo;
    ["pName", "pCompany", "pPhone", "pCountry"].forEach((id) => { if (document.getElementById(id).getAttribute("aria-invalid") === "true") checkField(id); });
    document.getElementById("pAbout").dispatchEvent(new Event("focus"));
    drawDeleteState();
    say("profileMsg", "");
    document.getElementById("acctPanel").hidden = true;
    document.getElementById("acctBtn").setAttribute("aria-expanded", "false");
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  }
  // A button that only acts after it has been held down: a plain-JS build of the React Bits "HoldButton".
  // The label keys are looked up like every other text on the page, so it follows the chosen language.
  const holdReleases = new Set();   // lets every hold button go when the window loses focus or the tab is hidden
  const dropHolds = () => holdReleases.forEach((fn) => fn());
  window.addEventListener("blur", dropHolds);
  document.addEventListener("visibilitychange", () => { if (document.hidden) dropHolds(); });
  function holdButton(button, opt) {
    const holdTime = opt.holdTime || 2000, releaseTime = 200, resetAfter = 1200, TAP_PAD = 10;
    // labels come from the site's translated text (a key) or, for the staff panel, are given as plain words (opt.text)
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const word = (k) => opt.text ? ">" + esc(opt.text[k]) : ' data-book="' + opt[k] + '">';
    const labels = '<span class="hold-button__idle"' + word("idle") + '</span><span class="hold-button__done"' + word("done") + '</span>';
    button.type = "button";
    button.className = "hold-button hold-button--" + (opt.size || "md");
    button.dataset.phase = "idle"; button.dataset.direction = "right"; button.dataset.glow = "true";
    button.style.setProperty("--hb-hold", holdTime + "ms");
    button.style.setProperty("--hb-cycles", holdTime / 1100);
    button.innerHTML = '<span class="hold-button__pulse" aria-hidden="true"></span><span class="hold-button__label">' + labels + '</span>' +
      '<span class="hold-button__clip" aria-hidden="true"><span class="hold-button__fill"><span class="hold-button__label hold-button__label--fill">' + labels + '</span></span>' +
      '<span class="hold-button__crest"><span class="hold-button__label hold-button__label--fill">' + labels + '</span></span></span>' +
      '<span class="hold-button__sr" id="' + button.id + 'Hint"' + word("hint") + '</span>';
    button.setAttribute("aria-describedby", button.id + "Hint");
    button.setAttribute("aria-live", "polite");
    let phase = "idle", input = null, pointerId = null, start = 0, rect = null, tComplete = 0, tReset = 0;
    const m = { raf: 0, p: 0, from: 0, to: 0, start: 0 };
    const go = (next, kind) => { phase = next; input = kind || null; button.dataset.phase = next; if (input) button.dataset.input = input; else delete button.dataset.input; };
    const drive = (to, duration, ease) => {
      cancelAnimationFrame(m.raf);
      m.from = m.p; m.to = to; m.start = performance.now();
      const step = (now) => {
        const t = duration > 0 ? Math.min(1, (now - m.start) / duration) : 1;
        m.p = m.from + (m.to - m.from) * ease(t);
        button.style.setProperty("--hb-p", m.p.toFixed(4));
        if (t < 1) { m.raf = requestAnimationFrame(step); return; }
        m.raf = 0;
        if (m.to === 1) complete();
      };
      m.raf = requestAnimationFrame(step);
    };
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);
    function complete() {
      if (phase !== "holding" || performance.now() - start < holdTime - 50) return;
      clearTimeout(tComplete); clearTimeout(tReset);
      go("done", input);
      opt.onHold();
      tReset = setTimeout(() => { go("idle"); drive(0, releaseTime, easeOut); }, resetAfter);
    }
    const begin = (kind) => {
      if (button.disabled || phase !== "idle") return false;
      if (kind === "pointer") button.focus({ preventScroll: true });
      start = performance.now(); rect = button.getBoundingClientRect();
      go("holding", kind);
      drive(1, holdTime, (t) => t);
      tComplete = setTimeout(complete, holdTime + 100);
      return true;
    };
    const release = () => {
      if (phase !== "holding") return;
      clearTimeout(tComplete); clearTimeout(tReset);
      pointerId = null;
      if (performance.now() - start < 600 && opt.onTap) opt.onTap();   // let go too early: say how it works
      go("idle"); drive(0, releaseTime, easeOut);
    };
    const endPointer = (e) => {
      if (e.pointerId !== pointerId) return;
      pointerId = null;
      try { if (button.hasPointerCapture(e.pointerId)) button.releasePointerCapture(e.pointerId); } catch (err) {}
      release();
    };
    button.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || !e.isPrimary || pointerId !== null || !begin("pointer")) return;
      pointerId = e.pointerId;
      try { button.setPointerCapture(e.pointerId); } catch (err) {}
    });
    button.addEventListener("pointermove", (e) => {
      if (e.pointerId !== pointerId || !rect) return;
      if (e.clientX < rect.left - TAP_PAD || e.clientX > rect.right + TAP_PAD || e.clientY < rect.top - TAP_PAD || e.clientY > rect.bottom + TAP_PAD) endPointer(e);
    });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach((n) => button.addEventListener(n, endPointer));
    button.addEventListener("pointerleave", (e) => { if (e.pointerType !== "touch") endPointer(e); });
    button.addEventListener("blur", release);
    button.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { if (phase === "holding") { e.stopPropagation(); e.preventDefault(); } release(); return; }
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!e.repeat) begin("key"); }
    });
    button.addEventListener("keyup", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (input === "key") release(); } });
    button.addEventListener("contextmenu", (e) => e.preventDefault());
    const gone = setInterval(() => { if (!button.isConnected) { holdReleases.delete(release); clearInterval(gone); } }, 5000);   // forget buttons that were removed
    holdReleases.add(release);
    const measure = () => { button.style.setProperty("--hb-w", button.offsetWidth + "px"); button.style.setProperty("--hb-h", button.offsetHeight + "px"); };
    if ("ResizeObserver" in window) new ResizeObserver(measure).observe(button); else measure();
    applyBookText();
  }
  // ---- top navigation: the React Bits "GooeyNav" rebuilt without React ----
  // Only the motion is kept: the gold underline of the current link breaks into droplets that fly to the next
  // link and melt together again, with a soft glow. "No link selected" is allowed (top of the page), and the
  // effect is off on phones and narrow windows, where the bottom bar is used instead.
  function gooeyNav(nav) {
    const links = Array.from(nav.querySelectorAll(":scope > a"));
    if (!links.length || !window.ResizeObserver) return null;
    const MAX_DROPS = 32, MAX_PILLS = 4, MARGIN = 72;
    const S = { animationTime: 600, particleCount: 15, timeVariance: 300, spread: 20, gooeyness: 0.5, wobble: 0.5, shadow: 0.5, bar: 2.5, unit: 13,
      pillRgb: [0.831, 0.659, 0.271], hoverRgb: [0.831, 0.659, 0.271, 0.4],
      tints: [[0.953, 0.851, 0.557], [0.831, 0.659, 0.271], [0.725, 0.541, 0.173]] };   // the site's golds
    const VERTEX = "#version 300 es\nin vec2 aPosition;\nvoid main() {\n  gl_Position = vec4(aPosition, 0.0, 1.0);\n}\n";
    const FRAGMENT = `#version 300 es
precision highp float;

uniform vec2 uSize;
uniform float uRatio;
uniform vec4 uPills[${MAX_PILLS}];
uniform vec4 uHover;
uniform vec4 uDrops[${MAX_DROPS}];
uniform vec2 uTails[${MAX_DROPS}];
uniform vec3 uTints[${MAX_DROPS}];
uniform int uCount;
uniform float uSmooth;
uniform vec3 uPill;
uniform vec4 uHoverColor;
uniform float uShadow;

out vec4 outColor;

float sdPill(vec2 p, vec4 box) {
  vec2 extent = max(box.zw, vec2(0.0));
  float r = min(extent.x, extent.y);
  vec2 q = abs(p - box.xy) - extent + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float sdCapsule(vec2 p, vec2 a, vec2 b, float r) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.0001), 0.0, 1.0);
  return length(pa - ba * h) - r;
}

vec4 blend(vec4 a, vec4 b, float k) {
  float h = clamp(0.5 + 0.5 * (b.w - a.w) / k, 0.0, 1.0);
  return vec4(mix(b.rgb, a.rgb, h), mix(b.w, a.w, h) - k * h * (1.0 - h));
}

vec4 field(vec2 p) {
  vec4 shape = vec4(uPill, 1e5);
  for (int i = 0; i < ${MAX_PILLS}; i++) {
    vec4 pill = uPills[i];
    if (pill.z <= 0.0) continue;
    shape = blend(shape, vec4(uPill, sdPill(p, pill)), uSmooth);
  }
  for (int i = 0; i < ${MAX_DROPS}; i++) {
    if (i >= uCount) break;
    vec4 drop = uDrops[i];
    if (drop.z <= 0.0) continue;
    float d = sdCapsule(p, drop.xy, drop.xy - uTails[i], drop.z);
    if (d > shape.w + uSmooth) continue;
    shape = blend(shape, vec4(uTints[i], d), uSmooth);
  }
  return shape;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uRatio - gl_FragCoord.y) / uRatio;
  vec4 shape = field(p);
  float d = shape.w;
  float aa = max(fwidth(d), 0.35);
  float body = clamp(0.5 - d / aa, 0.0, 1.0);

  vec2 grad = vec2(dFdx(d), -dFdy(d));
  vec2 n = length(grad) > 0.0001 ? normalize(grad) : vec2(0.0, 1.0);
  float rim = (1.0 - smoothstep(0.0, 1.6, -d)) * max(0.0, -n.y) * 0.3;
  vec3 fill = mix(shape.rgb, vec3(1.0), rim) * (1.0 - 0.06 * max(0.0, n.y) * (1.0 - smoothstep(0.0, 6.0, -d)));

  float glow = exp(-max(d, 0.0) / 5.5) * uShadow * (1.0 - body);

  float hover = clamp(0.5 - sdPill(p, uHover) / aa, 0.0, 1.0) * uHoverColor.a;

  vec4 color = vec4(uPill * glow, glow);
  color = vec4(uHoverColor.rgb * hover, hover) + color * (1.0 - hover);
  color = vec4(fill * body, body) + color * (1.0 - body);
  outColor = color;
}
`;
    const clamp01 = (v) => Math.min(1, Math.max(0, v));
    const travelEase = (t) => { const x = clamp01(t); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
    const bezier = (a, b, c, d, t) => { const u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d; };
    const canvas = document.createElement("canvas"); canvas.className = "gn-canvas"; canvas.setAttribute("aria-hidden", "true");
    const fallback = document.createElement("span"); fallback.className = "gn-fallback"; fallback.setAttribute("aria-hidden", "true");
    nav.prepend(canvas, fallback);
    nav.classList.add("gooey");

    const reduced = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
    let pipeline = null;
    if (gl) {
      const compile = (type, source) => { const sh = gl.createShader(type); gl.shaderSource(sh, source); gl.compileShader(sh); return sh; };
      const program = gl.createProgram();
      gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
      gl.linkProgram(program);
      if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
        const uniforms = {};
        ["uSize", "uRatio", "uPills", "uHover", "uDrops", "uTails", "uTints", "uCount", "uSmooth", "uPill", "uHoverColor", "uShadow"].forEach((n) => { uniforms[n] = gl.getUniformLocation(program, n); });
        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        pipeline = { program, uniforms, buffer, position: gl.getAttribLocation(program, "aPosition") };
      }
    }
    if (!pipeline) nav.classList.add("gn-nogl");   // no WebGL: a plain pill slides instead

    const view = { width: 0, height: 0 };
    let rects = [], target = -1, raf = 0, last = 0;
    const pills = new Map(), drops = [];
    const hover = { x: 0, y: 0, w: 0, h: 0, alpha: 0, index: -1 };
    const pillData = new Float32Array(MAX_PILLS * 4), dropData = new Float32Array(MAX_DROPS * 4), tailData = new Float32Array(MAX_DROPS * 2), tintData = new Float32Array(MAX_DROPS * 3);

    const measure = () => {
      if (getComputedStyle(canvas).display === "none" && getComputedStyle(fallback).display === "none") { rects = []; view.width = view.height = 0; return; }   // bottom bar in use: nothing to draw
      const box = nav.getBoundingClientRect(), ratio = Math.min(window.devicePixelRatio || 1, 2);
      view.width = box.width; view.height = box.height;
      const outerWidth = box.width + MARGIN * 2, outerHeight = box.height + MARGIN * 2;
      canvas.style.left = -MARGIN + "px"; canvas.style.top = -MARGIN + "px"; canvas.style.width = outerWidth + "px"; canvas.style.height = outerHeight + "px";
      const width = Math.max(1, Math.round(outerWidth * ratio)), height = Math.max(1, Math.round(outerHeight * ratio));
      if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
      rects = links.map((a) => { const r = a.getBoundingClientRect(); return { x: r.left - box.left, y: r.bottom - box.top - S.bar, w: r.width, h: S.bar }; });   // the underline of each link
    };

    const pill = (index) => { if (!pills.has(index)) pills.set(index, { mass: 0, scale: 0, velocity: 0, outgoing: 0 }); return pills.get(index); };
    const shape = (index, amount) => {
      const rect = rects[index];
      if (!rect || amount <= 0.002) return null;
      const h = rect.h * Math.min(1.08, 0.42 + 0.58 * Math.sqrt(Math.max(0, amount)));
      const w = Math.max(h, rect.w * Math.pow(Math.max(0, amount), 0.75));
      return { x: rect.x + rect.w / 2 - w / 2, y: rect.y + rect.h / 2 - h / 2, w, h };
    };

    const plan = (drop, index, now, fresh) => {
      const rect = rects[index]; if (!rect) return;
      const reach = Math.max(0, S.spread);
      const ex = rect.x + rect.w / 2 + (Math.random() - 0.5) * rect.w * 0.45, ey = rect.y + rect.h / 2 + (Math.random() - 0.5) * rect.h * 0.2;
      const base = Math.max(0.15, S.animationTime / 1000), variance = (Math.random() - 0.5) * (Math.max(0, S.timeVariance) / 1000);
      const duration = Math.max(0.15, base * (0.62 + Math.random() * 0.32) + variance * 0.6);
      const out = Math.random() * Math.PI * 2, into = Math.random() * Math.PI * 2;
      const burst = reach * (0.7 + Math.random() * 0.6), swing = reach * (0.55 + Math.random() * 0.55), carry = Math.min(duration / 3, 0.12);
      drop.index = index; drop.start = now; drop.duration = duration;
      drop.path = [drop.x, drop.y,
        fresh ? drop.x + Math.cos(out) * burst * 1.6 : drop.x + drop.vx * carry,
        fresh ? drop.y + Math.sin(out) * burst * 1.6 : drop.y + drop.vy * carry,
        ex + Math.cos(into) * swing * 1.5, ey + Math.sin(into) * swing * 1.5, ex, ey];
    };

    const emit = (from, to, now) => {
      const source = pills.get(from), rect = rects[from];
      if (!source || !rect || !rects[to]) return;
      const available = source.mass - source.outgoing;
      if (available <= 0.002) return;
      const count = Math.min(MAX_DROPS - drops.length, Math.max(1, Math.round(Math.max(1, S.particleCount) * available)));
      if (count <= 0) return;
      const window_ = Math.max(0.15, S.animationTime / 1000) * 0.16;
      for (let i = 0; i < count; i++) {
        const mass = available / count;
        source.outgoing += mass;
        drops.push({ x: rect.x + rect.w / 2 + (Math.random() - 0.5) * rect.w * 0.6, y: rect.y + rect.h / 2 + (Math.random() - 0.5) * rect.h * 0.3, vx: 0, vy: 0, mass,
          size: 0.8 + Math.random() * 0.4, given: 0, source: from, index: to, leave: now + Math.random() * window_ * 1000, emerged: 0, absorbed: 0, state: "waiting",
          tint: S.tints[Math.floor(Math.random() * S.tints.length)] });
      }
    };

    const render = () => {
      if (!rects.length) return;
      const height = S.unit;
      const smooth = height * (0.18 + 0.5 * clamp01(S.gooeyness));
      const boxes = [], blobs = [];
      for (const [index, state] of pills) {
        const box = shape(index, state.scale);
        if (box) boxes.push({ cx: box.x + box.w / 2, cy: box.y + box.h / 2, hw: box.w / 2, hh: box.h / 2 });
      }
      for (const drop of drops) {
        if (drop.state === "waiting") continue;
        const radius = 0.26 * height * drop.size * Math.min(drop.emerged, 1 - drop.absorbed);
        if (radius <= 0.05) continue;
        const speed = Math.hypot(drop.vx, drop.vy), length = Math.min(radius * 1.1, speed * 0.018);
        blobs.push({ x: drop.x, y: drop.y, r: radius, tx: speed > 0.01 ? (drop.vx / speed) * length : 0, ty: speed > 0.01 ? (drop.vy / speed) * length : 0, tint: drop.tint });
      }

      if (!pipeline) {
        const box = shape(target, 1);
        if (box) { fallback.style.transform = "translate(" + box.x.toFixed(2) + "px, " + box.y.toFixed(2) + "px)"; fallback.style.width = box.w + "px"; fallback.style.height = box.h + "px"; }
        fallback.style.opacity = box ? "1" : "0";
        return;
      }
      let slot = 0;
      for (const box of boxes) {
        if (slot >= MAX_PILLS) break;
        pillData[slot * 4] = box.cx + MARGIN; pillData[slot * 4 + 1] = box.cy + MARGIN; pillData[slot * 4 + 2] = box.hw; pillData[slot * 4 + 3] = box.hh;
        slot += 1;
      }
      pillData.fill(0, slot * 4);
      let count = 0;
      for (const blob of blobs) {
        if (count >= MAX_DROPS) break;
        dropData[count * 4] = blob.x + MARGIN; dropData[count * 4 + 1] = blob.y + MARGIN; dropData[count * 4 + 2] = blob.r; dropData[count * 4 + 3] = 0;
        tailData[count * 2] = blob.tx; tailData[count * 2 + 1] = blob.ty;
        const tint = blob.tint || S.pillRgb;
        tintData[count * 3] = tint[0]; tintData[count * 3 + 1] = tint[1]; tintData[count * 3 + 2] = tint[2];
        count += 1;
      }
      const u = pipeline.uniforms;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(pipeline.program);
      gl.bindBuffer(gl.ARRAY_BUFFER, pipeline.buffer);
      gl.enableVertexAttribArray(pipeline.position);
      gl.vertexAttribPointer(pipeline.position, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(u.uSize, view.width + MARGIN * 2, view.height + MARGIN * 2);
      gl.uniform1f(u.uRatio, canvas.width / Math.max(1, view.width + MARGIN * 2));
      gl.uniform4fv(u.uPills, pillData);
      gl.uniform4f(u.uHover, hover.x + MARGIN, hover.y + MARGIN, hover.w / 2, hover.h / 2);
      gl.uniform4fv(u.uDrops, dropData);
      gl.uniform2fv(u.uTails, tailData);
      gl.uniform3fv(u.uTints, tintData);
      gl.uniform1i(u.uCount, count);
      gl.uniform1f(u.uSmooth, smooth);
      gl.uniform3f(u.uPill, S.pillRgb[0], S.pillRgb[1], S.pillRgb[2]);
      gl.uniform4f(u.uHoverColor, S.hoverRgb[0], S.hoverRgb[1], S.hoverRgb[2], S.hoverRgb[3] * hover.alpha);
      gl.uniform1f(u.uShadow, S.shadow);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const frame = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      const emergeTime = 0.09, absorbTime = 0.12;
      for (let i = drops.length - 1; i >= 0; i--) {
        const drop = drops[i];
        if (drop.state === "waiting") { if (now < drop.leave) continue; drop.state = "flying"; plan(drop, drop.index, now, true); }
        if (drop.state === "flying") {
          drop.emerged = Math.min(1, drop.emerged + dt / emergeTime);
          const source = pills.get(drop.source);
          if (source && drop.given < drop.mass) {
            const step = Math.min(drop.mass * (dt / emergeTime), drop.mass - drop.given);
            source.mass = Math.max(0, source.mass - step); source.outgoing = Math.max(0, source.outgoing - step); drop.given += step;
          }
          const t = clamp01((now - drop.start) / 1000 / drop.duration), eased = travelEase(t), p = drop.path;
          const x = bezier(p[0], p[2], p[4], p[6], eased), y = bezier(p[1], p[3], p[5], p[7], eased);
          if (dt > 0) { drop.vx = (x - drop.x) / dt; drop.vy = (y - drop.y) / dt; }
          drop.x = x; drop.y = y;
          if (t >= 1) drop.state = "absorbing";
        }
        if (drop.state === "absorbing") {
          const step = Math.min(1 - drop.absorbed, dt / absorbTime);
          drop.absorbed += step; drop.vx *= 0.8; drop.vy *= 0.8;
          const host = pill(drop.index);
          host.mass = Math.min(1, host.mass + drop.mass * step);
          if (drop.absorbed >= 1) drops.splice(i, 1);
        }
      }
      const zeta = 1 - 0.72 * clamp01(S.wobble), omega = 26, steps = Math.max(1, Math.ceil(dt / (1 / 240))), h = dt / steps;
      for (const [index, state] of pills) {
        for (let n = 0; n < steps; n++) { state.velocity += (omega * omega * (state.mass - state.scale) - 2 * zeta * omega * state.velocity) * h; state.scale += state.velocity * h; }
        if (index !== target && state.mass <= 0.002 && state.outgoing <= 0.002 && Math.abs(state.scale) < 0.004) pills.delete(index);
      }
      if (hover.index >= 0 && rects[hover.index]) {
        const rect = rects[hover.index], k = 1 - Math.exp(-dt / 0.06);
        hover.x += (rect.x + rect.w / 2 - hover.x) * k; hover.y += (rect.y + rect.h / 2 - hover.y) * k; hover.w += (rect.w - hover.w) * k; hover.h += (rect.h - hover.h) * k;
      }
      const hoverGoal = hover.index >= 0 && hover.index !== target ? 1 : 0;
      hover.alpha += (hoverGoal - hover.alpha) * (1 - Math.exp(-dt / 0.08));
      render();
      const host = pills.get(target);
      const resting = drops.length === 0 && (target < 0 ? pills.size === 0 : pills.size === 1 && host && Math.abs(host.mass - host.scale) < 0.0008 && Math.abs(host.velocity) < 0.004);
      const hoverRect = rects[hover.index];
      const hovering = Math.abs(hoverGoal - hover.alpha) > 0.003 || (hoverRect && Math.abs(hoverRect.x + hoverRect.w / 2 - hover.x) + Math.abs(hoverRect.w - hover.w) > 0.1);
      if (!resting || hovering) raf = requestAnimationFrame(frame);
      else { if (host) { host.mass = 1; host.scale = 1; host.velocity = 0; } hover.alpha = hoverGoal; render(); }
    };
    const wake = () => { if (raf) return; last = performance.now(); raf = requestAnimationFrame(frame); };

    const settle = (index) => {
      pills.clear(); drops.length = 0; target = index;
      if (index >= 0) { const state = pill(index); state.mass = 1; state.scale = 1; state.velocity = 0; }
      render();
    };
    const go = (index) => {
      if (index === target) return;
      if (!rects.length || reduced || (index >= 0 && !rects[index])) { settle(index); return; }
      const now = performance.now(), from = target;
      target = index;
      if (index < 0) {   // nothing selected: the pill and any droplets melt away
        drops.length = 0;
        for (const state of pills.values()) { state.mass = 0; state.outgoing = 0; }
        wake(); return;
      }
      pill(index);
      if (from < 0) { drops.length = 0; for (const [i, state] of pills) { state.mass = i === index ? 1 : 0; state.outgoing = 0; } wake(); return; }   // the pill grows where it is needed
      for (const drop of drops) {
        drop.index = index;
        if (drop.state === "flying") plan(drop, index, now, false);
        if (drop.state === "absorbing") { drop.state = "flying"; drop.mass *= 1 - drop.absorbed; drop.absorbed = 0; plan(drop, index, now, false); }
      }
      for (const other of Array.from(pills.keys())) if (other !== index) emit(other, index, now);
      wake();
    };

    nav.addEventListener("pointerover", (e) => {
      const a = e.target.closest ? e.target.closest("a") : null, index = links.indexOf(a), rect = rects[index];
      if (!rect) return;
      if (hover.alpha < 0.01) { hover.x = rect.x + rect.w / 2; hover.y = rect.y + rect.h / 2; hover.w = rect.w; hover.h = rect.h; }
      hover.index = index; wake();
    });
    nav.addEventListener("pointerleave", () => { hover.index = -1; wake(); });
    new ResizeObserver(() => { measure(); if (!drops.length) settle(target); else render(); }).observe(nav);
    measure(); settle(-1);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measure(); if (!drops.length) settle(target); });
    return { go };
  }
  // ---- photo frames: each frame takes the shape of its photo, so the whole photo shows with no bands and no cropping ----
  (function () {
    const AR = {"beach_dj_crowd":1.5,"beach_guests_cheer":1.5,"beach_jenga_duo":1.5,"beach_jenga_group":1.5,"beach_jenga_table":1.5,"beach_performers":1.5,"cave_guests":1.5,"beach_drone_map":1.333,"beach_fire_show":1.499,"beach_lounge_day":1.501,"beach_night_guests":1.501,"beach_pool_moon":0.8,"drone_center":1.778,"drone_parking":1.773,"drone_wide":1.773,"forest_aerial_day":0.563,"gfloor_bamboo":1.501,"green_room":0.886,"past_bamboo_towers":0.709,"past_fire_crowd":1.639,"beach_table_game":1.764,"beach_dj_booth":1.764,"beach_night_group":1.764,"beach_night_crowd":1.764,"sunrise_moon_couple":0.741,"sunrise_moon_dusk":1.764,"sunrise_food_pool":0.800,"sunrise_drinks_pizza":0.674,"sunrise_sea_view":0.563,"sunrise_bamboo_shade":0.856,"sunrise_palms_tables":1.355,"sunrise_night_guests":1.766,"sunrise_sunset_seats":0.893,"sunrise_loungers":0.750,"beach_aerial_map":0.563,"green_room_sunset":0.672,"green_room_dinner":1.333,"gfloor_dj_view":1,"gfloor_cave_stages":2.609,"gfloor_lasers":1.5,"halfmoon-festival-logo":6.897,"halfmoon-seal":1,"icon-512":1,"og":1.905,"past_arena_night":1.5,"past_canopy_lasers":1.5,"past_guests_canopy":1.5,"past_guests_floor":1.5,"past_lasers":1.662,"past_lasers_floor":1.5,"past_stage_back":1.5,"past_stage_gold":1.5,"past_stage_palms":1.333,"poster_2027":0.563,"poster_2027_wide":1.911,"prime_canopy":1.778,"prime_canopy_crowd":1.5,"prime_vip":1.772,"security":1.6,"site_map":2.661,"the_cave":1.341};
    const fit = (img) => {
      const inCarousel = img.parentElement.classList.contains("pc-track");
      if (inCarousel && !img.hasAttribute("data-on")) return;
      const frame = img.closest(".frame"); if (!frame || (!frame.classList.contains("fit") && getComputedStyle(img).objectFit === "cover")) return;   // tile grids fill their tiles instead
      const key = (img.getAttribute("src") || "").replace(/^.*\//, "").replace(/\.\w+(\?.*)?$/, "");
      // a carousel keeps one shape (3:2) for all its photos, so the page does not grow and shrink as they change; edges are trimmed, pressing opens the whole photo
      const fixed = inCarousel || !!img.closest(".venue-photos");   // two photos side by side keep the same shape too (owner's request)
      const ar = fixed ? 1.5 : img.naturalWidth && img.complete ? img.naturalWidth / img.naturalHeight : AR[key] || (+img.getAttribute("width") / +img.getAttribute("height"));
      if (!ar || !isFinite(ar)) return;
      frame.style.setProperty("--ar", ar.toFixed(4)); frame.classList.add("fit");
    };
    // ---- a spot with several photos: arrows and bars like the first-screen carousel, plus drag and swipe.
    // It moves only when the visitor asks, so nothing shifts while they read. Pressing the photo still opens it whole.
    // Markup: data-carousel on a .frame (or any box) that holds two or more <img>.
    document.querySelectorAll("[data-carousel]").forEach((box) => {
      const imgs = Array.from(box.children).filter((n) => n.tagName === "IMG"); if (imgs.length < 2) return;
      const make = (tag, cls) => { const n = document.createElement(tag); n.className = cls; return n; };
      const isFrame = box.classList.contains("frame"), host = box.closest(".modal-box") || box;
      const view = make("span", "pc-view"), track = make("span", "pc-track"), ui = make("span", "pc-ui"), bars = make("span", "pc-bars");
      imgs.forEach((im) => { im.draggable = false; track.appendChild(im); });
      view.appendChild(track);
      let at = 0, dx = 0, drag = null, moved = false;
      const ratio = (im) => (im.naturalWidth ? im.naturalWidth / im.naturalHeight : +im.getAttribute("width") / +im.getAttribute("height")) || 1.5;
      const place = (smooth) => { track.style.transition = smooth ? "" : "none"; track.style.transform = "translate3d(calc(" + (-at * 100) + "% + " + dx.toFixed(1) + "px), 0, 0)"; };
      const dots = imgs.map((im, n) => {
        const b = make("button", "pc-bar"); b.type = "button"; b.setAttribute("aria-label", "Photo " + (n + 1) + " of " + imgs.length);
        b.appendChild(document.createElement("i"));
        b.addEventListener("click", (e) => { e.stopPropagation(); show(n, true); });
        bars.appendChild(b); return b;
      });
      const show = (n, smooth) => {
        at = (n + imgs.length) % imgs.length; dx = 0;
        imgs.forEach((im, k) => im.toggleAttribute("data-on", k === at));
        dots.forEach((d, k) => { if (k === at) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current"); });
        if (isFrame) fit(imgs[at]); else host.style.setProperty("--ar", ratio(imgs[at]).toFixed(4));   // photo frames keep one shape; the poster box follows the poster on show
        place(smooth);
      };
      const arrow = (label, path, dir) => {
        const b = make("button", "pc-arrow"); b.type = "button"; b.setAttribute("aria-label", label);
        b.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + path + '"/></svg>';
        b.addEventListener("click", (e) => { e.stopPropagation(); show(at + dir, true); });
        return b;
      };
      ui.append(arrow("Previous photo", "M15 6l-6 6 6 6", -1), bars, arrow("Next photo", "M9 6l6 6-6 6", 1));
      ui.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") e.stopPropagation(); });   // these keys press the arrow, they do not open the photo
      box.append(view, ui);
      box.setAttribute("aria-roledescription", "carousel");
      box.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault(); e.stopPropagation(); show(at + (e.key === "ArrowRight" ? 1 : -1), true);
      });
      // drag with the mouse, swipe with a finger; up-and-down movement still scrolls the page
      box.addEventListener("pointerdown", (e) => { moved = false; if (e.button || e.target.closest(".pc-ui")) return; drag = { x: e.clientX, y: e.clientY, id: e.pointerId, on: false, t: performance.now() }; });
      box.addEventListener("pointermove", (e) => {
        if (!drag || e.pointerId !== drag.id) return;
        const mx = e.clientX - drag.x, my = e.clientY - drag.y;
        if (!drag.on) {
          if (Math.abs(mx) < 8 || Math.abs(mx) < Math.abs(my)) return;
          drag.on = true; moved = true; try { box.setPointerCapture(e.pointerId); } catch (err) {}
        }
        dx = (at === 0 && mx > 0) || (at === imgs.length - 1 && mx < 0) ? mx * 0.3 : mx;   // the ends resist
        place(false);
      });
      const end = (e) => {
        if (!drag || e.pointerId !== drag.id) return;
        const d = drag, mx = e.clientX - d.x; drag = null; if (!d.on) return;
        const quick = Math.abs(mx) / Math.max(1, performance.now() - d.t) > 0.5 && Math.abs(mx) > 24;
        const go = e.type === "pointerup" && (quick || Math.abs(mx) > (view.clientWidth || 1) * 0.2) ? (mx < 0 ? 1 : -1) : 0;
        show(Math.min(imgs.length - 1, Math.max(0, at + go)), true);
      };
      box.addEventListener("pointerup", end); box.addEventListener("pointercancel", end);
      box.addEventListener("click", (e) => { if (moved) { moved = false; e.stopImmediatePropagation(); e.preventDefault(); } }, true);   // a drag is not a press
      // the other photos load once the spot is near the screen
      const wake = () => imgs.forEach((im) => { im.loading = "eager"; });
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((seen) => { if (seen.some((x) => x.isIntersecting)) { wake(); io.disconnect(); } }, { rootMargin: "400px" });
        io.observe(box);
      } else wake();
      show(0, false);
    });
    document.querySelectorAll(".frame img.photo").forEach((img) => {
      fit(img);
      new MutationObserver(() => fit(img)).observe(img, { attributes: true, attributeFilter: ["src"] });   // the zone photo changes with the chosen zone
    });
    document.addEventListener("load", (e) => { if (e.target && e.target.matches && e.target.matches(".frame img.photo")) fit(e.target); }, true);

    // a soft light that follows the cursor over a photo, with a brighter edge near it
    if (window.matchMedia && matchMedia("(hover: hover)").matches) {
      document.querySelectorAll(".frame, .hero-carousel .carousel-card").forEach((box) => {
        const shine = document.createElement("i"); shine.className = "shine"; shine.setAttribute("aria-hidden", "true");
        box.appendChild(shine);
        box.addEventListener("pointermove", (e) => {
          const r = box.getBoundingClientRect();
          box.style.setProperty("--mx", (e.clientX - r.left).toFixed(1) + "px"); box.style.setProperty("--my", (e.clientY - r.top).toFixed(1) + "px");
        });
      });
    }
  })();

  // ---- send buttons: the React Bits "FoldSend" rebuilt without React ----
  // The paper plane folds its wings, the button shrinks around it, and on success the plane flies off and a tick appears.
  // A failed send shows a retry arrow and the button can be pressed again.
  function foldSend(el, opts) {
    const F = [
      ["M4 12 Q2 11 4 10.4 L26 3.8 Q29 3 28 6 L21 28 Q20.4 30 19.3 28 L14 18 Q13.8 17.5 13.2 17.2 Z", "M4 11 Q2 10 4 10 L28 9 Q30 9 28 11 L9 23 Q7 24 8 22 L12 16 Q12.5 15 11 14.5 Z", "M4 9 Q2 7 5 7.4 L29 11 Q31 11.4 29 13 L9 27 Q7 28 8 26 L11 16 Q11.2 15.4 10.5 15 Z"],
      ["M14 18 L27.5 4.5", "M12 15 L28 10", "M11 15.5 L29 12"],
      ["M14 18 L14 18 L14 18", "M12 15 L9 22 L15 18", "M11 15.5 L16 22 L17 14.5"]
    ];
    const FOLD = opts.fold || 480, FLIGHT = opts.flight || 570, RESET = opts.reset || 1700;
    const reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    const make = (cls) => { const n = document.createElement("span"); n.className = cls; return n; };
    const text = make("fs-text"), label = make("fs-label"), surface = make("fs-surface"), tile = make("fs-tile"), row = make("fs-row"), sr = make("fs-sr");
    while (el.firstChild) text.appendChild(el.firstChild);
    if (el.dataset.book) { text.dataset.book = el.dataset.book; delete el.dataset.book; }   // the translated words now go into the label
    label.appendChild(text);
    surface.setAttribute("aria-hidden", "true"); tile.setAttribute("aria-hidden", "true"); sr.setAttribute("role", "status");
    tile.innerHTML = '<svg class="fs-trail" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round"><path pathLength="1" d="M-6 17 Q55 14 148 -114" stroke-width="2"/><path pathLength="1" d="M2 23 Q45 22 103 -42" stroke-width="1.5"/></svg>' +
      '<span class="fs-plane"><svg class="fs-paper" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="' + F[0][0] + '"/><path d="' + F[1][0] + '"/><path d="' + F[2][0] + '" fill="currentColor" fill-opacity="0.29" stroke-width="1.45" opacity="0"/></svg></span>' +
      '<svg class="fs-status" viewBox="0 0 32 32" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.6"><path class="fs-check" pathLength="1" d="M5.5 16 L12.5 23 L26.5 9"/><path class="fs-retry" d="M5 11 A12 12 0 1 1 5 21 M5 4 V12 H13"/></svg>';
    row.append(tile, label);
    el.classList.add("fold-send"); el.dataset.state = "ready"; el.append(surface, row, sr);
    const paths = tile.querySelectorAll(".fs-paper path"), plane = tile.querySelector(".fs-plane"), trails = tile.querySelectorAll(".fs-trail path");
    const NUM = /-?\d*\.?\d+/g;
    const mix = (a, b, t) => { const A = a.match(NUM).map(Number), B = b.match(NUM).map(Number); let i = 0; return a.replace(NUM, () => { const v = A[i] + (B[i] - A[i]) * t; i++; return String(+v.toFixed(2)); }); };
    const shape = (k) => { paths.forEach((p, i) => p.setAttribute("d", F[i][k])); paths[2].setAttribute("opacity", k ? "0.85" : "0"); };
    let lock = false, version = 0, running = [];
    const setStage = (s) => {
      el.dataset.state = s;
      const pending = s === "fold" || s === "wait" || s === "fly";
      el.setAttribute("aria-busy", String(pending));
      sr.textContent = pending ? "…" : s === "done" ? "✓" : s === "error" ? "✕" : "";
    };
    function send(e) {
      if (e) e.preventDefault();
      if (el.disabled || lock) return;
      if (opts.check && !opts.check()) return;
      // an extra step the customer must agree to first: it calls back when they have, and the send then starts
      if (opts.confirm && !(e && e.agreed)) { opts.confirm(() => send({ preventDefault() {}, agreed: true })); return; }
      lock = true;
      const v = ++version, active = () => v === version, later = (ms, fn) => setTimeout(() => { if (active()) fn(); }, ms);
      const h = el.offsetHeight, w = el.offsetWidth, fold = reduce ? 0 : FOLD, flight = reduce ? 0 : FLIGHT;
      el.style.setProperty("--fs-h", h + "px"); el.style.setProperty("--fs-fold", fold + "ms");
      const finish = () => {
        setStage("done");
        later(RESET, () => { running.forEach((a) => a.cancel()); running = []; shape(0); setStage("ready"); lock = false; });
        if (opts.onSuccess) opts.onSuccess();
      };
      let folded = false, result = "pending";
      const settle = () => {
        if (!active() || !folded) return;
        if (result === "pending") { setStage("wait"); return; }
        if (result === "failed") { lock = false; shape(0); setStage("error"); return; }
        if (!flight || !plane.animate) { finish(); return; }
        setStage("fly");
        const travel = Math.min(w * 0.78, h * 2.35), at = (x, y, r, rx, s) => "translate(" + x + "px," + y + "px) rotate(" + r + "deg) rotateX(" + rx + "deg) scale(" + s + ")";
        running.push(plane.animate([
          { transform: at(0, 0, 0, 0, 1), opacity: 1, offset: 0 }, { transform: at(-6, 2, 6, 23, 0.94), opacity: 1, offset: 0.18 },
          { transform: at(travel * 0.15, -h * 0.1, -6, 4, 1.1), opacity: 1, offset: 0.46 }, { transform: at(travel * 0.57, -h * 0.76, -23, -24, 0.94), opacity: 0.92, offset: 0.74 },
          { transform: at(travel, -h * 2.2, -43, -55, 0.55), opacity: 0, offset: 1 }], { duration: flight, easing: "ease-in", fill: "forwards" }));
        trails.forEach((p) => running.push(p.animate([
          { strokeDasharray: "0 1", strokeDashoffset: "0", opacity: 0, offset: 0 }, { strokeDasharray: "0.16 1", strokeDashoffset: "0", opacity: 0.5, offset: 0.4 },
          { strokeDasharray: "0.28 1", strokeDashoffset: "-0.24", opacity: 0.36, offset: 0.7 }, { strokeDasharray: "0 1", strokeDashoffset: "-0.98", opacity: 0, offset: 1 }], { duration: flight, easing: "ease-in", fill: "forwards" })));
        later(flight, finish);
      };
      setStage("fold");
      if (fold) {
        const t0 = performance.now();
        const step = (now) => {
          if (!active() || folded) return;
          const t = Math.min(1, (now - t0) / fold), k = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          paths.forEach((p, i) => p.setAttribute("d", k < 0.5 ? mix(F[i][0], F[i][1], k * 2) : mix(F[i][1], F[i][2], (k - 0.5) * 2)));
          paths[2].setAttribute("opacity", (0.85 * Math.min(1, k * 2)).toFixed(2));
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
      later(fold, () => { folded = true; shape(2); settle(); });
      Promise.resolve().then(() => opts.onSend && opts.onSend()).then(() => { result = "sent"; settle(); }, () => { result = "failed"; settle(); });
    }
    el.addEventListener("click", send);
  }

  // ---- leaving for another website: a short "on your way" screen before the other site opens ----
  (function () {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const NAMES = [[/(^|\.)wa\.me$|whatsapp/, "WhatsApp"], [/maps\.app\.goo\.gl|google\.[a-z.]+$/, "Google Maps"], [/youtu\.?be/, "YouTube"], [/instagram/, "Instagram"], [/facebook|fb\.com/, "Facebook"]];
    let box = null, timers = [];
    const build = () => {
      box = document.createElement("div"); box.className = "leave"; box.id = "leave";
      if (box.showPopover) box.setAttribute("popover", "manual");
      box.innerHTML = '<div class="leave-glow" aria-hidden="true"></div><div class="leave-row"><img src="img/halfmoon-mark-white.png" alt="Halfmoon Magic Forest" width="54" height="54"><span class="leave-beam" aria-hidden="true"><i></i><i></i><i></i></span><b class="leave-dest"></b></div><a class="leave-go" target="_blank" rel="noopener"><span></span><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></a>';
      document.body.appendChild(box);
      box.addEventListener("click", (e) => { if (!e.target.closest(".leave-go")) hide(); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape" && box.classList.contains("on")) hide(); });
      document.addEventListener("visibilitychange", () => { if (!document.hidden && box.classList.contains("gone")) hide(); });
    };
    const hide = () => {
      timers.forEach(clearTimeout); timers = [];
      box.classList.remove("show", "on", "gone");
      try { if (box.hidePopover && box.matches(":popover-open")) box.hidePopover(); } catch (e) {}
    };
    function leave(url, blank) {
      if (!box) build();
      hide();
      let host = ""; try { host = new URL(url).hostname.replace(/^www\./, ""); } catch (e) {}
      const known = NAMES.find((n) => n[0].test(host));
      box.querySelector(".leave-dest").textContent = known ? known[1] : host;
      const go = box.querySelector(".leave-go"); go.href = url; go.target = blank ? "_blank" : "_self"; go.querySelector("span").textContent = host;
      try { if (box.showPopover) box.showPopover(); } catch (e) {}
      box.classList.add("show"); void box.offsetWidth; box.classList.add("on");
      timers.push(setTimeout(() => {
        box.classList.add("gone");
        if (blank) { const a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noopener"; a.click(); }
        else location.href = url;
      }, 720));
      if (blank) timers.push(setTimeout(hide, 4200));   // stays a moment with a link, in case the browser held the new tab back
    }
    document.addEventListener("click", (e) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a || a.closest(".leave, .fold-send") || a.hasAttribute("download")) return;
      let u; try { u = new URL(a.href, location.href); } catch (err) { return; }
      if (!/^https?:$/.test(u.protocol) || u.host === location.host) return;
      e.preventDefault();
      leave(u.href, a.target === "_blank");
    });
  })();

  // ---- founder card: the React Bits "ReflectiveCard" rebuilt without React ----
  // A brushed-metal plate that tilts toward the pointer; a band of light sweeps across it and a glare follows the cursor.
  // Same plate shader as the original, reflecting its soft studio (no video or camera), tinted in the site's gold.
  (function () {
    const root = document.getElementById("founderCard");
    if (!root || !window.ResizeObserver) return;
    const body = root.querySelector(".rcard-body"), canvas = root.querySelector(".rcard-canvas");
    const S = { tint: [0.953, 0.851, 0.557].map((c) => Math.pow(c, 2.2)), metalness: 1, roughness: 0.3, blur: 6, warp: 0.6, warpScale: 1, shine: 1, bevel: 3, glare: 0.5, tilt: 10, radius: 24 };
    const VERTEX = "#version 300 es\nin vec2 aPosition;\nout vec2 vUv;\nvoid main() {\n  vUv = aPosition * 0.5 + 0.5;\n  gl_Position = vec4(aPosition, 0.0, 1.0);\n}";
    const PLATE = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform vec2 uSize;
uniform float uRadius;
uniform float uScale;
uniform mat3 uRotate;
uniform float uBlur;
uniform float uRough;
uniform float uMetal;
uniform vec3 uTint;
uniform float uWarp;
uniform float uWarpScale;
uniform float uShine;
uniform float uBevel;
uniform float uGlare;
uniform vec2 uPointer;
const float VIEW = 900.0;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec2 hash2(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy) * 2.0 - 1.0;
}
vec3 gradientNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec2 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  vec2 ga = hash2(i);
  vec2 gb = hash2(i + vec2(1.0, 0.0));
  vec2 gc = hash2(i + vec2(0.0, 1.0));
  vec2 gd = hash2(i + vec2(1.0, 1.0));
  float va = dot(ga, f);
  float vb = dot(gb, f - vec2(1.0, 0.0));
  float vc = dot(gc, f - vec2(0.0, 1.0));
  float vd = dot(gd, f - vec2(1.0, 1.0));
  float k = va - vb - vc + vd;
  float value = va + u.x * (vb - va) + u.y * (vc - va) + u.x * u.y * k;
  vec2 slope = ga + u.x * (gb - ga) + u.y * (gc - ga) + u.x * u.y * (ga - gb - gc + gd) + du * (u.yx * k + vec2(vb, vc) - va);
  return vec3(value, slope);
}
float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float erf(float x) {
  float x2 = x * x;
  return sign(x) * sqrt(1.0 - exp(-x2 * (1.2732395 + 0.147 * x2) / (1.0 + 0.147 * x2)));
}
float band(float x, float halfWidth, float sigma) {
  float s = 1.4142136 * max(sigma, 0.0001);
  return 0.5 * (erf((x + halfWidth) / s) - erf((x - halfWidth) / s));
}
float strip(vec2 q, vec2 center, vec2 dir, float halfWidth, vec2 sigma) {
  vec2 normal = vec2(-dir.y, dir.x);
  return band(dot(q - center, normal), halfWidth, length(sigma * normal));
}
const vec2 SWEEP = vec2(0.5, 0.86);
float softbox(vec2 q, vec2 sigma) {
  float key = strip(q, vec2(-0.1, -0.16), normalize(SWEEP), 0.022, sigma + 0.018);
  float top = band(q.y + 0.6, 0.12, sigma.y + 0.05);
  float side = band(q.x - 0.46, 0.05, sigma.x + 0.05);
  return key + top * 0.8 + side * 0.35;
}
float room(vec2 q, vec2 sigma) {
  float fall = smoothstep(-0.55, 0.5, q.y);
  float flag = strip(q, vec2(0.24, -0.02), normalize(SWEEP), 0.09, sigma + 0.08);
  return mix(0.85, 0.12, fall) * (1.0 - 0.6 * flag);
}
void main() {
  vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uSize;
  vec2 halfSize = uSize * 0.5;
  float r = min(uRadius, min(halfSize.x, halfSize.y));
  vec2 corner = abs(p) - halfSize + r;
  vec2 side = vec2(p.x >= 0.0 ? 1.0 : -1.0, p.y >= 0.0 ? 1.0 : -1.0);
  float d;
  vec2 outward;
  if (corner.x > 0.0 && corner.y > 0.0) {
    d = length(corner) - r;
    outward = normalize(corner) * side;
  } else if (corner.x > corner.y) {
    d = corner.x - r;
    outward = vec2(side.x, 0.0);
  } else {
    d = corner.y - r;
    outward = vec2(0.0, side.y);
  }
  float coverage = clamp(0.5 - d * uScale, 0.0, 1.0);
  float chamferWidth = min(uBevel, max(r, 1.0));
  float chamfer = chamferWidth > 0.01 ? 1.0 - smoothstep(0.0, chamferWidth, -d) : 0.0;
  vec2 slope = outward * chamfer;

  vec2 wp = p / (220.0 * uWarpScale);
  vec3 w1 = gradientNoise(wp);
  vec3 w2 = gradientNoise(wp * 2.07 + 13.7);
  vec2 ripple = (w1.yz + w2.yz * 0.5) * uWarp;
  slope += ripple * 0.008;

  float grain = valueNoise(vec2(p.x * 0.008, p.y * 0.55)) * 0.45 + valueNoise(vec2(p.x * 0.019 + 3.7, p.y * 0.23)) * 0.35 + valueNoise(vec2(p.x * 0.004 + 9.2, p.y * 0.09)) * 0.2;
  float brush = uRough * uRough;
  slope.y += (grain - 0.5) * brush * 0.004;

  vec3 normal = uRotate * normalize(vec3(slope, 1.0));
  vec3 position = uRotate * vec3(p, 0.0);
  vec3 view = normalize(position - vec3(0.0, 0.0, VIEW));
  vec3 bounce = reflect(view, normal);
  vec2 q = bounce.xy / max(bounce.z, 0.2);

  vec2 footprint = fwidth(q);
  vec2 sigma = sqrt(vec2(uBlur / VIEW) * vec2(uBlur / VIEW) + footprint * footprint * 0.5);
  sigma += vec2(0.004, 0.05) * uRough;

  vec3 scene = vec3(room(q, sigma));
  scene *= 1.0 + (grain - 0.5) * brush * 0.3;

  vec2 toPointer = (uPointer - p) / (120.0 + uBlur * 4.0);
  vec2 spread = toPointer * vec2(1.0, 1.0 / (1.0 + 2.5 * uRough));
  float reach = dot(spread, spread);
  float glint = max(1.0 + 3.0 * dot(slope, toPointer), 0.0);
  float glare = (exp(-reach * 1.6) + exp(-reach * 0.35) * 0.15) * glint * uGlare * (1.0 + 0.8 * (grain - 0.5) * brush);
  float highlight = (softbox(q, sigma) * uShine + glare) * mix(0.4, 1.0, uMetal);

  vec3 color = vec3(0.005, 0.005, 0.006) + uTint * (scene * 0.05 * uMetal + highlight * 0.36);
  color = min(color, 0.7) + 0.3 * (1.0 - exp(-max(color - 0.7, 0.0) / 0.3));
  color = pow(clamp(color, 0.0, 1.0), vec3(1.0 / 2.2));
  color += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  color = clamp(color, 0.0, 1.0);
  fragColor = vec4(color * coverage, coverage);
}`;
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const reduced = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false });
    let prog = null, uni = {};
    if (gl) {
      const compile = (type, src) => { const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh); return sh; };
      const p = gl.createProgram();
      gl.attachShader(p, compile(gl.VERTEX_SHADER, VERTEX)); gl.attachShader(p, compile(gl.FRAGMENT_SHADER, PLATE));
      gl.bindAttribLocation(p, 0, "aPosition"); gl.linkProgram(p);
      if (gl.getProgramParameter(p, gl.LINK_STATUS)) {
        prog = p;
        ["uSize", "uRadius", "uScale", "uRotate", "uBlur", "uRough", "uMetal", "uTint", "uWarp", "uWarpScale", "uShine", "uBevel", "uGlare", "uPointer"].forEach((n) => { uni[n] = gl.getUniformLocation(p, n); });
        const buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
      }
    }
    if (!prog) root.classList.add("rcard-flat");   // no WebGL: a plain dark plate with a gold edge

    const x = { p: 0, v: 0, target: 0 }, y = { p: 0, v: 0, target: 0 }, light = { p: 0, target: 0 }, pointer = { x: 0, y: 0 };
    const size = { width: body.offsetWidth, height: body.offsetHeight, scale: 1 }, rotation = new Float32Array(9);
    let presence = 1, presenceStart = 0, slowUntil = 0, touchId = null, raf = 0, last = 0, visible = false, started = false, resizePending = true;

    const write = () => {
      const angle = reduced ? 0 : S.tilt, eased = 1 - Math.pow(1 - presence, 3);
      root.style.setProperty("--rc-rotate-x", (y.p * angle).toFixed(3) + "deg");
      root.style.setProperty("--rc-rotate-y", (-x.p * angle).toFixed(3) + "deg");
      root.style.setProperty("--rc-presence", eased.toFixed(4));
      root.style.setProperty("--rc-lift", ((1 - eased) * 14).toFixed(2) + "px");
    };
    const draw = () => {
      if (!prog) return;
      const angle = (reduced ? 0 : S.tilt) * (Math.PI / 180), rx = y.p * angle, ry = -x.p * angle;
      const cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry);
      rotation.set([cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy]);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(prog);
      gl.uniform2f(uni.uSize, size.width, size.height);
      gl.uniform1f(uni.uRadius, S.radius);
      gl.uniform1f(uni.uScale, canvas.width / Math.max(1, size.width));
      gl.uniformMatrix3fv(uni.uRotate, false, rotation);
      gl.uniform1f(uni.uBlur, S.blur); gl.uniform1f(uni.uRough, S.roughness); gl.uniform1f(uni.uMetal, S.metalness);
      gl.uniform3fv(uni.uTint, S.tint);
      gl.uniform1f(uni.uWarp, S.warp); gl.uniform1f(uni.uWarpScale, S.warpScale); gl.uniform1f(uni.uShine, S.shine); gl.uniform1f(uni.uBevel, S.bevel);
      gl.uniform1f(uni.uGlare, S.glare * light.p);
      gl.uniform2f(uni.uPointer, pointer.x, pointer.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const frame = (now) => {
      raf = 0;
      if (resizePending) {
        resizePending = false;
        size.width = body.offsetWidth; size.height = body.offsetHeight; size.scale = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(size.width * size.scale)), h = Math.max(1, Math.round(size.height * size.scale));
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      }
      const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now;
      const slow = now < slowUntil, stiffness = slow ? 24 : 120, damping = slow ? 9 : 16, steps = Math.max(1, Math.ceil(dt / (1 / 120))), h = dt / steps;
      for (let i = 0; i < steps; i++) [x, y].forEach((a) => { a.v += (stiffness * (a.target - a.p) - damping * a.v) * h; a.p += a.v * h; });
      const tau = light.target > light.p ? 0.18 : slow ? 0.9 : 0.45;
      light.p += (light.target - light.p) * (1 - Math.exp(-dt / tau));
      if (presence < 1) presence = clamp((now - presenceStart) / 650, 0, 1);
      const moving = Math.abs(x.target - x.p) > 0.0005 || Math.abs(y.target - y.p) > 0.0005 || Math.abs(x.v) > 0.0005 || Math.abs(y.v) > 0.0005 || Math.abs(light.target - light.p) > 0.002 || presence < 1;
      if (!moving) { x.p = x.target; y.p = y.target; x.v = 0; y.v = 0; light.p = light.target; }
      write(); draw();
      if (moving && visible && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const wake = () => { if (raf || !visible || document.hidden) return; last = performance.now(); raf = requestAnimationFrame(frame); };
    const aim = (nx, ny, on) => { x.target = clamp(nx, -1, 1); y.target = clamp(ny, -1, 1); light.target = on ? 1 : 0; slowUntil = 0; wake(); };
    const aimAt = (e) => {
      const rect = root.getBoundingClientRect(); if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1, ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointer.x = nx * size.width * 0.5; pointer.y = ny * size.height * 0.5;
      aim(nx, ny, true);
    };
    root.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") aimAt(e); });
    root.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" || e.pointerId === touchId) aimAt(e); });
    root.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") aim(0, 0, false); });
    root.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse") return; touchId = e.pointerId; aimAt(e); });
    const lift = (e) => { if (e.pointerId !== touchId) return; touchId = null; aim(0, 0, false); };
    root.addEventListener("pointerup", lift); root.addEventListener("pointercancel", lift);
    new ResizeObserver(() => { resizePending = true; wake(); }).observe(body);
    document.addEventListener("visibilitychange", wake);
    if (!reduced) { root.style.setProperty("--rc-presence", "0"); root.style.setProperty("--rc-lift", "14px"); }
    new IntersectionObserver((entries) => {
      visible = entries.some((en) => en.isIntersecting);
      if (visible && !started) {   // first time on screen: fade in while the light sweeps across once
        started = true;
        if (!reduced) { x.p = 0.62; y.p = -0.55; light.p = 1; pointer.x = 0.62 * body.offsetWidth * 0.5; pointer.y = -0.55 * body.offsetHeight * 0.5; presence = 0; presenceStart = performance.now(); slowUntil = presenceStart + 1400; }
      }
      wake();
    }, { threshold: 0.15 }).observe(root);
  })();

  // ---- drop-downs: every <select> opens the site's own list instead of the browser's grey one ----
  // The real <select> stays in the page as the source of truth (value, change events, label, validation); it is only hidden.
  (function () {
    const valueProp = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value");
    const indexProp = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "selectedIndex");
    const ICON = (cls, inner) => '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + "</svg>";
    let current = null, uid = 0;

    // Language list flags, drawn here (30 x 20) so they look the same on every device: Windows has no flag emoji.
    // One country stands for each language: English UK, Chinese China, Spanish Spain, Arabic UAE, Portuguese Brazil.
    const FLAGS = {
      en: '<rect x="0" y="0" width="30" height="20" fill="#012169"/><path d="M0,0 30,20M30,0 0,20" stroke="#fff" stroke-width="4"/><path d="M0,0 30,20M30,0 0,20" stroke="#C8102E" stroke-width="1.4"/><path d="M15,0V20M0,10H30" stroke="#fff" stroke-width="6.6"/><path d="M15,0V20M0,10H30" stroke="#C8102E" stroke-width="4"/>',
      th: '<rect x="0" y="0" width="30" height="3.33" fill="#A51931"/><rect x="0" y="3.33" width="30" height="3.33" fill="#F4F5F8"/><rect x="0" y="6.67" width="30" height="6.67" fill="#2D2A4A"/><rect x="0" y="13.33" width="30" height="3.33" fill="#F4F5F8"/><rect x="0" y="16.67" width="30" height="3.33" fill="#A51931"/>',
      zh: '<rect x="0" y="0" width="30" height="20" fill="#EE1C25"/><g fill="#FFDE00"><polygon points="5,2 5.67,4.07 7.85,4.07 6.09,5.35 6.76,7.43 5,6.15 3.24,7.43 3.91,5.35 2.15,4.07 4.33,4.07"/><polygon points="9.14,2.51 9.62,1.97 9.25,1.34 9.91,1.63 10.39,1.08 10.33,1.8 11,2.09 10.29,2.25 10.22,2.97 9.85,2.35"/><polygon points="11.01,4.14 11.66,3.82 11.56,3.1 12.07,3.62 12.72,3.3 12.38,3.95 12.88,4.47 12.17,4.34 11.83,4.99 11.73,4.27"/><polygon points="11.04,6.73 11.76,6.7 11.96,6 12.21,6.68 12.94,6.66 12.37,7.1 12.62,7.79 12.01,7.38 11.44,7.83 11.64,7.13"/><polygon points="9.22,8.38 9.9,8.63 10.35,8.06 10.32,8.79 11,9.05 10.3,9.24 10.26,9.96 9.87,9.36 9.16,9.55 9.62,8.98"/></g>',
      hi: '<rect x="0" y="0" width="30" height="6.67" fill="#FF9933"/><rect x="0" y="6.67" width="30" height="6.67" fill="#fff"/><rect x="0" y="13.33" width="30" height="6.67" fill="#138808"/><g fill="none" stroke="#000080"><circle cx="15" cy="10" r="2.6" stroke-width="0.55"/><path d="M15,10L17.6,10M15,10L17.25,11.3M15,10L16.3,12.25M15,10L15,12.6M15,10L13.7,12.25M15,10L12.75,11.3M15,10L12.4,10M15,10L12.75,8.7M15,10L13.7,7.75M15,10L15,7.4M15,10L16.3,7.75M15,10L17.25,8.7" stroke-width="0.3"/></g>',
      es: '<rect x="0" y="0" width="30" height="5" fill="#AA151B"/><rect x="0" y="5" width="30" height="10" fill="#F1BF00"/><rect x="0" y="15" width="30" height="5" fill="#AA151B"/>',
      fr: '<rect x="0" y="0" width="10" height="20" fill="#0055A4"/><rect x="10" y="0" width="10" height="20" fill="#fff"/><rect x="20" y="0" width="10" height="20" fill="#EF4135"/>',
      ar: '<rect x="0" y="0" width="30" height="6.67" fill="#009739"/><rect x="0" y="6.67" width="30" height="6.67" fill="#fff"/><rect x="0" y="13.33" width="30" height="6.67" fill="#000"/><rect x="0" y="0" width="7.5" height="20" fill="#EF3340"/>',
      pt: '<rect x="0" y="0" width="30" height="20" fill="#009C3B"/><polygon points="15,2.2 27,10 15,17.8 3,10" fill="#FFDF00"/><circle cx="15" cy="10" r="4.6" fill="#002776"/><path d="M10.55,9Q15.5,8 19.3,11.5" fill="none" stroke="#fff" stroke-width="0.9"/>',
      ru: '<rect x="0" y="0" width="30" height="6.67" fill="#fff"/><rect x="0" y="6.67" width="30" height="6.67" fill="#0039A6"/><rect x="0" y="13.33" width="30" height="6.67" fill="#D52B1E"/>',
      de: '<rect x="0" y="0" width="30" height="6.67" fill="#000"/><rect x="0" y="6.67" width="30" height="6.67" fill="#DD0000"/><rect x="0" y="13.33" width="30" height="6.67" fill="#FFCE00"/>',
      ja: '<rect x="0" y="0" width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#BC002D"/>',
      ko: '<rect x="0" y="0" width="30" height="20" fill="#fff"/><g transform="translate(15 10) rotate(33.69)"><circle r="5" fill="#0047A0"/><path d="M-5,0A5,5 0 0 1 5,0A2.5,2.5 0 0 0 0,0A2.5,2.5 0 0 1 -5,0Z" fill="#CD2E3A"/></g><g transform="rotate(213.69 15 10)"><rect x="22" y="7.5" width="0.8" height="5" fill="#000"/><rect x="23.25" y="7.5" width="0.8" height="5" fill="#000"/><rect x="24.5" y="7.5" width="0.8" height="5" fill="#000"/></g><g transform="rotate(33.69 15 10)"><rect x="22" y="7.5" width="0.8" height="2.25" fill="#000"/><rect x="22" y="10.25" width="0.8" height="2.25" fill="#000"/><rect x="23.25" y="7.5" width="0.8" height="2.25" fill="#000"/><rect x="23.25" y="10.25" width="0.8" height="2.25" fill="#000"/><rect x="24.5" y="7.5" width="0.8" height="2.25" fill="#000"/><rect x="24.5" y="10.25" width="0.8" height="2.25" fill="#000"/></g><g transform="rotate(-33.69 15 10)"><rect x="22" y="7.5" width="0.8" height="2.25" fill="#000"/><rect x="22" y="10.25" width="0.8" height="2.25" fill="#000"/><rect x="23.25" y="7.5" width="0.8" height="5" fill="#000"/><rect x="24.5" y="7.5" width="0.8" height="2.25" fill="#000"/><rect x="24.5" y="10.25" width="0.8" height="2.25" fill="#000"/></g><g transform="rotate(146.31 15 10)"><rect x="22" y="7.5" width="0.8" height="5" fill="#000"/><rect x="23.25" y="7.5" width="0.8" height="2.25" fill="#000"/><rect x="23.25" y="10.25" width="0.8" height="2.25" fill="#000"/><rect x="24.5" y="7.5" width="0.8" height="5" fill="#000"/></g>',
      it: '<rect x="0" y="0" width="10" height="20" fill="#009246"/><rect x="10" y="0" width="10" height="20" fill="#fff"/><rect x="20" y="0" width="10" height="20" fill="#CE2B37"/>',
      id: '<rect x="0" y="0" width="30" height="10" fill="#CE1126"/><rect x="0" y="10" width="30" height="10" fill="#fff"/>',
      he: '<rect x="0" y="0" width="30" height="20" fill="#fff"/><rect x="0" y="2.2" width="30" height="2.6" fill="#0038B8"/><rect x="0" y="15.2" width="30" height="2.6" fill="#0038B8"/><g fill="none" stroke="#0038B8" stroke-width="0.7"><polygon points="15,6.5 18.03,11.75 11.97,11.75"/><polygon points="15,13.5 11.97,8.25 18.03,8.25"/></g>',
    };

    function enhance(select) {
      if (select._dd || select.multiple || select.hidden || !select.parentNode) return;
      select._dd = true;
      const isLang = select.dataset.dd === "lang";
      const wrap = document.createElement("span"); wrap.className = "dd" + (isLang ? " dd-lang" : "") + (select.classList.contains("st-sort") ? " dd-inline" : "");
      const btn = document.createElement("button"); btn.type = "button"; btn.className = "dd-btn";
      btn.setAttribute("role", "combobox"); btn.setAttribute("aria-haspopup", "listbox"); btn.setAttribute("aria-expanded", "false");
      const valueEl = document.createElement("span"); valueEl.className = "dd-value";
      const codeEl = document.createElement("span"); codeEl.className = "dd-code";
      // the language button shows the flag of the language in use (sync fills it in)
      btn.innerHTML = isLang ? '<svg class="dd-flag" viewBox="0 0 30 20" aria-hidden="true"></svg>' : "";
      const flagEl = btn.querySelector(".dd-flag");
      btn.append(valueEl); if (isLang) btn.append(codeEl);
      btn.insertAdjacentHTML("beforeend", ICON("dd-chev", '<path d="M6 9l6 6 6-6"/>'));
      const panel = document.createElement("div"); panel.className = "dd-panel"; panel.hidden = true;
      // shown in the browser's top layer where that exists: above the top bar and bottom bar, and never shifted by an animated parent
      const onTop = typeof panel.showPopover === "function";
      if (onTop) panel.setAttribute("popover", "manual");
      const list = document.createElement("ul"); list.className = "dd-list"; list.id = "ddList" + (++uid); list.setAttribute("role", "listbox");
      btn.setAttribute("aria-controls", list.id);
      let search = null, items = [], active = null, typed = "", typedAt = 0;
      select.parentNode.insertBefore(wrap, select);
      wrap.append(select, btn, panel);
      select.classList.add("dd-native"); select.tabIndex = -1; select.setAttribute("aria-hidden", "true");

      const sync = () => {
        const o = select.options[select.selectedIndex];
        valueEl.textContent = o ? o.textContent : "";
        codeEl.textContent = (valueProp.get.call(select) || "").toUpperCase();
        if (flagEl) flagEl.innerHTML = FLAGS[valueProp.get.call(select)] || "";
        btn.disabled = select.disabled;
        const name = select.getAttribute("aria-label") || (select.labels && select.labels[0] ? select.labels[0].textContent.trim() : "");
        if (name) { btn.setAttribute("aria-label", name + (o ? ": " + o.textContent : "")); list.setAttribute("aria-label", name); }
        items.forEach((li) => li.setAttribute("aria-selected", String(+li.dataset.index === select.selectedIndex)));
      };
      // setting .value or .selectedIndex from code keeps the button in step
      Object.defineProperty(select, "value", { configurable: true, get() { return valueProp.get.call(this); }, set(v) { valueProp.set.call(this, v); sync(); } });
      Object.defineProperty(select, "selectedIndex", { configurable: true, get() { return indexProp.get.call(this); }, set(v) { indexProp.set.call(this, v); sync(); } });

      const setActive = (li, scroll) => {
        if (active) active.classList.remove("active");
        active = li || null;
        const holder = search || btn;
        if (!active) { holder.removeAttribute("aria-activedescendant"); return; }
        active.classList.add("active"); holder.setAttribute("aria-activedescendant", active.id);
        if (scroll) {
          const top = active.offsetTop - list.offsetTop, bottom = top + active.offsetHeight;
          if (top < list.scrollTop) list.scrollTop = top - 4; else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight + 4;
        }
      };
      const shown = () => items.filter((li) => !li.hidden && li.getAttribute("aria-disabled") !== "true");
      const move = (step) => { const v = shown(); if (!v.length) return; const at = v.indexOf(active); setActive(v[Math.max(0, Math.min(v.length - 1, at < 0 ? (step > 0 ? 0 : v.length - 1) : at + step))], true); };
      const build = () => {
        list.textContent = ""; items = []; active = null;
        Array.from(select.options).forEach((o, i) => {
          if (o.hidden) return;
          const li = document.createElement("li"); li.className = "dd-opt"; li.id = list.id + "-" + i; li.dataset.index = i; li.setAttribute("role", "option"); li.textContent = o.textContent;
          if (isLang && FLAGS[o.value]) li.insertAdjacentHTML("afterbegin", '<svg class="dd-flag" viewBox="0 0 30 20" aria-hidden="true">' + FLAGS[o.value] + "</svg>");
          if (o.lang) li.lang = o.lang;
          if (o.disabled) li.setAttribute("aria-disabled", "true");
          li.setAttribute("aria-selected", String(i === select.selectedIndex));
          list.append(li); items.push(li);
        });
        if (!isLang && items.length > 14 && !search) {   // long lists (countries) get a search box
          search = document.createElement("input"); search.type = "text"; search.className = "dd-search"; search.autocomplete = "off"; search.spellcheck = false;
          search.setAttribute("role", "combobox"); search.setAttribute("aria-controls", list.id); search.setAttribute("aria-expanded", "true"); search.setAttribute("aria-label", btn.getAttribute("aria-label") || "");
          panel.prepend(search);
          search.addEventListener("input", () => {
            const q = search.value.trim().toLowerCase();
            items.forEach((li) => { li.hidden = !!q && li.textContent.toLowerCase().indexOf(q) < 0; });
            setActive(shown()[0] || null, true); place();
          });
          search.addEventListener("keydown", keys);
        }
      };
      const place = () => {
        panel.style.left = "0px"; panel.style.top = "0px"; panel.style.maxHeight = "";
        const b = btn.getBoundingClientRect(), vw = window.innerWidth, vh = window.innerHeight;
        panel.style.minWidth = Math.round(b.width) + "px";
        let origin = { left: 0, top: 0 };
        if (!onTop) {   // where a fixed box at 0,0 really lands: an ancestor with a filter or transform shifts it
          const probe = document.createElement("span"); probe.style.cssText = "position:fixed;left:0;top:0;width:0;height:0";
          wrap.append(probe); origin = probe.getBoundingClientRect(); probe.remove();
        }
        // outside pop-up windows the list keeps clear of the top bar and the phone bottom bar, which sit above the page
        const free = onTop || !!wrap.closest("dialog"), head = document.getElementById("header") || document.querySelector(".site-header"), dock = document.getElementById("dock");
        const dockOn = dock && getComputedStyle(dock).display !== "none" && !dock.classList.contains("away");
        const topLimit = free || !head ? 8 : Math.max(8, head.getBoundingClientRect().bottom + 6);
        const bottomLimit = free || !dockOn ? vh - 8 : dock.getBoundingClientRect().top - 6;
        const below = bottomLimit - b.bottom - 6, above = b.top - 6 - topLimit, want = Math.min(panel.scrollHeight + 2, 400);
        const up = below < Math.min(want, 240) && above > below;
        panel.style.maxHeight = Math.max(130, Math.min(want, up ? above : below)) + "px";
        panel.dataset.side = up ? "up" : "down";
        const pw = panel.offsetWidth, ph = panel.offsetHeight, rtl = getComputedStyle(wrap).direction === "rtl";
        const left = Math.max(8, Math.min(rtl ? b.right - pw : b.left, vw - pw - 8)), top = up ? b.top - 6 - ph : b.bottom + 6;
        panel.style.left = (left - origin.left) + "px"; panel.style.top = (top - origin.top) + "px";
      };
      const close = (refocus) => {
        if (panel.hidden) return;
        if (onTop) try { panel.hidePopover(); } catch (err) {}
        panel.hidden = true; wrap.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); btn.removeAttribute("aria-activedescendant");
        if (current && current.wrap === wrap) current = null;
        if (refocus) btn.focus();
      };
      const open = () => {
        if (!panel.hidden || select.disabled) return;
        if (current) current.close();
        build();
        if (search) { search.value = ""; }
        panel.hidden = false; wrap.classList.add("open"); btn.setAttribute("aria-expanded", "true");
        if (onTop) try { panel.showPopover(); } catch (err) {}
        current = { wrap, close, place };
        panel.style.animation = "none";   // sized at rest, then the opening animation plays
        place(); void panel.offsetWidth; panel.style.animation = "";
        [200, 500, 900].forEach((ms) => setTimeout(() => { if (!panel.hidden) place(); }, ms));   // follow a section that is still sliding into view
        setActive(items.find((li) => +li.dataset.index === select.selectedIndex) || shown()[0] || null, true);
        if (search) search.focus({ preventScroll: true });
      };
      const choose = (li, keepOpen) => {
        if (!li || li.getAttribute("aria-disabled") === "true") return;
        const i = +li.dataset.index;
        if (i !== select.selectedIndex) {
          indexProp.set.call(select, i); sync();
          select.dispatchEvent(new Event("input", { bubbles: true })); select.dispatchEvent(new Event("change", { bubbles: true }));
        }
        if (!keepOpen) close(true);
      };
      function keys(e) {
        const isOpen = !panel.hidden, onSearch = e.currentTarget === search;
        if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (!isOpen) open(); else move(e.key === "ArrowDown" ? 1 : -1); }
        else if (e.key === "Home" && isOpen && !onSearch) { e.preventDefault(); setActive(shown()[0], true); }
        else if (e.key === "End" && isOpen && !onSearch) { e.preventDefault(); const v = shown(); setActive(v[v.length - 1], true); }
        else if (e.key === "Enter" || (e.key === " " && !onSearch)) { e.preventDefault(); if (isOpen) choose(active); else open(); }
        else if (e.key === "Escape" && isOpen) { e.preventDefault(); e.stopPropagation(); close(true); }
        else if (e.key === "Tab") close(false);
        else if (!onSearch && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {   // type a letter to jump, as in a normal drop-down
          const now = Date.now(); typed = now - typedAt > 700 ? e.key : typed + e.key; typedAt = now;
          if (!isOpen) build();
          const hit = shown().find((li) => li.textContent.trim().toLowerCase().indexOf(typed.toLowerCase()) === 0);
          if (hit) { if (isOpen) setActive(hit, true); else choose(hit, true); }
        }
      }
      btn.addEventListener("click", () => { if (panel.hidden) open(); else close(false); });
      btn.addEventListener("keydown", keys);
      list.addEventListener("pointermove", (e) => { const li = e.target.closest(".dd-opt"); if (li && li !== active && li.getAttribute("aria-disabled") !== "true") setActive(li, false); });
      list.addEventListener("click", (e) => choose(e.target.closest(".dd-opt")));
      select.addEventListener("focus", () => btn.focus());
      select.addEventListener("change", sync);
      new MutationObserver(() => { sync(); if (!panel.hidden) { build(); place(); } }).observe(select, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["disabled", "aria-label"] });
      panel.append(list);
      sync();
    }

    document.addEventListener("pointerdown", (e) => { if (current && !current.wrap.contains(e.target)) current.close(false); });
    window.addEventListener("resize", () => { if (current) current.place(); });
    window.addEventListener("scroll", (e) => { if (current && !(e.target instanceof Node && current.wrap.contains(e.target))) current.place(); }, { capture: true, passive: true });
    const scan = (root) => { if (root.matches && root.matches("select")) enhance(root); if (root.querySelectorAll) root.querySelectorAll("select").forEach(enhance); };
    const start = () => {
      scan(document.body);
      new MutationObserver((records) => records.forEach((r) => r.addedNodes.forEach((n) => { if (n.nodeType === 1) scan(n); }))).observe(document.body, { childList: true, subtree: true });
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  })();

  // phones: filter chips are one sideways-sliding row; a tapped chip is brought fully into view
  const centerChip = (chip, smooth) => {
    const row = chip.parentElement;
    if (row.scrollWidth <= row.clientWidth + 4) return;
    const left = row.scrollLeft + chip.getBoundingClientRect().left - row.getBoundingClientRect().left - (row.clientWidth - chip.offsetWidth) / 2;
    row.scrollTo({ left, behavior: smooth ? "smooth" : "auto" });
  };
  document.addEventListener("click", (e) => { const chip = e.target.closest ? e.target.closest("main .chips > *") : null; if (chip) centerChip(chip, true); });
  const centerActiveChips = () => document.querySelectorAll("main .chips > .active").forEach((c) => centerChip(c, false));
  window.addEventListener("load", centerActiveChips);
  window.addEventListener("resize", centerActiveChips);

  // ---- phones and narrow windows: a thumb-reach bar at the bottom replaces the menu button; "+" opens every section ----
  function mobileDock(nav, onPick) {
    const ICON = {
      venues: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
      beach: '<circle cx="12" cy="7.5" r="3.5"/><path d="M3 16.5c1.5-1.3 3-1.3 4.5 0s3 1.3 4.5 0 3-1.3 4.5 0 3 1.3 4.5 0"/><path d="M3 20.5c1.5-1.3 3-1.3 4.5 0s3 1.3 4.5 0 3-1.3 4.5 0 3 1.3 4.5 0"/>',
      operations: '<path d="M12 3l7 3v5c0 4.6-3 8.3-7 10-4-1.7-7-5.4-7-10V6l7-3z"/><path d="M9 12l2.2 2.2L15 10.4"/>',
      pricing: '<path d="M3 12V4h8l10 10-8 8L3 12z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
      dates: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
      enquire: '<path d="M21 3L10 14"/><path d="M21 3l-7 18-4-7-7-4 18-7z"/>',
      faq: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.3a2.6 2.6 0 0 1 5 .9c0 1.8-2.5 2.2-2.5 3.800"/><path d="M12 17.2v.1"/>',
      contact: '<path d="M4 5h16v11H9l-5 4V5z"/>'
    };
    const svg = (inner) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + "</svg>";
    const label = {};
    nav.querySelectorAll(":scope > a").forEach((a) => { label[a.getAttribute("href").slice(1)] = a.innerHTML; });
    const cta = document.querySelector('.site-header a.btn[href="#enquire"]');
    label.enquire = cta ? cta.innerHTML : "Enquire";
    const link = (key) => { const a = document.createElement("a"); a.href = "#" + key; a.dataset.key = key; a.innerHTML = svg(ICON[key]) + '<span class="dock-label">' + (label[key] || key) + "</span>"; return a; };
    const dock = document.createElement("nav"); dock.className = "dock"; dock.id = "dock"; dock.setAttribute("aria-label", nav.getAttribute("aria-label") || "Sections");
    const surface = document.createElement("span"); surface.className = "dock-surface"; surface.setAttribute("aria-hidden", "true");
    const tabs = document.createElement("div"); tabs.className = "dock-tabs";
    ["venues", "pricing", "dates", "enquire"].forEach((k) => tabs.appendChild(link(k)));
    const grid = document.createElement("div"); grid.className = "dock-grid"; grid.id = "dockGrid";
    ["venues", "beach", "operations", "pricing", "dates", "enquire", "faq", "contact"].forEach((k) => { if (ICON[k] && (label[k] || k === "enquire")) grid.appendChild(link(k)); });
    const more = document.createElement("button"); more.type = "button"; more.className = "dock-more"; more.setAttribute("aria-label", "Menu"); more.setAttribute("aria-controls", "dockGrid");
    more.innerHTML = svg('<path d="M12 5v14M5 12h14"/>');
    dock.append(surface, tabs, grid, more);
    document.body.appendChild(dock);
    const set = (open) => { dock.classList.toggle("open", open); more.setAttribute("aria-expanded", String(open)); grid.inert = !open; tabs.inert = open; };
    set(false);
    more.addEventListener("click", () => set(!dock.classList.contains("open")));
    dock.addEventListener("click", (e) => { const a = e.target.closest("a"); if (!a) return; set(false); if (onPick) onPick(a.dataset.key); });
    document.addEventListener("pointerdown", (e) => { if (dock.classList.contains("open") && !dock.contains(e.target)) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && dock.classList.contains("open")) { set(false); more.focus(); } });
    // out of the way while typing, so it never covers a field or sits on the phone keyboard
    const typing = (el) => !!(el && el.matches && el.matches("textarea, input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit])"));
    const away = (on) => { dock.classList.toggle("away", on); document.documentElement.classList.toggle("typing", on); };
    document.addEventListener("focusin", (e) => away(typing(e.target)));
    document.addEventListener("focusout", () => setTimeout(() => away(typing(document.activeElement)), 0));
    return { paint: (key) => dock.querySelectorAll("a").forEach((a) => { const on = a.dataset.key === key; a.classList.toggle("active", on); if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); }) };
  }

  // ---- staff panel: for Admin accounts and the owner. Its code is fetched only when someone opens it ----
  let accountKnown; const accountReady = new Promise((done) => { accountKnown = done; });   // settles once the saved sign-in has been checked
  window.HMF = { API, token, holdButton, lang: () => lang, account: () => account, ready: accountReady, reloadBookings: loadBookings, google: loadGoogle, setStaffCount };
  // The red number on the staff button: unconfirmed requests plus accounts asking to be deleted.
  function setStaffCount(n) {
    document.querySelectorAll(".staff-count").forEach((c) => { c.textContent = n > 99 ? "99+" : String(n); c.hidden = !n; });
  }
  async function refreshStaffCount() {
    if (!(account && account.admin)) { setStaffCount(0); return; }
    if (Date.now() - (refreshStaffCount.at || 0) < 60000) return;
    refreshStaffCount.at = Date.now();
    try {
      const headers = { Authorization: "Bearer " + token() };
      const [b, u] = await Promise.all([fetch(API + "/admin/bookings", { headers }), fetch(API + "/admin/users", { headers })]);
      if (!b.ok || !u.ok) return;
      const rows = (await b.json()).bookings || [], people = (await u.json()).users || [];
      setStaffCount(rows.filter((r) => r.status === "pending").length + people.filter((p) => p.delete_requested_at).length);
    } catch (e) {}
  }
  let staffLoading = null;
  function openStaff(e) {
    if (e && e.preventDefault) e.preventDefault();
    document.getElementById("acctPanel").hidden = true;
    document.getElementById("acctBtn").setAttribute("aria-expanded", "false");
    if (!staffLoading) staffLoading = new Promise((ok, fail) => {
      const s = document.createElement("script"); s.src = "staff.js?v=65";
      s.onload = ok; s.onerror = () => { staffLoading = null; s.remove(); fail(); };
      document.head.appendChild(s);
    });
    staffLoading.then(() => window.HMFStaff.open()).catch(() => {});
  }
  // The React Bits "SpecularButton" draws its edge light with one WebGL canvas per button; a browser only allows a
  // handful of those per page and this page has dozens of buttons, so the same light is drawn here with CSS and
  // steered by one shared pointer listener: brightest on the part of the edge nearest the cursor, a faint glint at rest.
  const SPEC = ".btn, .acct-btn, .pick, .chip, .cal-filter, .cal-jump, .profile-x, .menu-btn";
  function setupSpecular() {
    if (!window.matchMedia || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const REACH = 220; let x = 0, y = 0, raf = 0, lit = new Set();
    const paint = () => {
      raf = 0;
      const now = new Set();
      document.querySelectorAll(SPEC).forEach((el) => {
        const r = el.getBoundingClientRect();
        if (!r.width || r.bottom < -REACH || r.top > innerHeight + REACH) return;
        const dx = Math.max(r.left - x, 0, x - r.right), dy = Math.max(r.top - y, 0, y - r.bottom), d = Math.hypot(dx, dy);
        if (d > REACH) return;
        const t = 1 - d / REACH, near = t * t * (3 - 2 * t);
        el.style.setProperty("--sb-x", (x - r.left).toFixed(1) + "px");
        el.style.setProperty("--sb-y", (y - r.top).toFixed(1) + "px");
        el.style.setProperty("--sb-a", (0.3 + 0.7 * near).toFixed(3));
        now.add(el);
      });
      lit.forEach((el) => { if (!now.has(el)) { el.style.removeProperty("--sb-x"); el.style.removeProperty("--sb-y"); el.style.removeProperty("--sb-a"); } });
      lit = now;
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(paint); };
    window.addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; wake(); }, { passive: true });
    window.addEventListener("scroll", wake, { passive: true });
    document.documentElement.addEventListener("pointerleave", () => { x = y = -9999; wake(); });
  }
  // deleting an account is a request: staff approve or deny it
  function drawDeleteState() {
    const asked = !!(account && account.deleteRequested);
    document.getElementById("deleteAcct").hidden = asked;
    document.getElementById("deletePending").hidden = !asked;
    document.getElementById("deleteBox").hidden = true;
  }
  async function deleteRequest(cancel) {
    try {
      const r = await api("POST", "/auth/delete-request", { cancel });
      if (r.ok) { account = r.data.user; drawDeleteState(); say("profileMsg", ""); }
      else if (r.status === 401) forget();
      else say("profileMsg", "saveFail");
    } catch (e) { say("profileMsg", "saveFail"); }
  }
  function closeProfile() { const dlg = document.getElementById("profileDlg"); if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }
  async function saveProfile(e) {
    e.preventDefault();
    if (!checkAll(["pName", "pCompany", "pPhone", "pCountry"])) { say("profileMsg", ""); return; }
    const val = (id) => document.getElementById(id).value.trim(), btn = document.getElementById("profileSave");
    const body = { name: val("pName"), company: val("pCompany"), phone: val("pPhone"), country: val("pCountry"), about: val("pAbout") };
    if (newPhoto !== undefined) body.photo = newPhoto;
    btn.disabled = true;
    try {
      const r = await api("POST", "/auth/me", body);
      if (r.ok) { account = r.data.user; newPhoto = undefined; renderAccount(); say("profileMsg", "saved", true); }
      else if (r.status === 401) { forget(); closeProfile(); }
      else say("profileMsg", r.data.error === "bad_photo" ? "photoFail" : ERR[r.data.error] || "saveFail");
    } catch (err) { say("profileMsg", "saveFail"); }
    btn.disabled = false;
  }
  function setupProfile() {
    const dlg = document.getElementById("profileDlg");
    document.querySelectorAll(".open-profile").forEach((b) => b.addEventListener("click", openProfile));
    document.querySelectorAll(".open-staff").forEach((b) => b.addEventListener("click", openStaff));
    if (location.hash === "#staff") openStaff();   // the staff address: halfmoonmagicforest.app/#staff
    window.addEventListener("hashchange", () => { if (location.hash === "#staff") openStaff(); });
    document.getElementById("profileClose").addEventListener("click", closeProfile);
    document.getElementById("bookPaneNew").addEventListener("click", closeProfile);
    document.querySelectorAll(".profile-tabs [data-tab]").forEach((b) => b.addEventListener("click", () => showTab(b.dataset.tab)));
    dlg.addEventListener("click", (e) => { if (e.target === dlg) closeProfile(); });   // a click on the dark area around the window
    document.getElementById("profileForm").addEventListener("submit", saveProfile);
    document.getElementById("profilePhoto").addEventListener("change", async (e) => {
      const file = e.target.files[0]; e.target.value = "";
      if (!file) return;
      try { newPhoto = await shrinkPhoto(file); drawAvatar(document.getElementById("profileAvatar"), newPhoto); document.getElementById("profilePhotoRemove").hidden = false; say("profileMsg", ""); }
      catch (err) { say("profileMsg", "photoFail"); }
    });
    document.getElementById("profilePhotoRemove").addEventListener("click", (e) => { newPhoto = ""; drawAvatar(document.getElementById("profileAvatar"), ""); e.target.hidden = true; });
    document.getElementById("signOutAll").addEventListener("click", async () => { try { await api("POST", "/auth/logout-all", {}); } catch (e) {} forget(); });
    document.getElementById("deleteAcct").addEventListener("click", () => { const box = document.getElementById("deleteBox"); box.hidden = false; box.scrollIntoView({ block: "nearest" }); });
    document.getElementById("deleteNo").addEventListener("click", () => { document.getElementById("deleteBox").hidden = true; });
    holdButton(document.getElementById("deleteYes"), { idle: "holdToSend", done: "requestSent", hint: "holdHint", holdTime: 2000, onHold: () => setTimeout(() => deleteRequest(false), 900),
      onTap: () => { const h = document.querySelector(".hold-hint"); h.classList.remove("nudge"); void h.offsetWidth; h.classList.add("nudge"); } });
    setupSpecular();
    document.getElementById("deleteWithdraw").addEventListener("click", () => deleteRequest(true));
    setupValidation();
  }
  async function loadMine() {
    const boxes = document.querySelectorAll(".my-req");
    if (!account) { boxes.forEach((b) => { b.hidden = true; }); mine = []; renderBookings(); return; }
    try {
      const r = await api("GET", "/my/bookings");
      if (!r.ok) return;
      mine = r.data.bookings; renderBookings();
      boxes.forEach((box) => {
        const list = box.querySelector("ul"); list.textContent = "";
        r.data.bookings.forEach((b) => {
          const li = document.createElement("li"), i = document.createElement("i"), s = document.createElement("span"), st = document.createElement("b");
          i.className = "sw st-" + (b.status === "rejected" ? "available" : b.status);
          s.textContent = (b.date_key ? b.date_key + ", 2027" : b.date_text) + " · " + b.zone;
          st.textContent = b.status === "rejected" ? "—" : calText(b.status);
          li.append(i, s, st); list.appendChild(li);
        });
        box.hidden = !r.data.bookings.length;
      });
    } catch (e) {}
  }
  async function restoreAccount() {
    if (token()) { try { const r = await api("GET", "/auth/me"); if (r.ok) account = r.data.user; else if (r.status === 401 || r.status === 403) setToken(""); } catch (e) {} }
    accountKnown();
    renderAccount(); loadMine();
  }
  // this browser forgets the account (the service has already been told, or the account is gone)
  function forget() {
    if (googleState === "ready") window.google.accounts.id.disableAutoSelect();
    setToken(""); account = null; say("bookMsg", ""); closeProfile(); renderAccount(); loadMine();
  }
  async function signOut() {
    try { await api("POST", "/auth/logout", {}); } catch (e) {}
    forget();
  }
  function setupAccountUi() {
    const btn = document.getElementById("acctBtn"), panel = document.getElementById("acctPanel");
    const open = (on) => { panel.hidden = !on; btn.setAttribute("aria-expanded", on); if (on) loadGoogle(); };
    btn.addEventListener("click", () => open(panel.hidden));
    document.addEventListener("click", (e) => { if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) open(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) { open(false); btn.focus(); } });
    panel.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => open(false)));
    document.querySelectorAll(".sign-out").forEach((b) => b.addEventListener("click", signOut));
    setupProfile();
    // the Google script is fetched only when a visitor gets near the booking box or opens the account panel
    const enquire = document.getElementById("enquire");
    if ("IntersectionObserver" in window) new IntersectionObserver((es, io) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); loadGoogle(); } }, { rootMargin: "600px" }).observe(enquire);
    else loadGoogle();
    restoreAccount();
  }
  function bookingReady() {
    if (!checkAll(ASKED.concat("inqContact"))) { say("bookMsg", ""); return false; }
    // the message itself must already be on its way by WhatsApp or email: the customer ticks a box to say so
    const sent = document.getElementById("inqSent");
    if (sent && !sent.checked) { say("bookMsg", "needSent"); sent.closest(".sent-check").classList.add("need"); sent.focus(); return false; }
    return true;
  }
  async function sendBooking() {
    const val = (id) => document.getElementById(id).value.trim();
    const dateText = val("inqDate");
    const picked = /\d$/.test(selectedKey) && dateText === selectedDate;   // a calendar date, not text typed by hand
    let sent = false;
    say("bookMsg", "");
    try {
      const r = await api("POST", "/bookings", { date_key: picked ? selectedKey : "", date_text: dateText, zone: val("inqZone"), name: val("inqName"), contact: val("inqContact"),
        guests: val("inqGuests"), experience: val("inqExp"), scale: val("inqScale"), portfolio: val("inqFolio"), notes: val("inqNotes"), lang, website: val("inqWebsite") });
      if (r.ok) { sent = true; const tick = document.getElementById("inqSent"); if (tick) tick.checked = false; if (r.data.dates) setBookings(r.data.dates, true); say("bookMsg", r.data.marked === false ? "okNoDate" : "ok", true); loadMine(); }
      else if (r.status === 401) { setToken(""); account = null; renderAccount(); }
      else say("bookMsg", ERR[r.data.error] || "fail");
      if (r.data.error === "taken") loadBookings();
    } catch (e) { say("bookMsg", "fail"); }
    return sent;
  }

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
  const DAYKEYS = {};   // official date → its single days, e.g. "Jan 15–16" → ["Jan 15", "Jan 16"]
  // every single day a date covers: "Jan 15–16" → ["Jan 15", "Jan 16"], "Jan 31–Feb 1" → ["Jan 31", "Feb 1"]
  function keyDays(key) {
    const m = String(key).match(/^([A-Z][a-z]{2}) (\d{1,2})(?:–(?:([A-Z][a-z]{2}) )?(\d{1,2}))?$/); if (!m) return [];
    const m1 = EN_MON.indexOf(m[1]); if (m1 < 0) return [];
    if (!m[4]) return [m[1] + " " + +m[2]];
    const m2 = m[3] ? EN_MON.indexOf(m[3]) : m1, d2 = +m[4], out = [];
    for (let mo = m1, d = +m[2]; out.length < 62; d++) {
      if (d > MDAYS[mo]) { mo++; d = 1; if (mo > 11) break; }
      out.push(EN_MON[mo] + " " + d);
      if (mo === m2 && d === d2) break;
    }
    return out;
  }
  const DAY_STATUS = {};   // single day → "pending" | "confirmed", from every booked date, so bookings that overlap a date count too
  function indexBookedDays() {
    Object.keys(DAY_STATUS).forEach((k) => { delete DAY_STATUS[k]; });
    Object.keys(BOOKINGS).forEach((key) => keyDays(key).forEach((d) => { if (DAY_STATUS[d] !== "confirmed") DAY_STATUS[d] = BOOKINGS[key]; }));
  }
  const statusOf = (dt) => {
    const all = [BOOKINGS[dt]].concat((DAYKEYS[dt] || keyDays(dt)).map((k) => DAY_STATUS[k]));
    return all.includes("confirmed") ? "confirmed" : all.includes("pending") ? "pending" : "available";
  };
  // every calendar day that belongs to an official date: "month-day" → { dt, type, part }
  const DAYMAP = {};
  const EVENTS = DATES_2027.filter(([, t]) => t !== "custom").map(([dt, type]) => {
    const [l, r] = dt.split("–");
    const lm = l.match(/^([A-Z][a-z]{2}) (\d+)$/);
    const days = [[EN_MON.indexOf(lm[1]), +lm[2]]];
    if (r) { const rm = r.match(/^([A-Z][a-z]{2}) (\d+)$/); days.push(rm ? [EN_MON.indexOf(rm[1]), +rm[2]] : [days[0][0], +r]); }
    days.forEach(([m, d], i) => { DAYMAP[m + "-" + d] = { dt, type, part: type === "full" ? i + 1 : 0 }; });
    DAYKEYS[dt] = days.map(([m, d]) => EN_MON[m] + " " + d);
    return { dt, type, month: days[0][0] };
  });
  let selectedKey = "Jan 15–16";
  let viewMonth = 0;
  const dotClass = (type, part) => (type === "full" ? "d" + part : type);

  function pickDate(dt, type) {
    selectedKey = dt;
    selectedDate = dt + ", 2027 (" + TYPE_LABELS[type][base()] + ")";
    const dateInput = document.getElementById("inqDate");
    if (dateInput) { dateInput.value = selectedDate; checkField("inqDate"); }   // says so at once if this date is already booked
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
    // does a Halfmoon date / one of its days pass the chosen filter?
    const shown = (type, part, dt) => calFilter === "all" || calFilter === type ||
      (calFilter === "d1" && part === 1) || (calFilter === "d2" && part === 2) ||
      (calFilter === "avail" && statusOf(dt) === "available") ||
      ((calFilter === "d1" || calFilter === "d2") && part === undefined && type === "full");
    const openShown = (dt) => calFilter === "all" || calFilter === "custom" || (calFilter === "avail" && statusOf(dt) === "available");
    document.querySelectorAll(".cal-filter[data-label]").forEach((b) => { b.textContent = calText(b.dataset.label); });

    // month strip: one button per month, with a dot for each official date in it
    const strip = EN_MON.map((_, m) => {
      const dots = EVENTS.filter((e) => e.month === m).map((e) => '<i class="st-' + statusOf(e.dt) + (shown(e.type, undefined, e.dt) ? "" : " off") + '"></i>').join("");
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
        cells += '<button type="button" class="cal-day ev st-' + st + (ev.dt === selectedKey ? " selected" : "") + (shown(ev.type, ev.part, ev.dt) ? "" : " dim") + '" data-date="' + ev.dt + '" data-type="' + ev.type + '" aria-label="' + label + '" title="' + label + '"><span class="n">' + d + '</span><i class="moon ' + dotClass(ev.type, ev.part) + '"></i></button>';
      } else {
        const dt = EN_MON[viewMonth] + " " + d;
        const ost = statusOf(dt), olabel = d + " " + monLong.format(utc(viewMonth, d)) + " — " + calText(ost);
        cells += '<button type="button" title="' + olabel + '" aria-label="' + olabel + '" class="cal-day open st-' + ost + (openShown(dt) ? "" : " dim") + (dt === selectedKey ? " selected" : "") + '" data-date="' + dt + '" data-type="custom"><span class="n">' + d + "</span></button>";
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
    const rows = (selectedKey === "Daily Beach Club" ? HOURS.beach : HOURS[type]).map(([h, what, dot]) => '<li><span class="h">' + h + '</span><i class="moon ' + dot + '"></i><span>' + (what === "day1" || what === "day2" ? calText(what) : what) + "</span></li>").join("");
    const count = (s) => { let n = 0; MDAYS.forEach((len, m) => { for (let d = 1; d <= len; d++) { const ev = DAYMAP[m + "-" + d]; if (statusOf(ev ? ev.dt : EN_MON[m] + " " + d) === s) n++; } }); return n; };   // days of the year
    side.innerHTML =
      '<div class="cal-card-glass"><div class="cal-sel-top"><span class="cal-moon" aria-hidden="true"></span><div><div class="cal-sel-date">' + showDate(selectedKey) + (/\d/.test(selectedKey.slice(-1)) ? ", 2027" : "") + '</div><div class="cal-sel-type">' + typeLabel(type) + "</div></div></div>" +
      (st ? '<div class="cal-status st-' + st + '"><i></i>' + calText(st) + "</div>" : "") +
      (st && st !== "available" ? '<p class="cal-taken">' + bookText("taken") + "</p>" : "") +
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

  // small map under the message: the ground that comes with the chosen venue
  function updateAreaMap() {
    const card = document.getElementById("areaCard"), svg = document.getElementById("areaMap"), photo = document.getElementById("areaPhoto");
    const main = document.getElementById("forestMap");
    if (!card || !svg || !main) return;
    if (!svg.childElementCount) {
      svg.appendChild(main.querySelector("image").cloneNode(true));
      main.querySelectorAll(".map-node").forEach((n) => {
        const p = n.querySelector(".hot"); if (!p) return;
        const c = p.cloneNode(true);
        c.setAttribute("class", "mini");
        c.dataset.k = n.classList.contains("whole") ? "whole" : n.classList.contains("shared") ? "shared" : n.dataset.zone;
        svg.appendChild(c);
      });
    }
    const v = document.getElementById("inqZone").value;
    const key = /^Full|^2-Day/.test(v) ? "full" : /^Prime/.test(v) ? "prime" : /^G-Floor/.test(v) ? "gfloor" : /^The Cave/.test(v) ? "cave" : /^Harmony|^Green Room|^Sunrise Deck/.test(v) ? "beach" : "";
    card.hidden = !key;
    if (!key) return;
    svg.style.display = key === "beach" ? "none" : "";
    photo.hidden = key !== "beach";
    if (key === "beach") {   // the aerial map: the Green Room or the Sunrise Deck alone when one is chosen, both for the whole beach club
      if (!photo.firstChild) photo.innerHTML = beachMapSvg(false);
      const only = /^Green Room/.test(v) ? "green" : /^Sunrise Deck/.test(v) ? "sunrise" : "";
      photo.querySelectorAll("[data-area]").forEach((g) => { g.style.display = only && g.dataset.area !== only ? "none" : ""; });
    }
    svg.querySelectorAll(".mini").forEach((p) => {
      const k = p.dataset.k;
      p.classList.toggle("on", key === "full" ? k === "whole" : k === key);
      p.classList.toggle("with", key !== "full" && k === "shared");
    });
    const b = document.querySelector(".pick.venue.active b");
    document.getElementById("areaName").innerHTML = b ? b.innerHTML : "";
  }

  function updateEmailPreview() {
    syncPicks();
    updateAreaMap();
    const val = (id) => (document.getElementById(id) ? document.getElementById(id).value : "");
    const name = val("inqName") || (lang !== "th" ? "[Your Name / Company]" : "[ชื่อ / บริษัทของคุณ]");
    const dt = val("inqDate") || selectedDate;
    const zone = val("inqZone");
    const hours = val("inqHours");
    const guests = val("inqGuests") || (lang !== "th" ? "TBD" : "รอประเมิน");
    const model = val("inqModel");
    const mgmt = val("inqMgmt");
    const notes = val("inqNotes").trim();
    const exp = val("inqExp") || "—", scale = val("inqScale") || "—", folio = val("inqFolio").trim() || "—";
    const qs = Array.from(document.querySelectorAll(".qa-check:checked")).map((c) => `- ${c.dataset[base()]}`);

    const subject = lang !== "th"
      ? `Halfmoon 2027 Venue Rental Inquiry — ${zone} | ${dt}`
      : `สอบถามการเช่าสถานที่ Halfmoon 2027 — ${zone} | ${dt}`;

    const body = lang !== "th"
      ? `Dear Mr. Pi Pattanasiri (Jao aka Tripical),\n\nWe would like to inquire about renting your venue in Koh Phangan for 2027:\n\n• Promoter / Brand: ${name}\n• Preferred Date(s): ${dt}\n• Stage / Zone Scale: ${zone}\n• Operating Hours: ${hours}\n• Expected Attendance: ${guests}\n• Industry Experience: ${exp}\n• Largest Event Run: ${scale}\n• Portfolio / Past Events: ${folio}\n• Preferred Business Model: ${model}\n• Management Plan: ${mgmt}\n${qs.length ? `\nQuestions & Information Requested:\n${qs.join("\n")}\n` : ""}${notes ? `\nAdditional Notes:\n${notes}\n` : ""}\nPlease share availability, tailored pricing based on our scale and management plan, and next steps for a call or site visit.\n\nBest regards,\n${name}`
      : `เรียน คุณพี พัฒนศิริ (นาย พี พัฒนศิริ — Jao aka Tripical),\n\nทางเรามีความประสงค์สอบถามรายละเอียดการเช่าสถานที่บนเกาะพะงัน ประจำปี 2027 ดังนี้:\n\n• ผู้จัดงาน / แบรนด์: ${name}\n• วันที่ต้องการจัดงาน: ${dt}\n• โซน / ขนาดเวที: ${zone}\n• ช่วงเวลาจัดงาน: ${hours}\n• จำนวนผู้เข้าร่วมโดยประมาณ: ${guests}\n• ประสบการณ์ในวงการจัดงาน: ${exp}\n• งานที่ใหญ่ที่สุดที่เคยจัด: ${scale}\n• ผลงาน / งานที่ผ่านมา: ${folio}\n• โมเดลธุรกิจที่สนใจ: ${model}\n• แผนการบริหารจัดการ: ${mgmt}\n${qs.length ? `\nหัวข้อที่ต้องการสอบถามเพิ่มเติม:\n${qs.join("\n")}\n` : ""}${notes ? `\nรายละเอียดเพิ่มเติม:\n${notes}\n` : ""}\nรบกวนแจ้งตารางวันว่าง ข้อเสนอราคาตามขนาดงานและแผนการบริหารจัดการ รวมถึงขั้นตอนการนัดพูดคุยหรือเข้าชมสถานที่\n\nขอแสดงความนับถือ,\n${name}`;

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
    try { setBookings(JSON.parse(localStorage.getItem("bookings") || "{}")); } catch (e) {}
    loadBookings();
    setInterval(() => { if (!document.hidden) loadBookings(); }, 60000);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) loadBookings(); });
    const sentTick = document.getElementById("inqSent");
    if (sentTick) sentTick.addEventListener("change", () => { sentTick.closest(".sent-check").classList.remove("need"); const m = document.getElementById("bookMsg"); if (sentTick.checked && m.dataset.key === "needSent") say("bookMsg", ""); });
    // "Request this date" first shows a notice: no message to Jao, no booking. It must be held to agree before anything is sent.
    const understandDlg = document.getElementById("understandDlg");
    let understood = null;
    if (understandDlg && understandDlg.showModal) {
      const hint = document.getElementById("understandHint");
      holdButton(document.getElementById("understandYes"), { idle: "understandHold", done: "understood", hint: "holdHint", holdTime: 2000, size: "lg",
        onTap: () => { hint.classList.remove("nudge"); void hint.offsetWidth; hint.classList.add("nudge"); },
        onHold: () => setTimeout(() => { const go = understood; understood = null; understandDlg.close(); if (go) go(); }, 700) });
      document.getElementById("understandNo").addEventListener("click", () => { understood = null; understandDlg.close(); document.getElementById("whatsappBtn").scrollIntoView({ block: "center", behavior: "smooth" }); });
      understandDlg.addEventListener("close", () => { understood = null; });
      applyBookText();
    }
    const askUnderstood = (go) => { if (!understandDlg || !understandDlg.showModal) { go(); return; } understood = go; understandDlg.showModal(); };
    foldSend(document.getElementById("bookBtn"), { check: bookingReady, confirm: askUnderstood, onSend: async () => { if (!(await sendBooking())) throw new Error("not sent"); } });
    // message buttons that open WhatsApp or the email app: the plane flies first, then the app opens
    document.querySelectorAll('a.btn[href*="wa.me"], a.btn[href^="mailto:"]').forEach((a) => foldSend(a, { fold: 380, flight: 430, reset: 1500, onSuccess: () => {
      if (/^mailto:/.test(a.href)) { location.href = a.href; return; }
      const t = document.createElement("a"); t.href = a.href; t.target = "_blank"; t.rel = "noopener"; t.click();
    } }));
    setupAccountUi();
    document.getElementById("langSelect").addEventListener("change", (e) => setLang(e.target.value, true));

    // Small-screen menu
    const nav = document.getElementById("nav");
    const menuBtn = document.getElementById("menuBtn");
    const closeMenu = () => { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); };
    menuBtn.addEventListener("click", () => menuBtn.setAttribute("aria-expanded", String(nav.classList.toggle("open"))));
    let fitTimer; window.addEventListener("resize", () => { clearTimeout(fitTimer); fitTimer = setTimeout(fitHeader, 120); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitHeader);
    fitHeader();
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) closeMenu(); });

    let pickSection = null;
    const dock = mobileDock(nav, (key) => { if (pickSection) pickSection(key); });
    // Highlight the section being read: whichever one crosses the middle of the screen. The gold underline flies to it.
    if ("IntersectionObserver" in window) {
      const links = Array.from(nav.querySelectorAll(":scope > a"));
      const goo = gooeyNav(nav);
      let reading = "", locked = false, unlock = 0;
      const paint = (key) => {
        let at = -1;
        links.forEach((a, n) => { const on = a.getAttribute("href") === "#" + key; a.classList.toggle("active", on); if (on) { a.setAttribute("aria-current", "true"); at = n; } else a.removeAttribute("aria-current"); });
        if (goo) goo.go(at);
        dock.paint(key);
      };
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) reading = en.target.dataset.nav || ""; });
        if (!locked) paint(reading);
      }, { rootMargin: "-45% 0px -45% 0px" });
      document.querySelectorAll("section").forEach((s) => obs.observe(s));
      // a pressed link is selected at once and stays selected while the page scrolls to it, instead of the pill hopping through every section on the way
      const release = () => { locked = false; paint(reading); };
      pickSection = (key) => { locked = true; paint(key); reading = key; clearTimeout(unlock); unlock = setTimeout(release, 1400); };
      nav.addEventListener("click", (e) => { const a = e.target.closest("a"); if (a && links.includes(a)) pickSection(a.getAttribute("href").slice(1)); });
      window.addEventListener("scroll", () => { if (locked) { clearTimeout(unlock); unlock = setTimeout(release, 180); } }, { passive: true });
    }

    document.querySelectorAll(".zone-tab, .map-node").forEach((el) => el.addEventListener("click", () => renderZone(el.dataset.zone)));
    document.getElementById("selectZoneForInquiry").addEventListener("click", () => {
      document.getElementById("inqZone").value = ZONES[selectedZone].en.name;
      updateEmailPreview();
      document.getElementById("enquire").scrollIntoView();
    });

    document.querySelectorAll(".pick[data-for]").forEach((b) => b.addEventListener("click", () => {
      document.getElementById(b.dataset.for).value = b.dataset.value;
      if (RULES[b.dataset.for]) checkField(b.dataset.for);
      updateEmailPreview();
    }));

    document.querySelectorAll(".cal-filter").forEach((btn) => btn.addEventListener("click", () => {
      calFilter = btn.dataset.filter;
      document.querySelectorAll(".cal-filter").forEach((b) => b.classList.toggle("active", b === btn));
      const want = calFilter === "d1" || calFilter === "d2" ? "full" : calFilter;
      const first = EVENTS.find((e) => e.type === want);
      if (first && !EVENTS.some((e) => e.type === want && e.month === viewMonth)) viewMonth = first.month;
      renderCalendar();
    }));

    // Hovering a photo shows a map of Koh Phangan with a ping on the venue it was taken at
    (function () {
      // photo file → [zone, -, -, label]; beach photos ping the Beach Club, the rest ping the Magic Forest
      const SPOTS = {
        gfloor_lasers: ["gfloor", 425, 266, "G-Floor · Bamboo Arch"],
        gfloor_bamboo: ["gfloor", 425, 266, "G-Floor · Bamboo Garden"], gfloor_dj_view: ["gfloor", 425, 266, "G-Floor · DJ Booth"], gfloor_cave_stages: ["gfloor", 425, 266, "G-Floor · The Cave"],
        the_cave: ["cave", 425, 116, "The Cave"], cave_guests: ["cave", 425, 116, "The Cave"],
        prime_canopy: ["prime", 632, 170, "Prime Stage · Star Canopy"], prime_canopy_crowd: ["prime", 632, 170, "Prime Stage · Star Canopy"],
        prime_vip: ["prime", 632, 262, "Prime Stage · VIP A & B"],
        forest_aerial_day: ["forest", 380, 196, "Halfmoon Magic Forest"],
        drone_wide: ["forest", 380, 196, "Halfmoon Magic Forest"],
        drone_center: ["gfloor", 425, 186, "Central Stages & Bars"],
        drone_parking: ["parking", 84, 116, "Parking & Entry"],
        security: ["entry", 247, 116, "Entry & Security"],
        beach_club: ["beach", 380, 388, "Harmony Beach Club"],
        past_stage_palms: ["forest", 0, 0, "Halfmoon Magic Forest"], past_canopy_lasers: ["forest", 0, 0, "Halfmoon Magic Forest"],
        past_fire_crowd: ["forest", 0, 0, "Halfmoon Magic Forest"], past_bamboo_towers: ["forest", 0, 0, "Halfmoon Magic Forest"],
        past_arena_night: ["forest", 0, 0, "Halfmoon Magic Forest"], past_guests_floor: ["forest", 0, 0, "Halfmoon Magic Forest"], past_guests_canopy: ["forest", 0, 0, "Halfmoon Magic Forest"],
        past_lasers: ["forest", 0, 0, "Halfmoon Magic Forest"], past_lasers_floor: ["forest", 0, 0, "Halfmoon Magic Forest"],
        past_stage_back: ["forest", 0, 0, "Halfmoon Magic Forest"], past_stage_gold: ["forest", 0, 0, "Halfmoon Magic Forest"],
        beach_lounge_day: ["beach", 0, 0, "Harmony Beach Club · Lounge"], beach_night_guests: ["beach", 0, 0, "Harmony Beach Club · Night"],
        beach_pool_moon: ["beach", 250, 388, "Harmony Beach Club · Pool"],
        sunrise_food_pool: ["beach", 0, 0, "Harmony Beach Club · Sunrise Deck"], sunrise_drinks_pizza: ["beach", 0, 0, "Harmony Beach Club · Sunrise Deck"], sunrise_sea_view: ["beach", 0, 0, "Harmony Beach Club · Sunrise Deck"], sunrise_bamboo_shade: ["beach", 0, 0, "Harmony Beach Club · Sunrise Deck"], sunrise_palms_tables: ["beach", 0, 0, "Harmony Beach Club · Sunrise Deck"], sunrise_night_guests: ["beach", 0, 0, "Harmony Beach Club · Sunrise Deck"], sunrise_sunset_seats: ["beach", 0, 0, "Harmony Beach Club · Sunrise Deck"], sunrise_loungers: ["beach", 0, 0, "Harmony Beach Club · Sunrise Deck"],
        green_room: ["beach", 0, 0, "Harmony Beach Club · Green Room"], green_room_sunset: ["beach", 0, 0, "Harmony Beach Club · Green Room"], green_room_dinner: ["beach", 0, 0, "Harmony Beach Club · Green Room"],
        beach_performers: ["beach", 380, 388, "Harmony Beach Club · Beachfront"], beach_guests_cheer: ["beach", 380, 388, "Harmony Beach Club · Beachfront"],
        beach_jenga_group: ["beach", 0, 0, "Harmony Beach Club · Beach Games"], beach_jenga_table: ["beach", 0, 0, "Harmony Beach Club · Beach Games"],
        beach_jenga_duo: ["beach", 0, 0, "Harmony Beach Club · Beach Games"],
        beach_dj_crowd: ["beach", 470, 388, "Harmony Beach Club · DJ Booth"], beach_dj_booth: ["beach", 470, 388, "Harmony Beach Club · DJ Booth"],
        beach_table_game: ["beach", 0, 0, "Harmony Beach Club"], beach_night_crowd: ["beach", 0, 0, "Harmony Beach Club"], beach_night_group: ["beach", 0, 0, "Harmony Beach Club"],
        sunrise_moon_couple: ["beach", 0, 0, "Harmony Beach Club · Sunrise Deck"], sunrise_moon_dusk: ["beach", 0, 0, "Harmony Beach Club · Sunrise Deck"],
        beach_fire_show: ["beach", 560, 388, "Harmony Beach Club · Beachfront"],
        beach_drone_map: ["beach", 380, 388, "Harmony Beach Club · Ban Tai Bay"]
      };
      // Outline of the island from OpenStreetMap (© OpenStreetMap contributors), simplified.
      // Pins from the venues' Google Maps listings: Magic Forest 9.71336 N, 100.03027 E; Harmony Beach Club 9.70216 N, 100.01281 E.
      const SITES = { forest: "Halfmoon Magic Forest · Ban Tai", beach: "Harmony Beach Club · Ban Tai Bay" };
      const pop = document.createElement("div");
      pop.className = "spot-pop";
      pop.setAttribute("aria-hidden", "true");
      pop.innerHTML = '<div class="spot-title"><i></i><div><b></b><small></small></div></div><svg viewBox="0 0 600 686" xmlns="http://www.w3.org/2000/svg"><path class="isl" d="M30.0 192.6L35.5 202.5L36.2 207.9L33.3 221.1L35.9 225.2L35.5 227.9L30.5 242.6L34.5 246.0L40.3 247.5L45.9 256.9L50.1 255.5L50.9 259.2L46.7 259.7L47.1 261.0L53.2 262.3L52.4 266.8L46.6 265.6L46.0 269.1L44.2 269.4L44.9 271.9L54.0 277.2L57.9 273.2L60.1 273.0L59.9 271.3L63.4 267.3L72.3 269.4L73.6 267.5L78.2 267.5L89.7 277.5L97.1 291.2L99.2 300.9L107.4 320.9L108.6 328.6L115.5 340.1L117.7 355.5L115.6 360.1L111.5 358.3L106.7 363.2L103.4 362.7L100.3 367.3L97.7 367.3L97.6 385.2L99.4 387.1L100.7 397.4L107.0 408.9L109.4 409.0L112.2 413.3L115.6 410.7L119.0 411.0L124.2 417.6L127.8 433.0L127.0 435.7L123.8 437.3L120.4 430.3L122.8 426.4L119.6 427.8L122.5 436.2L122.3 440.7L123.8 441.3L130.6 435.0L133.8 435.7L124.9 443.3L126.6 443.8L127.3 441.8L130.9 443.3L132.4 447.0L130.8 449.7L141.4 463.0L144.2 459.9L147.8 459.8L153.2 467.2L169.7 477.4L195.2 471.2L215.3 474.6L229.8 483.9L253.8 487.9L259.9 492.8L271.0 491.7L281.5 494.4L279.0 498.8L282.9 501.9L281.5 507.7L284.0 501.0L280.0 499.4L280.6 497.7L285.9 495.8L287.5 498.3L288.5 497.1L292.3 498.8L290.2 504.1L285.5 502.8L283.8 509.5L286.8 504.6L290.9 505.9L292.5 502.5L294.7 502.8L312.9 513.1L342.8 518.9L380.8 530.3L383.4 537.4L392.5 542.8L395.1 548.8L404.2 557.3L418.5 563.7L423.6 567.3L424.2 570.5L431.3 573.8L439.2 574.9L443.0 578.6L461.2 585.8L470.6 592.4L487.1 615.3L483.9 618.2L485.2 620.6L484.5 618.2L486.9 616.0L486.9 618.9L488.6 617.4L492.7 621.7L493.5 626.5L495.6 627.9L499.7 626.4L503.1 627.3L513.9 637.8L517.9 644.3L516.4 649.3L518.4 651.6L517.4 652.4L525.4 652.4L530.3 655.3L535.6 654.6L541.7 656.3L546.0 653.2L548.4 653.6L549.4 652.0L547.9 648.9L550.3 644.8L548.2 643.5L543.3 644.6L535.7 640.1L532.0 640.4L529.4 637.7L529.7 632.9L526.8 628.7L511.4 619.7L509.6 606.8L514.2 593.5L515.5 595.0L526.1 592.9L528.5 589.2L527.4 588.7L531.4 588.2L535.8 582.5L541.7 582.5L543.4 587.0L544.7 584.5L553.9 580.0L554.9 575.1L553.3 574.9L550.4 569.3L543.3 564.2L540.2 557.8L540.9 554.6L535.3 549.7L533.3 544.8L538.5 533.0L546.8 532.3L551.1 528.6L547.7 522.5L552.2 516.8L555.5 514.7L563.6 518.8L570.0 515.2L564.6 509.5L560.3 509.6L556.5 507.5L556.8 505.1L563.1 499.8L562.9 495.2L560.3 490.1L557.5 489.5L558.2 485.8L556.1 478.0L551.6 470.1L553.4 467.7L550.9 466.6L546.9 459.3L546.9 455.3L545.3 454.6L544.0 449.1L545.3 448.7L543.6 447.4L543.7 441.7L540.6 437.6L543.1 431.0L546.4 427.6L549.5 426.3L552.4 429.3L555.9 426.0L561.3 424.2L560.5 421.9L563.2 420.5L560.7 419.9L560.6 415.1L553.8 412.9L547.6 413.5L545.4 407.5L545.8 403.4L550.1 398.2L549.0 396.4L550.7 386.7L555.0 380.3L551.4 366.5L560.7 362.8L567.9 344.8L566.2 339.8L567.3 326.8L565.5 321.2L562.6 321.9L561.7 320.6L561.6 314.4L558.9 308.4L560.0 304.0L561.5 304.3L559.8 298.2L550.2 290.1L548.0 285.6L541.1 284.8L543.4 280.9L542.1 280.0L543.0 276.8L539.1 276.9L537.0 274.1L537.2 271.4L540.4 268.6L544.7 255.0L539.9 252.4L540.6 250.0L537.6 244.4L538.9 242.0L529.9 234.1L530.7 229.3L525.9 221.9L527.9 214.1L529.7 214.8L531.0 212.0L529.6 200.2L512.3 192.2L506.6 183.5L507.2 175.9L501.1 169.7L491.3 171.8L488.1 174.9L486.8 184.5L477.5 187.8L473.9 187.4L465.8 182.2L456.7 171.6L459.5 169.4L461.6 164.7L459.7 165.0L458.7 158.6L462.1 155.3L459.0 150.4L454.7 148.8L456.4 128.5L457.7 127.1L460.8 128.4L459.9 126.1L462.0 123.8L467.1 123.9L475.1 119.0L482.8 119.4L485.1 112.3L483.3 109.0L479.0 106.0L476.4 107.3L470.3 106.0L462.6 99.8L458.4 99.6L457.6 97.2L454.6 98.0L448.3 86.5L441.5 86.5L437.6 82.7L432.4 82.2L428.3 84.0L424.9 81.3L420.3 83.1L417.9 80.1L415.0 81.9L413.9 79.9L411.2 80.5L409.0 77.6L404.2 79.3L398.9 83.9L389.5 76.5L378.6 74.3L375.6 75.3L373.7 81.8L365.9 83.2L357.1 79.6L354.4 77.7L355.3 74.3L351.8 52.7L349.5 51.0L349.2 46.7L345.6 42.2L344.1 36.3L334.7 31.3L330.0 32.5L326.3 30.0L315.1 30.7L309.4 33.8L307.9 32.8L304.6 36.9L300.3 36.3L297.1 39.9L291.6 36.0L286.3 39.9L280.7 36.6L277.0 42.1L278.9 44.2L276.7 48.0L279.4 50.9L277.1 54.7L269.3 59.8L265.3 55.8L262.2 56.6L263.9 60.5L263.5 68.4L259.1 76.1L259.3 79.7L256.2 81.7L253.1 88.0L251.5 88.4L247.7 84.6L246.6 85.5L245.2 89.4L247.4 86.1L250.1 93.1L247.0 98.6L239.7 104.1L227.8 108.0L221.7 106.8L215.6 103.1L211.8 91.1L208.9 91.9L207.4 96.7L200.6 90.9L185.6 84.2L184.6 80.7L186.7 80.5L188.2 75.3L190.5 72.1L193.9 71.7L194.8 68.3L192.7 65.9L190.0 66.9L183.6 64.5L177.9 54.8L178.8 43.8L174.7 42.3L174.9 39.3L170.4 34.0L160.8 35.6L159.6 43.8L156.8 44.1L158.1 55.8L155.4 57.0L148.3 56.7L140.1 52.2L137.6 52.1L137.8 53.3L133.3 51.2L132.7 52.6L126.8 51.1L126.9 52.6L124.7 52.3L125.2 58.9L121.3 61.4L116.2 60.3L114.5 69.7L109.2 79.6L106.5 79.7L100.3 87.3L93.2 86.0L87.9 89.9L81.5 84.7L76.0 85.3L80.3 97.7L85.8 102.7L85.1 106.7L79.5 115.1L72.5 119.7L64.0 113.7L56.9 114.1L56.8 121.0L52.7 126.7L56.4 132.3L52.5 137.6L55.1 140.4L56.4 147.0L55.3 155.0L52.1 161.4L44.4 169.0L41.7 170.9L38.0 170.6L34.6 175.0L33.1 174.3L37.0 177.6L36.6 181.2L32.4 185.8L30.0 192.6Z"/><text class="isl-name" x="300" y="247">KOH PHANGAN</text><circle class="town" cx="165" cy="446.5" r="5"/><text class="town-t" x="155" y="434.5" text-anchor="end">Thong Sala</text><circle class="town" cx="499.6" cy="609.5" r="5"/><text class="town-t" x="487.6" y="615.5" text-anchor="end">Haad Rin</text><g class="spot-pin" data-site="forest" transform="translate(340.2 440.4)"><circle class="ring" r="22"/><circle class="ring r2" r="22"/><circle class="core" r="9"/></g><g class="spot-pin" data-site="beach" transform="translate(262.3 491.1)"><circle class="ring" r="22"/><circle class="ring r2" r="22"/><circle class="core" r="9"/></g></svg><div class="spot-credit">Map data © OpenStreetMap</div>';
      document.body.appendChild(pop);
      const title = pop.querySelector(".spot-title b"), sub = pop.querySelector(".spot-title small");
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
        const img = frame.querySelector("img.photo[data-on]") || frame.querySelector("img.photo");   // a carousel names the photo on show
        const key = img && (img.getAttribute("src") || "").replace(/^.*\//, "").replace(/\.jpg.*$/, "");
        const s = SPOTS[key];
        if (!s) return hide();
        if (current !== img) {
          current = img;
          const site = s[0] === "beach" ? "beach" : "forest";
          pop.querySelectorAll(".spot-pin").forEach((g) => g.classList.toggle("on", g.dataset.site === site));
          title.textContent = s[3];
          sub.textContent = SITES[site] + ", Koh Phangan";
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
    const setBackdrop = (img) => { const f = img.closest(".frame"); if (f) f.style.setProperty("--bg", 'url("' + img.getAttribute("src") + '")'); };
    document.querySelectorAll(".frame img").forEach(setBackdrop);
    document.addEventListener("load", (e) => { if (e.target.matches && e.target.matches(".frame img")) setBackdrop(e.target); }, true);

    const lb = document.getElementById("lightbox");
    const frames = [...document.querySelectorAll(".frame")];
    const shots = () => frames.flatMap((f) => [...f.querySelectorAll("img")].map((img) => ({ f, img })));   // a carousel frame gives one entry per photo
    let lbIndex = 0, lbFrom = null;
    const lbShow = (i) => {
      const all = shots();
      lbIndex = (i + all.length) % all.length;
      const f = all[lbIndex].f, img = all[lbIndex].img, cap = f.parentElement.querySelector("figcaption");
      document.getElementById("lbImg").src = img.getAttribute("src");
      document.getElementById("lbImg").alt = img.alt;
      document.getElementById("lbCap").textContent = cap ? cap.innerText.trim() : img.alt;
      document.getElementById("lbCount").textContent = (lbIndex + 1) + " / " + all.length;
    };
    const lbClose = () => { lb.classList.remove("open"); if (lbFrom) lbFrom.focus({ preventScroll: true }); lbFrom = null; };
    frames.forEach((f, i) => {
      const open = () => {
        const on = f.querySelector("img[data-on]") || f.querySelector("img");   // the photo on show
        lbFrom = f; lbShow(Math.max(0, shots().findIndex((s) => s.img === on))); lb.classList.add("open"); document.getElementById("lbClose").focus();
      };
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

    ["inqName", "inqDate", "inqZone", "inqHours", "inqGuests", "inqModel", "inqMgmt", "inqNotes", "inqFolio"].forEach((id) => {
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

    // Background light rays: deep forest green beams with gold dust, kept sparse so the page stays calm; fewer particles on small screens
    const raysEl = document.getElementById("raysBg");
    if (raysEl && window.ParticleRays) {
      window.ParticleRays(raysEl, { color: "#0b350c", particleColor: "#ffd449", angle: 0, spread: 1, sparkle: 1, rippleStrength: 1, intro: true,
        particleCount: window.innerWidth < 700 ? 3400 : 8000, particleSize: 0.7, particleBrightness: 0.6 });
    }

    // Printing shows every answer, not just the open one
    document.getElementById("printBtn").addEventListener("click", () => window.print());
    // Sections fade and rise into place as they scroll into view
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!calm && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }), { threshold: 0.06, rootMargin: "0px 0px -7% 0px" });
      document.querySelectorAll("main section:not(#top) .wrap > *").forEach((el) => { el.classList.add("reveal"); io.observe(el); });
      window.addEventListener("beforeprint", () => document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in")));
    }

    // Festival film: the YouTube player loads only when the visitor presses play
    document.querySelectorAll(".video-lite").forEach((b) => b.addEventListener("click", () => {
      const fig = b.closest("figure"); if (fig) fig._poster = b;   // kept so the cover can come back when the visitor slides away
      const f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + b.dataset.video + "?autoplay=1&rel=0";
      f.title = "Halfmoon Festival film";
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      // sized here as well as in the stylesheet, so the player can never fall back to the tiny default
      f.width = "1280"; f.height = "720";
      f.style.cssText = "display:block;width:100%;height:auto;aspect-ratio:16/9;border:1px solid #3a3a43;border-radius:16px;background:#000";
      b.replaceWith(f);
    }));

    // Film slider: one film at a time; arrows, dots, swipe or the arrow keys move between them
    const track = document.getElementById("filmTrack");
    if (track) {
      const slides = Array.from(track.children), dots = document.getElementById("filmDots");
      const prev = document.querySelector(".film-nav.prev"), next = document.querySelector(".film-nav.next");
      let at = 0;
      const show = (i) => {
        at = Math.max(0, Math.min(slides.length - 1, i));
        prev.disabled = at === 0; next.disabled = at === slides.length - 1;
        dots.querySelectorAll("button").forEach((d, n) => d.setAttribute("aria-current", n === at));
        // a film that was playing stops when it slides out of view
        slides.forEach((fig, n) => { const f = fig.querySelector("iframe"); if (n !== at && f && fig._poster) f.replaceWith(fig._poster); });
      };
      const go = (i) => { const n = Math.max(0, Math.min(slides.length - 1, i)); slides[n].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" }); };
      slides.forEach((fig, n) => {
        const d = document.createElement("button"); d.type = "button"; d.setAttribute("aria-label", "Video " + (n + 1));
        d.addEventListener("click", () => go(n)); dots.appendChild(d);
      });
      prev.addEventListener("click", () => go(at - 1));
      next.addEventListener("click", () => go(at + 1));
      track.addEventListener("keydown", (e) => {
        if (e.target !== track || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
        e.preventDefault();
        const fwd = (e.key === "ArrowRight") !== (getComputedStyle(track).direction === "rtl");
        go(at + (fwd ? 1 : -1));
      });
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) show(slides.indexOf(e.target)); }), { root: track, threshold: 0.6 });
        slides.forEach((s) => io.observe(s));
      }
      show(0);
    }

    // FAQ answers slide open and closed
    document.querySelectorAll(".faq details").forEach((d) => {
      const sum = d.querySelector("summary"), p = d.querySelector("p");
      if (!sum || !p || calm || !p.animate) return;
      let busy = null;
      sum.addEventListener("click", (e) => {
        e.preventDefault();
        if (busy) busy.cancel();
        const opening = !d.open;
        if (opening) d.open = true;
        const h = p.offsetHeight + "px", pad = getComputedStyle(p).paddingBottom;
        const shut = { height: "0px", paddingBottom: "0px", opacity: 0 }, full = { height: h, paddingBottom: pad, opacity: 1 };
        d.classList.toggle("closing", !opening);
        busy = p.animate(opening ? [shut, full] : [full, shut], { duration: 320, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" });
        busy.onfinish = () => { if (!opening) d.open = false; d.classList.remove("closing"); busy = null; };
        busy.oncancel = () => { d.classList.remove("closing"); };
      });
    });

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
  // track record: switch the photo set between the two venues
  document.querySelectorAll(".proof-tab").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll(".proof-tab").forEach((x) => { const on = x === b; x.classList.toggle("active", on); x.setAttribute("aria-pressed", on); });
    document.querySelectorAll(".proof-gallery").forEach((g) => { g.hidden = g.dataset.site !== b.dataset.site; });
  }));
  // Shiny text: the React Bits "ShinyText" rebuilt without React. A soft band of light sweeps across the gold
  // sub-heading, rests, and sweeps again. The light is a second background laid over the gold, so the words and
  // their translations are untouched. Markup: data-shiny on an element whose background is clipped to its text.
  (function () {
    const reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (reduce || !("IntersectionObserver" in window)) return;
    const SPEED = 3800, REST = 5500, ANGLE = 120, WIDTH = 42, SOFTNESS = 1, PEAK = 0.5, LIGHT = "255, 244, 208";   // kept gentle at the owner's request
    const FALLOFF = [0, 0.2, 0.4, 0.6, 0.8, 1], EXTENT = WIDTH / 2 + 2;
    const ease = (t) => 0.5 - Math.cos(Math.PI * t) / 2;
    const band = (pos) => {   // the light at "pos" percent along the text; clear everywhere else
      const half = WIDTH / 2, core = half * (1 - SOFTNESS), fade = half - core, stops = [];
      [-1, 1].forEach((side) => FALLOFF.forEach((f) => stops.push([pos + side * (core + fade * (1 - f)), f * f * (3 - 2 * f) * PEAK])));
      stops.sort((a, b) => a[0] - b[0]);
      return "linear-gradient(" + ANGLE + "deg, rgba(" + LIGHT + ", 0) 0%, " + stops.map((s) => "rgba(" + LIGHT + ", " + s[1].toFixed(3) + ") " + s[0].toFixed(2) + "%").join(", ") + ", rgba(" + LIGHT + ", 0) 100%)";
    };
    document.querySelectorAll("[data-shiny]").forEach((el) => {
      const under = getComputedStyle(el), baseImage = under.backgroundImage, baseSize = under.backgroundSize;   // the gold it already has
      let raf = 0, timer = 0, start = 0, visible = false, sweeping = false;
      const clear = () => { el.style.backgroundImage = ""; el.style.backgroundSize = ""; el.style.backgroundRepeat = ""; };
      const frame = (now) => {
        raf = 0;
        const t = Math.min(1, (now - start) / SPEED);
        el.style.backgroundImage = band(-EXTENT + (100 + 2 * EXTENT) * ease(t)) + ", " + baseImage;
        el.style.backgroundSize = "100% 100%, " + baseSize;
        el.style.backgroundRepeat = "no-repeat, repeat";
        if (t < 1) { raf = requestAnimationFrame(frame); return; }
        sweeping = false; clear();
        if (visible) timer = setTimeout(sweep, REST);
      };
      function sweep() { timer = 0; if (sweeping || !visible) return; sweeping = true; start = performance.now(); raf = requestAnimationFrame(frame); }
      new IntersectionObserver((seen) => {   // it rests while the heading is off screen
        visible = seen.some((x) => x.isIntersecting);
        if (visible && !sweeping && !timer) timer = setTimeout(sweep, 900);
      }).observe(el);
    });
  })();
  // hero carousel: the React Bits "Carousel" (scale effect, timer bars, arrows, loop) rebuilt without React.
  // Same spring, drag and swipe behaviour; the cards are the venue photos with their names.
  (function () {
    const fig = document.getElementById("heroPhoto"); if (!fig) return;
    const SLIDES = [   // [photo, what it shows, name on the card, number of the translated line under it]
      ["gfloor_lasers", "G-Floor bamboo arch stage with lasers and a full crowd", "G-Floor", 13],
      ["past_arena_night", "The whole Magic Forest arena at night, seen from the back", "Halfmoon Magic Forest", 0],
      ["prime_canopy", "Prime Stage white Star Canopy from above", "Prime Stage", 36],
      ["the_cave", "The Cave underground Magic Forest stage", "The Cave", 0],
      ["past_canopy_lasers", "Lasers over a full dance floor under the star canopy", "Halfmoon Magic Forest", 0],
      ["beach_performers", "Two performers in costume on the beach at Harmony Beach Club", "Harmony Beach Club", 64]
    ];
    const COUNT = SLIDES.length, DELAY = 5000, GAP = 16, RATIO = 1.5, PEEK = 20, STIFFNESS = 150, DAMPING = 24;
    const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
    const wrap = (v) => ((v % COUNT) + COUNT) % COUNT;
    const nearest = (o) => wrap(o + COUNT / 2) - COUNT / 2;
    const smoother = (t) => t * t * t * (t * (t * 6 - 15) + 10);
    const make = (tag, cls) => { const n = document.createElement(tag); if (cls) n.className = cls; return n; };
    const reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);

    const root = make("div", "carousel-container hero-carousel"), stage = make("div", "carousel-stage"), viewport = make("div", "carousel-viewport");
    root.setAttribute("role", "region"); root.setAttribute("aria-roledescription", "carousel"); root.setAttribute("aria-label", "Venue photos"); root.tabIndex = 0;
    viewport.dataset.draggable = "true"; viewport.setAttribute("aria-live", "off");
    const slides = SLIDES.map((sl, n) => {
      const slide = make("div", "carousel-slide"), card = make("div", "carousel-card has-image"), img = make("img", "carousel-image");
      slide.setAttribute("role", "group"); slide.setAttribute("aria-roledescription", "slide"); slide.setAttribute("aria-label", (n + 1) + " / " + COUNT);
      img.alt = sl[1]; img.draggable = false; img.decoding = "async";
      if (n < 2 || n === COUNT - 1) img.src = "img/" + sl[0] + ".jpg"; else img.dataset.src = "img/" + sl[0] + ".jpg";   // the rest load a moment later
      const text = make("div", "carousel-text"), title = make("div", "carousel-title"); title.textContent = sl[2]; text.appendChild(title);
      const from = sl[3] && document.querySelector('.t-en[data-i="' + sl[3] + '"]');
      if (from) {   // the line under the name is a caption the page already has in every language
        const p = make("p", "carousel-description");
        p.appendChild(from.cloneNode(true)); if (from.nextElementSibling) p.appendChild(from.nextElementSibling.cloneNode(true));
        text.appendChild(p);
      }
      card.append(img, make("span", "carousel-scrim"), text, make("span", "carousel-card-rim"));
      slide.appendChild(card);
      slide.addEventListener("click", () => { if (n !== state.shown) goTo(n); });
      viewport.appendChild(slide);
      return slide;
    });
    stage.appendChild(viewport);
    const controls = make("div", "carousel-controls"), bars = make("div", "carousel-bars");
    const arrow = (label, path, dir) => {
      const btn = make("button", "carousel-arrow"); btn.type = "button"; btn.setAttribute("aria-label", label);
      btn.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + path + '"/></svg>';
      btn.addEventListener("click", () => step(dir));
      return btn;
    };
    const fills = SLIDES.map((sl, n) => {
      const bar = make("button", "carousel-bar"), track = make("span", "carousel-bar-track"), fill = make("span", "carousel-bar-fill");
      bar.type = "button"; bar.setAttribute("aria-label", sl[2] + " (" + (n + 1) + " / " + COUNT + ")");
      bar.addEventListener("click", () => goTo(n));
      track.appendChild(fill); bar.appendChild(track); bars.appendChild(bar);
      return fill;
    });
    controls.append(arrow("Previous photo", "M15 6l-6 6 6 6", -1), bars, arrow("Next photo", "M9 6l6 6-6 6", 1));
    root.append(stage, controls);
    Array.from(fig.children).forEach((c) => { c.hidden = true; });   // the plain photo stays in the page for the photo viewer and for browsers without scripts
    fig.appendChild(root);
    setTimeout(() => slides.forEach((sl) => { const im = sl.querySelector("img"); if (im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } }), 1500);

    const g = { width: 0, card: 0, span: 0, inset: 0, bleed: 0 };
    const state = { p: 0, v: 0, target: 0, shown: 0, elapsed: 0, hovered: false, focused: false, visible: true, drag: null, wheeling: false, wheelTimer: 0, suppress: false, last: 0 };
    let raf = 0;

    function layout() {
      const box = stage.getBoundingClientRect(); if (!box.width) return;
      const room = Math.max(0, Math.min(box.left, document.documentElement.clientWidth - box.right));   // never wider than the page
      g.width = box.width;
      g.card = Math.max(40, g.width - clamp(PEEK, 0, g.width * 0.2) * 2);
      g.bleed = Math.round(Math.min(48, g.card * 0.12, room));
      g.inset = g.bleed + (g.width - g.card) / 2;
      g.span = g.card + GAP;
      const h = g.card / RATIO;
      viewport.style.height = h + "px";
      viewport.style.marginInline = -g.bleed + "px";
      const stops = [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1].map((t) => [smoother(t).toFixed(3), (t * g.inset).toFixed(1)]);
      const mask = "linear-gradient(to right, " + stops.map((x) => "rgba(0,0,0," + x[0] + ") " + x[1] + "px").concat(stops.slice().reverse().map((x) => "rgba(0,0,0," + x[0] + ") calc(100% - " + x[1] + "px)")).join(", ") + ")";
      viewport.style.maskImage = mask; viewport.style.webkitMaskImage = mask;
      slides.forEach((sl) => { sl.style.left = g.inset + "px"; sl.style.width = g.card + "px"; sl.style.height = h + "px"; });
      controls.style.width = g.card + "px";
      root.style.setProperty("--carousel-scale", clamp(g.card / 300, 0.86, 1));
      apply();
    }
    function apply() {
      for (let i = 0; i < COUNT; i++) {
        const offset = nearest(i - state.p), distance = Math.abs(offset), near = Math.min(distance, 1);
        let x = offset * g.span;
        const visible = x > -(g.inset + g.card + 2) && x < g.width + g.bleed * 2 - g.inset + 2;
        x -= Math.sign(offset) * near * g.card * 0.06;
        const st = slides[i].style;
        st.transform = "translate3d(" + x + "px, 0, 0) scale(" + (1 - 0.14 * near) + ")";
        st.opacity = String(1 - 0.6 * near);
        st.visibility = visible ? "visible" : "hidden";
        st.zIndex = String(10 - Math.min(9, Math.round(distance * 2)));
        st.setProperty("--carousel-focus", String(1 - near * near * (3 - 2 * near)));
      }
      const progress = reduce ? 1 : clamp(state.elapsed / DELAY, 0, 1);
      fills.forEach((f, i) => { f.style.transform = "scaleX(" + (i < state.shown ? 1 : i === state.shown ? progress : 0) + ")"; });
    }
    function announce() {
      const index = wrap(Math.round(state.target));
      if (index === state.shown) return;
      state.shown = index;
      slides.forEach((sl, n) => { if (n === index) sl.dataset.current = "true"; else delete sl.dataset.current; });
      Array.from(bars.children).forEach((bar, n) => { if (n === index) bar.setAttribute("aria-current", "true"); else bar.removeAttribute("aria-current"); });
    }
    const paused = () => state.hovered || state.focused || !!state.drag || state.wheeling || !state.visible || document.hidden || !!document.querySelector("#lightbox.open, dialog[open]");
    function tick(now) {
      raf = 0;
      const dt = state.last ? Math.min(0.05, (now - state.last) / 1000) : 1 / 60;
      state.last = now;
      let busy = false;
      if (!(state.drag && state.drag.moved) && !state.wheeling) {
        if (reduce) { state.p = state.target; state.v = 0; }
        else {
          const steps = Math.ceil(dt * 240), h = dt / steps;
          for (let k = 0; k < steps; k++) { state.v += (STIFFNESS * (state.target - state.p) - DAMPING * state.v) * h; state.p += state.v * h; }
          if (Math.abs(state.target - state.p) < 0.0004 && Math.abs(state.v) < 0.004) { state.p = state.target; state.v = 0; } else busy = true;
        }
        if (!busy) { state.target = wrap(Math.round(state.target)); state.p = state.target; }
      }
      if (!reduce && !paused()) { state.elapsed += dt * 1000; if (state.elapsed >= DELAY) step(1); busy = true; }
      apply();
      if (busy) raf = requestAnimationFrame(tick); else state.last = 0;
    }
    const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
    function moveTo(target) { state.target = target; state.elapsed = 0; announce(); apply(); wake(); }
    function step(dir) { moveTo(Math.round(state.target) + dir); }
    function goTo(index) { const current = Math.round(state.target); moveTo(current + nearest(clamp(index, 0, COUNT - 1) - wrap(current))); }

    viewport.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      state.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, p: state.p, from: 0, moved: false, samples: [] };
    });
    viewport.addEventListener("pointermove", (e) => {
      const drag = state.drag; if (!drag || e.pointerId !== drag.id) return;
      if (!drag.moved) {
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        if (Math.abs(dy) > Math.abs(dx)) { state.drag = null; return; }   // an up-and-down swipe scrolls the page
        drag.moved = true; drag.x = e.clientX; drag.p = state.p; drag.from = Math.round(state.target);
        try { viewport.setPointerCapture(e.pointerId); } catch (err) {}
        viewport.dataset.dragging = "true";
      }
      state.p = drag.p - (e.clientX - drag.x) / g.span; state.v = 0; state.target = Math.round(state.p);
      drag.samples.push([e.timeStamp, e.clientX]); if (drag.samples.length > 8) drag.samples.shift();
      announce(); apply();
    });
    const pointerEnd = (e) => {
      const drag = state.drag; if (!drag || e.pointerId !== drag.id) return;
      state.drag = null; delete viewport.dataset.dragging;
      if (!drag.moved) { wake(); return; }
      state.suppress = true; setTimeout(() => { state.suppress = false; }, 0);
      const sample = drag.samples.find((x) => e.timeStamp - x[0] < 90) || [e.timeStamp, e.clientX];
      const velocity = clamp(((sample[1] - e.clientX) / Math.max(16, e.timeStamp - sample[0])) * (1000 / g.span), -12, 12), travelled = state.p - drag.from;
      let target = Math.round(state.p + velocity * 0.2);
      if (target === drag.from) { if (Math.abs(velocity) > 0.8) target += Math.sign(velocity); else if (Math.abs(travelled) > 0.18) target += Math.sign(travelled); }
      state.v = velocity;
      moveTo(target);
    };
    viewport.addEventListener("pointerup", pointerEnd);
    viewport.addEventListener("pointercancel", pointerEnd);
    viewport.addEventListener("click", (e) => { if (!state.suppress) return; e.preventDefault(); e.stopPropagation(); state.suppress = false; }, true);
    viewport.addEventListener("wheel", (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;   // only a sideways scroll moves the cards
      e.preventDefault();
      state.p += e.deltaX / g.span; state.v = 0; state.wheeling = true; state.target = Math.round(state.p);
      announce(); apply();
      clearTimeout(state.wheelTimer);
      state.wheelTimer = setTimeout(() => { state.wheeling = false; moveTo(Math.round(state.p)); }, 120);
    }, { passive: false });
    root.addEventListener("keydown", (e) => {
      const rtl = getComputedStyle(root).direction === "rtl";
      const keys = { ArrowRight: () => step(rtl ? -1 : 1), ArrowLeft: () => step(rtl ? 1 : -1), Home: () => goTo(0), End: () => goTo(COUNT - 1) };
      if (!keys[e.key]) return;
      e.preventDefault(); keys[e.key]();
    });
    root.addEventListener("mouseenter", () => { state.hovered = true; });
    root.addEventListener("mouseleave", () => { state.hovered = false; wake(); });
    root.addEventListener("focusin", () => { try { state.focused = root.matches(":focus-visible") || !!root.querySelector(":focus-visible"); } catch (err) { state.focused = false; } });
    root.addEventListener("focusout", (e) => { if (root.contains(e.relatedTarget)) return; state.focused = false; wake(); });
    document.addEventListener("visibilitychange", () => { if (!document.hidden) { state.last = 0; wake(); } });
    if ("ResizeObserver" in window) new ResizeObserver(layout).observe(stage);
    window.addEventListener("resize", layout);
    if ("IntersectionObserver" in window) new IntersectionObserver((es) => { state.visible = es.some((x) => x.isIntersecting); if (state.visible) wake(); }).observe(root);
    // the timer waits while a pop-up window is open, and picks up again when it closes
    setInterval(() => { if (!raf && !reduce && !paused()) wake(); }, 1000);

    slides[0].dataset.current = "true"; bars.children[0].setAttribute("aria-current", "true");
    layout(); wake();
  })();
})();
