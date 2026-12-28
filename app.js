(function () {
  "use strict";

  const STORAGE_KEY_V2 = "mecheng_studio_state_v2";
  const STORAGE_KEY_V1 = "mecheng_studio_state_v1";
  const LEGACY_QUIZ_PASSED_KEY = "mecheng-quiz-passed";

  const defaultState = {
    theme: "light",
    doneDays: {},       // { [dayNum]: "YYYY-MM-DD" }
    checks: {},         // { [dayNum]: { [idx]: true } }
    notes: {},          // { [dayNum]: "text" }
    vocabMastered: {},  // { [vocabId]: true }
    lsDone: {},         // { [lsId]: "YYYY-MM-DD" }
    rwDone: {},         // { [rwId]: "YYYY-MM-DD" }
    rwDrafts: {},       // { [rwId]: "text" }
    reviewPassed: {},   // { [dayNum]: "YYYY-MM-DD" } — đã qua bài ôn SRS trước khi mở bài mới
    srs: {},            // { [normKey]: { wrongCount: 0, correctCount: 0, firstDay: N, lastDay: N } }
    stepDone: {},       // { [dayNum]: { s1: bool, s2: bool, s3: bool, s4: bool, seenVocab: {}, lsOk: bool, quizOk: bool } }
    grammarDone: {},    // { [geId]: true }
    xp: 0,
    quizBestPct: null,
    quizAttempts: 0,
    reminder: {
      time: "20:00",
      notif: false,
      targetLs: 3,
      lastNotifiedDate: "",
      dismissedDate: ""
    }
  };

  let state = loadState();
  let activeDay = null;
  let activeStep = 1; // 1..4 inside day drawer
  let gateQueue = []; // [{ key, word, vi, ipa, pos, reasons: [], strikes: 0 }]
  let gateInitialTotal = 0;

  let vocabMode = "cards";
  let filteredVocab = [...window.VOCAB];
  let fcIndex = 0;

  let lsMode = "dictation";
  let filteredLS = [...window.LS_LESSONS];
  let lsIndex = 0;
  let mediaRecorder = null;
  let recChunks = [];
  let lastAudioUrl = null;

  let rwIndex = 0;
  let showRwVi = true;

  let quizQuestions = [];
  let quizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;
  let geSession = {}; // { [geId]: { status: "correct"|"wrong"|"shown", pick: number|null, input: string, wrongCount: number } }

  // ---------- Storage & Migration ----------
  function structuredCloneSafe(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const rawV2 = localStorage.getItem(STORAGE_KEY_V2);
      const rawV1 = !rawV2 ? localStorage.getItem(STORAGE_KEY_V1) : null;
      const raw = rawV2 || rawV1;
      const base = structuredCloneSafe(defaultState);
      const p = raw ? JSON.parse(raw) : {};
      const merged = {
        ...base,
        ...p,
        doneDays: p.doneDays || {},
        checks: p.checks || {},
        notes: p.notes || {},
        vocabMastered: p.vocabMastered || {},
        lsDone: p.lsDone || {},
        rwDone: p.rwDone || {},
        rwDrafts: p.rwDrafts || {},
        reviewPassed: p.reviewPassed || {},
        srs: p.srs || {},
        stepDone: p.stepDone || {},
        grammarDone: p.grammarDone || {},
        reminder: { ...defaultState.reminder, ...(p.reminder || {}) }
      };

      // Backward compatibility: migrate legacy "mecheng-quiz-passed" if present
      const legacyPassed = localStorage.getItem(LEGACY_QUIZ_PASSED_KEY);
      if (legacyPassed) {
        try {
          const lp = JSON.parse(legacyPassed);
          if (lp && typeof lp === "object") {
            Object.keys(lp).forEach((k) => {
              if (lp[k] && !merged.reviewPassed[k]) merged.reviewPassed[k] = todayStr();
            });
          } else if (lp === true) {
            merged.reviewPassed[1] = merged.reviewPassed[1] || todayStr();
          }
        } catch {
          if (legacyPassed === "true") merged.reviewPassed[1] = merged.reviewPassed[1] || todayStr();
        }
      }
      return merged;
    } catch {
      return structuredCloneSafe(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(state));
      // Mirror reviewPassed to legacy key for compatibility
      localStorage.setItem(LEGACY_QUIZ_PASSED_KEY, JSON.stringify(state.reviewPassed));
    } catch {}
  }

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function speak(text, rate = 0.88) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const clean = String(text).replace(/^to\s+/i, "");
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = "en-US";
    u.rate = rate;
    window.speechSynthesis.speak(u);
  }

  function addXP(amount) {
    state.xp = (state.xp || 0) + amount;
  }

  function getRank(xp) {
    if (xp >= 1500) return "Chuyên gia Cơ khí";
    if (xp >= 800) return "Kỹ sư Cơ khí";
    if (xp >= 400) return "Kỹ sư tập sự";
    if (xp >= 150) return "Kỹ thuật viên";
    return "Tân binh Cơ khí";
  }

  function getStreak() {
    const allDates = new Set([
      ...Object.values(state.doneDays),
      ...Object.values(state.lsDone),
      ...Object.values(state.rwDone)
    ]);
    if (allDates.size === 0) return 0;
    let streak = 0;
    const d = new Date();
    if (!allDates.has(todayStr())) d.setDate(d.getDate() - 1);
    while (true) {
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      if (allDates.has(key)) { streak++; d.setDate(d.getDate() - 1); }
      else break;
    }
    return streak;
  }

  function getNextDay() {
    for (const d of window.DAYS) {
      if (!state.doneDays[d.day]) return d.day;
    }
    return 112;
  }

  // Convert printed book page -> exact PDF page index in anh-van-chuyen-nganh-co-khi.pdf (GIỮ NGUYÊN)
  function bookToPdfPage(bookPage) {
    if (bookPage <= 13) return bookPage;       // Cover..Unit 1
    if (bookPage <= 39) return bookPage - 1;   // Unit 2–3
    if (bookPage <= 69) return bookPage - 2;   // Unit 4–5
    if (bookPage <= 83) return bookPage - 3;   // Unit 6
    if (bookPage <= 111) return bookPage - 4;  // Unit 7–9
    if (bookPage <= 121) return bookPage - 5;  // Unit 10
    return Math.max(1, bookPage - 6);          // Unit 11–13 & refs
  }

  function getPdfLinkInfo(pagesStr) {
    if (!pagesStr) return null;
    const m = String(pagesStr).match(/tr\.\s*(\d+)/i);
    if (!m) return null;
    const bookPage = Number(m[1]);
    if (!bookPage || Number.isNaN(bookPage)) return null;
    const pdfPage = bookToPdfPage(bookPage);
    return { bookPage, pdfPage, href: `anh-van-chuyen-nganh-co-khi.pdf#page=${pdfPage}` };
  }

  // ---------- Vocab Lookup & Normalization ----------
  function normKey(s) {
    return window.normVocabKey
      ? window.normVocabKey(s)
      : String(s || "").toLowerCase().replace(/^to\s+/, "").trim();
  }

  function lookupCard(wordStr) {
    const k = normKey(wordStr);
    if (window.VOCAB_BY_KEY && window.VOCAB_BY_KEY[k]) return window.VOCAB_BY_KEY[k];
    const found = window.VOCAB.find((v) => normKey(v.word) === k);
    return found || { id: `tmp_${k}`, word: wordStr, pos: "term", ipa: "", vi: wordStr, ex: "" };
  }

  function isAnswerMatch(userInput, targetWord) {
    const u = String(userInput || "").toLowerCase().replace(/[^\p{L}\p{N}\s\-']/gu, "").replace(/\s+/g, " ").trim();
    const tFull = String(targetWord || "").toLowerCase().replace(/[^\p{L}\p{N}\s\-']/gu, "").replace(/\s+/g, " ").trim();
    const tBare = tFull.replace(/^to\s+/, "").trim();
    return !!u && (u === tFull || u === tBare);
  }

  function makeHint(word) {
    return String(word)
      .split(/\s+/)
      .map((part) => (part.length <= 2 ? part[0] + "_" : part[0] + "_".repeat(part.length - 1)))
      .join(" ");
  }

  // ---------- DP / Needleman-Wunsch Word Alignment for Dictation ----------
  function normalizeWords(str) {
    return String(str)
      .toLowerCase()
      .replace(/[^a-z0-9'\-\s]/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
  }

  function alignWords(target, user) {
    const m = target.length;
    const n = user.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    const bt = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(""));

    for (let i = 1; i <= m; i++) { dp[i][0] = i; bt[i][0] = "del"; }
    for (let j = 1; j <= n; j++) { dp[0][j] = j; bt[0][j] = "ins"; }

    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const matchCost = target[i - 1] === user[j - 1] ? 0 : 1;
        const sub = dp[i - 1][j - 1] + matchCost;
        const del = dp[i - 1][j] + 1;
        const ins = dp[i][j - 1] + 1;
        if (sub <= del && sub <= ins) {
          dp[i][j] = sub;
          bt[i][j] = matchCost === 0 ? "ok" : "sub";
        } else if (del <= ins) {
          dp[i][j] = del;
          bt[i][j] = "del";
        } else {
          dp[i][j] = ins;
          bt[i][j] = "ins";
        }
      }
    }

    const ops = [];
    let i = m, j = n;
    while (i > 0 || j > 0) {
      const op = bt[i][j];
      if (op === "ok" || op === "sub") {
        ops.push({ type: op, target: target[i - 1], user: user[j - 1] });
        i--; j--;
      } else if (op === "del") {
        ops.push({ type: "del", target: target[i - 1], user: "" });
        i--;
      } else {
        ops.push({ type: "ins", target: "", user: user[j - 1] });
        j--;
      }
    }
    ops.reverse();
    const okCount = ops.filter((o) => o.type === "ok").length;
    const pct = m === 0 ? 100 : Math.round((okCount / m) * 100);
    return { ops, okCount, total: m, pct };
  }

  function renderAlignmentHTML(alignment) {
    return alignment.ops.map((o) => {
      if (o.type === "ok") return `<span class="word-ok">${esc(o.target)}</span>`;
      if (o.type === "del") return `<span class="word-miss" title="Thiếu từ">[${esc(o.target)}]</span>`;
      if (o.type === "ins") return `<span class="word-bad" title="Dư từ">${esc(o.user)}</span>`;
      return `<span class="word-bad" title="Gõ sai">${esc(o.user)}</span><span class="word-miss" title="Đáp án">(${esc(o.target)})</span>`;
    }).join(" ");
  }

  // ---------- Spaced Repetition (1, 3, 7 days) + Nearest Vocab Day ----------
  function findNearestVocabDayBefore(dayNum) {
    for (let d = dayNum - 1; d >= 1; d--) {
      const obj = window.DAYS.find((x) => x.day === d);
      if (obj && obj.vocab && obj.vocab.length > 0) return obj;
    }
    return null;
  }

  function buildSRSReviewQueue(dayNum) {
    if (dayNum <= 1) return []; // Ngày 1 vào học ngay!
    const dueMap = new Map(); // normKey -> { card, reasons: Set, wrongCount }

    function addWordsFromDay(dNum, label) {
      if (dNum < 1) return;
      const dObj = window.DAYS.find((x) => x.day === dNum);
      if (!dObj || !dObj.vocab || !dObj.vocab.length) return;
      dObj.vocab.forEach((w) => {
        const k = normKey(w);
        const card = lookupCard(w);
        const stat = state.srs[k] || { wrongCount: 0, correctCount: 0 };
        if (!dueMap.has(k)) {
          dueMap.set(k, { key: k, word: card.word, vi: card.vi, ipa: card.ipa, pos: card.pos, ex: card.ex, reasons: new Set(), wrongCount: stat.wrongCount || 0 });
        }
        dueMap.get(k).reasons.add(label);
      });
    }

    // Mốc lặp lại 1, 3, 7 ngày
    addWordsFromDay(dayNum - 1, "1 ngày");
    addWordsFromDay(dayNum - 3, "3 ngày");
    addWordsFromDay(dayNum - 7, "7 ngày");

    // Ưu tiên từ hay sai ở bất kỳ ngày trước đó
    Object.keys(state.srs).forEach((k) => {
      const stat = state.srs[k];
      if (stat && stat.wrongCount > 0 && (stat.firstDay || 0) < dayNum) {
        const card = lookupCard(k);
        if (!dueMap.has(k)) {
          dueMap.set(k, { key: k, word: card.word, vi: card.vi, ipa: card.ipa, pos: card.pos, ex: card.ex, reasons: new Set(), wrongCount: stat.wrongCount });
        }
        dueMap.get(k).reasons.add(`Hay sai (${stat.wrongCount})`);
      }
    });

    // Nếu rỗng (ví dụ ngay sau ngày nghỉ và chưa có mốc 3/7), lấy ngày gần nhất có từ mới
    if (dueMap.size === 0) {
      const prev = findNearestVocabDayBefore(dayNum);
      if (prev) addWordsFromDay(prev.day, `Ngày ${prev.day}`);
    }

    // Sắp xếp: từ hay sai lên trước, sau đó giữ thứ tự 1 -> 3 -> 7 ngày
    let arr = [...dueMap.values()].map((item) => ({
      ...item,
      reasons: [...item.reasons],
      strikes: 0,
      requeued: false
    }));
    arr.sort((a, b) => b.wrongCount - a.wrongCount);

    // Giới hạn hợp lý tối đa 10 từ/lần ôn để người học không bị quá tải, nhưng LUÔN ưu tiên từ sai + mốc 1/3/7 ngày
    if (arr.length > 10) {
      // Đảm bảo luôn giữ ít nhất 2 từ từ mỗi mốc 1, 3, 7 nếu có
      const picked = new Map();
      const pickByReason = (r, limit) => {
        for (const it of arr) {
          if (picked.size >= 10) break;
          if (!picked.has(it.key) && it.reasons.some((x) => x.startsWith(r))) {
            picked.set(it.key, it);
            if (--limit <= 0) break;
          }
        }
      };
      pickByReason("Hay sai", 3);
      pickByReason("1 ngày", 3);
      pickByReason("3 ngày", 2);
      pickByReason("7 ngày", 2);
      for (const it of arr) {
        if (picked.size >= 10) break;
        if (!picked.has(it.key)) picked.set(it.key, it);
      }
      arr = [...picked.values()];
    }
    return arr;
  }

  function recordSRSResult(normWordKey, isCorrect, dayNum) {
    if (!state.srs[normWordKey]) {
      state.srs[normWordKey] = { wrongCount: 0, correctCount: 0, firstDay: dayNum, lastDay: dayNum };
    }
    const rec = state.srs[normWordKey];
    rec.lastDay = dayNum;
    if (isCorrect) rec.correctCount = (rec.correctCount || 0) + 1;
    else rec.wrongCount = (rec.wrongCount || 0) + 1;
  }

  function ensureStepState(dayNum) {
    if (!state.stepDone[dayNum]) {
      state.stepDone[dayNum] = { s1: false, s2: false, s3: false, s4: false, seenVocab: {}, lsOk: false, quizOk: false };
    }
    return state.stepDone[dayNum];
  }

  // Expose helper for automated testing if needed
  window.__MECHENG_TEST__ = {
    alignWords,
    buildSRSReviewQueue,
    bookToPdfPage,
    normKey
  };

  // ---------- Daily Target & Reminder ----------
  function getTodayProgress() {
    const t = todayStr();
    const dayDoneToday = Object.values(state.doneDays).filter((d) => d === t).length >= 1;
    const lsToday = Object.values(state.lsDone).filter((d) => d === t).length;
    const rwToday = Object.values(state.rwDone).filter((d) => d === t).length >= 1;
    const targetLs = Number(state.reminder.targetLs || 3);
    const items = [
      { label: "Hoàn thành 1 ngày lộ trình", done: dayDoneToday, tab: "roadmap" },
      { label: `Luyện Nghe–Nói (${Math.min(lsToday, targetLs)}/${targetLs} câu)`, done: lsToday >= targetLs, tab: "listen-speak" },
      { label: "Luyện 1 bài Đọc–Viết kỹ thuật", done: rwToday, tab: "read-write" }
    ];
    const doneCount = items.filter((i) => i.done).length;
    return { items, doneCount, total: items.length, pct: Math.round((doneCount / items.length) * 100) };
  }

  function updateReminderBanner() {
    const banner = document.getElementById("reminder-banner");
    const today = todayStr();
    const tp = getTodayProgress();
    if (tp.doneCount === tp.total || state.reminder.dismissedDate === today) {
      banner.style.display = "none";
      return;
    }
    const now = new Date();
    const [hh, mm] = (state.reminder.time || "20:00").split(":").map(Number);
    const pastTargetTime = now.getHours() > hh || (now.getHours() === hh && now.getMinutes() >= mm);

    banner.style.display = "flex";
    if (pastTargetTime) {
      document.getElementById("rem-banner-title").textContent = `⏰ Đã qua ${state.reminder.time}! Anh còn ${tp.total - tp.doneCount} mục tiêu hôm nay.`;
      document.getElementById("rem-banner-sub").textContent = "Dành 15 phút làm ngay để không đứt chuỗi ngày học!";
    } else {
      document.getElementById("rem-banner-title").textContent = `🎯 Mục tiêu hôm nay: ${tp.doneCount}/${tp.total} nhiệm vụ (${tp.pct}%)`;
      document.getElementById("rem-banner-sub").textContent = `Lịch nhắc hằng ngày lúc ${state.reminder.time}. Cố gắng hoàn thành trước giờ nghỉ nhé!`;
    }
  }

  function checkBrowserNotification() {
    if (!state.reminder.notif || !("Notification" in window)) return;
    if (Notification.permission !== "granted") return;
    const today = todayStr();
    if (state.reminder.lastNotifiedDate === today) return;
    const tp = getTodayProgress();
    if (tp.doneCount === tp.total) return;

    const now = new Date();
    const [hh, mm] = (state.reminder.time || "20:00").split(":").map(Number);
    if (now.getHours() > hh || (now.getHours() === hh && now.getMinutes() >= mm)) {
      new Notification("MechEng Studio — Đến giờ học tiếng Anh Cơ khí!", {
        body: `Hôm nay anh mới xong ${tp.doneCount}/${tp.total} mục tiêu. Mở app luyện 15 phút để giữ chuỗi nhé!`
      });
      state.reminder.lastNotifiedDate = today;
      saveState();
    }
  }

  function exportICS() {
    const [hh, mm] = (state.reminder.time || "20:00").split(":");
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    const dtStart = `${y}${m}${d}T${hh}${mm}00`;
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//MechEng Studio//Daily Study Reminder//VI",
      "BEGIN:VEVENT", `UID:mecheng-daily-${y}${m}${d}@local`, `DTSTAMP:${dtStart}`, `DTSTART:${dtStart}`,
      "DURATION:PT45M", "RRULE:FREQ=DAILY;COUNT=112",
      "SUMMARY:Học Tiếng Anh Chuyên Ngành Cơ Khí (MechEng Studio)",
      "DESCRIPTION:Lộ trình 112 ngày: Ôn SRS 1/3/7 ngày → Từ vựng → Lý thuyết → Nghe–Nói + Quiz → Tự kiểm tra.",
      "BEGIN:VALARM", "TRIGGER:-PT5M", "ACTION:DISPLAY", "DESCRIPTION:Đến giờ học Tiếng Anh Cơ Khí!",
      "END:VALARM", "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nhac-hoc-tieng-anh-co-khi.ics";
    a.click();
    URL.revokeObjectURL(url);
  }

  // ---------- Theme & Tabs ----------
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
  }

  const TAB_TITLES = {
    overview: "Tổng quan & Mục tiêu hôm nay",
    roadmap: "Lộ trình 112 ngày",
    "listen-speak": "Phòng luyện Nghe & Nói (Dictation + Shadowing)",
    "read-write": "Phòng luyện Đọc hiểu & Viết kỹ thuật",
    vocab: "Từ vựng (Flip + Gõ từ ForumFlash)",
    grammar: "Ngữ pháp & Rà soát giáo trình",
    quiz: "Luyện nhanh (Quiz)"
  };

  function switchTab(tab) {
    document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tab}`));
    document.getElementById("page-title").textContent = TAB_TITLES[tab] || "MechEng Studio";
    document.getElementById("sidebar").classList.remove("open");
    if (tab === "overview") renderOverview();
    if (tab === "roadmap") renderRoadmap();
    if (tab === "listen-speak") renderLS();
    if (tab === "read-write") renderRW();
    if (tab === "vocab") renderVocab();
  }

  // ---------- Global Stats ----------
  function renderGlobalStats() {
    const doneCount = Object.keys(state.doneDays).length;
    const pct = Math.round((doneCount / 112) * 100);
    const streak = getStreak();
    const vocabDone = Object.keys(state.vocabMastered).filter((id) => state.vocabMastered[id]).length;
    const lsCount = Object.keys(state.lsDone).length;
    const nextDay = getNextDay();
    const tp = getTodayProgress();
    const xp = state.xp || 0;

    document.getElementById("sb-rank").textContent = getRank(xp);
    document.getElementById("sb-xp").textContent = xp;
    document.getElementById("sb-done").textContent = doneCount;
    document.getElementById("sb-bar").style.width = `${pct}%`;
    document.getElementById("sb-streak").textContent = streak;
    document.getElementById("top-rem-time").textContent = state.reminder.time || "20:00";

    document.getElementById("kpi-days").textContent = doneCount;
    document.getElementById("kpi-percent").textContent = `${pct}% lộ trình`;
    document.getElementById("kpi-today-pct").textContent = `${tp.pct}%`;
    document.getElementById("kpi-today-sub").textContent = `${tp.doneCount}/${tp.total} nhiệm vụ ngày`;
    document.getElementById("kpi-ls").textContent = lsCount;
    document.getElementById("kpi-ls-total").textContent = `/${window.LS_LESSONS.length}`;
    document.getElementById("kpi-vocab").textContent = vocabDone;
    document.getElementById("kpi-vocab-total").textContent = `/${window.VOCAB.length}`;
    document.getElementById("kpi-quiz-sub").textContent =
      state.quizBestPct === null ? "Quiz cao nhất: —" : `Quiz cao nhất: ${state.quizBestPct}%`;

    const btnCont = document.getElementById("btn-continue");
    btnCont.textContent = doneCount === 112 ? "Xem lại Ngày 112 ✓" : `Tiếp tục học Ngày ${nextDay} →`;
    btnCont.onclick = () => openDay(nextDay);

    updateReminderBanner();
  }

  // ---------- Overview ----------
  function renderOverview() {
    renderGlobalStats();
    const nextNum = getNextDay();
    const dayObj = window.DAYS.find((d) => d.day === nextNum) || window.DAYS[0];
    const doneAll = Object.keys(state.doneDays).length === 112;
    const pdfInfo = getPdfLinkInfo(dayObj.pages);

    const card = document.getElementById("next-day-card");
    card.innerHTML = `
      <div>
        <div class="next-day-eyebrow">${doneAll ? "Xuất sắc! Đã hoàn thành" : `Ngày tiếp theo • Tuần ${dayObj.week} (${dayObj.weekday})`}</div>
        <div class="next-day-title">Ngày ${dayObj.day}: ${esc(dayObj.title)}</div>
        <div class="muted">${esc(dayObj.task)}</div>
      </div>
      <div class="next-day-chips">
        <span class="next-chip">${esc(dayObj.unit)}</span>
        <span class="next-chip">${esc(dayObj.pages)}</span>
        <span class="next-chip">${dayObj.day > 1 ? "🔒 Có bài ôn SRS 1/3/7 ngày" : "Vào học ngay"}</span>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
        <button class="next-day-btn" id="hero-open-day">${doneAll ? "Mở lại Ngày 112" : `Mở bài học Ngày ${dayObj.day} →`}</button>
        ${pdfInfo ? `<a class="next-chip" href="${pdfInfo.href}" target="_blank" rel="noopener" style="text-decoration:none;padding:9px 14px;font-weight:600;">📄 Mở PDF (tr. ${pdfInfo.bookPage})</a>` : ""}
      </div>
    `;
    document.getElementById("hero-open-day").onclick = () => openDay(dayObj.day);

    const tp = getTodayProgress();
    document.getElementById("today-date-badge").textContent = todayStr();
    const tList = document.getElementById("daily-target-list");
    tList.innerHTML = tp.items.map((it) => `
      <div class="target-item ${it.done ? "done" : ""}">
        <span>${it.done ? "✅" : "⬜"} ${esc(it.label)}</span>
        <button class="btn-outline" style="padding:5px 10px;font-size:12px;" data-target-tab="${it.tab}">${it.done ? "Xem lại" : "Làm ngay →"}</button>
      </div>
    `).join("");
    tList.querySelectorAll("[data-target-tab]").forEach((b) => { b.onclick = () => switchTab(b.dataset.targetTab); });

    const phasesEl = document.getElementById("phases-overview");
    phasesEl.innerHTML = window.PHASES.map((p) => {
      const total = p.end - p.start + 1;
      let done = 0;
      for (let i = p.start; i <= p.end; i++) if (state.doneDays[i]) done++;
      const pct = Math.round((done / total) * 100);
      return `
        <div class="phase-card" data-phase-jump="${p.id}">
          <div class="phase-num">Giai đoạn ${p.id}</div>
          <div class="phase-name">${esc(p.name)}</div>
          <div class="phase-range">${esc(p.range)}</div>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div class="phase-stat">${done}/${total} ngày (${pct}%)</div>
        </div>
      `;
    }).join("");
    phasesEl.querySelectorAll("[data-phase-jump]").forEach((el) => {
      el.onclick = () => {
        document.getElementById("filter-phase").value = el.dataset.phaseJump;
        switchTab("roadmap");
      };
    });

    const hm = document.getElementById("heatmap");
    hm.innerHTML = window.DAYS.map((d) => {
      const isDone = !!state.doneDays[d.day];
      const isNext = !doneAll && d.day === nextNum;
      return `<button class="hm-cell ${isDone ? "done" : ""} ${isNext ? "next" : ""}" data-hm-day="${d.day}" title="Ngày ${d.day}: ${esc(d.title)}">${d.day}</button>`;
    }).join("");
    hm.querySelectorAll("[data-hm-day]").forEach((b) => { b.onclick = () => openDay(Number(b.dataset.hmDay)); });
  }

  // ---------- Filters ----------
  function populateFilters() {
    const phaseSel = document.getElementById("filter-phase");
    window.PHASES.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = String(p.id);
      opt.textContent = `Giai đoạn ${p.id}: ${p.name}`;
      phaseSel.appendChild(opt);
    });

    const vUnits = [...new Set(window.VOCAB.map((v) => v.unit))];
    const vSel = document.getElementById("vocab-unit-filter");
    vUnits.forEach((u) => {
      const opt = document.createElement("option");
      opt.value = u;
      opt.textContent = `${u} (${window.VOCAB.filter((x) => x.unit === u).length} từ)`;
      vSel.appendChild(opt);
    });

    const lsUnits = [...new Set(window.LS_LESSONS.map((x) => x.unit))];
    const lsSel = document.getElementById("ls-unit-filter");
    lsSel.innerHTML = `<option value="all">Tất cả Unit (${window.LS_LESSONS.length} câu)</option>`;
    lsUnits.forEach((u) => {
      const opt = document.createElement("option");
      opt.value = u;
      opt.textContent = `${u} (${window.LS_LESSONS.filter((x) => x.unit === u).length} câu)`;
      lsSel.appendChild(opt);
    });

    const rwSel = document.getElementById("rw-select");
    window.RW_LABS.forEach((r, idx) => {
      const opt = document.createElement("option");
      opt.value = String(idx);
      opt.textContent = `${r.unit}: ${r.title}`;
      rwSel.appendChild(opt);
    });

    const qUnits = [...new Set(window.QUIZ_BANK.map((q) => q.unit))];
    const qSel = document.getElementById("quiz-unit-select");
    qUnits.forEach((u) => {
      const opt = document.createElement("option");
      opt.value = u;
      opt.textContent = `${u} (${window.QUIZ_BANK.filter((x) => x.unit === u).length} câu)`;
      qSel.appendChild(opt);
    });

    const geSel = document.getElementById("ge-topic-filter");
    if (geSel && window.GRAMMAR_EXERCISES) {
      const topics = [...new Set(window.GRAMMAR_EXERCISES.map((x) => x.topic))];
      topics.forEach((t) => {
        const opt = document.createElement("option");
        opt.value = t;
        opt.textContent = t;
        geSel.appendChild(opt);
      });
    }
  }

  // ---------- Roadmap ----------
  function renderRoadmap() {
    const q = document.getElementById("roadmap-search").value.trim().toLowerCase();
    const phase = document.getElementById("filter-phase").value;
    const status = document.getElementById("filter-status").value;

    const list = window.DAYS.filter((d) => {
      if (phase !== "all" && String(d.phase) !== phase) return false;
      const isDone = !!state.doneDays[d.day];
      if (status === "done" && !isDone) return false;
      if (status === "pending" && isDone) return false;
      if (q) {
        const hay = `ngay ${d.day} ngày ${d.day} ${d.unit} ${d.title} ${d.pages} ${d.task} ${d.vocab.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const container = document.getElementById("roadmap-list");
    if (!list.length) {
      container.innerHTML = `<div class="panel muted">Không tìm thấy ngày học phù hợp.</div>`;
      return;
    }

    const byWeek = {};
    list.forEach((d) => {
      if (!byWeek[d.week]) byWeek[d.week] = [];
      byWeek[d.week].push(d);
    });

    container.innerHTML = Object.keys(byWeek)
      .map(Number)
      .sort((a, b) => a - b)
      .map((w) => {
        const weekDays = byWeek[w];
        const allWeek = window.DAYS.filter((x) => x.week === w);
        const doneWeek = allWeek.filter((x) => state.doneDays[x.day]).length;
        return `
          <div class="week-group">
            <div class="week-head">
              <div class="week-title">${esc(window.WEEK_TITLES[w] || `Tuần ${w}`)}</div>
              <div class="week-sub">${doneWeek}/${allWeek.length} ngày xong</div>
            </div>
            <div class="days-grid">
              ${weekDays.map((d) => {
                const isDone = !!state.doneDays[d.day];
                const needGate = d.day > 1 && !state.reviewPassed[d.day] && !isDone;
                return `
                  <article class="day-card ${isDone ? "done" : ""}" data-open-day="${d.day}">
                    <div class="day-card-top">
                      <span class="day-num">NGÀY ${d.day} • ${d.weekday}</span>
                      <span class="badge ${isDone ? "badge-ok" : (needGate ? "badge-warn" : "badge-primary")}">
                        ${isDone ? "Đã xong ✓" : (needGate ? "🔒 Ôn SRS" : esc(d.unit))}
                      </span>
                    </div>
                    <h3 class="day-card-title">${esc(d.title)}</h3>
                    <div class="day-card-task">${esc(d.task)}</div>
                    <div class="day-card-foot">
                      <span>${esc(d.pages)}</span>
                      <span>${d.vocab.length ? `${d.vocab.length} từ` : "Ôn tập"}</span>
                    </div>
                  </article>
                `;
              }).join("")}
            </div>
          </div>
        `;
      }).join("");

    container.querySelectorAll("[data-open-day]").forEach((el) => {
      el.onclick = () => openDay(Number(el.dataset.openDay));
    });
  }

  // ---------- DAY DRAWER: MANDATORY GATE + 4-STEP FLOW ----------
  function openDay(dayNum) {
    const d = window.DAYS.find((x) => x.day === dayNum);
    if (!d) return;
    activeDay = d.day;

    document.getElementById("dr-eyebrow").textContent = `Ngày ${d.day} • Tuần ${d.week} (${d.weekday}) • ${d.unit} • ${d.pages}`;
    document.getElementById("dr-title").textContent = d.title;

    const isDone = !!state.doneDays[d.day];
    const needGate = d.day > 1 && !state.reviewPassed[d.day] && !isDone;

    if (needGate) {
      gateQueue = buildSRSReviewQueue(d.day);
      gateInitialTotal = gateQueue.length;
      if (gateQueue.length > 0) {
        renderGateView(d);
      } else {
        state.reviewPassed[d.day] = todayStr();
        saveState();
        renderDayStepsView(d);
      }
    } else {
      const sd = ensureStepState(d.day);
      activeStep = !sd.s1 ? 1 : !sd.s2 ? 2 : !sd.s3 ? 3 : 4;
      renderDayStepsView(d);
    }

    document.getElementById("dr-prev").disabled = d.day <= 1;
    document.getElementById("dr-next").disabled = d.day >= 112;
    document.getElementById("dr-prev").onclick = () => openDay(d.day - 1);
    document.getElementById("dr-next").onclick = () => openDay(d.day + 1);

    document.getElementById("day-drawer").classList.add("open");
    document.getElementById("day-drawer").setAttribute("aria-hidden", "false");
    document.getElementById("drawer-backdrop").classList.add("open");
  }

  function renderGateView(d) {
    const body = document.getElementById("dr-body");
    const toggleBtn = document.getElementById("dr-toggle-done");
    toggleBtn.disabled = true;
    toggleBtn.className = "btn-outline";
    toggleBtn.textContent = "🔒 Qua bài ôn SRS để mở khóa";

    if (gateQueue.length === 0) {
      state.reviewPassed[d.day] = todayStr();
      saveState();
      renderRoadmap();
      activeStep = 1;
      renderDayStepsView(d);
      return;
    }

    const item = gateQueue[0];
    const doneNum = Math.max(0, gateInitialTotal - gateQueue.length);
    const pct = Math.round((doneNum / Math.max(1, gateInitialTotal)) * 100);

    const reasonBadges = item.reasons.map((r) => {
      let cls = "srs-badge-1";
      if (r.startsWith("3")) cls = "srs-badge-3";
      else if (r.startsWith("7")) cls = "srs-badge-7";
      else if (r.startsWith("Hay sai")) cls = "srs-badge-err";
      return `<span class="badge ${cls}">${esc(r)}</span>`;
    }).join("");

    body.innerHTML = `
      <div class="gate-box">
        <div class="gate-header">
          <h3 class="gate-title">🔒 Bài ôn tập bắt buộc (SRS 1 / 3 / 7 ngày)</h3>
          <span class="badge badge-primary">Còn ${gateQueue.length} từ</span>
        </div>
        <div class="gate-progress"><div style="width:${pct}%"></div></div>
        <p class="muted" style="margin:0;">Hoàn thành đúng toàn bộ từ ôn tập cũ thì bài học <strong>Ngày ${d.day}</strong> mới mở khóa. <em>Sai 2 lần mới hiện đáp án và từ đó sẽ được hỏi lại!</em></p>
        <div class="gate-tags">${reasonBadges}</div>
        <div class="gate-prompt-vi">${esc(item.vi)}</div>
        <div class="gate-prompt-sub">(${esc(item.pos)}) ${item.ipa ? `• ${esc(item.ipa)}` : ""} ${item.requeued ? "• 🔁 Hỏi lại từ vừa sai" : ""}</div>
        <div style="text-align:center;">
          <button class="btn-speak" id="gate-speak" type="button" style="margin-top:4px;">🔊 Nghe phát âm gợi ý</button>
        </div>
        <div class="gate-input-row">
          <input type="text" id="gate-input" class="input" placeholder="Gõ chính xác từ tiếng Anh..." autocomplete="off" />
          <button class="btn-primary" id="gate-submit">Kiểm tra</button>
        </div>
        <div class="gate-feedback" id="gate-feedback"></div>
      </div>
    `;

    const inp = document.getElementById("gate-input");
    const fb = document.getElementById("gate-feedback");
    document.getElementById("gate-speak").onclick = () => speak(item.word, 0.85);

    function handleCheck() {
      const val = inp.value;
      if (!val.trim()) { fb.innerHTML = `<span class="muted">Hãy gõ từ tiếng Anh trước khi kiểm tra.</span>`; return; }

      if (isAnswerMatch(val, item.word)) {
        recordSRSResult(item.key, true, d.day);
        saveState();
        gateQueue.shift();
        fb.innerHTML = `<span class="word-ok">✓ Chính xác! ${esc(item.word)}</span>`;
        setTimeout(() => renderGateView(d), 420);
      } else {
        item.strikes += 1;
        recordSRSResult(item.key, false, d.day);
        saveState();
        if (item.strikes === 1) {
          fb.innerHTML = `<span class="word-bad">✗ Chưa đúng (lần 1/2).</span> Gợi ý chữ đầu: <code>${esc(makeHint(item.word))}</code> — thử gõ lại nhé!`;
          inp.select();
        } else {
          // Sai lần 2: mới hiện đáp án & đẩy lại cuối hàng đợi!
          const copy = { ...item, strikes: 0, requeued: true };
          gateQueue.shift();
          gateQueue.push(copy);
          fb.innerHTML = `
            <div style="background:var(--warning-soft);padding:10px 12px;border-radius:10px;">
              <strong>✗ Sai 2 lần — Đáp án đúng là: <code>${esc(item.word)}</code></strong><br/>
              <span class="muted">Ghi nhớ từ này nhé! Từ sẽ được <strong>hỏi lại ở cuối bài ôn</strong>.</span>
              <div style="margin-top:8px;"><button class="btn-outline" id="gate-next-after-reveal">Tiếp tục từ kế →</button></div>
            </div>
          `;
          document.getElementById("gate-submit").disabled = true;
          document.getElementById("gate-next-after-reveal").onclick = () => renderGateView(d);
        }
      }
    }

    document.getElementById("gate-submit").onclick = handleCheck;
    inp.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); handleCheck(); } };
    setTimeout(() => inp.focus(), 50);
  }

  function getLessonVocabList(d) {
    if (d.vocab && d.vocab.length > 0) return { words: d.vocab, isReviewFallback: false };
    const prev = findNearestVocabDayBefore(d.day);
    return prev ? { words: prev.vocab, isReviewFallback: true, fromDay: prev.day } : { words: [], isReviewFallback: false };
  }

  function getDayUnitLS(d) {
    const matches = window.LS_LESSONS.filter((x) => x.unit === d.unit);
    if (matches.length) return matches[(d.day - 1) % matches.length];
    return window.LS_LESSONS[(d.day - 1) % window.LS_LESSONS.length];
  }

  function getDayUnitQuiz(d) {
    const matches = window.QUIZ_BANK.filter((x) => x.unit === d.unit);
    if (matches.length) return matches[(d.day - 1) % matches.length];
    return window.QUIZ_BANK[(d.day - 1) % window.QUIZ_BANK.length];
  }

  function renderDayStepsView(d) {
    const sd = ensureStepState(d.day);
    const isDone = !!state.doneDays[d.day];
    const all4Done = sd.s1 && sd.s2 && sd.s3 && sd.s4;
    const toggleBtn = document.getElementById("dr-toggle-done");

    if (isDone) {
      toggleBtn.disabled = false;
      toggleBtn.className = "btn-outline";
      toggleBtn.textContent = "Bỏ đánh dấu hoàn thành";
    } else if (all4Done) {
      toggleBtn.disabled = false;
      toggleBtn.className = "btn-success";
      toggleBtn.textContent = "Đánh dấu hoàn thành (+30 XP) ✓";
    } else {
      toggleBtn.disabled = true;
      toggleBtn.className = "btn-outline";
      toggleBtn.textContent = "Hoàn thành đủ 4 bước để mở khóa";
    }
    toggleBtn.onclick = () => {
      if (state.doneDays[d.day]) {
        delete state.doneDays[d.day];
      } else {
        if (!all4Done) return;
        state.doneDays[d.day] = todayStr();
        addXP(30);
        // Ghi nhận firstDay cho SRS
        d.vocab.forEach((w) => {
          const k = normKey(w);
          if (!state.srs[k]) state.srs[k] = { wrongCount: 0, correctCount: 0, firstDay: d.day, lastDay: d.day };
        });
      }
      saveState();
      renderGlobalStats();
      renderRoadmap();
      renderOverview();
      renderDayStepsView(d);
    };

    const body = document.getElementById("dr-body");
    const stepperHtml = `
      <div class="stepper">
        <button class="step-tab ${activeStep === 1 ? "active" : ""} ${sd.s1 ? "done" : ""}" data-step="1">1. Từ vựng ${sd.s1 ? "✓" : ""}</button>
        <button class="step-tab ${activeStep === 2 ? "active" : ""} ${sd.s2 ? "done" : ""}" data-step="2" ${!sd.s1 && !isDone ? "disabled" : ""}>2. Lý thuyết ${sd.s2 ? "✓" : ""}</button>
        <button class="step-tab ${activeStep === 3 ? "active" : ""} ${sd.s3 ? "done" : ""}" data-step="3" ${!sd.s2 && !isDone ? "disabled" : ""}>3. Bài tập ${sd.s3 ? "✓" : ""}</button>
        <button class="step-tab ${activeStep === 4 ? "active" : ""} ${sd.s4 ? "done" : ""}" data-step="4" ${!sd.s3 && !isDone ? "disabled" : ""}>4. Tự kiểm ${sd.s4 ? "✓" : ""}</button>
      </div>
    `;

    let stepContent = "";
    const lv = getLessonVocabList(d);

    if (activeStep === 1) {
      if (!lv.words.length) {
        sd.s1 = true;
        saveState();
        stepContent = `<div class="inline-card"><p>Ngày này không có từ mới.</p><button class="btn-primary" id="step-next-btn">Sang Bước 2: Lý thuyết →</button></div>`;
      } else {
        const cardsHtml = lv.words.map((w) => {
          const card = lookupCard(w);
          const k = normKey(w);
          const seen = !!sd.seenVocab[k];
          return `
            <div class="mini-fc ${seen ? "seen" : ""}" data-mfc-key="${esc(k)}">
              <div class="mini-fc-main">
                <div><span class="mini-fc-word">${esc(card.word)}</span> <span class="mini-fc-ipa">${esc(card.ipa)}</span></div>
                <div class="mini-fc-vi">${esc(card.vi)}</div>
                ${card.ex ? `<div class="mini-fc-ex">"${esc(card.ex)}"</div>` : ""}
              </div>
              <div style="display:flex;flex-direction:column;gap:4px;">
                <button class="btn-outline" style="padding:5px 8px;font-size:12px;" data-mfc-speak="${esc(card.word)}">🔊</button>
                <button class="btn-outline" style="padding:5px 8px;font-size:12px;" data-mfc-seen="${esc(k)}">${seen ? "✓" : "Đã học"}</button>
              </div>
            </div>
          `;
        }).join("");
        const seenCount = lv.words.filter((w) => sd.seenVocab[normKey(w)]).length;
        const canNext = seenCount >= lv.words.length;
        stepContent = `
          <div class="dr-section">
            <h3>${lv.isReviewFallback ? `Ôn lại từ của Ngày ${lv.fromDay} (${seenCount}/${lv.words.length})` : `Từ vựng mới Ngày ${d.day} (${seenCount}/${lv.words.length})`}</h3>
            <div class="mini-fc-list">${cardsHtml}</div>
          </div>
          <button class="btn-primary" id="step-next-btn" ${canNext ? "" : "disabled"}>
            ${canNext ? "Hoàn thành Bước 1 → Sang Lý thuyết" : `Bấm "Đã học" đủ ${lv.words.length} từ để tiếp tục`}
          </button>
        `;
      }
    } else if (activeStep === 2) {
      const drPdf = getPdfLinkInfo(d.pages);
      stepContent = `
        <div class="inline-card">
          <div class="dr-section">
            <h3>Nhiệm vụ chính & Đọc hiểu (${esc(d.pages)})</h3>
            <div>${esc(d.task)}</div>
          </div>
          ${drPdf ? `<a class="btn-outline" href="${drPdf.href}" target="_blank" rel="noopener" style="text-decoration:none;">📄 Mở giáo trình PDF tại trang sách ${drPdf.bookPage} (PDF p.${drPdf.pdfPage}) ↗</a>` : ""}
          <div class="dr-section">
            <h3>Mục tiêu đầu ra hôm nay</h3>
            <div class="muted">🎯 ${esc(d.output)}</div>
          </div>
          <div class="dr-section">
            <h3>Ghi chú cá nhân</h3>
            <textarea class="notes-area" id="dr-notes" placeholder="Ghi lại điểm khó của Ngày ${d.day}...">${esc(state.notes[d.day] || "")}</textarea>
          </div>
          <button class="btn-primary" id="step-next-btn">Đã đọc xong lý thuyết → Sang Bước 3: Bài tập</button>
        </div>
      `;
    } else if (activeStep === 3) {
      const lsItem = getDayUnitLS(d);
      const qItem = getDayUnitQuiz(d);
      const canNext = sd.lsOk && sd.quizOk;
      stepContent = `
        <div class="inline-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong>🎧 Nghe – Chép chính tả (${esc(lsItem.unit)})</strong>
            <span class="badge ${sd.lsOk ? "badge-ok" : ""}">${sd.lsOk ? "Đạt ✓" : "Chưa xong"}</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn-outline" id="inl-ls-play">🔊 Nghe câu</button>
            <button class="btn-outline" id="inl-ls-slow">🐢 Chậm</button>
          </div>
          <input type="text" id="inl-ls-input" class="input" placeholder="Gõ lại câu anh nghe được..." />
          <button class="btn-primary" id="inl-ls-check" style="align-self:flex-start;">Kiểm tra chính tả (LCS)</button>
          <div id="inl-ls-res" class="dict-result"></div>
        </div>

        <div class="inline-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong>◉ Quiz nhanh (${esc(qItem.unit)})</strong>
            <span class="badge ${sd.quizOk ? "badge-ok" : ""}">${sd.quizOk ? "Đạt ✓" : "Chưa xong"}</span>
          </div>
          <div style="font-weight:700;font-size:14px;">${esc(qItem.q)}</div>
          <div class="quiz-options">
            ${qItem.opts.map((o, i) => `<button class="quiz-opt" data-inl-q="${i}">${String.fromCharCode(65 + i)}. ${esc(o)}</button>`).join("")}
          </div>
          <div id="inl-q-res" class="gate-feedback"></div>
        </div>

        <button class="btn-primary" id="step-next-btn" ${canNext ? "" : "disabled"}>
          ${canNext ? "Hoàn thành Bước 3 → Sang Tự kiểm tra" : "Hoàn thành cả câu Nghe & Quiz để tiếp tục"}
        </button>
      `;
    } else {
      const targetWord = lv.words.length ? lookupCard(lv.words[0]) : null;
      stepContent = `
        <div class="inline-card">
          <h3 style="margin:0;font-size:15px;">✅ Bước 4: Tự kiểm tra cuối bài Ngày ${d.day}</h3>
          ${targetWord ? `
            <p class="muted" style="margin:0;">Gõ lại 1 từ khóa chính vừa học để xác nhận trí nhớ:</p>
            <div><strong>${esc(targetWord.vi)}</strong> <span class="muted">(${esc(targetWord.pos)})</span></div>
            <div class="gate-input-row">
              <input type="text" id="s4-input" class="input" placeholder="Gõ từ tiếng Anh..." autocomplete="off" />
              <button class="btn-primary" id="s4-check">Xác nhận</button>
            </div>
            <div id="s4-res" class="gate-feedback"></div>
          ` : `
            <p class="muted" style="margin:0;">Hôm nay là ngày ôn tổng hợp — bấm xác nhận khi anh đã hoàn thành toàn bộ mục tiêu.</p>
            <button class="btn-primary" id="s4-confirm-rest">Xác nhận đã tự kiểm tra ✓</button>
          `}
        </div>
        ${all4Done ? `<div style="background:var(--success-soft);color:var(--success);padding:12px;border-radius:10px;font-weight:600;text-align:center;">🎉 Đã hoàn thành cả 4 bước! Bấm nút "Đánh dấu hoàn thành (+30 XP)" ở dưới cùng.</div>` : ""}
      `;
    }

    body.innerHTML = stepperHtml + stepContent;

    // Bind stepper clicks
    body.querySelectorAll("[data-step]").forEach((b) => {
      b.onclick = () => {
        activeStep = Number(b.dataset.step);
        renderDayStepsView(d);
      };
    });

    // Bind Step 1
    body.querySelectorAll("[data-mfc-speak]").forEach((b) => { b.onclick = () => speak(b.dataset.mfcSpeak); });
    body.querySelectorAll("[data-mfc-seen]").forEach((b) => {
      b.onclick = () => {
        const k = b.dataset.mfcSeen;
        sd.seenVocab[k] = true;
        const card = lookupCard(k);
        if (card && card.id && !card.id.startsWith("tmp_")) state.vocabMastered[card.id] = true;
        if (!state.srs[k]) state.srs[k] = { wrongCount: 0, correctCount: 0, firstDay: d.day, lastDay: d.day };
        const allSeen = lv.words.every((w) => sd.seenVocab[normKey(w)]);
        if (allSeen) sd.s1 = true;
        saveState();
        renderGlobalStats();
        renderDayStepsView(d);
      };
    });

    // Bind Step 2 notes
    const drNotes = document.getElementById("dr-notes");
    if (drNotes) drNotes.oninput = (e) => { state.notes[d.day] = e.target.value; saveState(); };

    // Bind Step 3 inline LS & Quiz
    const lsItem = getDayUnitLS(d);
    const qItem = getDayUnitQuiz(d);
    const inlPlay = document.getElementById("inl-ls-play");
    if (inlPlay) {
      inlPlay.onclick = () => speak(lsItem.en, 0.85);
      document.getElementById("inl-ls-slow").onclick = () => speak(lsItem.en, 0.65);
      document.getElementById("inl-ls-check").onclick = () => {
        const al = alignWords(normalizeWords(lsItem.en), normalizeWords(document.getElementById("inl-ls-input").value));
        const res = document.getElementById("inl-ls-res");
        if (al.pct >= 75) {
          sd.lsOk = true;
          if (!state.lsDone[lsItem.id]) { state.lsDone[lsItem.id] = todayStr(); addXP(15); }
          if (sd.lsOk && sd.quizOk) sd.s3 = true;
          saveState();
          renderGlobalStats();
          renderDayStepsView(d);
        } else {
          res.innerHTML = `<div><strong>Độ khớp: ${al.pct}% (${al.okCount}/${al.total})</strong> — cần ≥ 75% để qua!</div><div style="margin-top:4px;">${renderAlignmentHTML(al)}</div>`;
        }
      };
    }
    body.querySelectorAll("[data-inl-q]").forEach((btn) => {
      btn.onclick = () => {
        const pick = Number(btn.dataset.inlQ);
        const qr = document.getElementById("inl-q-res");
        if (pick === qItem.ans) {
          sd.quizOk = true;
          if (sd.lsOk && sd.quizOk) sd.s3 = true;
          saveState();
          renderDayStepsView(d);
        } else {
          qr.innerHTML = `<span class="word-bad">✗ Chưa đúng.</span> Thử chọn lại nhé!`;
        }
      };
    });

    // Bind Step 4
    const s4Check = document.getElementById("s4-check");
    if (s4Check) {
      const targetWord = lookupCard(lv.words[0]);
      s4Check.onclick = () => {
        const val = document.getElementById("s4-input").value;
        const r = document.getElementById("s4-res");
        if (isAnswerMatch(val, targetWord.word)) {
          sd.s4 = true;
          recordSRSResult(normKey(targetWord.word), true, d.day);
          saveState();
          renderDayStepsView(d);
        } else {
          recordSRSResult(normKey(targetWord.word), false, d.day);
          saveState();
          r.innerHTML = `<span class="word-bad">✗ Chưa đúng.</span> Gợi ý: <code>${esc(makeHint(targetWord.word))}</code>`;
        }
      };
    }
    const s4Rest = document.getElementById("s4-confirm-rest");
    if (s4Rest) {
      s4Rest.onclick = () => { sd.s4 = true; saveState(); renderDayStepsView(d); };
    }

    // Bind Next Step Button
    const nextBtn = document.getElementById("step-next-btn");
    if (nextBtn) {
      nextBtn.onclick = () => {
        if (activeStep === 1) { sd.s1 = true; activeStep = 2; }
        else if (activeStep === 2) { sd.s2 = true; activeStep = 3; }
        else if (activeStep === 3) { sd.s3 = true; activeStep = 4; }
        saveState();
        renderDayStepsView(d);
      };
    }
  }

  function closeDrawer() {
    document.getElementById("day-drawer").classList.remove("open");
    document.getElementById("day-drawer").setAttribute("aria-hidden", "true");
    document.getElementById("drawer-backdrop").classList.remove("open");
    activeDay = null;
  }

  // ---------- Listening & Speaking Studio (DP Alignment!) ----------
  function filterLS() {
    const unit = document.getElementById("ls-unit-filter").value;
    filteredLS = unit === "all" ? [...window.LS_LESSONS] : window.LS_LESSONS.filter((x) => x.unit === unit);
    if (lsIndex >= filteredLS.length) lsIndex = 0;
  }

  function renderLS() {
    filterLS();
    document.getElementById("ls-dictation-box").style.display = lsMode === "dictation" ? "block" : "none";
    document.getElementById("ls-shadowing-box").style.display = lsMode === "shadowing" ? "block" : "none";
    if (!filteredLS.length) return;
    const item = filteredLS[lsIndex];
    const done = !!state.lsDone[item.id];
    document.getElementById("ls-counter").textContent = `Câu ${lsIndex + 1} / ${filteredLS.length}`;
    document.getElementById("ls-unit-tag").textContent = item.unit;
    const badge = document.getElementById("ls-done-badge");
    badge.textContent = done ? "Đã luyện ✓" : "Chưa luyện";
    badge.className = `badge ${done ? "badge-ok" : ""}`;
    document.getElementById("dict-input").value = "";
    document.getElementById("dict-result").innerHTML = "";
    document.getElementById("shad-feedback").innerHTML = "";
    document.getElementById("shad-en").textContent = item.en;
    document.getElementById("shad-vi").textContent = `Nghĩa: ${item.vi}`;
    document.getElementById("shad-tip").textContent = `💡 Mẹo phát âm: ${item.tip}`;
  }

  function checkDictation() {
    const item = filteredLS[lsIndex];
    if (!item) return;
    const al = alignWords(normalizeWords(item.en), normalizeWords(document.getElementById("dict-input").value));
    if (al.pct >= 85 && !state.lsDone[item.id]) {
      state.lsDone[item.id] = todayStr();
      addXP(15);
      saveState();
      renderGlobalStats();
      document.getElementById("ls-done-badge").textContent = "Đã luyện ✓";
      document.getElementById("ls-done-badge").className = "badge badge-ok";
    }
    document.getElementById("dict-result").innerHTML = `
      <div><strong>Độ chính xác (căn chỉnh chuỗi DP): ${al.pct}% (${al.okCount}/${al.total} từ)</strong></div>
      <div style="margin-top:6px;">${renderAlignmentHTML(al)}</div>
      <div class="muted" style="margin-top:6px;">Nghĩa: ${esc(item.vi)}</div>
    `;
  }

  // ---------- Reading & Writing Studio ----------
  function renderRW() {
    const item = window.RW_LABS[rwIndex];
    if (!item) return;
    document.getElementById("rw-select").value = String(rwIndex);
    document.getElementById("rw-unit").textContent = item.unit;
    document.getElementById("rw-en").textContent = item.readingEn;
    document.getElementById("rw-vi").textContent = item.readingVi;
    document.getElementById("rw-vi-box").style.display = showRwVi ? "block" : "none";
    document.getElementById("rw-prompt").textContent = item.writingPrompt;
    document.getElementById("rw-hint").textContent = item.writingHint;
    document.getElementById("rw-input").value = state.rwDrafts[item.id] || "";
    document.getElementById("rw-model-box").style.display = "none";
    const isDone = !!state.rwDone[item.id];
    const st = document.getElementById("rw-status");
    st.textContent = isDone ? "Đã luyện ✓" : "Chưa hoàn thành";
    st.className = `badge ${isDone ? "badge-ok" : ""}`;
  }

  // ---------- Vocabulary & Flashcards ----------
  function filterVocabList() {
    const unit = document.getElementById("vocab-unit-filter").value;
    const q = document.getElementById("vocab-search").value.trim().toLowerCase();
    filteredVocab = window.VOCAB.filter((v) => {
      if (unit !== "all" && v.unit !== unit) return false;
      if (q) {
        const hay = `${v.word} ${v.vi} ${v.ex} ${v.unit}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    if (fcIndex >= filteredVocab.length) fcIndex = 0;
  }

  function renderVocab() {
    filterVocabList();
    document.getElementById("vocab-cards-view").style.display = vocabMode === "cards" ? "block" : "none";
    document.getElementById("vocab-typing-view").style.display = vocabMode === "typing" ? "block" : "none";
    document.getElementById("vocab-table-view").style.display = vocabMode === "table" ? "block" : "none";
    if (vocabMode === "cards") renderFlashcard();
    else if (vocabMode === "typing") renderVocabTyping();
    else renderVocabTable();
  }

  function renderFlashcard() {
    const fc = document.getElementById("flashcard");
    fc.classList.remove("flipped");
    if (!filteredVocab.length) {
      document.getElementById("fc-counter").textContent = "0 thẻ";
      document.getElementById("fc-word").textContent = "Không tìm thấy từ";
      return;
    }
    const v = filteredVocab[fcIndex];
    const mastered = !!state.vocabMastered[v.id];
    document.getElementById("fc-counter").textContent = `Thẻ ${fcIndex + 1} / ${filteredVocab.length}`;
    document.getElementById("fc-unit").textContent = v.unit;
    const st = document.getElementById("fc-status");
    st.textContent = mastered ? "Đã thuộc ✓" : "Chưa thuộc";
    st.className = `badge ${mastered ? "badge-ok" : ""}`;
    document.getElementById("fc-word").textContent = v.word;
    document.getElementById("fc-ipa").textContent = v.ipa;
    document.getElementById("fc-pos").textContent = v.pos;
    document.getElementById("fc-meaning").textContent = v.vi;
    document.getElementById("fc-example").textContent = v.ex ? `"${v.ex}"` : "";
    document.getElementById("fc-note").textContent = v.note ? `Lưu ý: ${v.note}` : "";
  }

  function renderVocabTyping() {
    if (!filteredVocab.length) return;
    const v = filteredVocab[fcIndex];
    document.getElementById("vt-counter").textContent = `Từ ${fcIndex + 1} / ${filteredVocab.length}`;
    document.getElementById("vt-unit").textContent = v.unit;
    document.getElementById("vt-meaning").textContent = v.vi;
    document.getElementById("vt-pos-ipa").textContent = `(${v.pos}) ${v.ipa}`;
    document.getElementById("vt-input").value = "";
    document.getElementById("vt-result").innerHTML = "";
  }

  function renderVocabTable() {
    const body = document.getElementById("vocab-table-body");
    body.innerHTML = filteredVocab.map((v) => {
      const m = !!state.vocabMastered[v.id];
      return `
        <tr>
          <td><strong>${esc(v.word)}</strong> <button class="speak-mini" data-speak-v="${esc(v.word)}">🔊</button><br/><span class="muted">${esc(v.pos)}</span></td>
          <td><code>${esc(v.ipa)}</code></td>
          <td>${esc(v.vi)}</td>
          <td>${esc(v.ex || "")}${v.note ? `<div style="color:var(--warning);font-size:12px;margin-top:3px;">⚠ ${esc(v.note)}</div>` : ""}</td>
          <td><span class="tag">${esc(v.unit)}</span></td>
          <td><button class="badge ${m ? "badge-ok" : ""}" style="border:none;cursor:pointer;" data-toggle-v="${v.id}">${m ? "Đã thuộc ✓" : "Đánh dấu"}</button></td>
        </tr>
      `;
    }).join("");
    body.querySelectorAll("[data-speak-v]").forEach((b) => { b.onclick = () => speak(b.dataset.speakV); });
    body.querySelectorAll("[data-toggle-v]").forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.toggleV;
        state.vocabMastered[id] = !state.vocabMastered[id];
        if (!state.vocabMastered[id]) delete state.vocabMastered[id];
        else addXP(10);
        saveState();
        renderGlobalStats();
        renderVocabTable();
      };
    });
  }

  // ---------- Grammar & Audit ----------
  function renderGrammarAndAudit() {
    document.getElementById("grammar-grid").innerHTML = window.GRAMMAR_CARDS.map((g) => `
      <div class="grammar-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <h3>${esc(g.title)}</h3>
          <span class="tag">${esc(g.unit)}</span>
        </div>
        <div class="grammar-formula">${esc(g.formula).replace(/\n/g, "<br/>")}</div>
        <div class="grammar-ex"><strong>Ví dụ:</strong> <em>${esc(g.ex)}</em></div>
        <div class="grammar-tip">💡 ${esc(g.tip)}</div>
      </div>
    `).join("");

    document.getElementById("audit-fixes").innerHTML = window.AUDIT_FIXES.map((f) => `
      <div class="audit-item"><strong>${esc(f.title)}</strong><span>${esc(f.desc)}</span></div>
    `).join("");

    document.getElementById("errata-body").innerHTML = window.ERRATA.map((e) => `
      <tr><td><strong>${esc(e.loc)}</strong></td><td><code>${esc(e.wrong)}</code></td><td>${esc(e.right)}</td></tr>
    `).join("");

    renderGrammarExercises();
  }

  function renderGrammarExercises() {
    const listEl = document.getElementById("grammar-exercises-list");
    const badgeEl = document.getElementById("ge-progress-badge");
    const filterEl = document.getElementById("ge-topic-filter");
    if (!listEl || !window.GRAMMAR_EXERCISES) return;

    const totalAll = window.GRAMMAR_EXERCISES.length;
    const doneAll = window.GRAMMAR_EXERCISES.filter((x) => state.grammarDone[x.id]).length;
    if (badgeEl) badgeEl.textContent = `${doneAll}/${totalAll} đã đúng`;

    const topic = filterEl ? filterEl.value : "all";
    const items = topic === "all"
      ? window.GRAMMAR_EXERCISES
      : window.GRAMMAR_EXERCISES.filter((x) => x.topic === topic);

    listEl.innerHTML = items.map((ex, idx) => {
      const done = !!state.grammarDone[ex.id];
      const sess = geSession[ex.id] || { status: done ? "correct" : null, pick: null, input: done ? (ex.answer || "") : "", wrongCount: 0 };
      const isShown = sess.status === "correct" || sess.status === "shown";
      const isWrong = sess.status === "wrong";

      const controlHtml = ex.type === "mcq"
        ? `<div class="ge-opts">${ex.opts.map((o, i) => {
            let cls = "";
            if (isShown && i === ex.ans) cls = "correct";
            else if (isWrong && i === sess.pick) cls = "wrong";
            return `<button class="ge-opt ${cls}" data-ge-id="${ex.id}" data-ge-opt="${i}" ${isShown ? "disabled" : ""}>${String.fromCharCode(65 + i)}. ${esc(o)}</button>`;
          }).join("")}</div>`
        : `<div class="gate-input-row">
            <input type="text" class="input" id="ge-inp-${ex.id}" placeholder="Gõ đáp án..." value="${esc(isShown ? ex.answer : (sess.input || ""))}" ${isShown ? "disabled" : ""} />
            <button class="btn-primary" data-ge-check="${ex.id}" ${isShown ? "disabled" : ""}>Kiểm tra</button>
          </div>`;

      let fbHtml = "";
      if (sess.status === "correct") {
        fbHtml = `<div style="background:var(--success-soft);padding:9px 11px;border-radius:8px;border:1px solid rgba(5,150,105,0.28);"><strong>✓ Chính xác!</strong> ${esc(ex.exp)}</div>`;
      } else if (sess.status === "shown") {
        fbHtml = `<div style="background:var(--primary-soft);padding:9px 11px;border-radius:8px;border:1px solid rgba(37,99,235,0.25);"><strong>📖 Đáp án & Giải thích chi tiết:</strong><br/>${esc(ex.exp)}</div>`;
      } else if (sess.status === "wrong") {
        const hintPart = ex.type === "type" ? ` Gợi ý: <code>${esc(ex.hint || makeHint(ex.answer))}</code>.` : "";
        fbHtml = `<div style="background:var(--danger-soft);padding:8px 10px;border-radius:8px;"><span style="color:var(--danger);font-weight:700;">✗ Chưa đúng (lần ${sess.wrongCount}).</span>${hintPart} Anh thử lại hoặc bấm <strong>Xem đáp án</strong> để đọc giải thích chi tiết!</div>`;
      }

      const actionsHtml = `
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:2px;">
          <button class="btn-outline" style="padding:5px 10px;font-size:12px;" data-ge-replay="${ex.id}">↺ Làm lại</button>
          ${!isShown ? `<button class="btn-outline" style="padding:5px 10px;font-size:12px;" data-ge-reveal="${ex.id}">📖 Xem đáp án & giải thích</button>` : ""}
        </div>`;

      return `
        <div class="ge-card ${done ? "done" : ""}" id="ge-card-${ex.id}">
          <div class="ge-meta">
            <span class="tag">${esc(ex.topic)}</span>
            <span class="badge ${done ? "badge-ok" : "badge-primary"}">${done ? "Đã đúng ✓" : esc(ex.unit)}</span>
          </div>
          <div class="ge-q">${idx + 1}. ${esc(ex.q)}</div>
          ${controlHtml}
          <div class="ge-fb" id="ge-fb-${ex.id}">${fbHtml}</div>
          ${actionsHtml}
        </div>
      `;
    }).join("");

    // Bind MCQ
    listEl.querySelectorAll("[data-ge-opt]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.geId;
        const pick = Number(btn.dataset.geOpt);
        const ex = window.GRAMMAR_EXERCISES.find((x) => x.id === id);
        if (!ex) return;
        const prev = geSession[id] || { wrongCount: 0 };
        if (pick === ex.ans) {
          geSession[id] = { status: "correct", pick, input: "", wrongCount: prev.wrongCount || 0 };
          if (!state.grammarDone[id]) { state.grammarDone[id] = true; addXP(5); saveState(); renderGlobalStats(); }
        } else {
          geSession[id] = { status: "wrong", pick, input: "", wrongCount: (prev.wrongCount || 0) + 1 };
        }
        renderGrammarExercises();
      };
    });

    // Bind Type-in
    listEl.querySelectorAll("[data-ge-check]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.geCheck;
        const ex = window.GRAMMAR_EXERCISES.find((x) => x.id === id);
        if (!ex) return;
        const inp = document.getElementById(`ge-inp-${id}`);
        const val = inp ? inp.value : "";
        const prev = geSession[id] || { wrongCount: 0 };
        if (isAnswerMatch(val, ex.answer)) {
          geSession[id] = { status: "correct", pick: null, input: val, wrongCount: prev.wrongCount || 0 };
          if (!state.grammarDone[id]) { state.grammarDone[id] = true; addXP(5); saveState(); renderGlobalStats(); }
        } else {
          geSession[id] = { status: "wrong", pick: null, input: val, wrongCount: (prev.wrongCount || 0) + 1 };
        }
        renderGrammarExercises();
      };
    });

    // Bind Replay (per card — works whether right or wrong!)
    listEl.querySelectorAll("[data-ge-replay]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.geReplay;
        geSession[id] = { status: null, pick: null, input: "", wrongCount: 0 };
        renderGrammarExercises();
      };
    });

    // Bind Reveal answer + detailed explanation
    listEl.querySelectorAll("[data-ge-reveal]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.geReveal;
        const prev = geSession[id] || { wrongCount: 0 };
        geSession[id] = { status: "shown", pick: null, input: "", wrongCount: prev.wrongCount || 0 };
        renderGrammarExercises();
      };
    });
  }

  // ---------- Quiz ----------
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startQuiz() {
    const unit = document.getElementById("quiz-unit-select").value;
    quizQuestions = unit === "all"
      ? shuffle(window.QUIZ_BANK).slice(0, 10)
      : shuffle(window.QUIZ_BANK.filter((q) => q.unit === unit));
    quizIndex = 0; quizScore = 0; quizAnswered = false;
    renderQuiz();
  }

  function renderQuiz() {
    const box = document.getElementById("quiz-body");
    if (!quizQuestions.length) { box.innerHTML = `<div class="muted">Không có câu hỏi.</div>`; return; }
    if (quizIndex >= quizQuestions.length) {
      const pct = Math.round((quizScore / quizQuestions.length) * 100);
      state.quizAttempts += 1;
      if (state.quizBestPct === null || pct > state.quizBestPct) state.quizBestPct = pct;
      addXP(quizScore * 5);
      saveState();
      renderGlobalStats();
      box.innerHTML = `
        <div class="quiz-score-box">
          <div class="muted">Hoàn thành bài luyện tập</div>
          <div class="quiz-score-big">${quizScore}/${quizQuestions.length} (${pct}%)</div>
          <div class="muted" style="margin-bottom:18px;">+${quizScore * 5} XP • ${pct >= 80 ? "Tuyệt vời!" : "Cố lên nhé! Xem lại từ vựng rồi thử lại."}</div>
          <button class="btn-primary" id="quiz-retry">Làm lại bộ câu hỏi</button>
        </div>`;
      document.getElementById("quiz-retry").onclick = startQuiz;
      return;
    }
    const q = quizQuestions[quizIndex];
    box.innerHTML = `
      <div class="quiz-q-meta">Câu ${quizIndex + 1} / ${quizQuestions.length} • <span class="tag">${esc(q.unit)}</span> • Điểm: <strong>${quizScore}</strong></div>
      <div class="quiz-q-text">${esc(q.q)}</div>
      <div class="quiz-options">${q.opts.map((o, i) => `<button class="quiz-opt" data-opt="${i}">${String.fromCharCode(65 + i)}. ${esc(o)}</button>`).join("")}</div>
      <div id="quiz-feedback"></div>
      <div class="quiz-nav">
        <span class="muted">Trích từ giáo trình</span>
        <button class="btn-primary" id="quiz-next" style="display:none;">${quizIndex === quizQuestions.length - 1 ? "Xem kết quả →" : "Câu tiếp theo →"}</button>
      </div>`;
    box.querySelectorAll("[data-opt]").forEach((btn) => {
      btn.onclick = () => {
        if (quizAnswered) return;
        quizAnswered = true;
        const pick = Number(btn.dataset.opt);
        const correct = pick === q.ans;
        if (correct) quizScore++;
        box.querySelectorAll("[data-opt]").forEach((b) => {
          b.disabled = true;
          const idx = Number(b.dataset.opt);
          if (idx === q.ans) b.classList.add("correct");
          else if (idx === pick) b.classList.add("wrong");
        });
        document.getElementById("quiz-feedback").innerHTML = `<div class="quiz-explain"><strong>${correct ? "✓ Chính xác!" : "✗ Chưa đúng."}</strong> ${esc(q.exp)}</div>`;
        const nextBtn = document.getElementById("quiz-next");
        nextBtn.style.display = "inline-flex";
        nextBtn.onclick = () => { quizIndex++; quizAnswered = false; renderQuiz(); };
      };
    });
  }

  // ---------- Modals ----------
  function openBackup() { document.getElementById("backup-msg").textContent = ""; document.getElementById("backup-modal").classList.add("open"); }
  function closeBackup() { document.getElementById("backup-modal").classList.remove("open"); }
  function openReminderModal() {
    document.getElementById("rem-time-input").value = state.reminder.time || "20:00";
    document.getElementById("rem-notif-toggle").checked = !!state.reminder.notif;
    document.getElementById("rem-target-ls").value = String(state.reminder.targetLs || 3);
    document.getElementById("rem-msg").textContent = "";
    document.getElementById("reminder-modal").classList.add("open");
  }
  function closeReminderModal() { document.getElementById("reminder-modal").classList.remove("open"); }

  // ---------- Init Events ----------
  function init() {
    applyTheme();
    populateFilters();
    renderGrammarAndAudit();
    renderOverview();
    renderRoadmap();
    renderLS();
    renderRW();
    renderVocab();
    startQuiz();

    document.querySelectorAll(".nav-item").forEach((b) => { b.onclick = () => switchTab(b.dataset.tab); });
    document.getElementById("mobile-menu-btn").onclick = () => document.getElementById("sidebar").classList.toggle("open");
    document.getElementById("btn-theme").onclick = () => { state.theme = state.theme === "light" ? "dark" : "light"; applyTheme(); saveState(); };

    document.getElementById("btn-reminder").onclick = openReminderModal;
    document.getElementById("btn-open-rem-modal").onclick = openReminderModal;
    document.getElementById("rem-modal-close").onclick = closeReminderModal;
    document.getElementById("reminder-modal").onclick = (e) => { if (e.target.id === "reminder-modal") closeReminderModal(); };
    document.getElementById("rem-go-btn").onclick = () => openDay(getNextDay());
    document.getElementById("rem-dismiss-btn").onclick = () => { state.reminder.dismissedDate = todayStr(); saveState(); updateReminderBanner(); };
    document.getElementById("btn-save-rem").onclick = async () => {
      state.reminder.time = document.getElementById("rem-time-input").value || "20:00";
      state.reminder.targetLs = Number(document.getElementById("rem-target-ls").value || 3);
      const wantNotif = document.getElementById("rem-notif-toggle").checked;
      if (wantNotif && "Notification" in window && Notification.permission !== "granted") {
        const res = await Notification.requestPermission();
        state.reminder.notif = res === "granted";
        document.getElementById("rem-notif-toggle").checked = state.reminder.notif;
      } else { state.reminder.notif = wantNotif; }
      saveState(); renderOverview();
      document.getElementById("rem-msg").textContent = "Đã lưu cài đặt nhắc học hằng ngày!";
    };
    document.getElementById("btn-export-ics").onclick = () => { exportICS(); document.getElementById("rem-msg").textContent = "Đã tải file lịch .ics!"; };
    checkBrowserNotification();
    setInterval(checkBrowserNotification, 60000);

    document.getElementById("dr-close").onclick = closeDrawer;
    document.getElementById("drawer-backdrop").onclick = closeDrawer;
    document.getElementById("roadmap-search").oninput = renderRoadmap;
    document.getElementById("filter-phase").onchange = renderRoadmap;
    document.getElementById("filter-status").onchange = renderRoadmap;

    document.getElementById("ls-unit-filter").onchange = () => { lsIndex = 0; renderLS(); };
    document.querySelectorAll("[data-ls-mode]").forEach((b) => {
      b.onclick = () => {
        lsMode = b.dataset.lsMode;
        document.querySelectorAll("[data-ls-mode]").forEach((x) => x.classList.toggle("active", x === b));
        renderLS();
      };
    });
    document.getElementById("ls-play").onclick = () => { if (filteredLS[lsIndex]) speak(filteredLS[lsIndex].en, Number(document.getElementById("ls-speed").value || 0.85)); };
    document.getElementById("ls-play-slow").onclick = () => { if (filteredLS[lsIndex]) speak(filteredLS[lsIndex].en, 0.65); };
    document.getElementById("ls-prev").onclick = () => { if (!filteredLS.length) return; lsIndex = (lsIndex - 1 + filteredLS.length) % filteredLS.length; renderLS(); };
    document.getElementById("ls-next").onclick = () => { if (!filteredLS.length) return; lsIndex = (lsIndex + 1) % filteredLS.length; renderLS(); };
    document.getElementById("dict-check").onclick = checkDictation;
    document.getElementById("dict-hint").onclick = () => {
      const item = filteredLS[lsIndex]; if (!item) return;
      document.getElementById("dict-result").innerHTML = `<div class="muted">Gợi ý: <code>${esc(item.en.split(" ").map((w) => w[0] + "_".repeat(Math.max(0, w.length - 1))).join(" "))}</code></div>`;
    };
    document.getElementById("dict-reveal").onclick = () => {
      const item = filteredLS[lsIndex]; if (!item) return;
      document.getElementById("dict-result").innerHTML = `<div><strong>Đáp án:</strong> ${esc(item.en)}</div><div class="muted">Nghĩa: ${esc(item.vi)}</div>`;
    };

    document.getElementById("shad-rec").onclick = async () => {
      const btn = document.getElementById("shad-rec");
      if (mediaRecorder && mediaRecorder.state === "recording") { mediaRecorder.stop(); btn.textContent = "🎙 Ghi âm giọng mình"; return; }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        recChunks = []; mediaRecorder = new MediaRecorder(stream);
        mediaRecorder.ondataavailable = (e) => recChunks.push(e.data);
        mediaRecorder.onstop = () => {
          const blob = new Blob(recChunks, { type: "audio/webm" });
          if (lastAudioUrl) URL.revokeObjectURL(lastAudioUrl);
          lastAudioUrl = URL.createObjectURL(blob);
          document.getElementById("shad-play-rec").disabled = false;
          stream.getTracks().forEach((t) => t.stop());
        };
        mediaRecorder.start(); btn.textContent = "⏹ Dừng ghi âm";
      } catch {
        document.getElementById("shad-feedback").innerHTML = `<div class="muted">Trình duyệt chưa được cấp quyền Micro.</div>`;
      }
    };
    document.getElementById("shad-play-rec").onclick = () => { if (lastAudioUrl) new Audio(lastAudioUrl).play(); };
    document.getElementById("shad-speech-check").onclick = () => {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      const fb = document.getElementById("shad-feedback");
      if (!SR) { fb.innerHTML = `<div class="muted">Trình duyệt không hỗ trợ Speech Recognition (hãy dùng Chrome/Edge).</div>`; return; }
      const item = filteredLS[lsIndex]; const rec = new SR(); rec.lang = "en-US";
      fb.innerHTML = `<div class="muted">🎙 Đang nghe... Anh đọc to câu tiếng Anh trên!</div>`;
      rec.onresult = (ev) => {
        const spoken = ev.results[0][0].transcript;
        const al = alignWords(normalizeWords(item.en), normalizeWords(spoken));
        fb.innerHTML = `<div><strong>Máy nghe được:</strong> "${esc(spoken)}"</div><div><strong>Độ khớp: ${al.pct}%</strong></div>`;
      };
      rec.onerror = () => { fb.innerHTML = `<div class="muted">Không nhận được giọng nói, thử lại nhé.</div>`; };
      rec.start();
    };
    document.getElementById("shad-mark-done").onclick = () => {
      const item = filteredLS[lsIndex]; if (!item) return;
      if (!state.lsDone[item.id]) { state.lsDone[item.id] = todayStr(); addXP(15); saveState(); renderGlobalStats(); }
      lsIndex = (lsIndex + 1) % filteredLS.length; renderLS();
    };

    document.getElementById("rw-select").onchange = (e) => { rwIndex = Number(e.target.value); renderRW(); };
    document.getElementById("rw-speak").onclick = () => { if (window.RW_LABS[rwIndex]) speak(window.RW_LABS[rwIndex].readingEn, 0.88); };
    document.getElementById("rw-toggle-vi").onclick = () => { showRwVi = !showRwVi; document.getElementById("rw-vi-box").style.display = showRwVi ? "block" : "none"; };
    document.getElementById("rw-input").oninput = (e) => { if (window.RW_LABS[rwIndex]) { state.rwDrafts[window.RW_LABS[rwIndex].id] = e.target.value; saveState(); } };
    document.getElementById("rw-check").onclick = () => {
      const item = window.RW_LABS[rwIndex]; if (!item) return;
      const box = document.getElementById("rw-model-box"); box.style.display = "block";
      box.innerHTML = `<div><strong>Đáp án mẫu:</strong> ${esc(item.writingModel)}</div><div class="muted" style="margin-top:6px;">💡 ${esc(item.writingNote)}</div>`;
    };
    document.getElementById("rw-done-btn").onclick = () => {
      const item = window.RW_LABS[rwIndex]; if (!item) return;
      if (!state.rwDone[item.id]) { state.rwDone[item.id] = todayStr(); addXP(20); saveState(); renderGlobalStats(); }
      renderRW();
    };

    document.getElementById("vocab-unit-filter").onchange = () => { fcIndex = 0; renderVocab(); };
    document.getElementById("vocab-search").oninput = () => { fcIndex = 0; renderVocab(); };
    document.querySelectorAll("[data-vocab-mode]").forEach((b) => {
      b.onclick = () => {
        vocabMode = b.dataset.vocabMode;
        document.querySelectorAll("[data-vocab-mode]").forEach((x) => x.classList.toggle("active", x === b));
        renderVocab();
      };
    });
    const fc = document.getElementById("flashcard");
    fc.onclick = (e) => { if (!e.target.closest("#fc-speak")) fc.classList.toggle("flipped"); };
    fc.onkeydown = (e) => { if (e.code === "Space" || e.code === "Enter") { e.preventDefault(); fc.classList.toggle("flipped"); } };
    document.getElementById("fc-speak").onclick = (e) => { e.stopPropagation(); if (filteredVocab[fcIndex]) speak(filteredVocab[fcIndex].word); };
    document.getElementById("fc-prev").onclick = () => { if (!filteredVocab.length) return; fcIndex = (fcIndex - 1 + filteredVocab.length) % filteredVocab.length; renderFlashcard(); };
    document.getElementById("fc-next").onclick = () => { if (!filteredVocab.length) return; fcIndex = (fcIndex + 1) % filteredVocab.length; renderFlashcard(); };
    document.getElementById("fc-learning").onclick = () => { if (!filteredVocab.length) return; delete state.vocabMastered[filteredVocab[fcIndex].id]; saveState(); renderGlobalStats(); fcIndex = (fcIndex + 1) % filteredVocab.length; renderFlashcard(); };
    document.getElementById("fc-mastered").onclick = () => { if (!filteredVocab.length) return; if (!state.vocabMastered[filteredVocab[fcIndex].id]) addXP(10); state.vocabMastered[filteredVocab[fcIndex].id] = true; saveState(); renderGlobalStats(); fcIndex = (fcIndex + 1) % filteredVocab.length; renderFlashcard(); };

    document.getElementById("vt-speak").onclick = () => { if (filteredVocab[fcIndex]) speak(filteredVocab[fcIndex].word); };
    document.getElementById("vt-check").onclick = () => {
      const v = filteredVocab[fcIndex]; if (!v) return;
      const ok = isAnswerMatch(document.getElementById("vt-input").value, v.word);
      const res = document.getElementById("vt-result");
      if (ok) {
        if (!state.vocabMastered[v.id]) addXP(15);
        state.vocabMastered[v.id] = true;
        recordSRSResult(normKey(v.word), true, getNextDay());
        saveState(); renderGlobalStats();
        res.innerHTML = `<span class="word-ok">✓ Chính xác! ${esc(v.word)} (${esc(v.ipa)})</span>`;
      } else {
        recordSRSResult(normKey(v.word), false, getNextDay());
        saveState();
        res.innerHTML = `<span class="word-bad">✗ Chưa đúng.</span> Gợi ý: <code>${esc(makeHint(v.word))}</code>`;
      }
    };
    document.getElementById("vt-hint").onclick = () => {
      const v = filteredVocab[fcIndex]; if (!v) return;
      document.getElementById("vt-result").innerHTML = `<span class="muted">Gợi ý: <code>${esc(makeHint(v.word))}</code></span>`;
    };
    document.getElementById("vt-next").onclick = () => { if (!filteredVocab.length) return; fcIndex = (fcIndex + 1) % filteredVocab.length; renderVocabTyping(); };

    document.getElementById("quiz-unit-select").onchange = startQuiz;
    document.getElementById("btn-start-quiz").onclick = startQuiz;
    const geTopicFilter = document.getElementById("ge-topic-filter");
    if (geTopicFilter) geTopicFilter.onchange = renderGrammarExercises;
    const geReplayAll = document.getElementById("ge-replay-all");
    if (geReplayAll) {
      geReplayAll.onclick = () => {
        const topic = geTopicFilter ? geTopicFilter.value : "all";
        const items = topic === "all"
          ? (window.GRAMMAR_EXERCISES || [])
          : (window.GRAMMAR_EXERCISES || []).filter((x) => x.topic === topic);
        items.forEach((x) => {
          geSession[x.id] = { status: null, pick: null, input: "", wrongCount: 0 };
        });
        renderGrammarExercises();
      };
    }

    document.getElementById("btn-backup").onclick = openBackup;
    document.getElementById("modal-close").onclick = closeBackup;
    document.getElementById("backup-modal").onclick = (e) => { if (e.target.id === "backup-modal") closeBackup(); };
    document.getElementById("btn-export").onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = `mecheng-4skills-${todayStr()}.json`; a.click();
      URL.revokeObjectURL(url);
      document.getElementById("backup-msg").textContent = "Đã xuất file sao lưu thành công!";
    };
    document.getElementById("input-import").onchange = (e) => {
      const file = e.target.files[0]; if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result);
          state = { ...structuredCloneSafe(defaultState), ...data };
          saveState(); applyTheme(); renderOverview(); renderRoadmap(); renderLS(); renderRW(); renderVocab();
          document.getElementById("backup-msg").textContent = "Khôi phục tiến độ thành công!";
        } catch { document.getElementById("backup-msg").textContent = "File JSON không hợp lệ."; }
      };
      reader.readAsText(file);
    };
    document.getElementById("btn-reset").onclick = () => {
      if (!confirm("Anh chắc chắn muốn xóa toàn bộ tiến độ học tập?")) return;
      state = { ...structuredCloneSafe(defaultState), theme: state.theme };
      saveState(); renderOverview(); renderRoadmap(); renderLS(); renderRW(); renderVocab();
      document.getElementById("backup-msg").textContent = "Đã xóa toàn bộ tiến độ.";
    };
  }

  document.addEventListener("DOMContentLoaded", init);
})();
