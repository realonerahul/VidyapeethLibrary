// =========================================================================
// Free 1-Day Trial Pass Generator (Canvas PNG) & Referral Link Helper
// =========================================================================
(function () {
  const canvas = document.getElementById("trialPassCanvas");
  const form = document.getElementById("trialPassForm");
  const nameInput = document.getElementById("passName");
  const shiftInput = document.getElementById("passShift");
  const dateInput = document.getElementById("passDate");
  const downloadLink = document.getElementById("downloadPassLink");
  const waBtn = document.getElementById("sendPassWaBtn");
  const copyReferBtn = document.getElementById("copyReferBtn");

  if (!canvas || !form) return;

  if (dateInput) dateInput.value = VP.getTodayIso();

  let passCode = `VL-${String(Math.floor(1000 + Math.random() * 9000))}`;

  function drawPass() {
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;

    // Archival warm paper card
    ctx.fillStyle = "#faf7f2";
    ctx.fillRect(0, 0, W, H);

    // Top navy band
    ctx.fillStyle = "#14253d";
    ctx.fillRect(0, 0, W, 112);

    // Amber rule
    ctx.fillStyle = "#b85d19";
    ctx.fillRect(0, 112, W, 6);

    // Inner border
    ctx.strokeStyle = "#c8bfb0";
    ctx.lineWidth = 2;
    ctx.strokeRect(18, 18, W - 36, H - 36);

    // Header text
    ctx.fillStyle = "#e2a746";
    ctx.font = "700 14px Arial, sans-serif";
    ctx.fillText("FREE 1-DAY TRIAL PASS  •  TRIMURTIPURAM, JHUNSI", 40, 50);

    ctx.fillStyle = "#ffffff";
    ctx.font = "700 34px Georgia, serif";
    ctx.fillText("Vidyapeeth Digital Library", 40, 92);

    // Pass Code Box on right
    ctx.fillStyle = "rgba(255,255,255,0.1)";
    ctx.fillRect(W - 190, 38, 150, 52);
    ctx.fillStyle = "#e2a746";
    ctx.font = "700 11px Arial, sans-serif";
    ctx.fillText("PASS REF", W - 172, 58);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 20px Arial, sans-serif";
    ctx.fillText(passCode, W - 172, 80);

    // Student details
    const studentName = (nameInput.value.trim() || "Guest Student").slice(0, 36);
    const shift = shiftInput.value;
    const dateVal = dateInput.value || VP.getTodayIso();

    ctx.fillStyle = "#6e7b8b";
    ctx.font = "700 12px Arial, sans-serif";
    ctx.fillText("VISITOR NAME", 40, 162);
    ctx.fillStyle = "#0d1a2d";
    ctx.font = "700 28px Georgia, serif";
    ctx.fillText(studentName, 40, 198);

    ctx.fillStyle = "#6e7b8b";
    ctx.font = "700 12px Arial, sans-serif";
    ctx.fillText("PREFERRED SHIFT", 40, 248);
    ctx.fillStyle = "#14253d";
    ctx.font = "600 18px Arial, sans-serif";
    ctx.fillText(shift, 40, 274);

    ctx.fillStyle = "#6e7b8b";
    ctx.font = "700 12px Arial, sans-serif";
    ctx.fillText("VISIT DATE", 460, 248);
    ctx.fillStyle = "#b85d19";
    ctx.font = "700 20px Arial, sans-serif";
    ctx.fillText(dateVal, 460, 274);

    // Divider
    ctx.strokeStyle = "#ddd6c9";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(40, 312);
    ctx.lineTo(W - 40, 312);
    ctx.stroke();

    // Footer instructions
    ctx.fillStyle = "#526072";
    ctx.font = "500 14px Arial, sans-serif";
    ctx.fillText("Show this pass at reception (7:30 AM – 9:00 PM). Admission docs: 1 Aadhaar copy + 1 photo.", 40, 342);
    ctx.fillStyle = "#14253d";
    ctx.font = "700 14px Arial, sans-serif";
    ctx.fillText("Call / WhatsApp: +91 73554 07462  •  Trimurtipuram, Jhunsi, Prayagraj – 211019", 40, 366);

    downloadLink.href = canvas.toDataURL("image/png");
    downloadLink.download = `vidyapeeth-trial-pass-${passCode.toLowerCase()}.png`;
  }

  [nameInput, shiftInput, dateInput].forEach((el) => el.addEventListener("input", drawPass));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    passCode = `VL-${String(Math.floor(1000 + Math.random() * 9000))}`;
    drawPass();
    downloadLink.click();
    VP.showToast(VP.isHi() ? "ट्रायल पास डाउनलोड हुआ!" : "Trial pass generated & downloaded!");
  });

  waBtn.addEventListener("click", () => {
    const nm = nameInput.value.trim() || "Student";
    VP.openWhatsApp(
      `Hello Vidyapeeth Digital Library! Maine website se Free 1-Day Trial Pass banaya hai.\nRef: ${passCode}\nName: ${nm}\nShift: ${shiftInput.value}\nVisit Date: ${dateInput.value}`
    );
  });

  if (copyReferBtn) {
    copyReferBtn.addEventListener("click", async () => {
      const shareUrl = `${window.VP_CONFIG.siteUrl}?ref=friend`;
      try {
        await navigator.clipboard.writeText(shareUrl);
        VP.showToast(VP.isHi() ? "लिंक कॉपी हो गया!" : "Library link copied!");
      } catch {
        VP.showToast(shareUrl);
      }
    });
  }

  drawPass();
})();
