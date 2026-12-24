// Halfmoon Magic Forest — 2027 venue rental deck: navigation, language, zone map, calendar, inquiry builder.
(function () {
  let currentSlide = 0;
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
        hours: "08:00–12:00 Wellness | 12:00–24:00 Beach Club",
        desc: "Secondary oceanfront option available EVERY DAY — book standalone or pair as Day 1 before Magic Forest. Finns Beach Club Bali-style sunset parties, wellness, or private events.",
        specs: ["08:00–12:00: Sunrise, yoga, breathwork & longevity events", "12:00–24:00: 3 rentable sub-zones (Pool, Beachfront, Lounge)", "Ideal for sunset DJ parties, weddings & family milestones", "Available 365 days/year independently of jungle dates"]
      },
      th: {
        name: "Harmony Beach Club — ทางเลือกเสริมริมหาดเปิดทุกวัน",
        badge: "เปิดให้เช่าทุกวัน • 3 โซนย่อย • อ่าวบ้านใต้",
        hours: "08:00–12:00 เวลเนส | 12:00–24:00 บีชคลับ",
        desc: "ทางเลือกเสริมริมทะเลเปิดให้เช่าทุกวัน จองเดี่ยวหรือจับคู่เป็น Day 1 ก่อนเข้าป่าได้ เหมาะสำหรับปาร์ตี้ริมหาดสไตล์ Finns Bali เวลเนส และงานครอบครัว",
        specs: ["08:00–12:00: กิจกรรมรับแสงอาทิตย์ โยคะ และ Longevity", "12:00–24:00: เช่าได้ 3 โซนย่อย (สระว่ายน้ำ ริมหาด เลานจ์)", "เหมาะกับปาร์ตี้ดีเจยามเย็น งานแต่งงาน และงานสังสรรค์ส่วนตัว", "เปิดให้เช่าได้ทุกวันตลอดปี แยกจากรอบป่าได้อิสระ"]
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

  const slides = () => Array.from(document.querySelectorAll(".slide"));

  function updateNavUI(idx) {
    const list = slides();
    currentSlide = Math.max(0, Math.min(idx, list.length - 1));
    list.forEach((s, i) => s.classList.toggle("active", i === currentSlide));
    document.querySelectorAll(".dot").forEach((d, i) => d.classList.toggle("active", i === currentSlide));
    document.querySelectorAll(".jump-pill").forEach((p) => {
      p.classList.toggle("active", Number(p.dataset.slide) === currentSlide);
    });
    const counter = document.getElementById("slideCounter");
    if (counter) counter.textContent = `${currentSlide + 1} / ${list.length}`;
  }

  function goToSlide(idx, scroll = true) {
    const list = slides();
    const targetIdx = (idx + list.length) % list.length;
    updateNavUI(targetIdx);
    if (list[targetIdx]) list[targetIdx].scrollTop = 0;
    if (scroll && !document.body.classList.contains("mode-single") && list[targetIdx]) {
      list[targetIdx].scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function setLang(newLang) {
    lang = newLang;
    document.body.dataset.lang = newLang;
    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === newLang));
    renderZone(selectedZone);
    renderCalendar();
    updateEmailPreview();
  }

  function renderZone(key) {
    selectedZone = key;
    const z = ZONES[key];
    if (!z) return;
    const data = z[lang];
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

  function renderCalendar() {
    const grid = document.getElementById("calGrid");
    if (!grid) return;
    const items = DATES_2027.filter(([, type]) => calFilter === "all" || type === calFilter);
    grid.innerHTML = items.map(([dt, type]) => {
      const isSel = selectedDate.startsWith(dt);
      return `<button type="button" class="cal-card ${isSel ? "selected" : ""}" data-date="${dt}" data-type="${type}">
        <div class="cal-date">${dt}</div>
        <span class="cal-type ${type}">${TYPE_LABELS[type][lang]}</span>
      </button>`;
    }).join("");
    grid.querySelectorAll(".cal-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dt = btn.dataset.date;
        const type = btn.dataset.type;
        selectedDate = `${dt}, 2027 (${TYPE_LABELS[type][lang]})`;
        const dateInput = document.getElementById("inqDate");
        if (dateInput) dateInput.value = selectedDate;
        const badge = document.getElementById("calSelectedLabel");
        if (badge) badge.textContent = selectedDate;
        renderCalendar();
        updateEmailPreview();
      });
    });
  }

  function updateEmailPreview() {
    const val = (id) => (document.getElementById(id) ? document.getElementById(id).value : "");
    const name = val("inqName") || (lang === "en" ? "[Your Name / Company]" : "[ชื่อ / บริษัทของคุณ]");
    const dt = val("inqDate") || selectedDate;
    const zone = val("inqZone");
    const hours = val("inqHours");
    const guests = val("inqGuests") || (lang === "en" ? "TBD" : "รอประเมิน");
    const model = val("inqModel");
    const mgmt = val("inqMgmt");
    const notes = val("inqNotes").trim();
    const qs = Array.from(document.querySelectorAll(".qa-check:checked")).map((c) => `- ${c.dataset[lang]}`);

    const subject = lang === "en"
      ? `Halfmoon 2027 Venue Rental Inquiry — ${zone} | ${dt}`
      : `สอบถามการเช่าสถานที่ Halfmoon 2027 — ${zone} | ${dt}`;

    const body = lang === "en"
      ? `Dear Mr. Pi Pattanasiri (Jao aka Tripical),\n\nWe would like to inquire about renting your venue in Koh Phangan for 2027:\n\n• Promoter / Brand: ${name}\n• Preferred Date(s): ${dt}\n• Stage / Zone Scale: ${zone}\n• Operating Hours: ${hours}\n• Expected Attendance: ${guests}\n• Preferred Business Model: ${model}\n• Management Plan: ${mgmt}\n${qs.length ? `\nQuestions & Information Requested:\n${qs.join("\n")}\n` : ""}${notes ? `\nAdditional Notes:\n${notes}\n` : ""}\nPlease share availability, tailored pricing based on our scale and management plan, and next steps for a call or site visit.\n\nBest regards,\n${name}`
      : `เรียน คุณพี พัฒนศิริ (นาย พี พัฒนศิริ — Jao aka Tripical),\n\nทางเรามีความประสงค์สอบถามรายละเอียดการเช่าสถานที่บนเกาะพะงัน ประจำปี 2027 ดังนี้:\n\n• ผู้จัดงาน / แบรนด์: ${name}\n• วันที่ต้องการจัดงาน: ${dt}\n• โซน / ขนาดเวที: ${zone}\n• ช่วงเวลาจัดงาน: ${hours}\n• จำนวนผู้เข้าร่วมโดยประมาณ: ${guests}\n• โมเดลธุรกิจที่สนใจ: ${model}\n• แผนการบริหารจัดการ: ${mgmt}\n${qs.length ? `\nหัวข้อที่ต้องการสอบถามเพิ่มเติม:\n${qs.join("\n")}\n` : ""}${notes ? `\nรายละเอียดเพิ่มเติม:\n${notes}\n` : ""}\nรบกวนแจ้งตารางวันว่าง ข้อเสนอราคาตามขนาดงานและแผนการบริหารจัดการ รวมถึงขั้นตอนการนัดพูดคุยหรือเข้าชมสถานที่\n\nขอแสดงความนับถือ,\n${name}`;

    const preview = document.getElementById("emailPreview");
    if (preview) preview.textContent = `To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${body}`;
    const mailto = document.getElementById("mailtoBtn");
    if (mailto) mailto.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const waBtn = document.getElementById("whatsappBtn");
    if (waBtn) {
      const waText = `${subject}\n\n${body}`;
      waBtn.href = `https://wa.me/${CONTACT_WA}?text=${encodeURIComponent(waText)}`;
    }
  }

  function init() {

    const dotsWrap = document.getElementById("dotsWrap");
    if (dotsWrap) {
      dotsWrap.innerHTML = slides().map((_, i) => `<button class="dot" aria-label="Slide ${i + 1}"></button>`).join("");
      dotsWrap.querySelectorAll(".dot").forEach((d, i) => d.addEventListener("click", () => goToSlide(i)));
    }
    document.getElementById("prevBtn")?.addEventListener("click", () => goToSlide(currentSlide - 1));
    document.getElementById("nextBtn")?.addEventListener("click", () => goToSlide(currentSlide + 1));
    document.querySelectorAll(".jump-pill").forEach((p) => p.addEventListener("click", (e) => {
      e.preventDefault();
      goToSlide(Number(p.dataset.slide));
    }));
    document.getElementById("modeBtn")?.addEventListener("click", () => {
      const single = document.body.classList.toggle("mode-single");
      const btn = document.getElementById("modeBtn");
      if (btn) btn.textContent = single ? "Scroll View" : "Slide View";
      if (!single) goToSlide(currentSlide, true);
    });
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver((entries) => {
        if (document.body.classList.contains("mode-single")) return;
        entries.forEach((en) => {
          if (en.isIntersecting) {
            const idx = slides().indexOf(en.target);
            if (idx >= 0) updateNavUI(idx);
          }
        });
      }, { rootMargin: "-45% 0px -45% 0px" });
      slides().forEach((s) => obs.observe(s));
    }
    document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
    document.getElementById("fsBtn")?.addEventListener("click", () => {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    });
    document.getElementById("printBtn")?.addEventListener("click", () => window.print());

    document.addEventListener("keydown", (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") goToSlide(currentSlide + 1);
      if (e.key === "ArrowLeft" || e.key === "PageUp") goToSlide(currentSlide - 1);
      if (e.key === "Escape") document.getElementById("posterModal")?.classList.remove("open");
    });

    document.querySelectorAll(".zone-tab, .map-node").forEach((el) => {
      el.addEventListener("click", () => renderZone(el.dataset.zone));
    });
    document.getElementById("selectZoneForInquiry")?.addEventListener("click", () => {
      const sel = document.getElementById("inqZone");
      if (sel) sel.value = ZONES[selectedZone].en.name;
      updateEmailPreview();
      goToSlide(9);
    });

    document.querySelectorAll(".cal-filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        calFilter = btn.dataset.filter;
        document.querySelectorAll(".cal-filter").forEach((b) => b.classList.toggle("active", b === btn));
        renderCalendar();
      });
    });
    document.getElementById("openPosterBtn")?.addEventListener("click", () => document.getElementById("posterModal")?.classList.add("open"));
    document.getElementById("closePosterBtn")?.addEventListener("click", () => document.getElementById("posterModal")?.classList.remove("open"));
    document.getElementById("posterModal")?.addEventListener("click", (e) => {
      if (e.target.id === "posterModal") e.target.classList.remove("open");
    });

    ["inqName", "inqDate", "inqZone", "inqHours", "inqGuests", "inqModel", "inqMgmt", "inqNotes"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", updateEmailPreview);
      document.getElementById(id)?.addEventListener("change", updateEmailPreview);
    });
    document.querySelectorAll(".qa-check").forEach((c) => c.addEventListener("change", updateEmailPreview));
    document.getElementById("copyEmailBtn")?.addEventListener("click", () => {
      const txt = document.getElementById("emailPreview")?.textContent || "";
      navigator.clipboard?.writeText(txt);
      const btn = document.getElementById("copyEmailBtn");
      if (btn) {
        const orig = btn.innerHTML;
        btn.textContent = lang === "en" ? "✓ Copied!" : "✓ คัดลอกแล้ว!";
        setTimeout(() => { btn.innerHTML = orig; }, 1600);
      }
    });

    document.querySelectorAll("[data-goto]").forEach((el) => el.addEventListener("click", (e) => {
      e.preventDefault();
      goToSlide(Number(el.dataset.goto));
    }));

    // Offline reading: the service worker saves the whole deck on the first visit.
    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
      const chip = document.getElementById("offlineChip");
      navigator.serviceWorker.addEventListener("message", (e) => {
        if (e.data === "offline-ready" && chip) chip.classList.add("ready");
      });
      navigator.serviceWorker.register("sw.js")
        .then(() => navigator.serviceWorker.ready)
        .then((reg) => reg.active && reg.active.postMessage("status"))
        .catch(() => {});
    }

    window.goToSlide = goToSlide;
    updateNavUI(0);
    setLang("en");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
