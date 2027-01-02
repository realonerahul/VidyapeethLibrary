// =========================================================================
// Pro Exam Photo/Signature Resizer (Drag Crop, Min-Max KB, Whiten Paper)
// + Pure-JS Multi-Image to Compressed A4 PDF Generator (100% Client-Side)
// =========================================================================
(function () {
  const tabResizerBtn = document.getElementById("tabResizerBtn");
  const tabPdfBtn = document.getElementById("tabPdfBtn");
  const resizerPanel = document.getElementById("resizerPanel");
  const pdfPanel = document.getElementById("pdfPanel");
  if (!tabResizerBtn) return;

  tabResizerBtn.addEventListener("click", () => {
    tabResizerBtn.classList.add("active");
    tabPdfBtn.classList.remove("active");
    resizerPanel.style.display = "block";
    pdfPanel.style.display = "none";
  });
  tabPdfBtn.addEventListener("click", () => {
    tabPdfBtn.classList.add("active");
    tabResizerBtn.classList.remove("active");
    pdfPanel.style.display = "block";
    resizerPanel.style.display = "none";
  });

  // ---- Photo / Signature Resizer Pro ----
  const presetEl = document.getElementById("resizerPreset");
  const fileInput = document.getElementById("resizerFileInput");
  const dropZone = document.getElementById("resizerDropZone");
  const dropTitle = document.getElementById("resizerDropTitle");
  const widthEl = document.getElementById("resizerWidth");
  const heightEl = document.getElementById("resizerHeight");
  const minKbEl = document.getElementById("resizerMinKb");
  const maxKbEl = document.getElementById("resizerMaxKb");
  const fitModeEl = document.getElementById("resizerFitMode");
  const cleanSigEl = document.getElementById("resizerCleanSig");
  const addStampEl = document.getElementById("resizerAddStamp");
  const stampWrap = document.getElementById("stampFieldsWrap");
  const stampName = document.getElementById("stampNameInput");
  const stampDate = document.getElementById("stampDateInput");
  const runBtn = document.getElementById("resizerRunBtn");
  const resetBtn = document.getElementById("resizerResetBtn");
  const statusEl = document.getElementById("resizerStatus");
  const resultBox = document.getElementById("resizerResultBox");
  const previewImg = document.getElementById("resizerPreviewImg");
  const metaText = document.getElementById("resizerMetaText");
  const downloadBtn = document.getElementById("resizerDownloadBtn");

  const cropWrap = document.getElementById("cropStageWrap");
  const cropCanvas = document.getElementById("cropPreviewCanvas");
  const cropZoom = document.getElementById("cropZoomRange");
  const cropZoomLabel = document.getElementById("cropZoomLabel");
  const cropCenterBtn = document.getElementById("cropCenterBtn");

  const PRESETS = {
    ssc_photo:  { w: 350, h: 450, minKb: 20, maxKb: 50,  fit: "cover" },
    signature:  { w: 280, h: 120, minKb: 10, maxKb: 20,  fit: "contain" },
    upsc_photo: { w: 550, h: 550, minKb: 20, maxKb: 200, fit: "cover" }
  };

  let loadedImg = null;
  let loadedName = "photo";
  let lastUrl = null;
  let zoom = 1;
  let panX = 0;
  let panY = 0;

  // Dynamic today's date default
  const now = new Date();
  stampDate.value = `${String(now.getDate()).padStart(2, "0")}/${String(now.getMonth() + 1).padStart(2, "0")}/${now.getFullYear()}`;

  function setStatus(msg, cls = "") {
    statusEl.textContent = msg;
    statusEl.className = "resizer-status" + (cls ? " " + cls : "");
  }

  function applySignatureWhiten(ctx, w, h) {
    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;
    for (let i = 0; i < d.length; i += 4) {
      const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      if (lum > 165) {
        d[i] = 255; d[i + 1] = 255; d[i + 2] = 255;
      } else {
        // Darken ink strokes while keeping anti-aliased softness
        const factor = Math.max(0.15, (lum / 165) * 0.72);
        d[i] = Math.round(d[i] * factor);
        d[i + 1] = Math.round(d[i + 1] * factor);
        d[i + 2] = Math.round(d[i + 2] * factor);
      }
    }
    ctx.putImageData(imgData, 0, 0);
  }

  function drawToCanvas(canvas, w, h) {
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
    if (!loadedImg) return canvas;

    const addStamp = addStampEl.checked && (stampName.value.trim() || stampDate.value.trim());
    const stripH = addStamp ? Math.max(32, Math.round(h * 0.16)) : 0;
    const drawH = h - stripH;
    const fitMode = fitModeEl.value;

    const imgRatio = loadedImg.width / loadedImg.height;
    const boxRatio = w / drawH;

    let baseW, baseH;
    if (fitMode === "cover") {
      if (imgRatio > boxRatio) { baseH = drawH; baseW = drawH * imgRatio; }
      else { baseW = w; baseH = w / imgRatio; }
    } else {
      if (imgRatio > boxRatio) { baseW = w; baseH = w / imgRatio; }
      else { baseH = drawH; baseW = drawH * imgRatio; }
    }

    const dw = baseW * zoom;
    const dh = baseH * zoom;
    const dx = (w - dw) / 2 + panX * w;
    const dy = (drawH - dh) / 2 + panY * drawH;

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w, drawH);
    ctx.clip();
    ctx.drawImage(loadedImg, dx, dy, dw, dh);
    ctx.restore();

    if (cleanSigEl.checked) {
      applySignatureWhiten(ctx, w, drawH);
    }

    if (addStamp) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, drawH, w, stripH);
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, drawH); ctx.lineTo(w, drawH); ctx.stroke();

      ctx.fillStyle = "#111827";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const nm = stampName.value.trim().toUpperCase();
      const dt = stampDate.value.trim();
      if (nm && dt) {
        const fs = Math.max(10, Math.round(stripH * 0.3));
        ctx.font = `700 ${fs}px Arial, sans-serif`;
        ctx.fillText(nm, w / 2, drawH + stripH * 0.34, w - 12);
        ctx.font = `600 ${Math.max(9, fs - 2)}px Arial, sans-serif`;
        ctx.fillText(`DOP: ${dt}`, w / 2, drawH + stripH * 0.72, w - 12);
      } else {
        const fs = Math.max(11, Math.round(stripH * 0.36));
        ctx.font = `700 ${fs}px Arial, sans-serif`;
        ctx.fillText(nm || `DOP: ${dt}`, w / 2, drawH + stripH * 0.52, w - 12);
      }
    }
    return canvas;
  }

  function refreshPreview() {
    if (!loadedImg) return;
    const w = Math.max(50, Math.min(2000, parseInt(widthEl.value, 10) || 350));
    const h = Math.max(30, Math.min(2000, parseInt(heightEl.value, 10) || 450));
    // Keep preview canvas proportional and sharp without huge DOM size
    const scale = Math.min(1, 360 / Math.max(w, h));
    drawToCanvas(cropCanvas, Math.round(w * scale * 1.25), Math.round(h * scale * 1.25));
  }

  // Drag / pan handlers on cropPreviewCanvas
  let dragging = false, lastX = 0, lastY = 0;
  cropCanvas.addEventListener("pointerdown", (e) => {
    if (!loadedImg) return;
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    cropCanvas.setPointerCapture(e.pointerId);
  });
  cropCanvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const rect = cropCanvas.getBoundingClientRect();
    panX += (e.clientX - lastX) / Math.max(1, rect.width);
    panY += (e.clientY - lastY) / Math.max(1, rect.height);
    panX = Math.max(-0.8, Math.min(0.8, panX));
    panY = Math.max(-0.8, Math.min(0.8, panY));
    lastX = e.clientX;
    lastY = e.clientY;
    refreshPreview();
  });
  cropCanvas.addEventListener("pointerup", () => { dragging = false; });
  cropCanvas.addEventListener("pointercancel", () => { dragging = false; });

  cropZoom.addEventListener("input", () => {
    zoom = parseFloat(cropZoom.value);
    cropZoomLabel.textContent = `${zoom.toFixed(1)}×`;
    refreshPreview();
  });
  cropCenterBtn.addEventListener("click", () => {
    panX = 0; panY = 0; zoom = 1;
    cropZoom.value = "1";
    cropZoomLabel.textContent = "1.0×";
    refreshPreview();
  });

  function toBlob(canvas, q) {
    return new Promise((res) => canvas.toBlob((b) => res(b), "image/jpeg", q));
  }

  async function compressWithRange() {
    const hi = VP.isHi();
    if (!loadedImg) {
      setStatus(hi ? "पहले कोई फोटो या सिग्नेचर चुनें।" : "Please choose an image first.", "error");
      return;
    }

    const w = Math.max(50, Math.min(2000, parseInt(widthEl.value, 10) || 350));
    const h = Math.max(30, Math.min(2000, parseInt(heightEl.value, 10) || 450));
    const minKb = Math.max(0, Math.min(1900, parseInt(minKbEl.value, 10) || 0));
    const maxKb = Math.max(5, Math.min(2000, parseInt(maxKbEl.value, 10) || 50));
    const minBytes = minKb * 1024;
    const maxBytes = maxKb * 1024;

    if (minKb >= maxKb) {
      setStatus(hi ? "न्यूनतम KB, अधिकतम KB से कम होना चाहिए।" : "Min KB must be lower than Max KB.", "error");
      return;
    }

    setStatus(hi ? "कंप्रेस हो रहा है…" : "Processing image…");

    const canvas = document.createElement("canvas");
    drawToCanvas(canvas, w, h);

    // Search quality high->low first so we stay cleanly inside [minBytes, maxBytes]
    let bestBlob = await toBlob(canvas, 0.96);
    if (bestBlob && bestBlob.size > maxBytes) {
      let lo = 0.08, hiQ = 0.96, fit = null;
      for (let i = 0; i < 8; i++) {
        const mid = (lo + hiQ) / 2;
        const test = await toBlob(canvas, mid);
        if (test && test.size <= maxBytes) { fit = test; lo = mid; }
        else hiQ = mid;
      }
      bestBlob = fit || await toBlob(canvas, 0.08);
    }

    // If output ended up below Min KB, try maximum quality JPEG
    if (bestBlob && bestBlob.size < minBytes) {
      const highBlob = await toBlob(canvas, 1.0);
      if (highBlob && highBlob.size <= maxBytes) bestBlob = highBlob;
    }

    if (!bestBlob) {
      setStatus(hi ? "इमेज बनाने में समस्या आई।" : "Could not process image.", "error");
      return;
    }

    if (lastUrl) URL.revokeObjectURL(lastUrl);
    lastUrl = URL.createObjectURL(bestBlob);

    const outKb = bestBlob.size / 1024;
    previewImg.src = lastUrl;
    metaText.textContent = `${w}×${h} px • ${outKb.toFixed(1)} KB (JPG)`;
    downloadBtn.href = lastUrl;
    downloadBtn.download = `${loadedName}-${w}x${h}.jpg`;
    resultBox.classList.add("show");

    if (bestBlob.size >= minBytes && bestBlob.size <= maxBytes) {
      setStatus(hi ? `तैयार! साइज़ ${outKb.toFixed(1)} KB (रेंज ${minKb}–${maxKb} KB)` : `Ready! ${outKb.toFixed(1)} KB (within ${minKb}–${maxKb} KB)`, "ok");
    } else if (bestBlob.size < minBytes) {
      setStatus(hi ? `बनाया गया: ${outKb.toFixed(1)} KB (Min ${minKb} KB से कम है — थोड़ा बड़ा डायमेंशन चुनें)` : `Output is ${outKb.toFixed(1)} KB (below Min ${minKb} KB — try larger pixel dimensions).`);
    } else {
      setStatus(hi ? `नज़दीकी साइज़ ${outKb.toFixed(1)} KB — Max ${maxKb} KB के लिए थोड़ा छोटा साइज़ चुनें।` : `Closest size ${outKb.toFixed(1)} KB — try smaller dimensions to hit ${maxKb} KB.`);
    }
  }

  presetEl.addEventListener("change", () => {
    const cfg = PRESETS[presetEl.value];
    if (cfg) {
      widthEl.value = cfg.w;
      heightEl.value = cfg.h;
      minKbEl.value = cfg.minKb;
      maxKbEl.value = cfg.maxKb;
      fitModeEl.value = cfg.fit;
      if (presetEl.value === "signature") {
        addStampEl.checked = false;
        stampWrap.classList.remove("open");
      } else {
        cleanSigEl.checked = false;
      }
    }
    refreshPreview();
  });

  [widthEl, heightEl, fitModeEl, cleanSigEl, stampName, stampDate].forEach((el) => el.addEventListener("input", refreshPreview));
  addStampEl.addEventListener("change", () => {
    stampWrap.classList.toggle("open", addStampEl.checked);
    refreshPreview();
  });

  fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    if (!file) return;
    loadedName = (file.name || "photo").replace(/\.[^.]+$/, "");
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        loadedImg = img;
        panX = 0; panY = 0; zoom = 1;
        cropZoom.value = "1";
        cropZoomLabel.textContent = "1.0×";
        dropZone.classList.add("has-file");
        cropWrap.classList.add("show");
        dropTitle.textContent = `${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
        refreshPreview();
        compressWithRange();
      };
      img.onerror = () => setStatus(VP.isHi() ? "फोटो नहीं पढ़ सके।" : "Could not read image.", "error");
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });

  runBtn.addEventListener("click", compressWithRange);
  resetBtn.addEventListener("click", () => {
    loadedImg = null;
    fileInput.value = "";
    if (lastUrl) { URL.revokeObjectURL(lastUrl); lastUrl = null; }
    dropZone.classList.remove("has-file");
    cropWrap.classList.remove("show");
    resultBox.classList.remove("show");
    dropTitle.textContent = VP.isHi()
      ? "फोटो या सिग्नेचर चुनें (JPG / PNG / WebP)"
      : "Choose Photo or Signature (JPG / PNG / WebP)";
    setStatus("");
  });

  // ---- Pure-JS Multi-Image to Compressed A4 PDF Builder ----
  const pdfInput = document.getElementById("pdfFileInput");
  const pdfThumbs = document.getElementById("pdfThumbList");
  const pdfTargetKb = document.getElementById("pdfTargetKb");
  const pdfBuildBtn = document.getElementById("pdfBuildBtn");
  const pdfClearBtn = document.getElementById("pdfClearBtn");
  const pdfStatus = document.getElementById("pdfStatus");
  const pdfResultBox = document.getElementById("pdfResultBox");
  const pdfMeta = document.getElementById("pdfMetaText");
  const pdfDownload = document.getElementById("pdfDownloadBtn");

  let pdfImages = []; // [{name, img, url}]
  let lastPdfUrl = null;

  function renderPdfThumbs() {
    pdfThumbs.innerHTML = pdfImages.map((it, idx) => `
      <div class="pdf-thumb-item">
        <img src="${it.url}" alt="${VP.escapeHtml(it.name)}" />
        <button type="button" class="pdf-thumb-remove" data-rm="${idx}" aria-label="Remove">×</button>
      </div>
    `).join("");
    pdfThumbs.querySelectorAll("[data-rm]").forEach((b) => {
      b.addEventListener("click", () => {
        const i = parseInt(b.getAttribute("data-rm"), 10);
        URL.revokeObjectURL(pdfImages[i].url);
        pdfImages.splice(i, 1);
        renderPdfThumbs();
      });
    });
  }

  pdfInput.addEventListener("change", () => {
    Array.from(pdfInput.files || []).forEach((file) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => { pdfImages.push({ name: file.name, img, url }); renderPdfThumbs(); };
      img.src = url;
    });
    pdfInput.value = "";
  });

  function dataUrlToBytes(dataUrl) {
    const bin = atob(dataUrl.split(",")[1]);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function buildPdfBytes(jpegPages) {
    // Minimal PDF 1.4 with DCTDecode embedded JPEGs on A4 pages (595.28 x 841.89 pt)
    const enc = new TextEncoder();
    const chunks = [];
    const offsets = [0];
    let pos = 0;
    const push = (strOrBytes) => {
      const b = typeof strOrBytes === "string" ? enc.encode(strOrBytes) : strOrBytes;
      chunks.push(b);
      pos += b.length;
    };

    push("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
    const pageObjIds = [];
    // Obj 1: Catalog, Obj 2: Pages
    const totalObjs = 2 + jpegPages.length * 3;
    let nextId = 3;

    offsets.push(0); // placeholder for obj 1
    offsets.push(0); // placeholder for obj 2

    const objBuffers = new Map();
    jpegPages.forEach((p) => {
      const imgId = nextId++;
      const contId = nextId++;
      const pageId = nextId++;
      pageObjIds.push(pageId);

      // Fit image inside A4 with 18pt margins
      const a4W = 595.28, a4H = 841.89, pad = 18;
      const ratio = Math.min((a4W - pad * 2) / p.w, (a4H - pad * 2) / p.h);
      const dw = (p.w * ratio).toFixed(2);
      const dh = (p.h * ratio).toFixed(2);
      const dx = ((a4W - p.w * ratio) / 2).toFixed(2);
      const dy = ((a4H - p.h * ratio) / 2).toFixed(2);

      const content = `q ${dw} 0 0 ${dh} ${dx} ${dy} cm /Im0 Do Q`;
      objBuffers.set(imgId, [
        `${imgId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${p.w} /Height ${p.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.bytes.length} >>\nstream\n`,
        p.bytes,
        `\nendstream\nendobj\n`
      ]);
      objBuffers.set(contId, [
        `${contId} 0 obj\n<< /Length ${content.length} >>\nstream\n${content}\nendstream\nendobj\n`
      ]);
      objBuffers.set(pageId, [
        `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${a4W} ${a4H}] /Resources << /XObject << /Im0 ${imgId} 0 R >> >> /Contents ${contId} 0 R >>\nendobj\n`
      ]);
    });

    objBuffers.set(1, [`1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`]);
    objBuffers.set(2, [`2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageObjIds.length} >>\nendobj\n`]);

    for (let id = 1; id <= totalObjs; id++) {
      offsets[id] = pos;
      (objBuffers.get(id) || []).forEach(push);
    }

    const xrefPos = pos;
    push(`xref\n0 ${totalObjs + 1}\n0000000000 65535 f \n`);
    for (let id = 1; id <= totalObjs; id++) {
      push(`${String(offsets[id]).padStart(10, "0")} 00000 n \n`);
    }
    push(`trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`);

    const out = new Uint8Array(pos);
    let offset = 0;
    chunks.forEach((c) => { out.set(c, offset); offset += c.length; });
    return new Blob([out], { type: "application/pdf" });
  }

  pdfBuildBtn.addEventListener("click", () => {
    const hi = VP.isHi();
    if (!pdfImages.length) {
      pdfStatus.textContent = hi ? "पहले कम से कम 1 फोटो चुनें।" : "Select at least 1 image first.";
      pdfStatus.className = "resizer-status error";
      return;
    }

    const maxBytes = Math.max(30, parseInt(pdfTargetKb.value, 10) || 200) * 1024;
    const perPageBudget = maxBytes / pdfImages.length;

    const renderPage = (img, maxSide, quality) => {
      const c = document.createElement("canvas");
      const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
      c.width = Math.max(1, Math.round(img.width * scale));
      c.height = Math.max(1, Math.round(img.height * scale));
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      return { w: c.width, h: c.height, bytes: dataUrlToBytes(c.toDataURL("image/jpeg", quality)) };
    };

    const scales = [1400, 1100, 880, 700];
    let pdfBlob = null;
    for (const side of scales) {
      let quality = 0.82;
      while (quality >= 0.34) {
        const pages = pdfImages.map((it) => renderPage(it.img, side, quality));
        const sum = pages.reduce((a, p) => a + p.bytes.length, 0);
        pdfBlob = buildPdfBytes(pages);
        if (pdfBlob.size <= maxBytes || sum <= perPageBudget * pdfImages.length * 0.92) break;
        quality -= 0.14;
      }
      if (pdfBlob && pdfBlob.size <= maxBytes) break;
    }

    if (lastPdfUrl) URL.revokeObjectURL(lastPdfUrl);
    lastPdfUrl = URL.createObjectURL(pdfBlob);
    const kb = (pdfBlob.size / 1024).toFixed(1);
    pdfMeta.textContent = `${pdfImages.length} page(s) • ${kb} KB (PDF)`;
    pdfDownload.href = lastPdfUrl;
    pdfResultBox.classList.add("show");
    pdfStatus.textContent = hi ? `PDF तैयार है: ${kb} KB` : `PDF ready: ${kb} KB`;
    pdfStatus.className = pdfBlob.size <= maxBytes ? "resizer-status ok" : "resizer-status";
  });

  pdfClearBtn.addEventListener("click", () => {
    pdfImages.forEach((it) => URL.revokeObjectURL(it.url));
    pdfImages = [];
    renderPdfThumbs();
    if (lastPdfUrl) { URL.revokeObjectURL(lastPdfUrl); lastPdfUrl = null; }
    pdfResultBox.classList.remove("show");
    pdfStatus.textContent = "";
  });
})();
