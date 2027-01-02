// =========================================================================
// App Bootstrap: Navigation, FAQ, Booking Validation, Partner Portal Link,
// Optional UPI Hook, Language Persistence & Service Worker
// =========================================================================
(function () {
  // 1. Dynamic copyright year
  const yr = document.getElementById("copyrightYear");
  if (yr) yr.textContent = String(new Date().getFullYear());

  // 2. Mobile navigation drawer
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("active");
      menuBtn.setAttribute("aria-expanded", String(open));
      const use = menuBtn.querySelector("use");
      if (use) use.setAttribute("href", open ? "#ic-x" : "#ic-menu");
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
        const use = menuBtn.querySelector("use");
        if (use) use.setAttribute("href", "#ic-menu");
      });
    });
  }

  // 3. Plan selection -> scroll to booking
  const shiftSelect = document.getElementById("shiftSelect");
  document.querySelectorAll(".select-plan-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const plan = btn.getAttribute("data-plan");
      if (plan && shiftSelect) shiftSelect.value = plan;
      const bookEl = document.getElementById("book");
      if (bookEl) bookEl.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => document.getElementById("studentName")?.focus(), 420);
    });
  });

  // 4. Separate Partner Portal (Exam Updates + REAL CYBER CAFE) Link
  const partnerPortalBtn = document.getElementById("partnerPortalBtn");
  const partnerWaBtn = document.getElementById("partnerWaBtn");
  if (partnerPortalBtn) {
    const portalUrl = (window.VP_CONFIG.cyberPortalUrl || "").trim();
    if (portalUrl) {
      partnerPortalBtn.href = portalUrl;
      partnerPortalBtn.target = "_blank";
      partnerPortalBtn.rel = "noopener";
    } else {
      partnerPortalBtn.addEventListener("click", (e) => {
        e.preventDefault();
        VP.showToast(
          VP.isHi()
            ? "अलग एग्जाम व फॉर्म पोर्टल वेबसाइट जल्द आ रही है — तब तक व्हाट्सएप पर संपर्क करें।"
            : "Dedicated Exam & Form Portal website is launching soon — message on WhatsApp meanwhile."
        );
      });
    }
  }
  if (partnerWaBtn) {
    const num = window.VP_CONFIG.cyberWhatsappNumber || window.VP_CONFIG.whatsappNumber;
    partnerWaBtn.href = `https://wa.me/${num}?text=${encodeURIComponent(
      "Hello REAL CYBER CAFE! Mujhe online exam form / yojna registration ke bare mein jankari chahiye."
    )}`;
  }

  // 5. FAQ Accordion
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("open"));
      if (!isOpen) item.classList.add("open");
    });
  });

  // 6. Booking Form Validation -> WhatsApp
  const bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    const nameEl = document.getElementById("studentName");
    const phoneEl = document.getElementById("studentPhone");
    const errName = document.getElementById("errName");
    const errPhone = document.getElementById("errPhone");

    phoneEl.addEventListener("input", () => {
      phoneEl.value = phoneEl.value.replace(/\D/g, "").slice(0, 10);
      errPhone.classList.remove("show");
    });
    nameEl.addEventListener("input", () => errName.classList.remove("show"));

    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = nameEl.value.trim();
      const phone = phoneEl.value.trim();
      let ok = true;

      if (!name) { errName.classList.add("show"); ok = false; }
      if (!/^[6-9]\d{9}$/.test(phone)) { errPhone.classList.add("show"); ok = false; }
      if (!ok) return;

      const exam = document.getElementById("examPrep").value.trim() || "Not specified";
      const plan = shiftSelect.value;

      VP.openWhatsApp(
        `Hello Vidyapeeth Digital Library!\nName: ${name}\nPhone: ${phone}\nPreparing For: ${exam}\nSelected Plan: ${plan}\nPlease confirm admission details and seat availability.`
      );
    });
  }

  // 7. Optional UPI Pay Box (only visible when owner enters real upiId in js/config.js)
  const upiId = (window.VP_CONFIG.upiId || "").trim();
  const upiBox = document.getElementById("upiPayBox");
  if (upiId && upiBox) {
    upiBox.classList.add("show");
    document.getElementById("upiIdText").textContent = `UPI ID: ${upiId}`;
    const payee = encodeURIComponent(window.VP_CONFIG.upiPayeeName);
    const link = document.getElementById("upiPayLink");
    const updateUpi = () => {
      const m = (shiftSelect?.value || "").match(/₹(\d+)/);
      const amt = m ? m[1] : "";
      link.href = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${payee}${amt ? `&am=${amt}` : ""}&cu=INR&tn=Library+Fee`;
    };
    updateUpi();
    shiftSelect?.addEventListener("change", updateUpi);
  }

  // 8. Language Toggle + Persistence
  const langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      VP.setLang(VP.isHi() ? "en" : "hi");
    });
  }

  const savedLang = VP.readStorage("vp_lang", "en");
  VP.setLang(savedLang === "hi" ? "hi" : "en");

  // 9. Register PWA Service Worker
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
