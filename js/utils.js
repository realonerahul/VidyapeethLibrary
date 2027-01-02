// =========================================================================
// Shared Utilities & Reactive State Helpers
// =========================================================================
window.VP = {
  lang: "en",
  listeners: [],

  isHi() {
    return this.lang === "hi";
  },

  onLangChange(fn) {
    if (typeof fn === "function") this.listeners.push(fn);
  },

  setLang(nextLang) {
    this.lang = nextLang === "hi" ? "hi" : "en";
    this.writeStorage("vp_lang", this.lang);
    document.documentElement.lang = this.lang;
    document.title = this.isHi()
      ? "विद्यापीठ डिजिटल लाइब्रेरी | AC सेल्फ-स्टडी ज़ोन व REAL CYBER CAFE, झूंसी प्रयागराज"
      : "Vidyapeeth Digital Library | AC Self-Study Zone & REAL CYBER CAFE, Jhunsi Prayagraj";

    document.querySelectorAll("[data-en][data-hi]").forEach((el) => {
      const val = el.getAttribute("data-" + this.lang);
      if (val !== null) el.textContent = val;
    });

    document.querySelectorAll("[data-en-placeholder][data-hi-placeholder]").forEach((el) => {
      const val = el.getAttribute("data-" + this.lang + "-placeholder");
      if (val !== null) el.placeholder = val;
    });

    const toggle = document.getElementById("langToggle");
    if (toggle) toggle.textContent = this.isHi() ? "EN" : "हिंदी";

    this.listeners.forEach((fn) => {
      try { fn(this.lang); } catch (e) { console.error(e); }
    });
  },

  escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  },

  readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallback;
      try { return JSON.parse(raw); } catch { return raw; }
    } catch {
      return fallback;
    }
  },

  writeStorage(key, val) {
    try {
      localStorage.setItem(key, typeof val === "string" ? val : JSON.stringify(val));
    } catch {
      // Ignore quota errors in private browsing
    }
  },

  getTodayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  },

  getIstMinutes() {
    // Convert current UTC time to IST (UTC+05:30) reliably regardless of viewer timezone
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const ist = new Date(utcMs + 330 * 60000);
    return ist.getHours() * 60 + ist.getMinutes();
  },

  toastTimer: null,
  showToast(msg) {
    const el = document.getElementById("appToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  },

  openWhatsApp(text) {
    const num = window.VP_CONFIG.whatsappNumber;
    window.open(`https://wa.me/${num}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  },

  parseCsvMatrix(text) {
    const rows = [];
    let row = [];
    let field = "";
    let inQuotes = false;
    const cleanText = String(text || "").replace(/^\uFEFF/, "");

    for (let i = 0; i < cleanText.length; i++) {
      const ch = cleanText[i];
      const next = cleanText[i + 1];

      if (ch === '"') {
        if (inQuotes && next === '"') { field += '"'; i++; }
        else { inQuotes = !inQuotes; }
      } else if (ch === "," && !inQuotes) {
        row.push(field.trim());
        field = "";
      } else if ((ch === "\r" || ch === "\n") && !inQuotes) {
        if (ch === "\r" && next === "\n") i++;
        row.push(field.trim());
        if (row.some((c) => c !== "")) rows.push(row);
        row = [];
        field = "";
      } else {
        field += ch;
      }
    }
    if (field !== "" || row.length > 0) {
      row.push(field.trim());
      if (row.some((c) => c !== "")) rows.push(row);
    }
    return rows;
  },

  svg(id, cls = "icon icon-sm") {
    return `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
  }
};
