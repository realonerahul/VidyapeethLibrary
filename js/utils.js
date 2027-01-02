// =========================================================================
// Shared Utilities & Bilingual i18n Helpers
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
      ? "विद्यापीठ डिजिटल लाइब्रेरी | AC सेल्फ-स्टडी लाइब्रेरी, झूंसी प्रयागराज"
      : "Vidyapeeth Digital Library | AC Self-Study Library, Jhunsi Prayagraj";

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
      // Ignore storage quota / private mode errors
    }
  },

  getTodayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  },

  toastTimer: null,
  showToast(msg) {
    const el = document.getElementById("appToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
  },

  openWhatsApp(text, numberOverride) {
    const num = numberOverride || window.VP_CONFIG.whatsappNumber;
    window.open(`https://wa.me/${num}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  },

  svg(id, cls = "icon icon-sm") {
    return `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
  }
};
