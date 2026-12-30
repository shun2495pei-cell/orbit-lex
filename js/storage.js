/* ==========================================================================
   ORBIT LEX — Persistent Storage, Progress Metrics & Custom Deck Manager
   ========================================================================== */
window.ORBIT_LEX = window.ORBIT_LEX || {};

window.ORBIT_LEX.Storage = (function () {
  const STORAGE_KEY = "orbit_lex_progress_v1";

  const RANKS = [
    { level: 1, minXp: 0, title: "Orbital Cadet", titleJa: "軌道候補生" },
    { level: 2, minXp: 250, title: "Lab Apprentice", titleJa: "材料研究室メンバー" },
    { level: 3, minXp: 700, title: "Alloy Analyst", titleJa: "合金アナリスト" },
    { level: 4, minXp: 1500, title: "Telemetry Specialist", titleJa: "テレメトリ技術者" },
    { level: 5, minXp: 2700, title: "Materials Engineer", titleJa: "材料エンジニア" },
    { level: 6, minXp: 4500, title: "Propulsion Lead", titleJa: "推進システム主任" },
    { level: 7, minXp: 7000, title: "Mission Director", titleJa: "ミッションディレクター" },
    { level: 8, minXp: 10500, title: "Orbital Architect", titleJa: "宇宙構造アーキテクト" }
  ];

  function getTodayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function createDefaultState() {
    return {
      version: 1,
      xp: 0,
      streak: 0,
      lastPlayDate: null,
      dailyDate: getTodayStr(),
      dailyCount: 0,
      dailyGoal: 25,
      bestCombo: 0,
      srs: {},
      customWords: [],
      modeStats: {
        sprint: { correct: 0, total: 0, avgMs: null },
        synonym: { correct: 0, total: 0 },
        sentence: { correct: 0, total: 0 },
        part5: { correct: 0, total: 0 },
        materials: { correct: 0, total: 0 },
        conversation: { correct: 0, total: 0 }
      },
      reactionHistory: [], // last 20 session averages [{ date, avgMs, mode }]
      settings: {
        sfxEnabled: true,
        autoSpeak: true,
        speechRate: 1.0,
        defaultTimerSec: 5
      },
      livePrefs: {
        sceneId: "cafe",
        level: "gentle",
        feedbackStyle: "flow",
        speed: 0.9,
        durationMin: 10,
        flowMode: "story",
        enableTwist: true,
        topics: []
      }
    };
  }

  let customSeq = 0;

  function isPlainObject(v) {
    return !!v && typeof v === "object" && !Array.isArray(v);
  }

  function sanitizeCustomWord(item, idx) {
    if (!isPlainObject(item)) return null;
    const en = String(item.en || "").trim();
    const ja = String(item.ja || "").trim();
    if (!en || !ja) return null;
    const track = ["core", "academic", "toeic", "materials"].indexOf(item.track) !== -1 ? item.track : "materials";
    return {
      id: typeof item.id === "string" && item.id.trim() ? item.id.trim() : ("u_imp_" + Date.now() + "_" + idx),
      en: en,
      ja: ja,
      pos: String(item.pos || "custom").trim(),
      track: track,
      level: typeof item.level === "number" && isFinite(item.level) ? item.level : 2,
      ipa: String(item.ipa || "").trim(),
      synonyms: Array.isArray(item.synonyms) ? item.synonyms.map(String).filter(Boolean) : [],
      morphology: String(item.morphology || "マイ単語帳から追加").trim(),
      collocations: Array.isArray(item.collocations) ? item.collocations.map(String).filter(Boolean) : [],
      exampleEn: String(item.exampleEn || "").trim(),
      exampleJa: String(item.exampleJa || "").trim(),
      nuance: String(item.nuance || "授業・論文・Gemini Liveから登録したカスタム単語").trim(),
      isCustom: true
    };
  }

  function sanitizeState(parsed) {
    const base = createDefaultState();
    if (!isPlainObject(parsed)) return base;

    const st = Object.assign(base, {
      version: 1,
      xp: (typeof parsed.xp === "number" && isFinite(parsed.xp) && parsed.xp >= 0) ? Math.floor(parsed.xp) : 0,
      streak: (typeof parsed.streak === "number" && isFinite(parsed.streak) && parsed.streak >= 0) ? Math.floor(parsed.streak) : 0,
      lastPlayDate: (typeof parsed.lastPlayDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(parsed.lastPlayDate)) ? parsed.lastPlayDate : null,
      dailyDate: (typeof parsed.dailyDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(parsed.dailyDate)) ? parsed.dailyDate : getTodayStr(),
      dailyCount: (typeof parsed.dailyCount === "number" && isFinite(parsed.dailyCount) && parsed.dailyCount >= 0) ? Math.floor(parsed.dailyCount) : 0,
      dailyGoal: (typeof parsed.dailyGoal === "number" && isFinite(parsed.dailyGoal) && parsed.dailyGoal >= 1) ? Math.floor(parsed.dailyGoal) : 25,
      bestCombo: (typeof parsed.bestCombo === "number" && isFinite(parsed.bestCombo) && parsed.bestCombo >= 0) ? Math.floor(parsed.bestCombo) : 0
    });

    const rawStats = isPlainObject(parsed.modeStats) ? parsed.modeStats : {};
    ["sprint", "synonym", "sentence", "part5", "materials", "conversation"].forEach(function (k) {
      const src = isPlainObject(rawStats[k]) ? rawStats[k] : {};
      st.modeStats[k] = Object.assign({}, base.modeStats[k], {
        correct: (typeof src.correct === "number" && isFinite(src.correct) && src.correct >= 0) ? Math.floor(src.correct) : 0,
        total: (typeof src.total === "number" && isFinite(src.total) && src.total >= 0) ? Math.floor(src.total) : 0
      });
      if (k === "sprint") {
        st.modeStats[k].avgMs = (typeof src.avgMs === "number" && isFinite(src.avgMs) && src.avgMs > 0) ? Math.round(src.avgMs) : null;
      }
    });

    const rawSettings = isPlainObject(parsed.settings) ? parsed.settings : {};
    st.settings = {
      sfxEnabled: typeof rawSettings.sfxEnabled === "boolean" ? rawSettings.sfxEnabled : base.settings.sfxEnabled,
      autoSpeak: typeof rawSettings.autoSpeak === "boolean" ? rawSettings.autoSpeak : base.settings.autoSpeak,
      speechRate: (typeof rawSettings.speechRate === "number" && isFinite(rawSettings.speechRate) && rawSettings.speechRate >= 0.5 && rawSettings.speechRate <= 2) ? rawSettings.speechRate : base.settings.speechRate,
      defaultTimerSec: (typeof rawSettings.defaultTimerSec === "number" && isFinite(rawSettings.defaultTimerSec) && rawSettings.defaultTimerSec >= 0) ? rawSettings.defaultTimerSec : base.settings.defaultTimerSec
    };

    const rawLive = isPlainObject(parsed.livePrefs) ? parsed.livePrefs : {};
    st.livePrefs = {
      sceneId: typeof rawLive.sceneId === "string" && rawLive.sceneId ? rawLive.sceneId : base.livePrefs.sceneId,
      level: ["gentle", "standard", "realistic"].indexOf(rawLive.level) !== -1 ? rawLive.level : base.livePrefs.level,
      feedbackStyle: ["flow", "gentle_recast"].indexOf(rawLive.feedbackStyle) !== -1 ? rawLive.feedbackStyle : base.livePrefs.feedbackStyle,
      speed: (typeof rawLive.speed === "number" && isFinite(rawLive.speed) && rawLive.speed >= 0.6 && rawLive.speed <= 1.3) ? rawLive.speed : base.livePrefs.speed,
      durationMin: [5, 10, 15].indexOf(Number(rawLive.durationMin)) !== -1 ? Number(rawLive.durationMin) : base.livePrefs.durationMin,
      flowMode: ["story", "freetalk", "chain"].indexOf(rawLive.flowMode) !== -1 ? rawLive.flowMode : base.livePrefs.flowMode,
      enableTwist: typeof rawLive.enableTwist === "boolean" ? rawLive.enableTwist : base.livePrefs.enableTwist,
      topics: Array.isArray(rawLive.topics) ? rawLive.topics.map(String).filter(Boolean).slice(0, 3) : []
    };

    st.srs = isPlainObject(parsed.srs) ? parsed.srs : {};
    st.customWords = Array.isArray(parsed.customWords)
      ? parsed.customWords.map(sanitizeCustomWord).filter(Boolean)
      : [];
    st.reactionHistory = Array.isArray(parsed.reactionHistory) ? parsed.reactionHistory.slice(-20) : [];

    syncDaily(st);
    return st;
  }

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      return sanitizeState(JSON.parse(raw));
    } catch (e) {
      return createDefaultState();
    }
  }

  function syncDaily(st) {
    const today = getTodayStr();
    if (st.dailyDate !== today) {
      st.dailyDate = today;
      st.dailyCount = 0;
    }
    if (st.lastPlayDate) {
      const prev = new Date(st.lastPlayDate + "T00:00:00");
      const curr = new Date(today + "T00:00:00");
      const diffDays = Math.round((curr - prev) / (24 * 60 * 60 * 1000));
      if (diffDays > 1) {
        st.streak = 0;
      }
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore storage quota issues silently
    }
  }

  function getState() {
    syncDaily(state);
    return state;
  }

  function getAllWords() {
    const builtIn = window.ORBIT_LEX.VOCAB || [];
    return builtIn.concat(state.customWords || []);
  }

  function updateStreak() {
    const today = getTodayStr();
    if (state.lastPlayDate === today) return;

    if (state.lastPlayDate) {
      const prev = new Date(state.lastPlayDate + "T00:00:00");
      const curr = new Date(today + "T00:00:00");
      const diffDays = Math.round((curr - prev) / (24 * 60 * 60 * 1000));
      state.streak = diffDays === 1 ? state.streak + 1 : 1;
    } else {
      state.streak = 1;
    }
    state.lastPlayDate = today;
  }

  function addActivity(opts) {
    syncDaily(state);
    updateStreak();
    if (opts.countDaily !== false) {
      state.dailyCount += 1;
    }
    if (opts.xp) state.xp += opts.xp;
    if (opts.combo && opts.combo > state.bestCombo) {
      state.bestCombo = opts.combo;
    }

    if (opts.mode && state.modeStats[opts.mode]) {
      const ms = state.modeStats[opts.mode];
      ms.total += 1;
      if (opts.isCorrect) ms.correct += 1;
      if (opts.mode === "sprint" && opts.isCorrect && opts.reactionMs) {
        ms.avgMs = ms.avgMs == null
          ? Math.round(opts.reactionMs)
          : Math.round(ms.avgMs * 0.8 + opts.reactionMs * 0.2);
      }
    }

    if (opts.track === "materials" || opts.track === "academic") {
      state.modeStats.materials.total += 1;
      if (opts.isCorrect) state.modeStats.materials.correct += 1;
    }
    save();
  }

  function recordWordAttempt(wordId, isCorrect, reactionMs, isTyping, track, xp, combo) {
    const res = window.ORBIT_LEX.SRS.recordResult(state.srs[wordId], isCorrect, reactionMs, isTyping);
    state.srs[wordId] = res.card;
    addActivity({
      mode: "sprint",
      track: track,
      isCorrect: isCorrect,
      reactionMs: reactionMs,
      xp: xp,
      combo: combo
    });
    return res;
  }

  function recordSessionReaction(avgMs, mode) {
    if (!avgMs || avgMs <= 0) return;
    state.reactionHistory.push({
      date: getTodayStr(),
      avgMs: Math.round(avgMs),
      mode: mode || "sprint"
    });
    if (state.reactionHistory.length > 20) {
      state.reactionHistory = state.reactionHistory.slice(-20);
    }
    save();
  }

  function getRank() {
    let current = RANKS[0];
    let next = RANKS[1] || null;
    for (let i = 0; i < RANKS.length; i++) {
      if (state.xp >= RANKS[i].minXp) {
        current = RANKS[i];
        next = RANKS[i + 1] || null;
      }
    }
    const progressPct = next
      ? Math.min(100, Math.round(((state.xp - current.minXp) / (next.minXp - current.minXp)) * 100))
      : 100;
    return { current: current, next: next, progressPct: progressPct };
  }

  /**
   * Returns 5-axis skill scores (0 - 100) for the radar chart:
   * 1. 基礎語彙 (Vocabulary Mastery)
   * 2. 瞬発力   (Recall Speed)
   * 3. 言い換え (Synonyms & Paraphrase)
   * 4. 文章構築 (Sentence Building)
   * 5. 専門・TOEIC (Materials & TOEIC Mastery)
   */
  function getSkillRadar() {
    const words = getAllWords();
    let masteredPoints = 0;
    let totalSpeedMs = 0;
    let speedSamples = 0;

    for (let i = 0; i < words.length; i++) {
      const c = state.srs[words[i].id];
      const tier = window.ORBIT_LEX.SRS.getTier(c);
      if (tier === "reflex") masteredPoints += 1.0;
      else if (tier === "slow") masteredPoints += 0.65;
      else if (tier === "learning") masteredPoints += 0.3;

      if (c && c.avgReactionMs) {
        totalSpeedMs += c.avgReactionMs;
        speedSamples += 1;
      }
    }

    const vocabScore = Math.min(100, Math.round((masteredPoints / Math.max(1, words.length * 0.45)) * 100));

    let reflexScore = 15;
    if (speedSamples > 0) {
      const avg = totalSpeedMs / speedSamples;
      // 1200ms -> 100, 5000ms -> 20
      reflexScore = Math.max(15, Math.min(100, Math.round(100 - ((avg - 1200) / 3800) * 80)));
    }

    function modeScore(stat) {
      if (!stat || !stat.total) return 15;
      const acc = stat.correct / stat.total;
      const volumeFactor = Math.min(1, stat.total / 15);
      return Math.max(15, Math.min(100, Math.round(15 + acc * 85 * (0.45 + 0.55 * volumeFactor))));
    }

    const synScore = modeScore(state.modeStats.synonym);
    const sentScore = modeScore(state.modeStats.sentence);

    const p5 = state.modeStats.part5;
    const mat = state.modeStats.materials;
    const combinedTech = {
      correct: (p5 ? p5.correct : 0) + (mat ? mat.correct : 0),
      total: (p5 ? p5.total : 0) + (mat ? mat.total : 0)
    };
    const techScore = modeScore(combinedTech);

    return {
      labels: ["語彙定着", "瞬発力", "類義語力", "文章構築", "専門・TOEIC"],
      values: [
        Math.max(15, vocabScore),
        reflexScore,
        synScore,
        sentScore,
        techScore
      ],
      avgReactionMs: speedSamples > 0 ? Math.round(totalSpeedMs / speedSamples) : null
    };
  }

  function addCustomWord(entry) {
    const cleanEn = (entry.en || "").trim();
    const cleanJa = (entry.ja || "").trim();
    if (!cleanEn || !cleanJa) return null;

    customSeq += 1;
    const item = {
      id: "u_" + Date.now() + "_" + customSeq + "_" + Math.floor(Math.random() * 10000),
      en: cleanEn,
      ja: cleanJa,
      pos: (entry.pos || "custom").trim(),
      track: entry.track || "materials",
      level: 2,
      ipa: (entry.ipa || "").trim(),
      synonyms: entry.synonyms
        ? entry.synonyms.split(/[,/、]+/).map(function (s) { return s.trim(); }).filter(Boolean)
        : [],
      morphology: (entry.morphology || "マイ単語帳から追加").trim(),
      collocations: [],
      exampleEn: (entry.exampleEn || "").trim(),
      exampleJa: (entry.exampleJa || "").trim(),
      nuance: (entry.nuance || "授業・論文・Gemini Liveから登録したカスタム単語").trim(),
      isCustom: true
    };
    state.customWords.push(item);
    save();
    return item;
  }

  function deleteCustomWord(id) {
    state.customWords = state.customWords.filter(function (w) { return w.id !== id; });
    delete state.srs[id];
    save();
  }

  function updateSettings(partial) {
    state.settings = Object.assign({}, state.settings, partial);
    if (window.ORBIT_LEX.Audio) {
      window.ORBIT_LEX.Audio.setConfig(state.settings);
    }
    save();
  }

  function updateLivePrefs(partial) {
    state.livePrefs = Object.assign({}, state.livePrefs || createDefaultState().livePrefs, partial);
    save();
  }

  function exportJSON() {
    return JSON.stringify(state, null, 2);
  }

  function importJSON(jsonStr) {
    const parsed = JSON.parse(jsonStr);
    if (!isPlainObject(parsed) || typeof parsed.xp !== "number" || !isFinite(parsed.xp) || parsed.xp < 0) {
      throw new Error("バックアップデータの形式が正しくありません。");
    }
    state = sanitizeState(parsed);
    if (window.ORBIT_LEX.Audio) {
      window.ORBIT_LEX.Audio.setConfig(state.settings);
    }
    save();
    return state;
  }

  function resetProgress() {
    const customKeep = state.customWords || [];
    const settingsKeep = Object.assign({}, state.settings);
    const livePrefsKeep = Object.assign({}, state.livePrefs);
    state = createDefaultState();
    state.customWords = customKeep;
    state.settings = settingsKeep;
    state.livePrefs = livePrefsKeep;
    if (window.ORBIT_LEX.Audio) {
      window.ORBIT_LEX.Audio.setConfig(state.settings);
    }
    save();
  }

  return {
    getState: getState,
    getAllWords: getAllWords,
    addActivity: addActivity,
    recordWordAttempt: recordWordAttempt,
    recordSessionReaction: recordSessionReaction,
    getRank: getRank,
    getSkillRadar: getSkillRadar,
    addCustomWord: addCustomWord,
    deleteCustomWord: deleteCustomWord,
    updateSettings: updateSettings,
    updateLivePrefs: updateLivePrefs,
    exportJSON: exportJSON,
    importJSON: importJSON,
    resetProgress: resetProgress
  };
})();
