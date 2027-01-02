// =========================================================================
// Study Companion: Daily Targets, Exam-Driven / Custom Syllabus Tracker,
// 14-Day Streak Heatmap, Target Exam Countdown & Custom-Time Focus Timer
// =========================================================================
(function () {
  const TARGETS_KEY = "vp_daily_targets_v1";
  const SYLLABUS_KEY = "vp_syllabus_v2"; // Clean slate: nothing auto-populated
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

    let streak = 0;
    for (let i = 0; i < 365; i++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      if ((history[key] || 0) > 0) streak++;
      else if (i === 0) continue;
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

  // ---- Daily Targets (Flexible Subject Input) ----
  const targetForm = document.getElementById("targetAddForm");
  const targetInput = document.getElementById("targetInput");
  const targetSubj = document.getElementById("targetSubjInput");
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
    const cleanSubj = String(subj || "").trim() || (VP.isHi() ? "सामान्य" : "General");
    targets.unshift({ id: Date.now() + Math.floor(Math.random() * 1000), text: clean, subject: cleanSubj, done: false });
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
      targetList.innerHTML = `<div class="tracker-empty">${hi ? "अभी कोई टारगेट नहीं जोड़ा गया। ऊपर लिखें और जोड़ें।" : "No targets yet. Type your study goal and optional subject above."}</div>`;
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

  document.getElementById("clearDoneTargetsBtn").addEventListener("click", () => {
    targets = targets.filter((t) => !t.done);
    saveTargets();
  });
  document.getElementById("clearAllTargetsBtn").addEventListener("click", () => {
    if (!targets.length) return;
    targets = [];
    saveTargets();
  });

  // ---- Exam-Driven OR Custom Syllabus Tracker (Starts Blank!) ----
  const EXAM_PRESETS = window.VP_CONFIG.examSyllabi || {};

  function loadSyllabusState() {
    const saved = VP.readStorage(SYLLABUS_KEY, null);
    if (saved && typeof saved === "object" && saved.subjects && typeof saved.subjects === "object") {
      return saved;
    }
    return { examKey: "", subjects: {} };
  }

  let sylState = loadSyllabusState();
  let activeSubj = Object.keys(sylState.subjects)[0] || "";

  const examSelect = document.getElementById("syllabusExamSelect");
  const loadExamBtn = document.getElementById("loadExamSyllabusBtn");
  const addSubjForm = document.getElementById("syllabusSubjForm");
  const addSubjInput = document.getElementById("syllabusSubjInput");
  const sylPills = document.getElementById("syllabusSubjPills");
  const sylList = document.getElementById("syllabusTopicList");
  const sylLabel = document.getElementById("syllabusProgressLabel");
  const sylPct = document.getElementById("syllabusPctPill");
  const sylBar = document.getElementById("syllabusBarFill");
  const sylNote = document.getElementById("syllabusSubjNote");
  const sylTopicForm = document.getElementById("syllabusAddForm");
  const sylTopicInput = document.getElementById("syllabusCustomInput");
  const delSubjBtn = document.getElementById("deleteSubjSyllabusBtn");
  const clearAllSylBtn = document.getElementById("clearAllSyllabusBtn");
  const activeSubjControls = sylTopicForm;

  function populateExamOptions() {
    if (!examSelect) return;
    const prev = examSelect.value || sylState.examKey || "";
    const hi = VP.isHi();
    const opts = [`<option value="">${hi ? "-- कोई परीक्षा चुनें (या खुद बनाएं) --" : "-- Select exam preset (optional) --"}</option>`];
    Object.entries(EXAM_PRESETS).forEach(([key, ex]) => {
      opts.push(`<option value="${VP.escapeHtml(key)}">${VP.escapeHtml(hi ? ex.labelHi : ex.labelEn)}</option>`);
    });
    examSelect.innerHTML = opts.join("");
    if (prev && EXAM_PRESETS[prev]) examSelect.value = prev;
  }

  function saveSyllabus() {
    VP.writeStorage(SYLLABUS_KEY, sylState);
    renderSyllabus();
  }

  function applyExamPreset(key) {
    if (!key || !EXAM_PRESETS[key]) return;
    const preset = EXAM_PRESETS[key];
    const hasExisting = Object.keys(sylState.subjects).length > 0;
    if (hasExisting) {
      const ok = window.confirm(
        VP.isHi()
          ? `मौजूदा सिलेबस हटाकर ${preset.labelHi} का सिलेबस लोड करें?`
          : `Replace your current syllabus with ${preset.labelEn} syllabus?`
      );
      if (!ok) return;
    }
    const nextSubjects = {};
    Object.entries(preset.subjects).forEach(([subj, topics]) => {
      nextSubjects[subj] = topics.map((name, i) => ({
        id: `${key}_${Date.now()}_${subj}_${i}`,
        name,
        done: false
      }));
    });
    sylState = { examKey: key, subjects: nextSubjects };
    activeSubj = Object.keys(nextSubjects)[0] || "";
    saveSyllabus();
    VP.showToast(VP.isHi() ? `${preset.labelHi} सिलेबस लोड हुआ` : `${preset.labelEn} syllabus loaded`);
  }

  function renderSyllabus() {
    const hi = VP.isHi();
    const subjects = Object.keys(sylState.subjects);
    if (!subjects.includes(activeSubj)) activeSubj = subjects[0] || "";

    let tot = 0, dn = 0;
    subjects.forEach((s) => {
      const list = sylState.subjects[s] || [];
      tot += list.length;
      dn += list.filter((t) => t.done).length;
    });
    const pct = tot ? Math.round((dn / tot) * 100) : 0;
    sylLabel.textContent = hi ? `कुल सिलेबस: ${dn} / ${tot}` : `Overall: ${dn} / ${tot} Topics`;
    sylPct.textContent = `${pct}%`;
    sylBar.style.width = `${pct}%`;

    if (!subjects.length) {
      sylPills.innerHTML = "";
      if (activeSubjControls) activeSubjControls.style.display = "none";
      if (delSubjBtn) delSubjBtn.style.display = "none";
      sylNote.textContent = hi ? "कोई विषय नहीं जुड़ा है" : "No subjects yet";
      sylList.innerHTML = `<div class="tracker-empty">${
        hi
          ? "कोई डिफ़ॉल्ट सिलेबस जोड़ा नहीं गया है। ऊपर अपनी परीक्षा चुनकर सिलेबस लोड करें या नीचे अपना खुद का विषय जोड़ें।"
          : "No default syllabus is preloaded. Pick your exam above to load its syllabus, or add your own subject below."
      }</div>`;
      return;
    }

    if (activeSubjControls) activeSubjControls.style.display = "grid";
    if (delSubjBtn) delSubjBtn.style.display = "inline-flex";

    sylPills.innerHTML = subjects.map((s) => {
      const list = sylState.subjects[s] || [];
      const d = list.filter((t) => t.done).length;
      return `<button type="button" class="subj-pill ${s === activeSubj ? "active" : ""}" data-s="${VP.escapeHtml(s)}">${VP.escapeHtml(s)} (${d}/${list.length})</button>`;
    }).join("");
    sylPills.querySelectorAll(".subj-pill").forEach((b) => {
      b.addEventListener("click", () => { activeSubj = b.getAttribute("data-s"); renderSyllabus(); });
    });

    const cur = sylState.subjects[activeSubj] || [];
    const curDone = cur.filter((t) => t.done).length;
    sylNote.textContent = hi ? `${activeSubj}: ${curDone}/${cur.length} पूरे` : `${activeSubj}: ${curDone}/${cur.length} completed`;

    if (!cur.length) {
      sylList.innerHTML = `<div class="tracker-empty">${hi ? "इस विषय में अभी कोई टॉपिक नहीं है। नीचे अपना पहला टॉपिक जोड़ें।" : "No topics in this subject yet. Add your first topic below."}</div>`;
      return;
    }

    sylList.innerHTML = cur.map((t) => `
      <div class="tracker-item ${t.done ? "done" : ""}" data-tid="${VP.escapeHtml(t.id)}">
        <input type="checkbox" ${t.done ? "checked" : ""} aria-label="Mark topic complete" />
        <div class="tracker-item-body">
          <span class="tracker-item-text">${VP.escapeHtml(t.name)}</span>
        </div>
        <button type="button" class="tracker-del-btn" aria-label="Remove topic">×</button>
      </div>
    `).join("");

    sylList.querySelectorAll(".tracker-item").forEach((row) => {
      const tid = row.getAttribute("data-tid");
      const toggle = () => {
        const it = (sylState.subjects[activeSubj] || []).find((x) => x.id === tid);
        if (!it) return;
        it.done = !it.done;
        recordActivity(it.done ? 1 : -1);
        saveSyllabus();
      };
      row.querySelector("input").addEventListener("change", toggle);
      row.querySelector(".tracker-item-body").addEventListener("click", toggle);
      row.querySelector(".tracker-del-btn").addEventListener("click", () => {
        sylState.subjects[activeSubj] = sylState.subjects[activeSubj].filter((x) => x.id !== tid);
        saveSyllabus();
      });
    });
  }

  if (loadExamBtn) {
    loadExamBtn.addEventListener("click", () => {
      const k = examSelect.value;
      if (!k) {
        VP.showToast(VP.isHi() ? "पहले ड्रॉपडाउन से परीक्षा चुनें" : "Select an exam from the dropdown first");
        return;
      }
      applyExamPreset(k);
    });
  }

  addSubjForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = addSubjInput.value.trim();
    if (!name) return;
    if (sylState.subjects[name]) {
      activeSubj = name;
      addSubjInput.value = "";
      renderSyllabus();
      return;
    }
    sylState.subjects[name] = [];
    activeSubj = name;
    addSubjInput.value = "";
    saveSyllabus();
    sylTopicInput?.focus();
  });

  sylTopicForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!activeSubj) return;
    const v = sylTopicInput.value.trim();
    if (!v) return;
    sylState.subjects[activeSubj].push({
      id: `topic_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      name: v,
      done: false
    });
    sylTopicInput.value = "";
    saveSyllabus();
  });

  delSubjBtn.addEventListener("click", () => {
    if (!activeSubj) return;
    delete sylState.subjects[activeSubj];
    activeSubj = Object.keys(sylState.subjects)[0] || "";
    saveSyllabus();
  });

  clearAllSylBtn.addEventListener("click", () => {
    if (!Object.keys(sylState.subjects).length) return;
    sylState = { examKey: "", subjects: {} };
    activeSubj = "";
    if (examSelect) examSelect.value = "";
    saveSyllabus();
  });

  // ---- Focus Timer (Presets + Any Custom Hours & Minutes) ----
  const timerDisplay = document.getElementById("timerDisplay");
  const timerPhase = document.getElementById("timerPhaseText");
  const startPauseBtn = document.getElementById("timerStartPauseBtn");
  const resetTimerBtn = document.getElementById("timerResetBtn");
  const customHoursInput = document.getElementById("timerCustomHours");
  const customMinsInput = document.getElementById("timerCustomMins");
  const customSetBtn = document.getElementById("timerCustomSetBtn");
  const sessEl = document.getElementById("focusSessionsToday");
  const minsEl = document.getElementById("focusMinutesToday");

  let focusStats = VP.readStorage(FOCUS_KEY, { date: VP.getTodayIso(), sessions: 0, minutes: 0 });
  if (focusStats.date !== VP.getTodayIso()) focusStats = { date: VP.getTodayIso(), sessions: 0, minutes: 0 };

  let totalMinutesSet = 25;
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
    } catch { /* Ignore Web Audio errors */ }
  }

  function formatDuration(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    if (h > 0) return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderTimer() {
    timerDisplay.textContent = formatDuration(Math.max(0, remainingSec));
    sessEl.textContent = String(focusStats.sessions);
    minsEl.textContent = VP.isHi() ? `${focusStats.minutes} मिनट` : `${focusStats.minutes} min`;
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
      totalMinutesSet = parseInt(btn.getAttribute("data-timer-min"), 10) || 25;
      modeType = btn.getAttribute("data-timer-mode");
      remainingSec = totalMinutesSet * 60;
      timerPhase.textContent = VP.isHi() ? "शुरू करने के लिए तैयार" : "Ready to focus";
      renderTimer();
    });
  });

  if (customSetBtn) {
    customSetBtn.addEventListener("click", () => {
      const h = Math.max(0, Math.min(12, parseInt(customHoursInput.value, 10) || 0));
      const m = Math.max(0, Math.min(59, parseInt(customMinsInput.value, 10) || 0));
      const sum = h * 60 + m;
      if (sum < 1 || sum > 720) {
        VP.showToast(VP.isHi() ? "1 मिनट से 12 घंटे के बीच समय चुनें" : "Set a duration between 1 minute and 12 hours");
        return;
      }
      document.querySelectorAll("[data-timer-min]").forEach((b) => b.classList.remove("active"));
      stopTimer();
      totalMinutesSet = sum;
      modeType = "custom";
      remainingSec = sum * 60;
      const lbl = h > 0 ? `${h}h ${m}m` : `${m} min`;
      timerPhase.textContent = VP.isHi() ? `कस्टम टाइमर: ${lbl}` : `Custom timer: ${lbl}`;
      renderTimer();
    });
  }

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
          focusStats.minutes += totalMinutesSet;
          VP.writeStorage(FOCUS_KEY, focusStats);
          recordActivity(1);
        }
        remainingSec = totalMinutesSet * 60;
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
    remainingSec = totalMinutesSet * 60;
    timerPhase.textContent = VP.isHi() ? "तैयार" : "Ready to focus";
    renderTimer();
  });

  VP.onLangChange(() => {
    populateExamOptions();
    renderStreak();
    renderCountdown();
    renderTargets();
    renderSyllabus();
    renderTimer();
  });

  populateExamOptions();
  renderStreak();
  renderCountdown();
  renderTargets();
  renderSyllabus();
  renderTimer();
})();
