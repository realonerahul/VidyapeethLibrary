// =========================================================================
// Study Companion: Daily Targets, Syllabus Tracker, 14-Day Streak Heatmap,
// Target Exam Countdown & Pomodoro / Mock Test Focus Timer
// Preserves legacy localStorage keys vp_daily_targets_v1 & vp_syllabus_tracker_v1
// =========================================================================
(function () {
  const TARGETS_KEY = "vp_daily_targets_v1";
  const SYLLABUS_KEY = "vp_syllabus_tracker_v1";
  const HISTORY_KEY = "vp_study_history_v1";
  const COUNTDOWN_KEY = "vp_exam_countdown_v1";
  const FOCUS_KEY = "vp_focus_stats_v1";

  // Tab switching
  const tabTargetsBtn = document.getElementById("tabTargetsBtn");
  const tabSyllabusBtn = document.getElementById("tabSyllabusBtn");
  const tabTimerBtn = document.getElementById("tabTimerBtn");
  const targetsPanel = document.getElementById("targetsPanel");
  const syllabusPanel = document.getElementById("syllabusPanel");
  const timerPanel = document.getElementById("timerPanel");
  if (!tabTargetsBtn) return;

  function switchTab(which) {
    tabTargetsBtn.classList.toggle("active", which === "targets");
    tabSyllabusBtn.classList.toggle("active", which === "syllabus");
    tabTimerBtn.classList.toggle("active", which === "timer");
    targetsPanel.style.display = which === "targets" ? "block" : "none";
    syllabusPanel.style.display = which === "syllabus" ? "block" : "none";
    timerPanel.style.display = which === "timer" ? "block" : "none";
  }
  tabTargetsBtn.addEventListener("click", () => switchTab("targets"));
  tabSyllabusBtn.addEventListener("click", () => switchTab("syllabus"));
  tabTimerBtn.addEventListener("click", () => switchTab("timer"));

  // ---- Study History / Streak Heatmap ----
  let history = VP.readStorage(HISTORY_KEY, {});
  if (!history || typeof history !== "object") history = {};

  function recordActivity(delta = 1) {
    const today = VP.getTodayIso();
    history[today] = Math.max(0, (history[today] || 0) + delta);
    VP.writeStorage(HISTORY_KEY, history);
    renderStreak();
  }

  function renderStreak() {
    const heatmap = document.getElementById("streakHeatmap");
    const countEl = document.getElementById("streakCountText");
    if (!heatmap || !countEl) return;

    const cells = [];
    const now = new Date();
    for (let i = 13; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      const val = history[key] || 0;
      const lvl = val >= 4 ? "l3" : val >= 2 ? "l2" : val >= 1 ? "l1" : "";
      cells.push(`<span class="heat-cell ${lvl}" title="${key}: ${val}"></span>`);
    }
    heatmap.innerHTML = cells.join("");

    // Consecutive streak ending today or yesterday
    let streak = 0;
    for (let i = 0; i < 365; i++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      if ((history[key] || 0) > 0) streak++;
      else if (i === 0) continue; // Allow day not started yet
      else break;
    }
    countEl.textContent = VP.isHi() ? `${streak} दिन` : `${streak} Day${streak === 1 ? "" : "s"}`;
  }

  // ---- Exam Countdown ----
  const cdName = document.getElementById("countdownNameInput");
  const cdDate = document.getElementById("countdownDateInput");
  const cdDisplay = document.getElementById("examCountdownDisplay");

  let countdown = VP.readStorage(COUNTDOWN_KEY, { name: "", date: "" });
  if (cdName && countdown.name) cdName.value = countdown.name;
  if (cdDate && countdown.date) cdDate.value = countdown.date;

  function renderCountdown() {
    if (!cdDisplay) return;
    if (!countdown.date) {
      cdDisplay.textContent = VP.isHi() ? "तारीख सेट करें" : "Set exam date";
      return;
    }
    const target = new Date(countdown.date + "T00:00:00");
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diff = Math.round((target - today) / 86400000);
    const label = countdown.name ? `${countdown.name}: ` : "";
    if (diff < 0) cdDisplay.textContent = `${label}${VP.isHi() ? "बीत चुकी" : "Passed"}`;
    else if (diff === 0) cdDisplay.textContent = `${label}${VP.isHi() ? "आज!" : "Today!"}`;
    else cdDisplay.textContent = `${label}${diff} ${VP.isHi() ? "दिन" : "days"}`;
  }

  function saveCountdown() {
    countdown = { name: cdName.value.trim(), date: cdDate.value };
    VP.writeStorage(COUNTDOWN_KEY, countdown);
    renderCountdown();
  }
  if (cdName) cdName.addEventListener("input", saveCountdown);
  if (cdDate) cdDate.addEventListener("change", saveCountdown);

  // ---- Daily Targets ----
  const targetForm = document.getElementById("targetAddForm");
  const targetInput = document.getElementById("targetInput");
  const targetSubj = document.getElementById("targetSubjSelect");
  const targetList = document.getElementById("dailyTargetList");
  const dailyCount = document.getElementById("dailyCountText");
  const dailyPct = document.getElementById("dailyPctPill");
  const dailyBar = document.getElementById("dailyBarFill");
  const todayLabel = document.getElementById("todayDateLabel");

  let targets = VP.readStorage(TARGETS_KEY, []);
  if (!Array.isArray(targets)) targets = [];

  function saveTargets() {
    VP.writeStorage(TARGETS_KEY, targets);
    renderTargets();
  }

  function addTarget(text, subj) {
    const clean = String(text || "").trim();
    if (!clean) return;
    targets.unshift({ id: Date.now() + Math.floor(Math.random() * 1000), text: clean, subject: subj || "General", done: false });
    saveTargets();
  }

  function renderTargets() {
    const hi = VP.isHi();
    try {
      todayLabel.textContent = new Date().toLocaleDateString(hi ? "hi-IN" : "en-IN", { weekday: "short", day: "numeric", month: "short" });
    } catch { todayLabel.textContent = VP.getTodayIso(); }

    const total = targets.length;
    const done = targets.filter((t) => t.done).length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    dailyCount.textContent = hi ? `${done} / ${total} पूरे` : `${done} / ${total} Done`;
    dailyPct.textContent = `${pct}%`;
    dailyBar.style.width = `${pct}%`;

    if (!total) {
      targetList.innerHTML = `<div class="tracker-empty">${hi ? "अभी कोई टारगेट नहीं। ऊपर लिखें या शॉर्टकट दबाएं।" : "No targets yet. Add one above or tap a quick suggestion."}</div>`;
      return;
    }

    targetList.innerHTML = targets.map((t) => `
      <div class="tracker-item ${t.done ? "done" : ""}" data-id="${t.id}">
        <input type="checkbox" ${t.done ? "checked" : ""} aria-label="Mark target complete" />
        <div class="tracker-item-body">
          <span class="tracker-item-text">${VP.escapeHtml(t.text)}</span>
          <span class="tracker-item-tag">${VP.escapeHtml(t.subject || "General")}</span>
        </div>
        <button type="button" class="tracker-del-btn" aria-label="Delete target">×</button>
      </div>
    `).join("");

    targetList.querySelectorAll(".tracker-item").forEach((row) => {
      const id = Number(row.getAttribute("data-id"));
      const toggle = () => {
        const item = targets.find((x) => x.id === id);
        if (!item) return;
        item.done = !item.done;
        recordActivity(item.done ? 1 : -1);
        saveTargets();
      };
      row.querySelector("input").addEventListener("change", toggle);
      row.querySelector(".tracker-item-body").addEventListener("click", toggle);
      row.querySelector(".tracker-del-btn").addEventListener("click", () => {
        targets = targets.filter((x) => x.id !== id);
        saveTargets();
      });
    });
  }

  targetForm.addEventListener("submit", (e) => {
    e.preventDefault();
    addTarget(targetInput.value, targetSubj.value);
    targetInput.value = "";
    targetInput.focus();
  });

  document.querySelectorAll("#quickTargetChips .preset-chip").forEach((c) => {
    c.addEventListener("click", () => {
      const text = c.getAttribute("data-text");
      const subj = c.getAttribute("data-subj");
      if (!targets.some((t) => t.text.toLowerCase() === text.toLowerCase() && !t.done)) addTarget(text, subj);
    });
  });

  document.getElementById("clearDoneTargetsBtn").addEventListener("click", () => {
    targets = targets.filter((t) => !t.done);
    saveTargets();
  });
  document.getElementById("clearAllTargetsBtn").addEventListener("click", () => {
    if (!targets.length) return;
    targets = [];
    saveTargets();
  });

  // ---- Syllabus Tracker ----
  const DEFAULT_SYLLABUS = window.VP_CONFIG.defaultSyllabus;
  function initSyllabus() {
    const saved = VP.readStorage(SYLLABUS_KEY, null);
    if (saved && typeof saved === "object" && !Array.isArray(saved) && Object.keys(saved).length > 0) {
      Object.keys(DEFAULT_SYLLABUS).forEach((s) => {
        if (!Array.isArray(saved[s])) {
          saved[s] = DEFAULT_SYLLABUS[s].map((name, i) => ({ id: `${s}_${i}`, name, done: false, custom: false }));
        }
      });
      return saved;
    }
    const obj = {};
    Object.keys(DEFAULT_SYLLABUS).forEach((s) => {
      obj[s] = DEFAULT_SYLLABUS[s].map((name, i) => ({ id: `${s}_${i}`, name, done: false, custom: false }));
    });
    return obj;
  }

  let syllabus = initSyllabus();
  let activeSubj = Object.keys(DEFAULT_SYLLABUS)[0];
  const sylPills = document.getElementById("syllabusSubjPills");
  const sylList = document.getElementById("syllabusTopicList");
  const sylLabel = document.getElementById("syllabusProgressLabel");
  const sylPct = document.getElementById("syllabusPctPill");
  const sylBar = document.getElementById("syllabusBarFill");
  const sylNote = document.getElementById("syllabusSubjNote");
  const sylForm = document.getElementById("syllabusAddForm");
  const sylInput = document.getElementById("syllabusCustomInput");

  function saveSyllabus() {
    VP.writeStorage(SYLLABUS_KEY, syllabus);
    renderSyllabus();
  }

  function renderSyllabus() {
    const hi = VP.isHi();
    const subjects = Object.keys(syllabus);
    let tot = 0, dn = 0;
    subjects.forEach((s) => {
      const list = syllabus[s] || [];
      tot += list.length;
      dn += list.filter((t) => t.done).length;
    });
    const pct = tot ? Math.round((dn / tot) * 100) : 0;
    sylLabel.textContent = hi ? `कुल सिलेबस: ${dn} / ${tot}` : `Overall: ${dn} / ${tot} Topics`;
    sylPct.textContent = `${pct}%`;
    sylBar.style.width = `${pct}%`;

    sylPills.innerHTML = subjects.map((s) => {
      const list = syllabus[s] || [];
      const d = list.filter((t) => t.done).length;
      return `<button type="button" class="subj-pill ${s === activeSubj ? "active" : ""}" data-s="${VP.escapeHtml(s)}">${VP.escapeHtml(s)} (${d}/${list.length})</button>`;
    }).join("");
    sylPills.querySelectorAll(".subj-pill").forEach((b) => {
      b.addEventListener("click", () => { activeSubj = b.getAttribute("data-s"); renderSyllabus(); });
    });

    const cur = syllabus[activeSubj] || [];
    const curDone = cur.filter((t) => t.done).length;
    sylNote.textContent = hi ? `${activeSubj}: ${curDone}/${cur.length} पूरे` : `${activeSubj}: ${curDone}/${cur.length} completed`;

    sylList.innerHTML = cur.map((t) => `
      <div class="tracker-item ${t.done ? "done" : ""}" data-tid="${VP.escapeHtml(t.id)}">
        <input type="checkbox" ${t.done ? "checked" : ""} aria-label="Mark topic complete" />
        <div class="tracker-item-body">
          <span class="tracker-item-text">${VP.escapeHtml(t.name)}</span>
          ${t.custom ? `<span class="tracker-item-tag">${hi ? "कस्टम" : "Custom"}</span>` : ""}
        </div>
        ${t.custom ? `<button type="button" class="tracker-del-btn" aria-label="Remove topic">×</button>` : ""}
      </div>
    `).join("");

    sylList.querySelectorAll(".tracker-item").forEach((row) => {
      const tid = row.getAttribute("data-tid");
      const toggle = () => {
        const it = (syllabus[activeSubj] || []).find((x) => x.id === tid);
        if (!it) return;
        it.done = !it.done;
        recordActivity(it.done ? 1 : -1);
        saveSyllabus();
      };
      row.querySelector("input").addEventListener("change", toggle);
      row.querySelector(".tracker-item-body").addEventListener("click", toggle);
      const del = row.querySelector(".tracker-del-btn");
      if (del) del.addEventListener("click", () => {
        syllabus[activeSubj] = syllabus[activeSubj].filter((x) => x.id !== tid);
        saveSyllabus();
      });
    });
  }

  sylForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = sylInput.value.trim();
    if (!v) return;
    syllabus[activeSubj].push({ id: `custom_${Date.now()}`, name: v, done: false, custom: true });
    sylInput.value = "";
    saveSyllabus();
  });
  document.getElementById("resetSubjSyllabusBtn").addEventListener("click", () => {
    (syllabus[activeSubj] || []).forEach((t) => { t.done = false; });
    saveSyllabus();
  });

  // ---- Focus / Pomodoro / Mock Test Timer ----
  const timerDisplay = document.getElementById("timerDisplay");
  const timerPhase = document.getElementById("timerPhaseText");
  const startPauseBtn = document.getElementById("timerStartPauseBtn");
  const resetTimerBtn = document.getElementById("timerResetBtn");
  const sessEl = document.getElementById("focusSessionsToday");
  const minsEl = document.getElementById("focusMinutesToday");

  let focusStats = VP.readStorage(FOCUS_KEY, { date: VP.getTodayIso(), sessions: 0, minutes: 0 });
  if (focusStats.date !== VP.getTodayIso()) focusStats = { date: VP.getTodayIso(), sessions: 0, minutes: 0 };

  let modeMins = 25;
  let modeType = "focus";
  let remainingSec = 25 * 60;
  let running = false;
  let timerInt = null;

  function playChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(528, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1.1);
    } catch { /* Silent fallback if browser blocks Web Audio */ }
  }

  function renderTimer() {
    const mm = String(Math.floor(remainingSec / 60)).padStart(2, "0");
    const ss = String(remainingSec % 60).padStart(2, "0");
    timerDisplay.textContent = `${mm}:${ss}`;
    sessEl.textContent = String(focusStats.sessions);
    minsEl.textContent = `${focusStats.minutes} min`;
    startPauseBtn.textContent = running
      ? (VP.isHi() ? "रोकें" : "Pause")
      : (VP.isHi() ? "शुरू करें" : "Start");
  }

  function stopTimer() {
    running = false;
    if (timerInt) { clearInterval(timerInt); timerInt = null; }
    renderTimer();
  }

  document.querySelectorAll("[data-timer-min]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-timer-min]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      stopTimer();
      modeMins = parseInt(btn.getAttribute("data-timer-min"), 10) || 25;
      modeType = btn.getAttribute("data-timer-mode");
      remainingSec = modeMins * 60;
      timerPhase.textContent = VP.isHi() ? "शुरू करने के लिए तैयार" : "Ready to focus";
      renderTimer();
    });
  });

  startPauseBtn.addEventListener("click", () => {
    if (running) {
      stopTimer();
      timerPhase.textContent = VP.isHi() ? "रुका हुआ" : "Paused";
      return;
    }
    running = true;
    timerPhase.textContent = modeType === "break"
      ? (VP.isHi() ? "ब्रेक चल रहा है" : "Break in progress")
      : (VP.isHi() ? "पढ़ाई जारी है" : "Focus session running");
    renderTimer();
    timerInt = setInterval(() => {
      remainingSec--;
      if (remainingSec <= 0) {
        stopTimer();
        playChime();
        if (modeType !== "break") {
          focusStats.date = VP.getTodayIso();
          focusStats.sessions++;
          focusStats.minutes += modeMins;
          VP.writeStorage(FOCUS_KEY, focusStats);
          recordActivity(1);
        }
        remainingSec = modeMins * 60;
        timerPhase.textContent = VP.isHi() ? "सेशन पूरा हुआ!" : "Session complete!";
        VP.showToast(VP.isHi() ? "टाइमर पूरा हुआ!" : "Timer complete!");
        renderTimer();
        return;
      }
      renderTimer();
    }, 1000);
  });

  resetTimerBtn.addEventListener("click", () => {
    stopTimer();
    remainingSec = modeMins * 60;
    timerPhase.textContent = VP.isHi() ? "तैयार" : "Ready to focus";
    renderTimer();
  });

  VP.onLangChange(() => {
    renderStreak();
    renderCountdown();
    renderTargets();
    renderSyllabus();
    renderTimer();
  });

  renderStreak();
  renderCountdown();
  renderTargets();
  renderSyllabus();
  renderTimer();
})();
