// =========================================================================
// Interactive Hall Seat Map (with Optional Live Google Sheet CSV Sync)
// =========================================================================
(function () {
  const zoneLeft = document.getElementById("zoneLeft");
  const zoneCenter = document.getElementById("zoneCenter");
  const selectionInfo = document.getElementById("seatSelectionInfo");
  const requestBtn = document.getElementById("requestSeatBtn");
  const statusNote = document.getElementById("seatMapStatusNote");

  if (!zoneLeft || !zoneCenter) return;

  // Honest initial state: all seats open to request until a live Google Sheet is connected
  const seatStatus = {};
  for (let i = 1; i <= 36; i++) {
    seatStatus[i] = { morning: "available", evening: "available", night: "available" };
  }

  let liveSynced = false;
  let activeShift = "morning";
  let selectedSeat = null;

  function shiftName(key) {
    if (VP.isHi()) {
      return key === "morning" ? "सुबह" : key === "evening" ? "शाम" : "रात";
    }
    return key === "morning" ? "Morning" : key === "evening" ? "Evening" : "Night";
  }

  function renderSeats() {
    zoneLeft.innerHTML = "";
    zoneCenter.innerHTML = "";

    for (let i = 1; i <= 36; i++) {
      const st = (seatStatus[i] && seatStatus[i][activeShift]) || "available";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "seat-btn";
      btn.textContent = String(i).padStart(2, "0");

      if (st === "booked") {
        btn.classList.add("booked");
        btn.disabled = true;
        btn.title = VP.isHi() ? `सीट ${i} बुक है` : `Seat ${i} occupied`;
      } else if (st === "reserved") {
        btn.classList.add("reserved");
        btn.title = VP.isHi() ? `सीट ${i} होल्ड पर है` : `Seat ${i} on hold`;
      } else {
        btn.title = VP.isHi() ? `सीट ${i} चुनें` : `Select Seat ${i}`;
      }

      if (selectedSeat === i && st !== "booked") btn.classList.add("selected");

      btn.addEventListener("click", () => {
        selectedSeat = selectedSeat === i ? null : i;
        updateSelectionUI();
        renderSeats();
      });

      if (i <= 16) zoneLeft.appendChild(btn);
      else zoneCenter.appendChild(btn);
    }
  }

  function updateSelectionUI() {
    if (!selectedSeat) {
      selectionInfo.textContent = VP.isHi()
        ? "ऊपर किसी भी सीट नंबर पर टैप करें।"
        : "Tap any seat number above to request it on WhatsApp.";
      requestBtn.disabled = true;
      return;
    }

    const st = (seatStatus[selectedSeat] && seatStatus[selectedSeat][activeShift]) || "available";
    const zoneLabel = selectedSeat <= 16
      ? (VP.isHi() ? "लेफ्ट वॉल (मैप साइड)" : "Left Wall (Map Side)")
      : (VP.isHi() ? "सेंटर केबिन (AC ज़ोन)" : "Center Cabin (AC Zone)");

    const seatTag = `#${String(selectedSeat).padStart(2, "0")}`;
    selectionInfo.innerHTML = VP.isHi()
      ? `चयनित: <strong>सीट ${seatTag}</strong> • ${VP.escapeHtml(shiftName(activeShift))} • ${zoneLabel}${st === "reserved" ? " (होल्ड)" : ""}`
      : `Selected: <strong>Seat ${seatTag}</strong> • ${VP.escapeHtml(shiftName(activeShift))} • ${zoneLabel}${st === "reserved" ? " (On hold)" : ""}`;
    requestBtn.disabled = false;

    const preferredInput = document.getElementById("preferredSeat");
    if (preferredInput) preferredInput.value = `Seat ${seatTag} (${shiftName(activeShift)})`;
  }

  function updateStatusBanner() {
    if (liveSynced) {
      statusNote.textContent = VP.isHi()
        ? "लाइव सीट स्थिति Google Sheet से अपडेट हुई है।"
        : "Live seat status synced from library sheet.";
    } else {
      statusNote.textContent = VP.isHi()
        ? "यह इंटरएक्टिव हॉल प्रीव्यू है — पसंदीदा सीट चुनकर व्हाट्सएप पर लाइव उपलब्धता कन्फर्म करें।"
        : "Interactive hall preview — select a seat number and confirm live availability on WhatsApp.";
    }
  }

  document.querySelectorAll("[data-seat-shift]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-seat-shift]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeShift = btn.getAttribute("data-seat-shift");
      if (selectedSeat && seatStatus[selectedSeat]?.[activeShift] === "booked") selectedSeat = null;
      renderSeats();
      updateSelectionUI();
    });
  });

  requestBtn.addEventListener("click", () => {
    if (!selectedSeat) return;
    const seatTag = `#${String(selectedSeat).padStart(2, "0")}`;
    const zoneLabel = selectedSeat <= 16 ? "Left Wall (Map Side)" : "Center Cabin (AC Zone)";
    VP.openWhatsApp(
      `Hello Vidyapeeth Digital Library! Mujhe Seat ${seatTag} (${zoneLabel}) - ${activeShift.toUpperCase()} shift ke liye availability check karni hai.`
    );
  });

  async function loadLiveSeats() {
    const url = window.VP_CONFIG.seatsSheetCsvUrl;
    if (!url) return;
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) return;
      const rows = VP.parseCsvMatrix(await res.text());
      if (rows.length < 2) return;
      const headers = rows[0].map((h) => h.toLowerCase());
      const iSeat = headers.findIndex((h) => h.includes("seat"));
      const iM = headers.findIndex((h) => h.includes("morn"));
      const iE = headers.findIndex((h) => h.includes("even"));
      const iN = headers.findIndex((h) => h.includes("night"));
      if (iSeat === -1) return;

      const norm = (v) => {
        const s = String(v || "").toLowerCase();
        if (s.includes("book") || s.includes("occ") || s.includes("full")) return "booked";
        if (s.includes("res") || s.includes("hold")) return "reserved";
        return "available";
      };

      rows.slice(1).forEach((r) => {
        const num = parseInt(r[iSeat], 10);
        if (!num || num < 1 || num > 36) return;
        seatStatus[num] = {
          morning: iM !== -1 ? norm(r[iM]) : "available",
          evening: iE !== -1 ? norm(r[iE]) : "available",
          night: iN !== -1 ? norm(r[iN]) : "available"
        };
      });
      liveSynced = true;
      updateStatusBanner();
      renderSeats();
      updateSelectionUI();
    } catch {
      // Keep interactive preview silently
    }
  }

  VP.onLangChange(() => {
    renderSeats();
    updateSelectionUI();
    updateStatusBanner();
  });

  renderSeats();
  updateSelectionUI();
  updateStatusBanner();
  loadLiveSeats();
})();
