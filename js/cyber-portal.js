// =========================================================================
// REAL CYBER CAFE Portal — Google Sheet Sync, Bookmarks, Doc Checklist,
// Google Calendar Reminder, Age Eligibility Calculator & Rate Card
// =========================================================================
(function () {
  const BOOKMARKS_KEY = "vp_saved_forms_v1";
  const DOC_CHECK_KEY = "vp_doc_checks_v1";

  let examItems = window.VP_CONFIG.defaultCyberItems.map((it, idx) => ({ ...it, id: idx }));
  let savedNames = new Set(VP.readStorage(BOOKMARKS_KEY, []));
  let docChecks = VP.readStorage(DOC_CHECK_KEY, {});
  if (!docChecks || typeof docChecks !== "object") docChecks = {};

  let activeCat = "all";
  let searchQuery = "";
  let currentSlide = 0;
  let expandedCount = 0;
  let lastDesktop = window.innerWidth >= 961;
  let activeDetailItem = null;
  let syncSource = "default";
  let syncTimeStr = "";

  const track = document.getElementById("examSliderTrack");
  const dotsRow = document.getElementById("examDotsRow");
  const sliderBar = document.getElementById("examSliderBar");
  const countLabel = document.getElementById("examCountLabel");
  const pagePill = document.getElementById("examPagePill");
  const prevBtn = document.getElementById("examPrevBtn");
  const nextBtn = document.getElementById("examNextBtn");
  const viewMoreWrap = document.getElementById("examViewMoreWrap");
  const viewMoreBtn = document.getElementById("examViewMoreBtn");
  const searchInput = document.getElementById("examSearchInput");
  const viewport = document.getElementById("examSliderViewport");
  const syncStatusEl = document.getElementById("sheetSyncStatus");

  const detailPage = document.getElementById("examDetailPage");
  const detailContent = document.getElementById("detailContent");
  const detailBackBtn = document.getElementById("detailBackBtn");

  if (!track) return;

  function updateSyncText() {
    if (!syncStatusEl) return;
    if (syncSource === "live") {
      syncStatusEl.textContent = VP.isHi()
        ? `लाइव शीट से अपडेटेड • ${syncTimeStr}`
        : `Live sheet synced • ${syncTimeStr}`;
    } else {
      syncStatusEl.textContent = VP.isHi()
        ? "ऑफ़लाइन डिफ़ॉल्ट सूची (नेट कनेक्ट होने पर अपडेट होगी)"
        : "Showing built-in list";
    }
  }

  function parseDeadlineDate(raw) {
    if (!raw) return null;
    const s = String(raw).trim();
    const lower = s.toLowerCase();
    if (
      lower === "na" || lower === "n/a" || lower === "tba" ||
      lower.includes("all year") || lower.includes("check ") ||
      lower.includes("ongoing") || lower.includes("rolling") ||
      lower.includes("exam day") || lower.includes("running") || lower.includes("open")
    ) return null;

    let m = s.match(/^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})$/);
    if (m) return new Date(+m[1], +m[2] - 1, +m[3]);

    m = s.match(/^(\d{1,2})[-\/](\d{1,2})[-\/](\d{4})$/);
    if (m) return new Date(+m[3], +m[2] - 1, +m[1]);

    const months = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
    m = s.match(/^(\d{1,2})\s+([a-zA-Z]{3,9})\.?,?\s+(\d{4})$/);
    if (m && months[m[2].slice(0, 3).toLowerCase()] !== undefined) {
      return new Date(+m[3], months[m[2].slice(0, 3).toLowerCase()], +m[1]);
    }
    m = s.match(/^([a-zA-Z]{3,9})\.?\s+(\d{1,2}),?\s+(\d{4})$/);
    if (m && months[m[1].slice(0, 3).toLowerCase()] !== undefined) {
      return new Date(+m[3], months[m[1].slice(0, 3).toLowerCase()], +m[2]);
    }
    return null;
  }

  function getDeadlineInfo(rawDate) {
    const target = parseDeadlineDate(rawDate);
    if (!target || isNaN(target.getTime())) return null;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diff = Math.round((target - today) / 86400000);
    if (diff < 0) return null;
    const hi = VP.isHi();
    if (diff === 0) return { text: hi ? "आज अंतिम दिन" : "Last day today", cls: "urgent", date: target };
    if (diff === 1) return { text: hi ? "1 दिन बाकी" : "1 day left", cls: "urgent", date: target };
    if (diff <= 7) return { text: hi ? `${diff} दिन बाकी` : `${diff} days left`, cls: "urgent", date: target };
    if (diff <= 30) return { text: hi ? `${diff} दिन बाकी` : `${diff} days left`, cls: "soon", date: target };
    return { text: hi ? `${diff} दिन बाकी` : `${diff} days left`, cls: "normal", date: target };
  }

  function buildCalendarUrl(item, dateObj) {
    if (!dateObj) return "";
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    const nextDay = new Date(dateObj.getTime() + 86400000);
    const ny = nextDay.getFullYear();
    const nm = String(nextDay.getMonth() + 1).padStart(2, "0");
    const nd = String(nextDay.getDate()).padStart(2, "0");
    const title = encodeURIComponent(`Last Date: ${item.name}`);
    const details = encodeURIComponent(`Documents: ${item.documents}\nForm Desk: REAL CYBER CAFE, Vidyapeeth Digital Library (+91 7355407462)`);
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${y}${m}${d}/${ny}${nm}${nd}&details=${details}`;
  }

  function toggleSave(name) {
    if (savedNames.has(name)) savedNames.delete(name);
    else savedNames.add(name);
    VP.writeStorage(BOOKMARKS_KEY, Array.from(savedNames));
    VP.showToast(
      savedNames.has(name)
        ? (VP.isHi() ? "फॉर्म सेव किया गया" : "Saved to your list")
        : (VP.isHi() ? "सेव सूची से हटाया गया" : "Removed from saved")
    );
  }

  function getLayout() {
    return window.innerWidth >= 961 ? { perSlide: 6, batchSize: 12 } : { perSlide: 4, batchSize: 8 };
  }

  function getFiltered() {
    const q = searchQuery.toLowerCase();
    return examItems.filter((item) => {
      const cat = (item.category || "").toLowerCase();
      let okCat = activeCat === "all";
      if (activeCat === "saved") okCat = savedNames.has(item.name);
      else if (!okCat) {
        const target = activeCat.toLowerCase();
        if (target === "yojna") okCat = cat.includes("yojna") || cat.includes("yojana") || cat.includes("scheme");
        else if (target === "scholarship") okCat = cat.includes("scholarship") || cat.includes("otr");
        else okCat = cat.includes(target);
      }
      const okQ = !q ||
        (item.name || "").toLowerCase().includes(q) ||
        (item.eligibility || "").toLowerCase().includes(q) ||
        (item.documents || "").toLowerCase().includes(q) ||
        (item.lastDate || "").toLowerCase().includes(q) ||
        cat.includes(q);
      return okCat && okQ;
    });
  }

  function updateSlidePos(total) {
    currentSlide = Math.max(0, Math.min(currentSlide, Math.max(0, total - 1)));
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    pagePill.textContent = `${currentSlide + 1} / ${total}`;
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide >= total - 1;
    dotsRow.querySelectorAll(".exam-dot").forEach((d, i) => d.classList.toggle("active", i === currentSlide));
  }

  function render(autoSlideIdx = null) {
    const filtered = getFiltered();
    const { perSlide, batchSize } = getLayout();
    const visible = filtered.slice(0, batchSize * (expandedCount + 1));
    const hi = VP.isHi();

    if (!visible.length) {
      sliderBar.style.display = "none";
      dotsRow.innerHTML = "";
      viewMoreWrap.style.display = "none";
      track.style.transform = "translateX(0%)";
      const emptyMsg = activeCat === "saved"
        ? (hi ? "अभी कोई फॉर्म सेव नहीं किया गया है। किसी भी कार्ड पर बुकमार्क आइकन दबाएं।" : "No saved forms yet. Tap the bookmark icon on any card to save it here.")
        : (hi ? "कोई मिलता-जुलता फॉर्म या योजना नहीं मिली।" : "No matching exam or yojna found.");
      track.innerHTML = `<div style="min-width:100%"><div class="exam-empty">${emptyMsg}</div></div>`;
      return;
    }

    sliderBar.style.display = "flex";
    const totalSlides = Math.ceil(visible.length / perSlide);
    countLabel.textContent = hi
      ? `${filtered.length} में से ${visible.length} अपडेट`
      : `Showing ${visible.length} of ${filtered.length} updates`;

    const lblElig = hi ? "पात्रता:" : "Eligibility:";
    const lblDate = hi ? "अंतिम तिथि:" : "Last Date:";
    const lblDocs = hi ? "दस्तावेज़:" : "Documents:";
    const lblMore = hi ? "पूरी जानकारी" : "View Details";

    let html = "";
    for (let s = 0; s < totalSlides; s++) {
      const chunk = visible.slice(s * perSlide, (s + 1) * perSlide);
      const cards = chunk.map((item) => {
        const catLow = (item.category || "").toLowerCase();
        const isYojna = catLow.includes("yojna") || catLow.includes("yojana") || catLow.includes("scheme");
        const cd = getDeadlineInfo(item.lastDate);
        const isSaved = savedNames.has(item.name);

        return `
          <article class="exam-card ${isYojna ? "is-yojna" : ""}" data-item-id="${item.id}" tabindex="0" role="button">
            <div>
              <div class="exam-card-top">
                <span class="exam-cat">${VP.escapeHtml(item.category || "Form")}</span>
                <div class="exam-card-top-right">
                  ${cd ? `<span class="deadline-badge ${cd.cls}">${VP.escapeHtml(cd.text)}</span>` : ""}
                  <button type="button" class="bookmark-btn ${isSaved ? "saved" : ""}" data-save-name="${VP.escapeHtml(item.name)}" aria-label="${isSaved ? "Remove bookmark" : "Save form"}">
                    ${VP.svg(isSaved ? "ic-bookmark-fill" : "ic-bookmark")}
                  </button>
                </div>
              </div>
              <h3>${VP.escapeHtml(item.name)}</h3>
              <div class="exam-info-rows">
                <div class="exam-info-line"><strong>${lblElig}</strong> ${VP.escapeHtml(item.eligibility)}</div>
                <div class="exam-info-line last-date"><strong>${lblDate}</strong> ${VP.escapeHtml(item.lastDate)}</div>
                <div class="exam-info-line"><strong>${lblDocs}</strong> ${VP.escapeHtml(item.documents)}</div>
              </div>
            </div>
            <div class="exam-card-footer">
              <span>${lblMore}</span>
              ${VP.svg("ic-arrow-r")}
            </div>
          </article>
        `;
      }).join("");
      html += `<div class="exam-slide-page">${cards}</div>`;
    }

    track.innerHTML = html;

    track.querySelectorAll(".bookmark-btn").forEach((b) => {
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleSave(b.getAttribute("data-save-name"));
        render(currentSlide);
      });
    });

    track.querySelectorAll(".exam-card").forEach((card) => {
      const id = parseInt(card.getAttribute("data-item-id"), 10);
      const open = () => {
        const found = examItems.find((x) => x.id === id);
        if (found) openDetail(found, true);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
      });
    });

    dotsRow.innerHTML = "";
    if (totalSlides > 1) {
      for (let i = 0; i < totalSlides; i++) {
        const d = document.createElement("button");
        d.type = "button";
        d.className = "exam-dot";
        d.setAttribute("aria-label", `Slide ${i + 1}`);
        d.addEventListener("click", () => { currentSlide = i; updateSlidePos(totalSlides); });
        dotsRow.appendChild(d);
      }
    }

    const rem = filtered.length - visible.length;
    if (rem > 0) {
      viewMoreWrap.style.display = "flex";
      viewMoreBtn.textContent = hi ? `और देखें (+${rem})` : `Show More (+${rem} updates)`;
    } else {
      viewMoreWrap.style.display = "none";
    }

    if (autoSlideIdx !== null) currentSlide = Math.min(autoSlideIdx, totalSlides - 1);
    updateSlidePos(totalSlides);
  }

  function renderDetail(item) {
    const hi = VP.isHi();
    const cd = getDeadlineInfo(item.lastDate);
    const calUrl = cd ? buildCalendarUrl(item, cd.date) : "";
    const docsArr = (item.documents || "Aadhaar Card, Passport Photo, Signature")
      .split(/[,;\n]+/).map((s) => s.trim()).filter(Boolean);
    const checkedMap = docChecks[item.name] || {};
    const readyCount = docsArr.filter((d) => checkedMap[d]).length;

    const cleanLink = (item.officialLink || "").trim();
    const officialBtn = /^https?:\/\//i.test(cleanLink)
      ? `<a href="${VP.escapeHtml(cleanLink)}" target="_blank" rel="noopener" class="btn btn-ghost-light">${VP.svg("ic-ext")}<span>${hi ? "आधिकारिक वेबसाइट" : "Official Website"}</span></a>`
      : "";
    const calBtn = calUrl
      ? `<a href="${calUrl}" target="_blank" rel="noopener" class="btn btn-ghost-light">${VP.svg("ic-calendar")}<span>${hi ? "रिमाइंडर लगाएं" : "Add Calendar Reminder"}</span></a>`
      : "";

    const waApplyText = `Hello REAL CYBER CAFE! Mujhe "${item.name}" ke liye online form / registration karwana hai (₹100/form). Ready documents: ${readyCount}/${docsArr.length}.`;
    const waShareText = `${item.name}\nEligibility: ${item.eligibility}\nLast Date: ${item.lastDate}\nDocuments: ${item.documents}\n\n${window.VP_CONFIG.siteUrl}#update-${item.id}`;

    detailContent.innerHTML = `
      <div class="detail-hero">
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          <span class="exam-cat">${VP.escapeHtml(item.category || "Form")}</span>
          ${cd ? `<span class="deadline-badge ${cd.cls}">${VP.escapeHtml(cd.text)}</span>` : ""}
        </div>
        <h1>${VP.escapeHtml(item.name)}</h1>
        <p>${hi ? "REAL CYBER CAFE (विद्यापीठ डिजिटल लाइब्रेरी, झूंसी प्रयागराज) द्वारा ऑनलाइन फॉर्म सहायता।" : "Online form & verification desk at REAL CYBER CAFE, Vidyapeeth Digital Library, Jhunsi, Prayagraj."}</p>
      </div>

      <div class="detail-facts-grid">
        <div class="detail-fact accent"><small>${hi ? "अंतिम तिथि" : "Last Date"}</small><strong>${VP.escapeHtml(item.lastDate)}</strong></div>
        <div class="detail-fact"><small>${hi ? "आवेदन शुरू" : "Start Date"}</small><strong>${VP.escapeHtml(item.startDate || "Active")}</strong></div>
        <div class="detail-fact"><small>${hi ? "पात्रता" : "Eligibility"}</small><strong>${VP.escapeHtml(item.eligibility)}</strong></div>
        <div class="detail-fact"><small>${hi ? "आयु सीमा" : "Age Limit"}</small><strong>${VP.escapeHtml(item.ageLimit || "As per notification")}</strong></div>
        <div class="detail-fact"><small>${hi ? "आवेदन शुल्क" : "Application Fee"}</small><strong>${VP.escapeHtml(item.fees || "Govt fee + ₹100 Desk")}</strong></div>
        <div class="detail-fact"><small>${hi ? "साइबर डेस्क चार्ज" : "Cyber Desk Charge"}</small><strong style="color:var(--desk-green);">₹100 / ${hi ? "फॉर्म" : "Form"}</strong></div>
      </div>

      <div class="detail-block">
        <h2>${hi ? `आवश्यक दस्तावेज़ चेकलिस्ट (${readyCount}/${docsArr.length} तैयार)` : `Document Readiness Checklist (${readyCount}/${docsArr.length} ready)`}</h2>
        <div class="doc-checklist">
          ${docsArr.map((doc) => {
            const c = Boolean(checkedMap[doc]);
            return `
              <label class="doc-check-item ${c ? "checked" : ""}">
                <input type="checkbox" data-doc-name="${VP.escapeHtml(doc)}" ${c ? "checked" : ""} />
                <span>${VP.escapeHtml(doc)}</span>
              </label>
            `;
          }).join("")}
        </div>
      </div>

      <div class="detail-block">
        <h2>${hi ? "संपूर्ण विवरण व प्रक्रिया" : "Details & Process"}</h2>
        <div class="detail-full-text">${VP.escapeHtml(item.fullDetails || "")}</div>
      </div>

      <div class="detail-actions">
        <a href="https://wa.me/${window.VP_CONFIG.whatsappNumber}?text=${encodeURIComponent(waApplyText)}" target="_blank" rel="noopener" class="btn btn-wa" style="flex:1; min-width:210px;">
          ${VP.svg("ic-wa")}<span>${hi ? "व्हाट्सएप पर फॉर्म भरवाएं" : "Apply via WhatsApp (₹100)"}</span>
        </a>
        ${officialBtn}
        ${calBtn}
        <a href="https://wa.me/?text=${encodeURIComponent(waShareText)}" target="_blank" rel="noopener" class="btn btn-ghost-light">
          ${VP.svg("ic-share")}<span>${hi ? "शेयर" : "Share"}</span>
        </a>
      </div>
    `;

    detailContent.querySelectorAll("[data-doc-name]").forEach((cb) => {
      cb.addEventListener("change", () => {
        if (!docChecks[item.name]) docChecks[item.name] = {};
        docChecks[item.name][cb.getAttribute("data-doc-name")] = cb.checked;
        VP.writeStorage(DOC_CHECK_KEY, docChecks);
        renderDetail(item);
      });
    });
  }

  function openDetail(item, pushHistory = true) {
    activeDetailItem = item;
    renderDetail(item);
    detailPage.classList.add("open");
    detailPage.setAttribute("aria-hidden", "false");
    detailPage.scrollTop = 0;
    document.body.classList.add("modal-open");
    if (pushHistory) history.pushState({ detailId: item.id }, "", `#update-${item.id}`);
  }

  function closeDetail(fromPop = false) {
    if (!detailPage.classList.contains("open")) return;
    detailPage.classList.remove("open");
    detailPage.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    activeDetailItem = null;
    if (!fromPop && window.location.hash.startsWith("#update-")) history.back();
  }

  // Desk Tabs (Updates / Age Calculator / Rate List)
  const deskPanels = {
    updates: document.getElementById("deskUpdatesPanel"),
    age: document.getElementById("deskAgePanel"),
    rates: document.getElementById("deskRatesPanel")
  };

  document.querySelectorAll("[data-desk-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-desk-tab");
      document.querySelectorAll("[data-desk-tab]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      Object.entries(deskPanels).forEach(([k, el]) => {
        if (el) el.style.display = k === target ? "block" : "none";
      });
    });
  });

  // Render Transparent Rate Card
  function renderRateCard() {
    const tbody = document.getElementById("rateTableBody");
    if (!tbody) return;
    const hi = VP.isHi();
    tbody.innerHTML = window.VP_CONFIG.cyberRates.map((r) => `
      <tr>
        <td><strong>${VP.escapeHtml(hi ? r.serviceHi : r.serviceEn)}</strong></td>
        <td style="color:var(--desk-muted);">${VP.escapeHtml(hi ? r.inclHi : r.inclEn)}</td>
        <td style="color:var(--desk-amber); font-weight:700; white-space:nowrap;">${VP.escapeHtml(hi ? r.priceHi : r.priceEn)}</td>
      </tr>
    `).join("");
  }

  // Age Eligibility Calculator
  const ageForm = document.getElementById("ageCalcForm");
  const ageDobInput = document.getElementById("ageDobInput");
  const ageCatSelect = document.getElementById("ageCatSelect");
  const ageSummaryText = document.getElementById("ageSummaryText");
  const ageResultsGrid = document.getElementById("ageResultsGrid");

  function computeAge() {
    if (!ageDobInput || !ageDobInput.value || !ageResultsGrid) return;
    const dob = new Date(ageDobInput.value + "T00:00:00");
    const today = new Date();
    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();
    if (days < 0) { months--; days += 30; }
    if (months < 0) { years--; months += 12; }
    if (years < 0 || years > 100) return;

    const exactAge = years + months / 12 + days / 365;
    const cat = ageCatSelect.value;
    const hi = VP.isHi();

    ageSummaryText.textContent = hi
      ? `आज की तिथि के अनुसार आपकी आयु: ${years} वर्ष, ${months} महीने (${cat}) — अंतिम पुष्टि आधिकारिक नोटिफिकेशन से करें।`
      : `Estimated age as of today: ${years} years, ${months} months (${cat}) — always verify exact cut-off date in the official notification.`;

    ageResultsGrid.innerHTML = window.VP_CONFIG.ageRules.map((rule) => {
      const relax = cat === "OBC" ? rule.relaxOBC : cat === "SCST" ? rule.relaxSCST : 0;
      const maxAllowed = rule.maxUR + relax;
      const ok = exactAge >= rule.min && exactAge <= maxAllowed + 0.001;
      return `
        <div class="age-exam-card ${ok ? "ok" : "no"}">
          <strong>${VP.escapeHtml(rule.exam)}</strong>
          <span>${hi ? `सीमा: ${rule.min}–${maxAllowed} वर्ष` : `Limit: ${rule.min}–${maxAllowed} yrs`} • ${VP.escapeHtml(hi ? rule.noteHi : rule.noteEn)}</span>
          <span class="age-badge ${ok ? "ok" : "no"}">${ok ? (hi ? "संभावित पात्र" : "Likely Eligible") : (exactAge < rule.min ? (hi ? "अभी कम आयु" : "Underage") : (hi ? "आयु सीमा पार" : "Over Limit"))}</span>
        </div>
      `;
    }).join("");
  }

  if (ageForm) {
    ageForm.addEventListener("submit", (e) => { e.preventDefault(); computeAge(); });
    ageCatSelect.addEventListener("change", computeAge);
  }

  // Events
  prevBtn.addEventListener("click", () => { if (currentSlide > 0) { currentSlide--; updateSlidePos(track.children.length); } });
  nextBtn.addEventListener("click", () => { if (currentSlide < track.children.length - 1) { currentSlide++; updateSlidePos(track.children.length); } });
  viewMoreBtn.addEventListener("click", () => { const prev = track.children.length; expandedCount++; render(prev); });
  searchInput.addEventListener("input", (e) => { searchQuery = e.target.value.trim(); currentSlide = 0; expandedCount = 0; render(); });

  document.querySelectorAll(".exam-filter-btn").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll(".exam-filter-btn").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      activeCat = b.getAttribute("data-cat");
      currentSlide = 0; expandedCount = 0;
      render();
    });
  });

  let tx = 0, ty = 0;
  viewport.addEventListener("touchstart", (e) => { tx = e.changedTouches[0].clientX; ty = e.changedTouches[0].clientY; }, { passive: true });
  viewport.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - tx;
    const dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) && track.children.length > 1) {
      if (dx < 0 && currentSlide < track.children.length - 1) { currentSlide++; updateSlidePos(track.children.length); }
      else if (dx > 0 && currentSlide > 0) { currentSlide--; updateSlidePos(track.children.length); }
    }
  }, { passive: true });

  detailBackBtn.addEventListener("click", () => closeDetail(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && detailPage.classList.contains("open")) closeDetail(false);
  });
  window.addEventListener("popstate", () => {
    if (window.location.hash.startsWith("#update-")) {
      const id = parseInt(window.location.hash.replace("#update-", ""), 10);
      const found = examItems.find((x) => x.id === id);
      if (found) openDetail(found, false);
    } else closeDetail(true);
  });

  window.addEventListener("resize", () => {
    const nowD = window.innerWidth >= 961;
    if (nowD !== lastDesktop) { lastDesktop = nowD; currentSlide = 0; render(); }
  });

  function checkInitialHash() {
    if (window.location.hash.startsWith("#update-")) {
      const id = parseInt(window.location.hash.replace("#update-", ""), 10);
      const found = examItems.find((x) => x.id === id);
      if (found) openDetail(found, false);
    }
  }

  async function loadGoogleSheet() {
    const url = window.VP_CONFIG.cyberExamsSheetCsvUrl;
    if (!url) return;
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) return;
      const rows = VP.parseCsvMatrix(await res.text());
      if (rows.length < 2) return;
      const headers = rows[0].map((h) => h.toLowerCase());
      const col = (keys, fb) => {
        const idx = headers.findIndex((h) => keys.some((k) => h.includes(k)));
        return idx !== -1 ? idx : fb;
      };
      const iName = col(["exam name", "name", "title", "yojna"], 0);
      const iCat = col(["category", "type"], 1);
      const iElig = col(["eligib", "qualif", "patrata"], -1);
      const iDate = col(["last date", "deadline", "date"], 2);
      const iDocs = col(["document", "doc"], -1);
      const iStart = col(["start"], -1);
      const iAge = col(["age"], -1);
      const iFees = col(["fee", "charge"], -1);
      const iFull = col(["full detail", "detail", "description", "benefit"], 3);
      const iLink = col(["link", "url", "website"], -1);

      const loaded = [];
      rows.slice(1).forEach((c) => {
        const n = (c[iName] || "").trim();
        if (!n) return;
        loaded.push({
          id: loaded.length,
          name: n,
          category: c[iCat] || "Form",
          eligibility: iElig !== -1 && c[iElig] ? c[iElig] : "Check Details",
          lastDate: iDate !== -1 && c[iDate] ? c[iDate] : "Check Notice",
          documents: iDocs !== -1 && c[iDocs] ? c[iDocs] : "Aadhaar, Photo, Sign",
          startDate: iStart !== -1 && c[iStart] ? c[iStart] : "Ongoing",
          ageLimit: iAge !== -1 && c[iAge] ? c[iAge] : "As per official notice",
          fees: iFees !== -1 && c[iFees] ? c[iFees] : "Govt fee + ₹100 Desk",
          fullDetails: iFull !== -1 && c[iFull] ? c[iFull] : "Contact REAL CYBER CAFE on WhatsApp for details.",
          officialLink: iLink !== -1 && c[iLink] ? c[iLink] : ""
        });
      });

      if (loaded.length > 0) {
        examItems = loaded;
        syncSource = "live";
        syncTimeStr = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
        currentSlide = 0; expandedCount = 0;
        updateSyncText();
        render();
        checkInitialHash();
      }
    } catch {
      updateSyncText();
    }
  }

  VP.onLangChange(() => {
    render(currentSlide);
    renderRateCard();
    updateSyncText();
    if (ageDobInput?.value) computeAge();
    if (activeDetailItem) renderDetail(activeDetailItem);
  });

  renderRateCard();
  updateSyncText();
  render();
  checkInitialHash();
  loadGoogleSheet();
})();
