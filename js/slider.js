// =========================================================================
// Campus Photo Slider + Thumbnail Strip + Keyboard Lightbox
// Unified 4:3 framing with soft blurred backdrop for portrait photos
// =========================================================================
(function () {
  const slides = window.VP_CONFIG.campusSlides;
  const autoMs = window.VP_CONFIG.autoSlideMs;

  const shell = document.getElementById("sliderShell");
  const stage = document.getElementById("sliderStage");
  const track = document.getElementById("sliderTrack");
  const thumbs = document.getElementById("sliderThumbs");
  const counter = document.getElementById("slideCounter");
  const catEl = document.getElementById("slideCat");
  const titleEl = document.getElementById("slideTitle");
  const descEl = document.getElementById("slideDesc");
  const progressFill = document.getElementById("sliderProgressFill");
  const autoplayBtn = document.getElementById("autoplayToggle");
  const autoplayLabel = document.getElementById("autoplayLabel");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  if (!track || !slides.length) return;

  let current = 0;
  let autoEnabled = true;
  let hovered = false;
  let touching = false;
  let timer = null;

  function resetProgress(animate) {
    progressFill.style.transition = "none";
    progressFill.style.width = "0%";
    if (!animate) return;
    void progressFill.offsetWidth;
    progressFill.style.transition = `width ${autoMs}ms linear`;
    progressFill.style.width = "100%";
  }

  function stopAuto() {
    if (timer) { clearInterval(timer); timer = null; }
    resetProgress(false);
  }

  function startAuto() {
    stopAuto();
    if (!autoEnabled || hovered || touching || lightbox.classList.contains("open") || document.hidden) return;
    resetProgress(true);
    timer = setInterval(() => {
      goTo(current + 1, false);
      resetProgress(true);
    }, autoMs);
  }

  function updateAutoBtn() {
    const iconUse = autoplayBtn.querySelector("use");
    if (iconUse) iconUse.setAttribute("href", autoEnabled ? "#ic-pause" : "#ic-play");
    autoplayLabel.textContent = autoEnabled
      ? (VP.isHi() ? "ऑटो" : "Auto")
      : (VP.isHi() ? "चलाएं" : "Play");
  }

  function updateUI(instant = false) {
    if (instant) {
      track.style.transition = "none";
      track.style.transform = `translateX(-${current * 100}%)`;
      void track.offsetWidth;
      track.style.transition = "";
    } else {
      track.style.transform = `translateX(-${current * 100}%)`;
    }
    counter.textContent = `${current + 1} / ${slides.length}`;
    const s = slides[current];
    catEl.textContent = VP.isHi() ? s.catHi : s.catEn;
    titleEl.textContent = VP.isHi() ? s.titleHi : s.titleEn;
    descEl.textContent = VP.isHi() ? s.descHi : s.descEn;
    thumbs.querySelectorAll(".slider-thumb").forEach((t, i) => t.classList.toggle("active", i === current));
    if (lightbox.classList.contains("open")) showLightboxSlide(current);
  }

  function goTo(idx, resetTimer = true) {
    const prev = current;
    current = (idx + slides.length) % slides.length;
    // Avoid sweeping backward across 6 slides when wrapping from last->first or first->last
    const isWrap = Math.abs(current - prev) > 1 && !(prev === 0 && current === 0);
    updateUI(isWrap);
    if (resetTimer) startAuto();
  }

  function showLightboxSlide(idx) {
    const s = slides[idx];
    const mainImg = track.children[idx]?.querySelector(".slide-main-img");
    lightboxImg.src = (mainImg && mainImg.currentSrc) || s.fallback || s.webp;
    lightboxImg.alt = VP.isHi() ? s.titleHi : s.titleEn;
    lightboxCaption.textContent = `${idx + 1} / ${slides.length} — ${VP.isHi() ? s.titleHi : s.titleEn}`;
  }

  function openLightbox(idx) {
    current = idx;
    updateUI(true);
    showLightboxSlide(idx);
    lightbox.classList.add("open");
    document.body.classList.add("modal-open");
    stopAuto();
  }

  function closeLightbox() {
    if (!lightbox.classList.contains("open")) return;
    lightbox.classList.remove("open");
    document.body.classList.remove("modal-open");
    startAuto();
  }

  function build() {
    track.innerHTML = "";
    thumbs.innerHTML = "";

    slides.forEach((s, idx) => {
      const card = document.createElement("div");
      card.className = "slide-card";

      const bg = document.createElement("img");
      bg.className = "slide-bg-blur";
      bg.src = s.webp;
      bg.alt = "";
      bg.setAttribute("aria-hidden", "true");
      bg.loading = idx === 0 ? "eager" : "lazy";
      bg.onerror = () => { if (!bg.dataset.fb) { bg.dataset.fb = "1"; bg.src = s.fallback; } };

      const img = document.createElement("img");
      img.className = "slide-main-img";
      img.src = s.webp;
      img.alt = s.titleEn;
      img.loading = idx === 0 ? "eager" : "lazy";
      img.onload = () => {
        if (img.naturalWidth > img.naturalHeight) img.classList.add("is-landscape");
      };
      img.onerror = () => {
        if (!img.dataset.fb) {
          img.dataset.fb = "1";
          img.src = s.fallback;
        } else {
          img.style.display = "none";
          fallback.style.display = "flex";
        }
      };

      const fallback = document.createElement("div");
      fallback.className = "slide-fallback";
      fallback.innerHTML = `<strong>${VP.escapeHtml(s.titleEn)}</strong><small>${VP.escapeHtml(s.fallback)}</small>`;

      card.append(bg, img, fallback);
      card.addEventListener("click", () => openLightbox(idx));
      track.appendChild(card);

      const thumb = document.createElement("button");
      thumb.type = "button";
      thumb.className = "slider-thumb" + (idx === 0 ? " active" : "");
      thumb.setAttribute("aria-label", `Photo ${idx + 1}: ${s.titleEn}`);
      thumb.innerHTML = `<img src="${VP.escapeHtml(s.webp)}" alt="" loading="lazy" />`;
      thumb.querySelector("img").onerror = function () {
        if (!this.dataset.fb) { this.dataset.fb = "1"; this.src = s.fallback; }
      };
      thumb.addEventListener("click", () => goTo(idx, true));
      thumbs.appendChild(thumb);
    });

    updateUI(true);
    updateAutoBtn();
    startAuto();
  }

  document.getElementById("prevSlide").addEventListener("click", (e) => { e.stopPropagation(); goTo(current - 1, true); });
  document.getElementById("nextSlide").addEventListener("click", (e) => { e.stopPropagation(); goTo(current + 1, true); });
  autoplayBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    autoEnabled = !autoEnabled;
    updateAutoBtn();
    if (autoEnabled) startAuto(); else stopAuto();
  });

  shell.addEventListener("mouseenter", () => { hovered = true; stopAuto(); });
  shell.addEventListener("mouseleave", () => { hovered = false; startAuto(); });

  let startX = 0, startY = 0;
  stage.addEventListener("touchstart", (e) => {
    touching = true; stopAuto();
    startX = e.changedTouches[0].clientX;
    startY = e.changedTouches[0].clientY;
  }, { passive: true });
  stage.addEventListener("touchend", (e) => {
    touching = false;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      goTo(dx < 0 ? current + 1 : current - 1, true);
    } else {
      startAuto();
    }
  }, { passive: true });

  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", () => goTo(current - 1, false));
  document.getElementById("lightboxNext").addEventListener("click", () => goTo(current + 1, false));
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") goTo(current - 1, false);
    if (e.key === "ArrowRight") goTo(current + 1, false);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAuto(); else startAuto();
  });

  VP.onLangChange(() => { updateUI(true); updateAutoBtn(); });
  build();
})();
