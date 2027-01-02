// =========================================================================
// App Bootstrap: Navigation, Live IST Shift Status, FAQ, Validation,
// UPI Hook, Language Persistence & PWA Service Worker Registration
// =========================================================================
(function () {
  // 1. Dynamic copyright year
  const yr = document.getElementById("copyrightYear");
  if (yr) yr.textContent = String(new Date().getFullYear());

  // 2. Live IST Shift Status
  function formatMinsLeft(mins) {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h > 0 && m > 0) return `${h}h ${m}m`;
    if (h > 0) return `${h}h`;
    return `${m}m`;
  }

  function updateLiveShifts() {
    const istMin = VP.getIstMinutes();
    const shifts = window.VP_CONFIG.shifts;
    const hi = VP.isHi();

    let activeShift = null;
    shifts.forEach((s) => {
      const isNow = istMin >= s.startMin && istMin < s.endMin;
      if (isNow) activeShift = s;
      const pill = document.querySelector(`[data-shift-key="${s.key}"]`);
      const badge = document.querySelector(`[data-shift-badge="${s.key}"]`);
      if (pill) pill.classList.toggle("is-now", isNow);
      if (badge) {
        if (isNow) {
          badge.textContent = hi ? `चालू • ${formatMinsLeft(s.endMin - istMin)} बाकी` : `Running • ${formatMinsLeft(s.endMin - istMin)} left`;
        } else if (istMin < s.startMin) {
          badge.textContent = hi ? "आगामी" : "Upcoming";
        } else {
          badge.textContent = hi ? "समाप्त" : "Ended";
        }
      }
    });

    const dot = document.getElementById("liveStatusDot");
    const statusText = document.getElementById("liveStatusText");
    if (dot && statusText) {
      if (activeShift) {
        dot.classList.remove("closed");
        const left = formatMinsLeft(activeShift.endMin - istMin);
        statusText.textContent = hi
          ? `अभी खुला है • ${activeShift.labelHi} (${left} बाकी)`
          : `Open now • ${activeShift.labelEn} (${left} left)`;
      } else {
        dot.classList.add("closed");
        statusText.textContent = hi
          ? "अभी बंद है • सुबह 07:30 बजे खुलता है"
          : "Closed now • Opens at 07:30 AM IST";
      }
    }
  }

  // 3. Mobile navigation drawer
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

  // 4. Plan selection -> scroll to booking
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
      const seat = document.getElementById("preferredSeat").value.trim() || "Any available";
      const plan = shiftSelect.value;

      VP.openWhatsApp(
        `Hello Vidyapeeth Digital Library!\nName: ${name}\nPhone: ${phone}\nPreparing For: ${exam}\nPreferred Seat: ${seat}\nSelected Plan: ${plan}\nPlease confirm admission details and seat availability.`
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
  VP.onLangChange(updateLiveShifts);

  const savedLang = VP.readStorage("vp_lang", "en");
  VP.setLang(savedLang === "hi" ? "hi" : "en");
  updateLiveShifts();
  setInterval(updateLiveShifts, 60000);

  // 9. Register PWA Service Worker (for offline Study Tools)
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
