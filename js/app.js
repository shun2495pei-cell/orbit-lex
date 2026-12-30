/* ==========================================================================
   ORBIT LEX — Main Interactive Game Controller
   Views:
     - dashboard : Mission Control, Gemini Live 2-Min Warmup, 5-Axis Radar
     - sprint    : Mode 1 — 瞬発力スプリント (Reaction-Time SRS + Typing/Choice)
     - synonym   : Mode 2 — 類義語・言い換えアリーナ (Context Fit + Speed Match)
     - sentence  : Mode 3 — 瞬間チャンク・文章ビルダー (Puzzle + Collocation + Writing)
     - part5     : Mode 4 — TOEIC Part 5 スピード演習 (10s Target Blitz)
     - lexicon   : 単語図鑑 & マイ単語追加 (Search, SRS Tiers, Custom Importer)
   ========================================================================== */
(function () {
  const { SRS, Audio, Storage } = window.ORBIT_LEX;
  const appRoot = document.getElementById("appRoot");

  const TRACK_LABELS = {
    all: "全トラック",
    review: "要復習 (SRS)",
    core: "基礎コア",
    academic: "論文・学術",
    toeic: "TOEIC実戦",
    materials: "材料・宇宙"
  };

  let currentView = "dashboard";
  let activeKeyHandler = null;
  let activeTimerId = null;
  let activeSpeakTimeoutId = null;
  let pendingAppReload = false;

  // Persistent UI preferences for session setups
  const sprintConfig = {
    track: "all",
    direction: "ja2en", // ja2en (best for Gemini Live & writing), en2ja, mix
    inputMode: "choice", // choice, typing
    timerSec: 5,
    count: 10
  };

  const synonymConfig = {
    subMode: "context", // context, match
    track: "all"
  };

  const sentenceConfig = {
    subMode: "puzzle", // puzzle, collocation, writing
    track: "all"
  };

  const lexiconFilter = {
    query: "",
    track: "all",
    tier: "all",
    tab: "browse" // browse, add
  };

  const savedLive = (Storage.getState && Storage.getState().livePrefs) || {};
  const liveConfig = {
    sceneId: savedLive.sceneId || "cafe",
    level: savedLive.level || "gentle",               // gentle, standard, realistic
    feedbackStyle: savedLive.feedbackStyle || "flow", // flow, gentle_recast
    speed: savedLive.speed || 0.9,                    // 0.8, 0.9, 1.0
    durationMin: savedLive.durationMin || 10,         // 5, 10, 15
    flowMode: savedLive.flowMode || "story",          // story, freetalk, chain
    enableTwist: savedLive.enableTwist !== false,     // true/false
    topics: Array.isArray(savedLive.topics) ? savedLive.topics.slice(0, 3) : [],
    twistIndexByScene: {},
    hidePartnerText: false,
    cheatTab: "expand"                                // expand, rescue
  };

  function saveLivePrefs() {
    if (Storage.updateLivePrefs) {
      Storage.updateLivePrefs({
        sceneId: liveConfig.sceneId,
        level: liveConfig.level,
        feedbackStyle: liveConfig.feedbackStyle,
        speed: liveConfig.speed,
        durationMin: liveConfig.durationMin,
        flowMode: liveConfig.flowMode,
        enableTwist: liveConfig.enableTwist,
        topics: liveConfig.topics.slice(0, 3)
      });
    }
  }

  function getActiveTwist(scene) {
    const twists = scene && scene.storyArc && Array.isArray(scene.storyArc.twists) ? scene.storyArc.twists : [];
    if (!twists.length) return null;
    const idx = (liveConfig.twistIndexByScene[scene.id] || 0) % twists.length;
    return twists[idx];
  }

  function cycleSceneTwist(scene) {
    const twists = scene && scene.storyArc && Array.isArray(scene.storyArc.twists) ? scene.storyArc.twists : [];
    if (!twists.length) return null;
    const nextIdx = ((liveConfig.twistIndexByScene[scene.id] || 0) + 1) % twists.length;
    liveConfig.twistIndexByScene[scene.id] = nextIdx;
    return twists[nextIdx];
  }

  function getLinkedScene(scene) {
    const scenes = window.ORBIT_LEX.CONVERSATION_SCENES || [];
    const nextId = scene && scene.storyArc && scene.storyArc.nextSceneId;
    return scenes.find(function (s) { return s.id === nextId; }) || scenes[0];
  }

  /* -------------------- Utilities -------------------- */
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(el._tid);
    el._tid = setTimeout(function () {
      el.classList.add("hidden");
    }, 2600);
  }

  function isModalOpen() {
    const m = document.getElementById("settingsModal");
    return !!m && !m.classList.contains("hidden");
  }

  function clearRuntimeHooks() {
    if (activeKeyHandler) {
      window.removeEventListener("keydown", activeKeyHandler);
      activeKeyHandler = null;
    }
    if (activeTimerId) {
      clearInterval(activeTimerId);
      activeTimerId = null;
    }
    if (activeSpeakTimeoutId) {
      clearTimeout(activeSpeakTimeoutId);
      activeSpeakTimeoutId = null;
    }
    Audio.stopSpeech();
  }

  function setKeyHandler(fn) {
    if (activeKeyHandler) window.removeEventListener("keydown", activeKeyHandler);
    activeKeyHandler = function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing || isModalOpen()) return;
      const tag = e.target && e.target.tagName;
      if ((e.key === "Enter" || e.code === "Space") && (tag === "BUTTON" || tag === "A" || tag === "SELECT")) {
        return;
      }
      fn(e);
    };
    window.addEventListener("keydown", activeKeyHandler);
  }

  function bindActivate(el, fn) {
    if (!el) return;
    el.addEventListener("click", fn);
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.code === "Space") {
        e.preventDefault();
        fn(e);
      }
    });
  }

  function matchesAnswerHeadword(nuanceWord, answer) {
    const base = String(nuanceWord || "").toLowerCase().trim().split(/\s+/)[0];
    const ans = String(answer || "").toLowerCase().trim();
    if (!base || !ans) return false;
    if (base === ans) return true;
    if (ans === base + "s" || ans === base + "es" || ans === base + "d" || ans === base + "ed") return true;
    if (base.slice(-1) === "y" && ans === base.slice(0, -1) + "ied") return true;
    return false;
  }

  function orderedSimilarity(a, b) {
    if (!a.length || !b.length) return 0;
    const dp = new Array(b.length + 1).fill(0);
    for (let i = 1; i <= a.length; i++) {
      let prev = 0;
      for (let j = 1; j <= b.length; j++) {
        const tmp = dp[j];
        if (a[i - 1] === b[j - 1]) {
          dp[j] = prev + 1;
        } else if (dp[j - 1] > dp[j]) {
          dp[j] = dp[j - 1];
        }
        prev = tmp;
      }
    }
    return (2 * dp[b.length]) / (a.length + b.length);
  }

  function buildEverydayLivePrompt(scene, cfg, focusTurns) {
    const scenes = window.ORBIT_LEX.CONVERSATION_SCENES || [];
    const sc = scene || scenes[0];
    const level = (cfg && cfg.level) || "gentle";
    const feedback = (cfg && cfg.feedbackStyle) || "flow";
    const durationMin = Number((cfg && cfg.durationMin) || 10);
    const flowMode = (cfg && cfg.flowMode) || "story";
    const enableTwist = cfg ? cfg.enableTwist !== false : true;
    const selectedTopicIds = (cfg && Array.isArray(cfg.topics)) ? cfg.topics : [];
    const allTopics = window.ORBIT_LEX.LIVE_TOPICS || [];
    const chosenTopics = allTopics.filter(function (t) { return selectedTopicIds.indexOf(t.id) !== -1; });
    const phrases = (focusTurns && focusTurns.length ? focusTurns : (sc ? sc.turns : [])).slice(0, 6);

    const exchangeTarget = durationMin >= 15
      ? "about 15 minutes (around 28-35 back-and-forth turns)"
      : (durationMin <= 5
        ? "about 5 minutes (around 10-14 back-and-forth turns)"
        : "about 10 minutes (around 20-25 back-and-forth turns)");

    const phaseTiming = durationMin >= 15
      ? { p1: "first 2-3 minutes (~5 turns)", p2: "next 5-6 minutes (~10-12 turns)", p3: "final 6-7 minutes (~12-15 turns)" }
      : (durationMin <= 5
        ? { p1: "first 1-2 minutes (~3-4 turns)", p2: "next 2 minutes (~4-5 turns)", p3: "final 1-2 minutes (~3-4 turns)" }
        : { p1: "first 2 minutes (~4-5 turns)", p2: "next 3-4 minutes (~7-8 turns)", p3: "final 4 minutes (~8-12 turns)" });

    const levelRules = level === "gentle"
      ? "Use simple, everyday English (around CEFR A2 / junior-high level). Speak slowly and clearly. Keep EVERY reply short (1-2 short sentences max). Avoid difficult vocabulary, slang, or long explanations."
      : (level === "realistic"
        ? "Use natural everyday spoken English at a comfortable real-world pace. Keep replies concise (2-3 sentences) so I get plenty of speaking time, and ask lively follow-up questions."
        : "Use clear, natural everyday English (around CEFR B1). Speak at a relaxed pace and keep each reply concise (1-2 short sentences) so I do most of the talking.");

    const feedbackRules = feedback === "gentle_recast"
      ? "After I reply, respond naturally in character first. If my English can sound more natural, add just ONE tiny, warm tip like 'Tip: You can also say ...' — never lecture or interrupt the fun. When I say 'wrap up' or 'let's finish', give a quick encouraging summary of 3 takeaways."
      : "Keep the conversation flowing naturally like real life without interrupting to correct my grammar. Only give a tiny hint if I get completely stuck or ask for help. Do NOT stop early for feedback — wait until I say 'wrap up' or 'let's finish' (or after we truly reach the full " + durationMin + "-minute target), then give me 3 short encouraging takeaways: (1) one thing I did well, and (2) two useful everyday phrases I can use next time.";

    const twist = enableTwist ? getActiveTwist(sc) : null;
    const nextScene = getLinkedScene(sc);
    const arc = (sc && sc.storyArc) || {};

    const topicText = chosenTopics.length
      ? "Topics I'd love to weave into the second half: " + chosenTopics.map(function (t) { return t.promptEn; }).join("; ") + "."
      : "In the second half, freely mix in fun everyday topics like local/Japanese food, travel memories, weekend hobbies, cultural differences, or simple 'which do you prefer?' questions.";

    let structureBlock = "";
    if (flowMode === "chain") {
      structureBlock =
        "Session flow (" + exchangeTarget + " — 2-Scene Continuous Adventure):\n" +
        "- Act 1 (" + phaseTiming.p1 + "): Start in Scene 1 (" + (sc ? sc.situationEn : "everyday scene") + ") so I can warm up smoothly.\n" +
        (twist ? "- Mini-Twist during Act 1/2: " + twist.promptEn + "\n" : "") +
        "- Act 2 (" + phaseTiming.p2 + "): Do NOT end the conversation when the first task finishes! " + (arc.chainBridgeEn || "Smoothly move the story to a second nearby location.") +
        " (Scene 2 theme: " + (nextScene ? nextScene.situationEn : "casual local hangout") + ").\n" +
        "- Act 3 (" + phaseTiming.p3 + "): Expand from the second scene into relaxed personal chat. " + topicText;
    } else if (flowMode === "freetalk") {
      structureBlock =
        "Session flow (" + exchangeTarget + " — Warmup Icebreaker -> Free Talk):\n" +
        "- Phase 1 (" + phaseTiming.p1 + "): Use the opening scene (" + (sc ? sc.situationEn : "everyday scene") + ") ONLY as a short 2-minute icebreaker to get me talking comfortably.\n" +
        "- Phase 2 (" + phaseTiming.p2 + "): Quickly branch off-script into lively everyday free talk! " + (twist ? ("Spark the shift with this hook: " + twist.promptEn + " ") : "") + "Encourage me to share opinions, reasons, and simple stories.\n" +
        "- Phase 3 (" + phaseTiming.p3 + "): Keep introducing fresh, easy-to-answer follow-up topics so it never feels repetitive. " + topicText;
    } else {
      structureBlock =
        "Session flow (" + exchangeTarget + " — 3-Act Dynamic Story):\n" +
        "- Act 1 (" + phaseTiming.p1 + " — Warmup Launchpad): Start naturally in the scene (" + (sc ? sc.situationEn : "everyday scene") + ") so I can get an easy win.\n" +
        "- Act 2 (" + phaseTiming.p2 + " — Unexpected Twist & Off-Script Chat): Do NOT just finish the transaction and say goodbye! " +
        (twist ? twist.promptEn : "Introduce a fun small surprise or question that takes us beyond the basic script so I have to improvise in simple English.") + "\n" +
        "- Act 3 (" + phaseTiming.p3 + " — Natural Expansion): " + (arc.expansionEn || "Transition smoothly into a warm, open-ended everyday conversation.") + " " + topicText;
    }

    const phraseLines = phrases.map(function (t, i) {
      return (i + 1) + ". \"" + t.answerEn + "\" (" + t.keyChunk + ")";
    }).join("\n");

    return (
      "Let's have a fun, dynamic " + durationMin + "-minute everyday English voice conversation!\n" +
      "Starting role: " + (sc ? sc.partnerRole : "friendly everyday conversation partner") + "\n" +
      "Starting scene: " + (sc ? sc.situationEn : "Everyday casual conversation abroad") + "\n\n" +
      structureBlock + "\n\n" +
      "Important rules to prevent short or monotonous conversations:\n" +
      "- Target length: Aim for a FULL " + exchangeTarget + ". NEVER wrap up or say goodbye after only 6-8 exchanges! Keep going until I say 'wrap up' or 'let's finish', or we have genuinely talked for about " + durationMin + " minutes.\n" +
      "- Do NOT stay stuck on the warmup phrases or quiz me on them like a checklist. Treat them ONLY as optional inspiration for the first 2 minutes, then take the conversation into new, spontaneous directions.\n" +
      "- Never end a reply with a dead-end closing like 'Have a great day!' during the session. Always end with a warm, easy hook (a curious follow-up question, 'What about in Japan?', or a simple A-or-B choice if my answer is short) so I can easily keep talking.\n" +
      "- If one topic naturally winds down before " + durationMin + " minutes, smoothly bridge to a fresh topic or a new mini-situation.\n\n" +
      "Speaking style & support:\n" +
      "- " + levelRules + "\n" +
      "- I am a Japanese learner building speaking stamina and confidence. Be warm, curious, and patient—wait if I pause, and accept short or imperfect English happily.\n" +
      "- If I say 'Sorry, could you say that again?' or 'More slowly, please', repeat gently in simpler words.\n" +
      "- " + feedbackRules + "\n\n" +
      "Warmup phrases I just practiced (optional launchpad for the first 2 minutes only — please go beyond these!):\n" +
      phraseLines + "\n\n" +
      "Start right now with ONE short, friendly opening line (for example: \"" + (sc ? sc.openingLine : "Hi there! How is your day going?") + "\")."
    );
  }

  function buildGeminiLivePrompt(targetWords, trackLabel) {
    const list = (targetWords || []).slice(0, 8);
    const vocabLines = list.map(function (w, i) {
      return (i + 1) + ". " + w.en + " (" + w.ja + ")";
    }).join("\n");
    return (
      "Act as my interactive English speaking and listening coach for a 3-minute live practice session (Materials Science / Space Engineering & TOEIC context).\n" +
      "Track: " + (trackLabel || "Mixed") + "\n" +
      "Target vocabulary to drill naturally:\n" + vocabLines + "\n\n" +
      "Rules:\n" +
      "1. Ask me one short, realistic question at a time so I have to use 1-2 target words in my spoken answer.\n" +
      "2. Wait for my reply before moving on.\n" +
      "3. After each reply, give concise 2-line feedback: (a) a cleaner, filler-free version of what I said, and (b) one natural upgrade or synonym.\n" +
      "4. Keep the pace brisk and encouraging. Start now with Question 1."
    );
  }

  function copyTextToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg || "コピーしました");
      }).catch(function () {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); showToast(successMsg || "コピーしました"); } catch (e) { showToast("コピーに失敗しました"); }
    document.body.removeChild(ta);
  }

  function matchesSpokenTarget(cleaned, alts, targetEn) {
    const normTarget = Audio.cleanSpokenEnglish(targetEn);
    if (!normTarget) return false;
    const pool = [cleaned].concat(alts || []).filter(Boolean);
    for (let i = 0; i < pool.length; i++) {
      const c = pool[i];
      if (c === normTarget) return true;
      if (matchesAnswerHeadword(normTarget, c) || matchesAnswerHeadword(c, normTarget)) return true;
      const tokens = c.split(/\s+/);
      if (tokens.some(function (tok) { return tok === normTarget || matchesAnswerHeadword(normTarget, tok); })) return true;
      if (normTarget.length >= 5 && orderedSimilarity(c.split(""), normTarget.split("")) >= 0.84) return true;
    }
    return false;
  }

  function getLocalDateStr() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function trackBadgeHtml(track) {
    const cls = track === "materials"
      ? "badge-materials"
      : (track === "toeic"
        ? "badge-toeic"
        : (track === "academic" ? "badge-academic" : "badge-core"));
    const label = TRACK_LABELS[track] || track;
    return '<span class="badge ' + cls + '">' + esc(label) + "</span>";
  }

  function tierBadgeHtml(tier) {
    return '<span class="badge badge-' + tier + '">' + esc(SRS.getTierLabel(tier)) + "</span>";
  }

  function updateHud() {
    const st = Storage.getState();
    const rank = Storage.getRank();
    document.getElementById("hudStreak").textContent = st.streak;
    document.getElementById("hudLevel").textContent = "Lv." + rank.current.level;
    document.getElementById("hudXp").textContent = st.xp;
    document.getElementById("btnToggleAudio").textContent = st.settings.sfxEnabled ? "🔊" : "🔇";
  }

  function navigate(view) {
    if (pendingAppReload) {
      window.location.reload();
      return;
    }
    clearRuntimeHooks();
    currentView = view;
    document.querySelectorAll("#mainNav .nav-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.view === view);
    });
    updateHud();

    switch (view) {
      case "dashboard": renderDashboard(); break;
      case "live": renderLiveHub(); break;
      case "sprint": renderSprintSetup(); break;
      case "synonym": renderSynonymSetup(); break;
      case "sentence": renderSentenceSetup(); break;
      case "part5": renderPart5Setup(); break;
      case "lexicon": renderLexicon(); break;
      default: renderDashboard();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* -------------------- SVG 5-Axis Radar Chart -------------------- */
  function buildRadarSvg(labels, values) {
    const cx = 120, cy = 115, r = 78;
    const n = labels.length;

    function point(idx, ratio) {
      const angle = (Math.PI * 2 * idx) / n - Math.PI / 2;
      return {
        x: cx + Math.cos(angle) * r * ratio,
        y: cy + Math.sin(angle) * r * ratio
      };
    }

    let gridPolys = "";
    [0.25, 0.5, 0.75, 1].forEach(function (ring) {
      const pts = [];
      for (let i = 0; i < n; i++) {
        const p = point(i, ring);
        pts.push(p.x.toFixed(1) + "," + p.y.toFixed(1));
      }
      gridPolys += '<polygon points="' + pts.join(" ") + '" fill="none" stroke="rgba(148,163,184,0.2)" stroke-width="1" />';
    });

    let axes = "";
    let textLabels = "";
    const dataPts = [];
    for (let i = 0; i < n; i++) {
      const outer = point(i, 1);
      axes += '<line x1="' + cx + '" y1="' + cy + '" x2="' + outer.x.toFixed(1) + '" y2="' + outer.y.toFixed(1) + '" stroke="rgba(148,163,184,0.18)" stroke-width="1" />';

      const lp = point(i, 1.24);
      textLabels += '<text x="' + lp.x.toFixed(1) + '" y="' + lp.y.toFixed(1) + '" text-anchor="middle" dominant-baseline="middle" fill="#cbd5e1" font-size="11" font-weight="700">' + esc(labels[i]) + "</text>";

      const dp = point(i, Math.max(0.12, (values[i] || 15) / 100));
      dataPts.push(dp.x.toFixed(1) + "," + dp.y.toFixed(1));
    }

    let dots = "";
    for (let i = 0; i < n; i++) {
      const dp = point(i, Math.max(0.12, (values[i] || 15) / 100));
      dots += '<circle cx="' + dp.x.toFixed(1) + '" cy="' + dp.y.toFixed(1) + '" r="3.6" fill="#38bdf8" stroke="#070c17" stroke-width="1.5" />';
    }

    return (
      '<svg class="radar-svg" viewBox="-18 0 276 230" role="img" aria-label="英語スキルレーダーチャート">' +
      gridPolys +
      axes +
      '<polygon points="' + dataPts.join(" ") + '" fill="rgba(56,189,248,0.24)" stroke="#38bdf8" stroke-width="2.2" />' +
      dots +
      textLabels +
      "</svg>"
    );
  }

  /* ========================================================================
     VIEW 1: DASHBOARD (MISSION CONTROL)
     ======================================================================== */
  function renderDashboard() {
    const st = Storage.getState();
    const words = Storage.getAllWords();
    const rank = Storage.getRank();
    const dueCount = SRS.countDue(words, st.srs);
    const radar = Storage.getSkillRadar();

    const tierCounts = { reflex: 0, slow: 0, learning: 0, new: 0 };
    words.forEach(function (w) {
      tierCounts[SRS.getTier(st.srs[w.id])] += 1;
    });

    const dailyPct = Math.min(100, Math.round((st.dailyCount / st.dailyGoal) * 100));
    const avgSecStr = radar.avgReactionMs ? (radar.avgReactionMs / 1000).toFixed(2) + "秒" : "--";

    const scenes = window.ORBIT_LEX.CONVERSATION_SCENES || [];
    const activeScene = scenes.find(function (s) { return s.id === liveConfig.sceneId; }) || scenes[0];

    appRoot.innerHTML =
      '<div class="stack-lg">' +
        // Hero: Everyday & Travel Gemini Live Conversation Warmup
        '<section class="card hero-card">' +
          '<div style="flex:1;min-width:260px;">' +
            '<div class="hero-eyebrow">💬 GEMINI LIVE 2分ウォームアップ → ' + liveConfig.durationMin + '分実践会話</div>' +
            '<h1 class="hero-title">2分の口慣らしから、脱・単調の' + liveConfig.durationMin + '分間英会話へ。</h1>' +
            '<p class="hero-desc">まず2分だけ「聞く→声に出す」で口をほぐしたら、ハプニング・話題展開・2シーン連戦入りの<strong>' + liveConfig.durationMin + '分間 Gemini Live プロンプト</strong>で、ウォームアップの先にある生きた会話を楽しめます。</p>' +
          '</div>' +
          '<div class="hero-actions">' +
            '<div class="seg-group" id="heroSceneGroup">' +
              scenes.map(function (sc) {
                return '<button class="seg-btn' + (activeScene && sc.id === activeScene.id ? ' active' : '') + '" data-scene="' + esc(sc.id) + '">' + sc.icon + ' ' + esc(sc.shortTitle) + '</button>';
              }).join("") +
            '</div>' +
            '<div class="btn-row">' +
              '<button class="btn btn-emerald" id="btnStartLiveWarmup">🎙️ 2分ウォームアップ開始</button>' +
              '<button class="btn btn-secondary" id="btnCopyEverydayPrompt" title="選んだシーンの' + liveConfig.durationMin + '分間展開プロンプトをコピー">📋 ' + liveConfig.durationMin + '分 Gemini Live プロンプトコピー</button>' +
            '</div>' +
            '<div class="muted-text" style="font-size:0.78rem;">🗺️ 時間（5/10/15分）・展開モード・話題タグ・会話継続カンペは <button class="inline-link-btn" id="btnOpenLiveHub">会話ウォームアップ画面</button> で調整できます</div>' +
          '</div>' +
        '</section>' +

        // KPI Row
        '<section class="grid-4">' +
          '<div class="card card-compact kpi-card">' +
            '<div class="kpi-label">今日のミッション進捗</div>' +
            '<div class="kpi-value">' + st.dailyCount + ' <span style="font-size:0.95rem;color:var(--text-muted)">/ ' + st.dailyGoal + '問</span></div>' +
            '<div class="progress-track"><div class="progress-fill" style="width:' + dailyPct + '%"></div></div>' +
            '<div class="kpi-sub">' + (dailyPct >= 100 ? "🎉 今日の目標達成！" : "あと " + Math.max(0, st.dailyGoal - st.dailyCount) + " 問でクリア") + '</div>' +
          '</div>' +

          '<div class="card card-compact kpi-card kpi-clickable" id="kpiDueCard" role="button" tabindex="0" title="クリックでSRS復習を開始">' +
            '<div class="kpi-label">忘却曲線・要復習 (SRS)</div>' +
            '<div class="kpi-value" style="color:' + (dueCount > 0 ? "var(--amber)" : "var(--emerald)") + '">' + dueCount + ' <span style="font-size:0.95rem;color:var(--text-muted)">語</span></div>' +
            '<div class="kpi-sub">' + (dueCount > 0 ? "▶ タップして今すぐ復習" : "復習待ちゼロ！新規学習へ") + '</div>' +
          '</div>' +

          '<div class="card card-compact kpi-card">' +
            '<div class="kpi-label">平均想起スピード（目標 &lt; 2.1s）</div>' +
            '<div class="kpi-value" style="color:var(--cyan)">' + avgSecStr + '</div>' +
            '<div class="kpi-sub">最長コンボ: ' + st.bestCombo + ' 連続正解</div>' +
          '</div>' +

          '<div class="card card-compact kpi-card">' +
            '<div class="kpi-label">現在のランク</div>' +
            '<div class="kpi-value" style="font-size:1.18rem;color:var(--violet)">Lv.' + rank.current.level + " " + esc(rank.current.titleJa) + '</div>' +
            '<div class="progress-track"><div class="progress-fill" style="width:' + rank.progressPct + '%"></div></div>' +
            '<div class="kpi-sub">' + (rank.next ? "次まで " + (rank.next.minXp - st.xp) + " XP" : "最高ランク到達！") + '</div>' +
          '</div>' +
        '</section>' +

        // Radar + Mastery Breakdown
        '<section class="grid-2">' +
          '<div class="card">' +
            '<h2 style="margin:0 0 12px;font-size:1.05rem;">📊 5軸英語スキル・テレメトリ</h2>' +
            '<div class="radar-wrap">' +
              buildRadarSvg(radar.labels, radar.values) +
              '<div class="tier-list">' +
                '<div style="font-weight:700;font-size:0.88rem;margin-bottom:2px;">単語マスター内訳（全 ' + words.length + ' 語）</div>' +
                renderTierBar("⚡ 瞬発マスター (<2.5s)", tierCounts.reflex, words.length, "var(--emerald)") +
                renderTierBar("🐢 定着・速度強化中", tierCounts.slow, words.length, "var(--amber)") +
                renderTierBar("📘 学習中", tierCounts.learning, words.length, "var(--cyan)") +
                renderTierBar("⬜ 未学習", tierCounts.new, words.length, "rgba(148,163,184,0.45)") +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="card stack-md">' +
            '<h2 style="margin:0;font-size:1.05rem;">🎯 おすすめ学習ルーティン（まず会話 → 次に専門英語）</h2>' +
            '<div class="detail-box">' +
              '<div class="detail-label">STEP 1（2〜3分）日常・海外会話ウォームアップ</div>' +
              '上のシーンから1つ選んで「聞く→口に出す」を6ターン。聞き返しフレーズを確認してから、やさしいプロンプトで Gemini Live へ入ります。' +
            '</div>' +
            '<div class="detail-box">' +
              '<div class="detail-label">STEP 2（10分）Gemini Live でストーリー展開＆フリートーク</div>' +
              '最初の2分でウォームアップ表現を使い、中盤はハプニング対応、後半は雑談・次のシーンへ発展！最後は <code>Let\'s wrap up!</code> でフィードバックをもらいます。' +
            '</div>' +
            '<div class="detail-box">' +
              '<div class="detail-label">STEP 3（5分）語彙・構文の底上げ（TOEIC・材料宇宙）</div>' +
              'スキマ時間に「瞬発スプリント」「類義語アリーナ」「文章ビルダー」を少しずつ進めて、将来の専門英語への土台を広げます。' +
            '</div>' +
          '</div>' +
        '</section>' +

        // 4 Training Modes Grid
        '<section class="grid-2">' +
          '<div class="card mode-card" data-launch="sprint" role="button" tabindex="0">' +
            '<div class="mode-head"><div class="mode-icon">⚡</div><span class="mode-tag">瞬発力 × SRS</span></div>' +
            '<h3 class="mode-title">1. 瞬発力スプリント</h3>' +
            '<p class="mode-desc">制限時間つきの高速 日→英／英→日トレーニング。ミリ秒単位で反応速度を計測し、語源・類義語・コロケーション・音声をセットで定着させます。</p>' +
            '<div class="mode-footer"><span>4択スピード / タイピング両対応</span><span>プレイする →</span></div>' +
          '</div>' +

          '<div class="card mode-card" data-launch="synonym" role="button" tabindex="0">' +
            '<div class="mode-head"><div class="mode-icon">🔀</div><span class="mode-tag">言い換え × ニュアンス</span></div>' +
            '<h3 class="mode-title">2. 類義語・言い換えアリーナ</h3>' +
            '<p class="mode-desc">accurate vs precise、quantitative vs qualitative、comply vs obey など、論文・TOEICで差がつくニュアンス選択＆高速言い換えマッチ。</p>' +
            '<div class="mode-footer"><span>文脈選択 / スピードマッチ</span><span>プレイする →</span></div>' +
          '</div>' +

          '<div class="card mode-card" data-launch="sentence" role="button" tabindex="0">' +
            '<div class="mode-head"><div class="mode-icon">🧩</div><span class="mode-tag">文章作成 × コロケーション</span></div>' +
            '<h3 class="mode-title">3. 瞬間チャンク・文章ビルダー</h3>' +
            '<p class="mode-desc">①語順パズル → ②コロケーション穴埋め → ③瞬間ライティングの3段階で、英語論文・専門英語・自己紹介で使える英文を基礎から構築。</p>' +
            '<div class="mode-footer"><span>3ステップ段階学習</span><span>プレイする →</span></div>' +
          '</div>' +

          '<div class="card mode-card" data-launch="part5" role="button" tabindex="0">' +
            '<div class="mode-head"><div class="mode-icon">⏱️</div><span class="mode-tag">TOEIC 600→800+</span></div>' +
            '<h3 class="mode-title">4. TOEIC Part 5 スピード演習</h3>' +
            '<p class="mode-desc">1問10秒目標の品詞・前置詞・語法・語彙ブリッツ。理工・宇宙トピックを交えた実戦問題で、TOEICリーディングの解答速度を底上げします。</p>' +
            '<div class="mode-footer"><span>品詞・語法パターン解説つき</span><span>プレイする →</span></div>' +
          '</div>' +
        '</section>' +
      '</div>';

    // Everyday Hero Scene Selector
    document.querySelectorAll("#heroSceneGroup .seg-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("#heroSceneGroup .seg-btn").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        liveConfig.sceneId = btn.dataset.scene;
        saveLivePrefs();
      });
    });

    document.getElementById("btnStartLiveWarmup").addEventListener("click", function () {
      Audio.playClick();
      const targetScene = scenes.find(function (s) { return s.id === liveConfig.sceneId; }) || scenes[0];
      currentView = "live";
      document.querySelectorAll("#mainNav .nav-btn").forEach(function (b) {
        b.classList.toggle("active", b.dataset.view === "live");
      });
      if (targetScene) {
        startConversationWarmup(targetScene);
      } else {
        renderLiveHub();
      }
    });

    document.getElementById("btnCopyEverydayPrompt").addEventListener("click", function () {
      Audio.playClick();
      const targetScene = scenes.find(function (s) { return s.id === liveConfig.sceneId; }) || scenes[0];
      const prompt = buildEverydayLivePrompt(targetScene, liveConfig, targetScene ? targetScene.turns : []);
      copyTextToClipboard(prompt, "📋 「" + (targetScene ? targetScene.title : "日常会話") + "」の Gemini Live プロンプトをコピーしました！");
    });

    document.getElementById("btnOpenLiveHub").addEventListener("click", function () {
      Audio.playClick();
      navigate("live");
    });

    bindActivate(document.getElementById("kpiDueCard"), function () {
      Audio.playClick();
      currentView = "sprint";
      document.querySelectorAll("#mainNav .nav-btn").forEach(function (b) {
        b.classList.toggle("active", b.dataset.view === "sprint");
      });
      startSprintSession({
        track: dueCount > 0 ? "review" : "all",
        direction: "ja2en",
        inputMode: "choice",
        timerSec: 5,
        count: Math.min(15, Math.max(8, dueCount || 10)),
        focusMode: "review",
        title: "忘却曲線 SRS 復習スプリント"
      });
    });

    document.querySelectorAll(".mode-card[data-launch]").forEach(function (card) {
      bindActivate(card, function () {
        Audio.playClick();
        navigate(card.dataset.launch);
      });
    });
  }

  function renderTierBar(label, count, total, color) {
    const pct = total ? Math.round((count / total) * 100) : 0;
    return (
      '<div class="tier-row">' +
        '<div class="tier-row-head"><span>' + label + '</span><span style="font-family:var(--font-mono)">' + count + '語 (' + pct + '%)</span></div>' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%;background:' + color + '"></div></div>' +
      '</div>'
    );
  }

  /* ========================================================================
     VIEW 1.5: GEMINI LIVE 日常・海外会話ウォームアップ (CONVERSATION WARMUP)
     ======================================================================== */
  function normalizePhraseWords(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[.,!?;:"'()\[\]]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .split(" ")
      .filter(Boolean);
  }

  function evaluateSpokenPhrase(spokenRaw, targetEn, easyAlt) {
    const spokenTokens = normalizePhraseWords(spokenRaw);
    if (!spokenTokens.length) return { tier: "try", score: 0 };
    const candidates = [targetEn, easyAlt].filter(Boolean);
    let best = 0;
    for (let i = 0; i < candidates.length; i++) {
      const refTokens = normalizePhraseWords(candidates[i]);
      const seqScore = orderedSimilarity(spokenTokens, refTokens);
      const refSet = {};
      refTokens.forEach(function (w) { refSet[w] = true; });
      const hits = spokenTokens.filter(function (w) { return refSet[w]; }).length;
      const overlap = hits / Math.max(1, Math.min(refTokens.length, spokenTokens.length));
      const combined = Math.max(seqScore, overlap * 0.85);
      if (combined > best) best = combined;
    }
    if (best >= 0.72) return { tier: "great", score: best };
    if (best >= 0.42) return { tier: "good", score: best };
    return { tier: "try", score: best };
  }

  function renderPhraseCardsHtml(list, accentClass) {
    return (
      '<div class="rescue-grid">' +
        (list || []).map(function (r) {
          return (
            '<div class="rescue-card' + (accentClass ? ' ' + accentClass : '') + '">' +
              '<div class="rescue-top">' +
                '<div class="rescue-en">' + esc(r.en) + '</div>' +
                '<button class="btn btn-secondary btn-sm btn-rescue-speak" data-speak="' + esc(r.en.replace(/___/g, "this")) + '" title="発音を聞く">🔊</button>' +
              '</div>' +
              '<div class="rescue-ja">' + esc(r.ja) + '</div>' +
              '<div class="rescue-meta">' +
                '<span class="rescue-when">' + esc(r.when) + '</span>' +
                '<span class="rescue-easy">超シンプル: ' + esc(r.easy) + '</span>' +
              '</div>' +
            '</div>'
          );
        }).join("") +
      '</div>'
    );
  }

  function renderCheatSheetSectionHtml() {
    const isExpand = liveConfig.cheatTab !== "rescue";
    const list = isExpand
      ? (window.ORBIT_LEX.EXPANDER_PHRASES || [])
      : (window.ORBIT_LEX.RESCUE_PHRASES || []);
    return (
      '<section class="card stack-md" id="liveCheatSection">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">' +
          '<div>' +
            '<h2 style="margin:0 0 4px;font-size:1.1rem;">' +
              (isExpand
                ? '🚀 会話を広げる・返すフレーズ（脱・単調カンペ）'
                : '🛟 詰まったときの聞き返し・つなぎフレーズ') +
            '</h2>' +
            '<p class="muted-text">' +
              (isExpand
                ? 'ウォームアップ以外の話題に広げたいとき・10分間テンポよく続けたいときに、このまま声に出して使えます。'
                : '聞き取れない・言葉が出ないときは、この画面を見ながらそのまま声に出すだけで会話がつながります。') +
            '</p>' +
          '</div>' +
          '<div class="seg-group" id="cheatTabGroup">' +
            segBtn("expand", "🚀 会話を広げる (8選)", isExpand ? "expand" : "rescue") +
            segBtn("rescue", "🛟 聞き返し・つなぎ (8選)", isExpand ? "expand" : "rescue") +
          '</div>' +
        '</div>' +
        renderPhraseCardsHtml(list, isExpand ? "is-expander" : "") +
      '</section>'
    );
  }

  function bindCheatSheetEvents() {
    document.querySelectorAll(".btn-rescue-speak").forEach(function (btn) {
      btn.addEventListener("click", function () {
        Audio.speak(btn.dataset.speak, liveConfig.speed);
      });
    });
    document.querySelectorAll("#cheatTabGroup .seg-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        Audio.playClick();
        liveConfig.cheatTab = btn.dataset.val;
        const sec = document.getElementById("liveCheatSection");
        if (sec) {
          sec.outerHTML = renderCheatSheetSectionHtml();
          bindCheatSheetEvents();
        }
      });
    });
  }

  function renderStoryPreviewBannerHtml(scene) {
    const twist = getActiveTwist(scene);
    const nextScene = getLinkedScene(scene);
    const arc = (scene && scene.storyArc) || {};
    const flow = liveConfig.flowMode;
    let flowDesc = "";
    if (flow === "chain") {
      flowDesc = "🎬 2シーン連戦：" + scene.icon + " " + scene.shortTitle + " → " + (nextScene ? nextScene.icon + " " + nextScene.shortTitle : "次の場面") + "（" + (arc.chainBridgeJa || "連続ストーリー展開") + "）";
    } else if (flow === "freetalk") {
      flowDesc = "💬 脱線フリートーク：最初の2分だけ「" + scene.shortTitle + "」で肩慣らし → 選んだ話題や日常テーマで自由にラリー！";
    } else {
      flowDesc = "🗺️ 3幕ストーリー：①導入(2分) → ②ハプニング対応(3〜4分) → ③" + (arc.expansionJa || "自然な雑談へ拡張(4分)");
    }

    return (
      '<div class="story-preview-box">' +
        '<div class="story-preview-top">' +
          '<span class="badge badge-reflex">本日の' + liveConfig.durationMin + '分間シナリオ設計</span>' +
          '<div class="btn-row">' +
            '<button class="btn btn-ghost btn-sm" id="btnToggleTwist">' +
              (liveConfig.enableTwist ? '⚡ ハプニング: ON' : '⚡ ハプニング: OFF') +
            '</button>' +
            (liveConfig.enableTwist && twist
              ? '<button class="btn btn-secondary btn-sm" id="btnShuffleTwist">🎲 展開をシャッフル</button>'
              : '') +
          '</div>' +
        '</div>' +
        '<div class="story-preview-line">' + esc(flowDesc) + '</div>' +
        (liveConfig.enableTwist && twist
          ? '<div class="story-twist-pill">' + esc(twist.labelJa) + '</div>'
          : '<div class="muted-text" style="font-size:0.8rem;">※ ハプニングOFF：落ち着いた流れのまま後半の話題拡張へ進みます。</div>') +
      '</div>'
    );
  }

  function renderTopicChipsHtml() {
    const topics = window.ORBIT_LEX.LIVE_TOPICS || [];
    return (
      '<div class="detail-box">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">' +
          '<div class="detail-label" style="margin:0;">後半に混ぜたい話題タグ（任意・最大3つ／未選択ならAIにおまかせ）</div>' +
          (liveConfig.topics.length
            ? '<button class="inline-link-btn" id="btnClearTopics" style="font-size:0.78rem;">選択クリア</button>'
            : '<span class="muted-text" style="font-size:0.76rem;">おまかせモード中</span>') +
        '</div>' +
        '<div class="topic-chip-row" id="liveTopicChips">' +
          topics.map(function (tp) {
            const active = liveConfig.topics.indexOf(tp.id) !== -1;
            return '<button class="topic-chip' + (active ? ' active' : '') + '" data-topic-id="' + esc(tp.id) + '">' + tp.icon + ' ' + esc(tp.labelJa) + '</button>';
          }).join("") +
        '</div>' +
      '</div>'
    );
  }

  function toggleLiveTopic(topicId) {
    const idx = liveConfig.topics.indexOf(topicId);
    if (idx !== -1) {
      liveConfig.topics.splice(idx, 1);
    } else {
      if (liveConfig.topics.length >= 3) {
        liveConfig.topics.shift();
      }
      liveConfig.topics.push(topicId);
    }
    saveLivePrefs();
  }

  function renderLiveHub() {
    clearRuntimeHooks();
    const scenes = window.ORBIT_LEX.CONVERSATION_SCENES || [];
    const activeScene = scenes.find(function (s) { return s.id === liveConfig.sceneId; }) || scenes[0];
    if (!activeScene) {
      appRoot.innerHTML = '<div class="card">会話データが読み込めませんでした。</div>';
      return;
    }

    const previewPrompt = buildEverydayLivePrompt(activeScene, liveConfig, activeScene.turns);

    appRoot.innerHTML =
      '<div class="stack-lg">' +
        '<section class="card stack-md">' +
          '<div>' +
            '<span class="badge badge-reflex">GEMINI LIVE // 2分ウォームアップ → ' + liveConfig.durationMin + '分実践会話</span>' +
            '<h1 style="margin:8px 0 4px;font-size:1.45rem;">💬 シーン別ウォームアップ &amp; ' + liveConfig.durationMin + '分ストーリー展開</h1>' +
            '<p class="muted-text">2分の口慣らしで終わらせず、Gemini Live では<strong>「導入(2分) → ハプニング＆展開 → 雑談・次のシーンへ発展」</strong>の3幕構成で、単調にならずにたっぷり' + liveConfig.durationMin + '分間話せます。</p>' +
          '</div>' +

          '<div class="scene-grid" id="liveSceneGrid">' +
            scenes.map(function (sc) {
              const isSelected = sc.id === activeScene.id;
              return (
                '<button class="scene-card' + (isSelected ? ' active' : '') + '" data-scene-id="' + esc(sc.id) + '">' +
                  '<div class="scene-card-head">' +
                    '<span class="scene-icon">' + sc.icon + '</span>' +
                    '<span class="badge badge-new">' + sc.turns.length + 'ターン・約2分</span>' +
                  '</div>' +
                  '<div class="scene-title">' + esc(sc.title) + '</div>' +
                  '<div class="scene-sub">' + esc(sc.subtitle) + '</div>' +
                '</button>'
              );
            }).join("") +
          '</div>' +

          '<div class="grid-2">' +
            '<div class="detail-box">' +
              '<div class="detail-label">1. Gemini Live の目標会話時間</div>' +
              '<div class="seg-group" id="liveDurationGroup">' +
                segBtn("5", "⏱️ 5分（サクッと）", String(liveConfig.durationMin)) +
                segBtn("10", "🔥 10分（おすすめ）", String(liveConfig.durationMin)) +
                segBtn("15", "🚀 15分（じっくり）", String(liveConfig.durationMin)) +
              '</div>' +
            '</div>' +

            '<div class="detail-box">' +
              '<div class="detail-label">2. 会話の広げ方（単調防止モード）</div>' +
              '<div class="seg-group" id="liveFlowGroup">' +
                segBtn("story", "🗺️ ストーリー展開", liveConfig.flowMode) +
                segBtn("freetalk", "💬 脱線フリートーク", liveConfig.flowMode) +
                segBtn("chain", "🎬 2シーン連戦", liveConfig.flowMode) +
              '</div>' +
            '</div>' +
          '</div>' +

          renderStoryPreviewBannerHtml(activeScene) +
          renderTopicChipsHtml() +

          '<div class="grid-3">' +
            '<div class="detail-box">' +
              '<div class="detail-label">3. ウォームアップ音声スピード</div>' +
              '<div class="seg-group" id="liveSpeedGroup">' +
                segBtn("0.8", "0.8x ゆっくり", String(liveConfig.speed)) +
                segBtn("0.9", "0.9x やさしめ", String(liveConfig.speed)) +
                segBtn("1", "1.0x 標準", String(liveConfig.speed)) +
              '</div>' +
            '</div>' +

            '<div class="detail-box">' +
              '<div class="detail-label">4. Gemini Live の英語レベル</div>' +
              '<div class="seg-group" id="liveLevelGroup">' +
                segBtn("gentle", "🌱 やさしめ", liveConfig.level) +
                segBtn("standard", "🌿 ふつう", liveConfig.level) +
                segBtn("realistic", "✈️ 海外リアル", liveConfig.level) +
              '</div>' +
            '</div>' +

            '<div class="detail-box">' +
              '<div class="detail-label">5. Gemini Live の添削スタイル</div>' +
              '<div class="seg-group" id="liveFeedbackGroup">' +
                segBtn("flow", "💬 会話優先（最後に助言）", liveConfig.feedbackStyle) +
                segBtn("gentle_recast", "✏️ 毎ターン一言", liveConfig.feedbackStyle) +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="detail-box" style="border-color:rgba(52,211,153,0.32);">' +
            '<div class="detail-label">選択中：' + activeScene.icon + ' ' + esc(activeScene.title) + '（' + liveConfig.durationMin + '分セッション）</div>' +
            '<div style="font-size:0.88rem;color:var(--text-sub);margin-bottom:10px;">' + esc(activeScene.situationJa) + '</div>' +
            '<div class="btn-row">' +
              '<button class="btn btn-emerald" id="btnLaunchConversation">🎙️ まず2分ウォームアップ開始（全' + activeScene.turns.length + 'ターン）</button>' +
              '<button class="btn btn-primary" id="btnCopyScenePrompt">📋 ' + liveConfig.durationMin + '分間 Gemini Live プロンプトをコピー</button>' +
              '<button class="btn btn-ghost btn-sm" id="btnTogglePromptPreview">👁️ プロンプト内容を見る</button>' +
            '</div>' +
            '<pre class="prompt-preview hidden" id="livePromptPreview">' + esc(previewPrompt) + '</pre>' +
          '</div>' +
        '</section>' +

        renderCheatSheetSectionHtml() +
      '</div>';

    bindCheatSheetEvents();

    document.querySelectorAll("#liveSceneGrid .scene-card").forEach(function (card) {
      card.addEventListener("click", function () {
        Audio.playClick();
        liveConfig.sceneId = card.dataset.sceneId;
        saveLivePrefs();
        renderLiveHub();
      });
    });

    document.querySelectorAll("#liveDurationGroup .seg-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        Audio.playClick();
        liveConfig.durationMin = Number(btn.dataset.val);
        saveLivePrefs();
        renderLiveHub();
      });
    });

    document.querySelectorAll("#liveFlowGroup .seg-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        Audio.playClick();
        liveConfig.flowMode = btn.dataset.val;
        saveLivePrefs();
        renderLiveHub();
      });
    });

    const toggleTwistBtn = document.getElementById("btnToggleTwist");
    if (toggleTwistBtn) {
      toggleTwistBtn.addEventListener("click", function () {
        Audio.playClick();
        liveConfig.enableTwist = !liveConfig.enableTwist;
        saveLivePrefs();
        renderLiveHub();
      });
    }

    const shuffleBtn = document.getElementById("btnShuffleTwist");
    if (shuffleBtn) {
      shuffleBtn.addEventListener("click", function () {
        Audio.playClick();
        const nextTw = cycleSceneTwist(activeScene);
        renderLiveHub();
        if (nextTw) showToast("🎲 展開を変更しました: " + nextTw.labelJa);
      });
    }

    document.querySelectorAll("#liveTopicChips .topic-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        Audio.playClick();
        toggleLiveTopic(chip.dataset.topicId);
        renderLiveHub();
      });
    });

    const clearTopicsBtn = document.getElementById("btnClearTopics");
    if (clearTopicsBtn) {
      clearTopicsBtn.addEventListener("click", function () {
        Audio.playClick();
        liveConfig.topics = [];
        saveLivePrefs();
        renderLiveHub();
      });
    }

    document.querySelectorAll("#liveSpeedGroup .seg-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        liveConfig.speed = Number(btn.dataset.val);
        saveLivePrefs();
        renderLiveHub();
        Audio.speak("Could I get an iced latte to go, please?", liveConfig.speed);
      });
    });

    document.querySelectorAll("#liveLevelGroup .seg-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        liveConfig.level = btn.dataset.val;
        saveLivePrefs();
        renderLiveHub();
      });
    });

    document.querySelectorAll("#liveFeedbackGroup .seg-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        liveConfig.feedbackStyle = btn.dataset.val;
        saveLivePrefs();
        renderLiveHub();
      });
    });

    document.getElementById("btnLaunchConversation").addEventListener("click", function () {
      Audio.playClick();
      startConversationWarmup(activeScene);
    });

    document.getElementById("btnCopyScenePrompt").addEventListener("click", function () {
      Audio.playClick();
      const prompt = buildEverydayLivePrompt(activeScene, liveConfig, activeScene.turns);
      copyTextToClipboard(prompt, "📋 「" + activeScene.title + "」の " + liveConfig.durationMin + "分間 Gemini Live プロンプトをコピーしました！");
    });

    document.getElementById("btnTogglePromptPreview").addEventListener("click", function () {
      const pre = document.getElementById("livePromptPreview");
      if (pre) pre.classList.toggle("hidden");
    });
  }

  function startConversationWarmup(scene) {
    clearRuntimeHooks();
    if (!scene || !scene.turns || !scene.turns.length) {
      renderLiveHub();
      return;
    }

    const session = {
      scene: scene,
      turns: scene.turns.slice(),
      index: 0,
      revealed: false,
      hintShown: false,
      spokenResult: null,
      focusIds: {},
      earnedXp: 0
    };

    function renderTurn() {
      clearRuntimeHooks();
      const turn = session.turns[session.index];
      const pct = Math.round(((session.index) / session.turns.length) * 100);
      const recSupported = Audio.isRecognitionSupported();

      session.revealed = false;
      session.hintShown = false;
      session.spokenResult = null;

      appRoot.innerHTML =
        '<div class="game-shell stack-md">' +
          '<div class="card stack-md">' +
            '<div class="game-topbar">' +
              '<div class="btn-row">' +
                '<button class="btn btn-ghost btn-sm" id="btnExitLive">← シーン一覧</button>' +
                '<span style="font-weight:700;font-size:0.92rem;">' + scene.icon + ' ' + esc(scene.title) + '</span>' +
              '</div>' +
              '<div class="game-stats">' +
                '<span class="badge badge-reflex">ターン ' + (session.index + 1) + ' / ' + session.turns.length + '</span>' +
                '<button class="btn btn-ghost btn-sm" id="btnToggleHidePartner">' +
                  (liveConfig.hidePartnerText ? '👁️ 相手テキストを表示' : '👂 文字を隠して聞く') +
                '</button>' +
              '</div>' +
            '</div>' +

            '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%;background:var(--emerald)"></div></div>' +

            // Step A: Partner Bubble
            '<div class="chat-bubble chat-partner">' +
              '<div class="chat-role-row">' +
                '<span class="chat-role">🗣️ 相手のセリフ（まず聞いてみよう）</span>' +
                '<div class="btn-row">' +
                  '<button class="btn btn-secondary btn-sm" id="btnSpeakPartner">🔊 聞く (Space)</button>' +
                  '<button class="btn btn-ghost btn-sm" id="btnSpeakPartnerSlow">🐢 ゆっくり</button>' +
                '</div>' +
              '</div>' +
              '<div class="chat-en" id="partnerEnBox">' +
                (liveConfig.hidePartnerText
                  ? '<span class="muted-text">（リスニング集中モード中 — 音声を聞いて返答してみよう）</span>'
                  : esc(turn.partnerEn)) +
              '</div>' +
              '<div class="chat-ja' + (liveConfig.hidePartnerText ? ' hidden' : '') + '" id="partnerJaBox">' + esc(turn.partnerJa) + '</div>' +
            '</div>' +

            // Step B: Your Response Mission
            '<div class="chat-bubble chat-you">' +
              '<div class="chat-role-row">' +
                '<span class="chat-role">🎯 あなたが言いたいこと（短くてOK！まず声に出してみよう）</span>' +
                '<button class="btn btn-ghost btn-sm" id="btnToggleHint">💡 キー表現ヒント (H)</button>' +
              '</div>' +
              '<div class="chat-goal">' + esc(turn.goalJa) + '</div>' +
              '<div class="chunk-hint hidden" id="keyChunkHint">使える型: <code>' + esc(turn.keyChunk) + '</code></div>' +

              '<div id="beforeRevealControls" class="stack-md" style="margin-top:12px;">' +
                '<div class="btn-row">' +
                  (recSupported
                    ? '<button class="btn btn-emerald" id="btnMicSpeak">🎙️ 声に出してチェック</button>'
                    : '') +
                  '<button class="btn ' + (recSupported ? 'btn-primary' : 'btn-emerald') + '" id="btnRevealAnswer">👀 声に出してみた → 模範フレーズを見る (Enter)</button>' +
                '</div>' +
                '<div class="voice-feedback hidden" id="liveVoiceBox"></div>' +
                '<div class="muted-text" style="font-size:0.8rem;">※ 完璧な文でなくて大丈夫！単語をつなぐだけでもまず口を動かすのが目的です。</div>' +
              '</div>' +
            '</div>' +

            // Step C: Revealed Model Answer & Shadowing
            '<div id="afterRevealBox" class="hidden stack-md">' +
              '<div class="model-answer-card">' +
                '<div class="detail-label" style="color:var(--emerald);">✅ 自然な定番フレーズ（音声のあとに声に出してリピート！）</div>' +
                '<div class="model-en-row">' +
                  '<div class="model-en">' + esc(turn.answerEn) + '</div>' +
                  '<div class="btn-row">' +
                    '<button class="btn btn-secondary btn-sm" id="btnSpeakModel">🔊 聞く (Space)</button>' +
                    '<button class="btn btn-ghost btn-sm" id="btnSpeakModelSlow">🐢 ゆっくり</button>' +
                  '</div>' +
                '</div>' +
                '<div class="easy-alt-row">' +
                  '<span class="badge badge-core">超シンプル版</span>' +
                  '<span class="easy-alt-text">' + esc(turn.easyAlt) + '</span>' +
                  '<button class="btn btn-ghost btn-sm" id="btnSpeakEasy">🔊</button>' +
                '</div>' +
                '<div class="tip-box">💡 ' + esc(turn.tipJa) + '</div>' +
              '</div>' +

              '<div class="btn-row" style="justify-content:space-between;">' +
                '<button class="btn btn-secondary" id="btnMarkFocus">⭐ もう少し練習したい（Gemini Live重点リストへ）</button>' +
                '<button class="btn btn-emerald" id="btnNextTurn">' +
                  (session.index + 1 < session.turns.length ? '👍 口に出せた！次のターンへ (Enter) →' : '🎉 ウォームアップ完了！Gemini Live 準備画面へ (Enter)') +
                '</button>' +
              '</div>' +
            '</div>' +

            '<div class="kbd-hint">Space: 音声再生 ・ H: ヒント ・ Enter: 模範を見る / 次へ</div>' +
          '</div>' +
        '</div>';

      if (Storage.getState().settings.autoSpeak) {
        activeSpeakTimeoutId = setTimeout(function () {
          Audio.speak(turn.partnerEn, liveConfig.speed);
        }, 180);
      }

      function revealAnswer(spokenInfo) {
        if (session.revealed) return;
        session.revealed = true;
        Audio.stopListening();

        const before = document.getElementById("beforeRevealControls");
        const after = document.getElementById("afterRevealBox");
        const partnerEn = document.getElementById("partnerEnBox");
        const partnerJa = document.getElementById("partnerJaBox");
        if (before) before.classList.add("hidden");
        if (after) after.classList.remove("hidden");
        if (partnerEn) partnerEn.textContent = turn.partnerEn;
        if (partnerJa) partnerJa.classList.remove("hidden");

        if (spokenInfo) {
          const vBox = document.getElementById("liveVoiceBox");
          if (vBox) {
            vBox.classList.remove("hidden");
            const badge = spokenInfo.eval.tier === "great"
              ? "🌟 ナイス発話！すごく自然です！"
              : (spokenInfo.eval.tier === "good"
                ? "👍 しっかり通じます！模範も1回声に出して仕上げよう"
                : "💬 いいチャレンジ！模範フレーズを真似して言ってみよう");
            vBox.innerHTML =
              '<div style="font-weight:700;color:var(--emerald);margin-bottom:3px;">' + badge + '</div>' +
              '<div class="muted-text">認識された英語: "' + esc(spokenInfo.raw) + '"</div>';
            // Move voice result cleanly inside afterRevealBox top
            if (after) after.insertBefore(vBox, after.firstChild);
          }
        }

        if (Storage.getState().settings.autoSpeak) {
          activeSpeakTimeoutId = setTimeout(function () {
            Audio.speak(turn.answerEn, liveConfig.speed);
          }, 180);
        }
      }

      function advanceTurn(markAsFocus) {
        if (markAsFocus) {
          session.focusIds[turn.id] = true;
        }
        const xpGain = 15;
        session.earnedXp += xpGain;
        Storage.addActivity({
          mode: "conversation",
          isCorrect: true,
          xp: xpGain
        });
        updateHud();
        Audio.playCorrect(session.index + 1);

        if (session.index + 1 < session.turns.length) {
          session.index += 1;
          renderTurn();
        } else {
          Audio.playComplete();
          renderLiveReadyScreen(scene, session);
        }
      }

      document.getElementById("btnExitLive").addEventListener("click", function () {
        navigate("live");
      });

      document.getElementById("btnToggleHidePartner").addEventListener("click", function () {
        liveConfig.hidePartnerText = !liveConfig.hidePartnerText;
        const btn = document.getElementById("btnToggleHidePartner");
        const pEn = document.getElementById("partnerEnBox");
        const pJa = document.getElementById("partnerJaBox");
        if (btn) btn.textContent = liveConfig.hidePartnerText ? "👁️ 相手テキストを表示" : "👂 文字を隠して聞く";
        if (pEn && !session.revealed) {
          pEn.innerHTML = liveConfig.hidePartnerText
            ? '<span class="muted-text">（リスニング集中モード中 — 音声を聞いて返答してみよう）</span>'
            : esc(turn.partnerEn);
        }
        if (pJa && !session.revealed) {
          pJa.classList.toggle("hidden", liveConfig.hidePartnerText);
        }
      });

      document.getElementById("btnSpeakPartner").addEventListener("click", function () {
        Audio.speak(turn.partnerEn, liveConfig.speed);
      });
      document.getElementById("btnSpeakPartnerSlow").addEventListener("click", function () {
        Audio.speak(turn.partnerEn, 0.72);
      });

      document.getElementById("btnToggleHint").addEventListener("click", function () {
        session.hintShown = !session.hintShown;
        const box = document.getElementById("keyChunkHint");
        if (box) box.classList.toggle("hidden", !session.hintShown);
      });

      document.getElementById("btnRevealAnswer").addEventListener("click", function () {
        Audio.playClick();
        revealAnswer(null);
      });

      const micBtn = document.getElementById("btnMicSpeak");
      if (micBtn) {
        micBtn.addEventListener("click", function () {
          const vBox = document.getElementById("liveVoiceBox");
          if (vBox) {
            vBox.classList.remove("hidden");
            vBox.innerHTML = '<span style="color:var(--emerald);font-weight:700;">🎙️ 聞いています… 短い英語で話してみてください</span>';
          }
          micBtn.disabled = true;
          micBtn.textContent = "🎙️ 聞き取り中...";

          Audio.startListening({
            lang: "en-US",
            onInterim: function (_cleaned, raw) {
              if (vBox) vBox.innerHTML = '<span style="color:var(--cyan);">認識中: "' + esc(raw) + '"</span>';
            },
            onFinal: function (_cleaned, raw) {
              const ev = evaluateSpokenPhrase(raw, turn.answerEn, turn.easyAlt);
              revealAnswer({ raw: raw, eval: ev });
            },
            onError: function (err) {
              micBtn.disabled = false;
              micBtn.textContent = "🎙️ 声に出してチェック";
              if (vBox) {
                vBox.classList.remove("hidden");
                vBox.innerHTML = '<span class="muted-text">音声をうまく拾えませんでした（' + esc(err) + '）。このまま「模範フレーズを見る」を押して声に出して練習してOKです！</span>';
              }
            },
            onEnd: function () {
              if (!session.revealed) {
                micBtn.disabled = false;
                micBtn.textContent = "🎙️ 声に出してチェック";
              }
            }
          });
        });
      }

      document.getElementById("btnSpeakModel").addEventListener("click", function () {
        Audio.speak(turn.answerEn, liveConfig.speed);
      });
      document.getElementById("btnSpeakModelSlow").addEventListener("click", function () {
        Audio.speak(turn.answerEn, 0.72);
      });
      document.getElementById("btnSpeakEasy").addEventListener("click", function () {
        Audio.speak(turn.easyAlt, liveConfig.speed);
      });

      document.getElementById("btnMarkFocus").addEventListener("click", function () {
        advanceTurn(true);
      });
      document.getElementById("btnNextTurn").addEventListener("click", function () {
        advanceTurn(false);
      });

      setKeyHandler(function (e) {
        if (e.code === "Space") {
          e.preventDefault();
          Audio.speak(session.revealed ? turn.answerEn : turn.partnerEn, liveConfig.speed);
        } else if (e.key === "h" || e.key === "H") {
          const btn = document.getElementById("btnToggleHint");
          if (btn) btn.click();
        } else if (e.key === "Enter") {
          e.preventDefault();
          if (!session.revealed) {
            revealAnswer(null);
          } else {
            advanceTurn(false);
          }
        }
      });
    }

    renderTurn();
  }

  function formatMMSS(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return String(m).padStart(2, "0") + ":" + String(rem).padStart(2, "0");
  }

  function getLivePhaseInfo(elapsedSec, targetSec) {
    const ratio = targetSec > 0 ? elapsedSec / targetSec : 0;
    if (ratio < 0.25) {
      return {
        badge: "PHASE 1 // ウォームアップ導入",
        tip: "まずは今練習したフレーズを1〜2個使って、リラックスして会話をスタート！"
      };
    }
    if (ratio < 0.62) {
      return {
        badge: "PHASE 2 // ハプニング＆アドリブ展開",
        tip: "予想外の展開や質問を楽しむ時間帯！詰まったら下の「会話を広げる」「聞き返し」カンペを見てOK。"
      };
    }
    if (ratio < 0.92) {
      return {
        badge: "PHASE 3 // 話題拡張＆自由キャッチボール",
        tip: "「Really? What about you?」や「Actually, in Japan...」で自分からも質問を返してみよう！"
      };
    }
    return {
      badge: "WRAP UP // 目標時間達成！振り返りタイム",
      tip: "素晴らしい" + Math.round(targetSec / 60) + "分完走！最後に「Let's wrap up and give me feedback!」と言ってフィードバックをもらおう。"
    };
  }

  function renderLiveReadyScreen(scene, session) {
    clearRuntimeHooks();
    const focusTurns = scene.turns.filter(function (t) { return session.focusIds[t.id]; });
    const promptTurns = focusTurns.length ? focusTurns.concat(scene.turns.filter(function (t) { return !session.focusIds[t.id]; })) : scene.turns;

    const timerState = {
      running: false,
      elapsedSec: 0,
      notifiedDone: false
    };

    function currentPromptText() {
      return buildEverydayLivePrompt(scene, liveConfig, promptTurns);
    }

    function updateTimerUi() {
      const targetSec = liveConfig.durationMin * 60;
      const pct = Math.min(100, Math.round((timerState.elapsedSec / Math.max(1, targetSec)) * 100));
      const phase = getLivePhaseInfo(timerState.elapsedSec, targetSec);
      const clockEl = document.getElementById("liveTimerClock");
      const barEl = document.getElementById("liveTimerBar");
      const badgeEl = document.getElementById("liveTimerPhase");
      const tipEl = document.getElementById("liveTimerTip");
      const startBtn = document.getElementById("btnLiveTimerToggle");

      if (clockEl) clockEl.textContent = formatMMSS(timerState.elapsedSec) + " / " + formatMMSS(targetSec);
      if (barEl) barEl.style.width = pct + "%";
      if (badgeEl) badgeEl.textContent = phase.badge;
      if (tipEl) tipEl.textContent = phase.tip;
      if (startBtn) {
        startBtn.textContent = timerState.running
          ? "⏸ 一時停止"
          : (timerState.elapsedSec > 0 ? "▶ 再開" : "▶ " + liveConfig.durationMin + "分タイマー開始");
      }
      const headDur = document.getElementById("readyHeadlineDuration");
      if (headDur) headDur.textContent = String(liveConfig.durationMin);
    }

    function stopLiveTimer() {
      timerState.running = false;
      if (activeTimerId) {
        clearInterval(activeTimerId);
        activeTimerId = null;
      }
      updateTimerUi();
    }

    function toggleLiveTimer() {
      if (timerState.running) {
        stopLiveTimer();
        return;
      }
      timerState.running = true;
      updateTimerUi();
      activeTimerId = setInterval(function () {
        timerState.elapsedSec += 1;
        const targetSec = liveConfig.durationMin * 60;
        if (!timerState.notifiedDone && timerState.elapsedSec >= targetSec) {
          timerState.notifiedDone = true;
          Audio.playComplete();
          showToast("🎉 " + liveConfig.durationMin + "分到達！『Let's wrap up and give me feedback!』で締めよう！");
        }
        updateTimerUi();
      }, 1000);
    }

    function renderReadyControlsAndPrompt() {
      const wrap = document.getElementById("readyDynamicConfig");
      if (!wrap) return;
      const previewWasOpen = (function () {
        const oldPre = document.getElementById("readyPromptPreview");
        return oldPre ? !oldPre.classList.contains("hidden") : false;
      })();

      wrap.innerHTML =
        '<div class="grid-2">' +
          '<div class="detail-box">' +
            '<div class="detail-label">1. Gemini Live の目標時間</div>' +
            '<div class="seg-group" id="readyDurationGroup">' +
              segBtn("5", "⏱️ 5分", String(liveConfig.durationMin)) +
              segBtn("10", "🔥 10分（標準）", String(liveConfig.durationMin)) +
              segBtn("15", "🚀 15分", String(liveConfig.durationMin)) +
            '</div>' +
          '</div>' +
          '<div class="detail-box">' +
            '<div class="detail-label">2. 会話の広げ方（脱・単調）</div>' +
            '<div class="seg-group" id="readyFlowGroup">' +
              segBtn("story", "🗺️ ストーリー展開", liveConfig.flowMode) +
              segBtn("freetalk", "💬 脱線フリートーク", liveConfig.flowMode) +
              segBtn("chain", "🎬 2シーン連戦", liveConfig.flowMode) +
            '</div>' +
          '</div>' +
        '</div>' +

        renderStoryPreviewBannerHtml(scene) +
        renderTopicChipsHtml() +

        '<div class="grid-2">' +
          '<div class="detail-box">' +
            '<div class="detail-label">3. Gemini Live の英語レベル</div>' +
            '<div class="seg-group" id="readyLevelGroup">' +
              segBtn("gentle", "🌱 やさしめ（ゆっくり・1文）", liveConfig.level) +
              segBtn("standard", "🌿 ふつう", liveConfig.level) +
              segBtn("realistic", "✈️ 海外リアル", liveConfig.level) +
            '</div>' +
          '</div>' +
          '<div class="detail-box">' +
            '<div class="detail-label">4. フィードバック方式</div>' +
            '<div class="seg-group" id="readyFeedbackGroup">' +
              segBtn("flow", "💬 会話優先（最後に3つ助言）", liveConfig.feedbackStyle) +
              segBtn("gentle_recast", "✏️ 毎ターン一言", liveConfig.feedbackStyle) +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="detail-box" style="border-color:rgba(52,211,153,0.4);background:rgba(16,185,129,0.08);">' +
          '<div class="detail-label" style="color:var(--emerald);">🚀 Gemini Live で ' + liveConfig.durationMin + '分間たっぷり話す手順</div>' +
          '<ol class="howto-list">' +
            '<li>下の緑ボタンで <strong>' + liveConfig.durationMin + '分間・展開プロンプト</strong> をコピーする</li>' +
            '<li>Gemini アプリに貼り付けて送信し、すぐ <strong>Live（音声会話）</strong> をONにする</li>' +
            '<li>下の <strong>ペースタイマー</strong> を押しておくと、会話しながら残り時間＆次の展開の目安が見えます</li>' +
            '<li>満足したら <code>Let\'s wrap up and give me feedback!</code> と言って今日の振り返りをもらおう！</li>' +
          '</ol>' +
          '<div class="btn-row" style="margin-top:12px;">' +
            '<button class="btn btn-emerald" id="btnCopyReadyPrompt">📋 ' + liveConfig.durationMin + '分間 Gemini Live プロンプトをコピー</button>' +
            '<button class="btn btn-ghost btn-sm" id="btnToggleReadyPrompt">👁️ プロンプトを確認</button>' +
          '</div>' +
          '<pre class="prompt-preview' + (previewWasOpen ? '' : ' hidden') + '" id="readyPromptPreview">' + esc(currentPromptText()) + '</pre>' +
        '</div>';

      document.querySelectorAll("#readyDurationGroup .seg-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          Audio.playClick();
          liveConfig.durationMin = Number(btn.dataset.val);
          saveLivePrefs();
          renderReadyControlsAndPrompt();
          updateTimerUi();
        });
      });

      document.querySelectorAll("#readyFlowGroup .seg-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          Audio.playClick();
          liveConfig.flowMode = btn.dataset.val;
          saveLivePrefs();
          renderReadyControlsAndPrompt();
        });
      });

      const toggleTwistBtn = document.getElementById("btnToggleTwist");
      if (toggleTwistBtn) {
        toggleTwistBtn.addEventListener("click", function () {
          Audio.playClick();
          liveConfig.enableTwist = !liveConfig.enableTwist;
          saveLivePrefs();
          renderReadyControlsAndPrompt();
        });
      }

      const shuffleBtn = document.getElementById("btnShuffleTwist");
      if (shuffleBtn) {
        shuffleBtn.addEventListener("click", function () {
          Audio.playClick();
          const nextTw = cycleSceneTwist(scene);
          renderReadyControlsAndPrompt();
          if (nextTw) showToast("🎲 展開を変更しました: " + nextTw.labelJa);
        });
      }

      document.querySelectorAll("#liveTopicChips .topic-chip").forEach(function (chip) {
        chip.addEventListener("click", function () {
          Audio.playClick();
          toggleLiveTopic(chip.dataset.topicId);
          renderReadyControlsAndPrompt();
        });
      });

      const clearTopicsBtn = document.getElementById("btnClearTopics");
      if (clearTopicsBtn) {
        clearTopicsBtn.addEventListener("click", function () {
          Audio.playClick();
          liveConfig.topics = [];
          saveLivePrefs();
          renderReadyControlsAndPrompt();
        });
      }

      document.querySelectorAll("#readyLevelGroup .seg-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          liveConfig.level = btn.dataset.val;
          saveLivePrefs();
          renderReadyControlsAndPrompt();
        });
      });

      document.querySelectorAll("#readyFeedbackGroup .seg-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          liveConfig.feedbackStyle = btn.dataset.val;
          saveLivePrefs();
          renderReadyControlsAndPrompt();
        });
      });

      document.getElementById("btnCopyReadyPrompt").addEventListener("click", function () {
        Audio.playClick();
        copyTextToClipboard(currentPromptText(), "📋 「" + scene.title + "」の " + liveConfig.durationMin + "分間 Gemini Live プロンプトをコピーしました！そのまま貼り付けて会話スタート！");
      });

      document.getElementById("btnToggleReadyPrompt").addEventListener("click", function () {
        const pre = document.getElementById("readyPromptPreview");
        if (pre) pre.classList.toggle("hidden");
      });
    }

    appRoot.innerHTML =
      '<div class="game-shell stack-lg">' +
        '<section class="card stack-md">' +
          '<div style="text-align:center;">' +
            '<span class="badge badge-reflex">PRE-FLIGHT COMPLETE // +' + session.earnedXp + ' XP</span>' +
            '<h1 style="margin:8px 0 6px;font-size:1.5rem;">🎉 口慣らし完了！ここから<span id="readyHeadlineDuration">' + liveConfig.durationMin + '</span>分間の実践会話へ</h1>' +
            '<p class="muted-text">最初の2分で「' + esc(scene.title) + '」のフレーズを使い、そのままハプニング＆話題拡張で単調にならずにたっぷり話しましょう。</p>' +
          '</div>' +

          '<div id="readyDynamicConfig" class="stack-md"></div>' +

          // Live Session Pace Timer & Phase Guide
          '<div class="live-timer-card">' +
            '<div class="live-timer-head">' +
              '<div>' +
                '<div class="detail-label" style="color:var(--cyan);">⏱️ Gemini Live ペースタイマー &amp; 進行ガイド</div>' +
                '<span class="badge badge-core" id="liveTimerPhase">PHASE 1 // ウォームアップ導入</span>' +
              '</div>' +
              '<div class="live-timer-clock" id="liveTimerClock">00:00 / ' + formatMMSS(liveConfig.durationMin * 60) + '</div>' +
            '</div>' +
            '<div class="progress-track"><div class="progress-fill" id="liveTimerBar" style="width:0%;background:var(--emerald)"></div></div>' +
            '<div class="muted-text" id="liveTimerTip" style="font-size:0.84rem;"></div>' +
            '<div class="btn-row">' +
              '<button class="btn btn-primary btn-sm" id="btnLiveTimerToggle">▶ ' + liveConfig.durationMin + '分タイマー開始</button>' +
              '<button class="btn btn-ghost btn-sm" id="btnLiveTimerReset">↺ リセット</button>' +
              '<button class="btn btn-secondary btn-sm" id="btnSpeakWrapUp">🔊 終了合図を聞く（Let\'s wrap up!）</button>' +
            '</div>' +
          '</div>' +

          '<div class="stack-md">' +
            '<div class="detail-label">🗣️ 今日ウォーミングアップしたフレーズ（導入の2分で気軽に試そう）</div>' +
            '<div class="phrase-recap-list">' +
              scene.turns.map(function (t) {
                const isFocus = !!session.focusIds[t.id];
                return (
                  '<div class="phrase-recap-item' + (isFocus ? ' is-focus' : '') + '">' +
                    '<div style="flex:1;">' +
                      '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                        (isFocus ? '<span class="badge badge-slow">⭐ 重点</span>' : '') +
                        '<strong style="font-size:0.98rem;">' + esc(t.answerEn) + '</strong>' +
                      '</div>' +
                      '<div class="muted-text" style="font-size:0.82rem;">' + esc(t.goalJa) + ' ／ 超シンプル: ' + esc(t.easyAlt) + '</div>' +
                    '</div>' +
                    '<button class="btn btn-secondary btn-sm btn-recap-speak" data-speak="' + esc(t.answerEn) + '">🔊</button>' +
                  '</div>'
                );
              }).join("") +
            '</div>' +
          '</div>' +

          '<div class="btn-row" style="justify-content:center;">' +
            '<button class="btn btn-secondary" id="btnReplayScene">🔁 このシーンをもう一度</button>' +
            '<button class="btn btn-ghost" id="btnBackToLiveHub">💬 別のシーンを選ぶ</button>' +
            '<button class="btn btn-ghost" id="btnBackHomeFromLive">🏠 ホームへ</button>' +
          '</div>' +
        '</section>' +

        renderCheatSheetSectionHtml() +
      '</div>';

    renderReadyControlsAndPrompt();
    updateTimerUi();
    bindCheatSheetEvents();

    document.getElementById("btnLiveTimerToggle").addEventListener("click", function () {
      Audio.playClick();
      toggleLiveTimer();
    });
    document.getElementById("btnLiveTimerReset").addEventListener("click", function () {
      Audio.playClick();
      timerState.elapsedSec = 0;
      timerState.notifiedDone = false;
      stopLiveTimer();
    });
    document.getElementById("btnSpeakWrapUp").addEventListener("click", function () {
      Audio.speak("Let's wrap up and give me feedback!", liveConfig.speed);
    });

    document.querySelectorAll(".btn-recap-speak").forEach(function (btn) {
      btn.addEventListener("click", function () {
        Audio.speak(btn.dataset.speak, liveConfig.speed);
      });
    });

    document.getElementById("btnReplayScene").addEventListener("click", function () {
      Audio.playClick();
      startConversationWarmup(scene);
    });
    document.getElementById("btnBackToLiveHub").addEventListener("click", function () {
      Audio.playClick();
      renderLiveHub();
    });
    document.getElementById("btnBackHomeFromLive").addEventListener("click", function () {
      Audio.playClick();
      navigate("dashboard");
    });
  }

  /* ========================================================================
     VIEW 2: MODE 1 — 瞬発力スプリント (REFLEX SPRINT)
     ======================================================================== */
  function renderSprintSetup() {
    clearRuntimeHooks();
    const st = Storage.getState();
    const words = Storage.getAllWords();
    const dueCount = SRS.countDue(words, st.srs);

    appRoot.innerHTML =
      '<div class="game-shell stack-lg">' +
        '<div class="card stack-md">' +
          '<div>' +
            '<span class="badge badge-core">MODE 1 // REFLEX SPRINT</span>' +
            '<h1 style="margin:8px 0 4px;font-size:1.45rem;">⚡ 瞬発力スプリント</h1>' +
            '<p class="muted-text">2.1秒以内の即答で「⚡ REFLEX」判定。正解しても時間がかかった単語はSRSが自動で優先復習します。</p>' +
          '</div>' +

          '<div class="detail-box">' +
            '<div class="detail-label">1. 出題トラック</div>' +
            '<div class="seg-group" data-cfg="track">' +
              segBtn("all", "すべて (" + words.length + ")", sprintConfig.track) +
              segBtn("review", "要復習SRS (" + dueCount + ")", sprintConfig.track) +
              segBtn("core", "基礎コア", sprintConfig.track) +
              segBtn("academic", "論文・学術", sprintConfig.track) +
              segBtn("toeic", "TOEIC実戦", sprintConfig.track) +
              segBtn("materials", "材料・宇宙", sprintConfig.track) +
            '</div>' +
          '</div>' +

          '<div class="detail-box">' +
            '<div class="detail-label">2. 出題方向（英会話・作文向けは「日→英」、リスニング瞬発は「👂 音声のみ」）</div>' +
            '<div class="seg-group" data-cfg="direction">' +
              segBtn("ja2en", "日 → 英（瞬発アウトプット）", sprintConfig.direction) +
              segBtn("en2ja", "英 → 日（リーディング即解）", sprintConfig.direction) +
              segBtn("listening", "👂 音声のみ → 日（リスニング即解）", sprintConfig.direction) +
              segBtn("mix", "ミックス", sprintConfig.direction) +
            '</div>' +
          '</div>' +

          '<div class="grid-2">' +
            '<div class="detail-box">' +
              '<div class="detail-label">3. 回答方式</div>' +
              '<div class="seg-group" data-cfg="inputMode">' +
                segBtn("choice", "4択スピード (1-4キー)", sprintConfig.inputMode) +
                segBtn("typing", "タイピング（日→英スペル）", sprintConfig.inputMode) +
                segBtn("voice", "🎙️ スピーキング発話（日→英・フィラー除去）", sprintConfig.inputMode) +
              '</div>' +
            '</div>' +

            '<div class="detail-box">' +
              '<div class="detail-label">4. 制限時間 / 問題数</div>' +
              '<div class="btn-row">' +
                '<div class="seg-group" data-cfg="timerSec">' +
                  segBtn("3", "3秒", String(sprintConfig.timerSec)) +
                  segBtn("5", "5秒", String(sprintConfig.timerSec)) +
                  segBtn("8", "8秒", String(sprintConfig.timerSec)) +
                  segBtn("0", "無制限", String(sprintConfig.timerSec)) +
                '</div>' +
                '<div class="seg-group" data-cfg="count">' +
                  segBtn("10", "10問", String(sprintConfig.count)) +
                  segBtn("15", "15問", String(sprintConfig.count)) +
                  segBtn("20", "20問", String(sprintConfig.count)) +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="btn-row" style="justify-content:flex-end;margin-top:6px;">' +
            '<button class="btn btn-primary" id="btnLaunchSprint">⚡ スプリント開始</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.querySelectorAll("[data-cfg]").forEach(function (group) {
      const key = group.dataset.cfg;
      group.querySelectorAll(".seg-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          group.querySelectorAll(".seg-btn").forEach(function (b) { b.classList.remove("active"); });
          btn.classList.add("active");
          const val = btn.dataset.val;
          sprintConfig[key] = (key === "timerSec" || key === "count") ? Number(val) : val;
        });
      });
    });

    document.getElementById("btnLaunchSprint").addEventListener("click", function () {
      Audio.playClick();
      startSprintSession({
        focusMode: sprintConfig.track === "review" ? "review" : "balanced",
        title: "瞬発力スプリント"
      });
    });
  }

  function segBtn(val, label, currentVal) {
    return '<button class="seg-btn' + (val === currentVal ? " active" : "") + '" data-val="' + esc(val) + '">' + esc(label) + "</button>";
  }

  function startSprintSession(opts) {
    clearRuntimeHooks();
    const cfg = {
      track: opts.track || sprintConfig.track,
      direction: opts.direction || sprintConfig.direction,
      inputMode: opts.inputMode || sprintConfig.inputMode,
      timerSec: typeof opts.timerSec === "number" ? opts.timerSec : sprintConfig.timerSec,
      count: opts.count || sprintConfig.count,
      focusMode: opts.focusMode || "balanced",
      title: opts.title || "瞬発力スプリント"
    };
    const st = Storage.getState();
    const allWords = Storage.getAllWords();
    let pool = allWords;

    if (opts.customQueue) {
      pool = opts.customQueue;
    } else if (cfg.track !== "all" && cfg.track !== "review") {
      pool = allWords.filter(function (w) { return w.track === cfg.track; });
    }

    const queue = opts.customQueue
      ? SRS.shuffle(opts.customQueue)
      : SRS.buildQueue(pool, st.srs, Math.min(cfg.count, pool.length), cfg.focusMode);

    if (!queue.length) {
      showToast("出題できる単語がありません。");
      renderSprintSetup();
      return;
    }

    const session = {
      title: cfg.title,
      cfg: cfg,
      queue: queue,
      index: 0,
      combo: 0,
      maxCombo: 0,
      correctCount: 0,
      earnedXp: 0,
      reactionList: [],
      weakWords: [],
      answered: false,
      elapsedMs: 0
    };

    function renderQuestion() {
      clearRuntimeHooks();
      const word = session.queue[session.index];
      const isTyping = cfg.inputMode === "typing";
      const isVoice = cfg.inputMode === "voice";
      const isFreeInput = isTyping || isVoice;
      const dir = isFreeInput
        ? "ja2en"
        : (cfg.direction === "mix"
          ? (Math.random() < 0.5 ? "ja2en" : "en2ja")
          : cfg.direction);
      const isListening = dir === "listening";

      session.answered = false;
      session.currentDir = dir;
      session.isTyping = isFreeInput;
      session.elapsedMs = 0;

      // Build 4 options with unique display labels (avoid duplicate en/ja custom-word distractors)
      let options = [];
      if (!isFreeInput) {
        const labelOf = function (w) { return (dir === "ja2en" ? (w.en || "") : (w.ja || "")).trim().toLowerCase(); };
        const usedLabels = {};
        usedLabels[labelOf(word)] = true;
        const candidates = SRS.shuffle(allWords.filter(function (w) { return w.id !== word.id && w.pos === word.pos; }))
          .concat(SRS.shuffle(allWords.filter(function (w) { return w.id !== word.id && w.pos !== word.pos; })));
        const distractors = [];
        for (let i = 0; i < candidates.length && distractors.length < 3; i++) {
          const lbl = labelOf(candidates[i]);
          if (lbl && !usedLabels[lbl]) {
            usedLabels[lbl] = true;
            distractors.push(candidates[i]);
          }
        }
        options = SRS.shuffle([word].concat(distractors));
      }

      const timerLimitMs = (isFreeInput && cfg.timerSec > 0)
        ? (cfg.timerSec + (isVoice ? 6 : 4)) * 1000
        : cfg.timerSec * 1000;

      const safeEn = word.en || "?";
      const safeSyns = Array.isArray(word.synonyms) ? word.synonyms : [];
      const promptText = dir === "ja2en"
        ? word.ja
        : (isListening ? "👂 音声を聞いて意味を即答" : safeEn);
      const hintSub = dir === "ja2en"
        ? (isFreeInput
            ? "頭文字ヒント: " + safeEn[0].toUpperCase() + "___ (" + safeEn.length + "文字) ・ " + word.pos + (isVoice ? " ・ um/uh等は自動除去" : "")
            : "品詞: " + word.pos + (safeSyns.length ? " ・ 類義語ヒント: " + safeSyns[0] : ""))
        : (isListening
            ? "品詞: " + word.pos + " ・ Spaceキーで何度でも再生"
            : (word.ipa ? word.ipa + " ・ " + word.pos : word.pos));
      const dirBadge = isVoice
        ? "🎙️ 日 → 英語発話"
        : (isListening ? "👂 音声 → 日" : (dir === "ja2en" ? "日 → 英" : "英 → 日"));
      const recSupported = Audio.isRecognitionSupported();

      appRoot.innerHTML =
        '<div class="game-shell">' +
          '<div class="card">' +
            '<div class="game-topbar">' +
              '<div class="btn-row">' +
                '<button class="btn btn-ghost btn-sm" id="btnExitGame">← 終了</button>' +
                '<span style="font-weight:700;font-size:0.9rem;">' + esc(session.title) + '</span>' +
              '</div>' +
              '<div class="game-stats">' +
                '<span>' + (session.index + 1) + ' / ' + session.queue.length + '</span>' +
                '<span class="combo-badge" id="comboBadge">COMBO x' + session.combo + '</span>' +
                '<span class="stopwatch" id="stopwatch">0.00s</span>' +
              '</div>' +
            '</div>' +

            (timerLimitMs > 0
              ? '<div class="timer-bar-wrap"><div class="timer-bar" id="timerBar"></div></div>'
              : '') +

            '<div class="prompt-box">' +
              '<div class="prompt-meta">' +
                trackBadgeHtml(word.track) +
                '<span class="badge badge-new">' + dirBadge + '</span>' +
                tierBadgeHtml(SRS.getTier(Storage.getState().srs[word.id])) +
              '</div>' +
              '<h2 class="prompt-main">' + esc(promptText) + '</h2>' +
              '<div class="prompt-sub">' + esc(hintSub) + '</div>' +
              ((dir === "en2ja" || isListening)
                ? '<div style="margin-top:10px;"><button class="btn btn-secondary btn-sm" id="btnSpeakPrompt">🔊 発音を聞く (Space)</button></div>'
                : '') +
            '</div>' +

            (isVoice
              ? '<div class="stack-md">' +
                  '<div class="btn-row" style="justify-content:center;">' +
                    '<button class="btn btn-emerald" id="btnVoiceMic" ' + (recSupported ? '' : 'disabled') + '>🎙️ ' + (recSupported ? '押して英語で発話 (Space)' : 'このブラウザは音声認識未対応') + '</button>' +
                    '<button class="btn btn-ghost" type="button" id="btnGiveUp">分からない</button>' +
                  '</div>' +
                  '<div class="detail-box" id="voiceStatusBox" style="text-align:center;">' +
                    (recSupported
                      ? '<span class="muted-text">マイクボタンを押して英単語を声に出してください（um / uh 等のフィラーは自動クリーニングされます）</span>'
                      : '<span class="muted-text">Chrome / Edge で音声入力が使えます。下の入力欄からタイピング回答も可能です。</span>') +
                  '</div>' +
                  '<form class="typing-form" id="typingForm" autocomplete="off">' +
                    '<input class="text-input" id="typingInput" type="text" placeholder="認識結果または手入力で Enter..." />' +
                    '<button class="btn btn-primary" type="submit">判定</button>' +
                  '</form>' +
                '</div>'
              : (isTyping
                ? '<form class="typing-form" id="typingForm" autocomplete="off">' +
                    '<input class="text-input" id="typingInput" type="text" placeholder="英単語をタイピングして Enter..." autofocus />' +
                    '<button class="btn btn-primary" type="submit">回答</button>' +
                    '<button class="btn btn-ghost" type="button" id="btnGiveUp">分からない</button>' +
                  '</form>'
                : '<div class="options-grid" id="optionsGrid">' +
                    options.map(function (opt, idx) {
                      const label = dir === "ja2en" ? opt.en : opt.ja;
                      return (
                        '<button class="option-btn" data-opt-id="' + esc(opt.id) + '" data-idx="' + idx + '">' +
                          '<span class="option-key">' + (idx + 1) + '</span>' +
                          '<span>' + esc(label) + '</span>' +
                        '</button>'
                      );
                    }).join("") +
                  '</div>')) +

            '<div id="feedbackSlot"></div>' +
            '<div class="kbd-hint">' + (isVoice ? "Space: マイク開始(回答前) / 音声再生(回答後) ・ Enter: 判定 / 次へ" : (isTyping ? "Enter: 回答 / 次へ ・ Space(回答後): 音声再生" : "キーボード: 1〜4 で即答 ・ Enter で次へ ・ Space で音声再生")) + '</div>' +
          '</div>' +
        '</div>';

      // Auto-speak English prompt on en2ja or always on listening mode
      if (isListening || (dir === "en2ja" && Storage.getState().settings.autoSpeak)) {
        Audio.speak(word.en);
      }

      document.getElementById("btnExitGame").addEventListener("click", function () {
        navigate("sprint");
      });

      const speakPromptBtn = document.getElementById("btnSpeakPrompt");
      if (speakPromptBtn) {
        speakPromptBtn.addEventListener("click", function () { Audio.speak(word.en); });
      }

      // Live stopwatch & countdown bar (pauses automatically while Settings modal is open)
      let lastTick = performance.now();
      activeTimerId = setInterval(function () {
        const now = performance.now();
        if (session.answered || isModalOpen()) {
          lastTick = now;
          return;
        }
        session.elapsedMs += (now - lastTick);
        lastTick = now;
        const elapsed = session.elapsedMs;
        const sw = document.getElementById("stopwatch");
        if (sw) sw.textContent = (elapsed / 1000).toFixed(2) + "s";

        if (timerLimitMs > 0) {
          const leftRatio = Math.max(0, 1 - elapsed / timerLimitMs);
          const bar = document.getElementById("timerBar");
          if (bar) {
            bar.style.width = (leftRatio * 100).toFixed(1) + "%";
            bar.classList.toggle("warn", leftRatio < 0.45 && leftRatio >= 0.2);
            bar.classList.toggle("danger", leftRatio < 0.2);
          }
          if (elapsed >= timerLimitMs) {
            finalizeAnswer(false, null, elapsed, true);
          }
        }
      }, 50);

      function finalizeAnswer(isCorrect, chosenId, elapsedMs, isTimeout) {
        if (session.answered) return;
        session.answered = true;
        Audio.stopListening();
        clearInterval(activeTimerId);
        activeTimerId = null;

        const sw = document.getElementById("stopwatch");
        if (sw) sw.textContent = (elapsedMs / 1000).toFixed(2) + "s";

        if (!isFreeInput) {
          document.querySelectorAll("#optionsGrid .option-btn").forEach(function (b) {
            b.disabled = true;
            if (b.dataset.optId === word.id) b.classList.add("correct");
            else if (b.dataset.optId === chosenId && !isCorrect) b.classList.add("wrong");
          });
        } else {
          const inp = document.getElementById("typingInput");
          if (inp) inp.disabled = true;
          document.querySelectorAll("#typingForm button, #btnVoiceMic, #btnGiveUp").forEach(function (b) { b.disabled = true; });
        }

        if (isCorrect) {
          session.correctCount += 1;
          session.combo += 1;
          session.maxCombo = Math.max(session.maxCombo, session.combo);
          session.reactionList.push(elapsedMs);
        } else {
          session.combo = 0;
          session.weakWords.push(word);
        }

        const reflexLimit = isVoice ? 5200 : (isTyping ? 4200 : SRS.REFLEX_MS);
        const slowLimit = isVoice ? 8500 : (isTyping ? 7500 : SRS.GOOD_MS);
        const isReflex = isCorrect && elapsedMs <= reflexLimit;
        const isSlow = isCorrect && elapsedMs > slowLimit;
        if (isSlow) session.weakWords.push(word);

        const xpGain = isCorrect ? (isReflex ? 22 : 14) + Math.min(10, session.combo * 2) : 4;
        session.earnedXp += xpGain;

        const srsRes = Storage.recordWordAttempt(
          word.id, isCorrect, elapsedMs, isFreeInput, word.track, xpGain, session.combo
        );
        updateHud();

        if (isReflex) Audio.playReflex();
        else if (isCorrect) Audio.playCorrect(session.combo);
        else Audio.playWrong();

        if (Storage.getState().settings.autoSpeak) {
          activeSpeakTimeoutId = setTimeout(function () { Audio.speak(word.en); }, 180);
        }

        const cb = document.getElementById("comboBadge");
        if (cb) {
          cb.textContent = "COMBO x" + session.combo;
          if (isCorrect) {
            cb.classList.add("pop");
            setTimeout(function () { cb.classList.remove("pop"); }, 180);
          }
        }

        let verdictClass = "verdict-wrong";
        let verdictLabel = isTimeout ? "⏰ TIME UP" : "✕ MISS — ここで定着させよう";
        if (isReflex) {
          verdictClass = "verdict-reflex";
          verdictLabel = "⚡ REFLEX! " + (elapsedMs / 1000).toFixed(2) + "s (+" + xpGain + " XP)";
        } else if (isSlow) {
          verdictClass = "verdict-slow";
          verdictLabel = "🐢 SLOW CLEAR " + (elapsedMs / 1000).toFixed(2) + "s — 速度強化のため優先復習";
        } else if (isCorrect) {
          verdictClass = "verdict-good";
          verdictLabel = "✓ GOOD! " + (elapsedMs / 1000).toFixed(2) + "s (+" + xpGain + " XP)";
        }

        const slot = document.getElementById("feedbackSlot");
        slot.innerHTML =
          '<div class="feedback-card ' + (isCorrect ? "is-correct" : "is-wrong") + '">' +
            '<div class="verdict-row">' +
              '<span class="verdict-pill ' + verdictClass + '">' + verdictLabel + '</span>' +
              '<div class="btn-row">' +
                '<button class="btn btn-secondary btn-sm" id="btnSpeakAns">🔊 単語</button>' +
                (word.exampleEn ? '<button class="btn btn-secondary btn-sm" id="btnSpeakEx">🗣️ 例文</button>' : '') +
                '<button class="btn btn-primary btn-sm" id="btnNextQ">' + (session.index + 1 < session.queue.length ? "次へ (Enter) →" : "結果を見る →") + '</button>' +
              '</div>' +
            '</div>' +

            '<div style="margin-bottom:10px;">' +
              '<span style="font-size:1.3rem;font-weight:800;color:var(--cyan)">' + esc(word.en) + '</span>' +
              (word.ipa ? '<span class="lex-ipa">' + esc(word.ipa) + '</span>' : '') +
              '<span style="margin-left:10px;font-weight:700;">' + esc(word.ja) + '</span>' +
            '</div>' +

            '<div class="detail-grid">' +
              (word.synonyms && word.synonyms.length
                ? '<div class="detail-box"><div class="detail-label">類義語・言い換え</div><div class="btn-row">' +
                    word.synonyms.map(function (s) { return '<span class="chip">' + esc(s) + '</span>'; }).join("") +
                  '</div></div>'
                : '') +
              (word.morphology
                ? '<div class="detail-box"><div class="detail-label">語源・構造ヒント</div>' + esc(word.morphology) + '</div>'
                : '') +
              (word.collocations && word.collocations.length
                ? '<div class="detail-box"><div class="detail-label">頻出コロケーション</div>' + esc(word.collocations.join("  /  ")) + '</div>'
                : '') +
              (word.exampleEn
                ? '<div class="detail-box"><div class="detail-label">実戦例文</div><div style="font-weight:600;">' + esc(word.exampleEn) + '</div><div class="muted-text" style="margin-top:2px;">' + esc(word.exampleJa) + '</div></div>'
                : '') +
              (word.nuance
                ? '<div class="detail-box"><div class="detail-label">ニュアンス・使い分けポイント</div>' + esc(word.nuance) + '</div>'
                : '') +
            '</div>' +
          '</div>';

        document.getElementById("btnSpeakAns").addEventListener("click", function () { Audio.speak(word.en); });
        const exBtn = document.getElementById("btnSpeakEx");
        if (exBtn) exBtn.addEventListener("click", function () { Audio.speak(word.exampleEn); });
        document.getElementById("btnNextQ").addEventListener("click", goNext);
      }

      function goNext() {
        session.index += 1;
        if (session.index < session.queue.length) {
          renderQuestion();
        } else {
          renderSprintSummary();
        }
      }

      if (!isFreeInput) {
        document.querySelectorAll("#optionsGrid .option-btn").forEach(function (btn) {
          btn.addEventListener("click", function () {
            const elapsed = session.elapsedMs;
            finalizeAnswer(btn.dataset.optId === word.id, btn.dataset.optId, elapsed, false);
          });
        });
      } else {
        const form = document.getElementById("typingForm");
        const input = document.getElementById("typingInput");
        if (input && !isVoice) input.focus();
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          const val = Audio.cleanSpokenEnglish(input.value || "");
          const ok = isVoice
            ? matchesSpokenTarget(val, [], word.en)
            : val === Audio.cleanSpokenEnglish(word.en);
          finalizeAnswer(ok, null, session.elapsedMs, false);
        });
        document.getElementById("btnGiveUp").addEventListener("click", function () {
          finalizeAnswer(false, null, session.elapsedMs, false);
        });

        if (isVoice && recSupported) {
          const micBtn = document.getElementById("btnVoiceMic");
          const statusBox = document.getElementById("voiceStatusBox");
          let isRec = false;
          function triggerMic() {
            if (session.answered) return;
            if (isRec) {
              Audio.stopListening();
              isRec = false;
              micBtn.textContent = "🎙️ 押して英語で発話 (Space)";
              return;
            }
            isRec = true;
            micBtn.textContent = "🔴 聞き取り中... 英語で発話してください";
            statusBox.innerHTML = '<span style="color:var(--emerald);font-weight:700;">🎙️ Listening... 発話してください</span>';
            Audio.startListening({
              lang: "en-US",
              onInterim: function (cleaned, raw) {
                if (input) input.value = cleaned || raw;
                statusBox.innerHTML = '聞き取り中: <strong>' + esc(cleaned || raw) + '</strong>';
              },
              onFinal: function (cleaned, raw, alts) {
                isRec = false;
                micBtn.textContent = "🎙️ 押して英語で発話 (Space)";
                if (input) input.value = cleaned || raw;
                const removedNote = (raw.toLowerCase() !== cleaned && cleaned)
                  ? ' <span class="muted-text">(元発話: "' + esc(raw) + '" → 整形済)</span>'
                  : '';
                statusBox.innerHTML = '認識結果: <strong>' + esc(cleaned || raw) + '</strong>' + removedNote;
                const ok = matchesSpokenTarget(cleaned, alts, word.en);
                finalizeAnswer(ok, null, session.elapsedMs, false);
              },
              onError: function (err) {
                isRec = false;
                micBtn.textContent = "🎙️ 押して英語で発話 (Space)";
                statusBox.innerHTML = '<span style="color:var(--amber);">音声認識エラー (' + esc(err) + ')。再度マイクを押すか下の欄に入力してください。</span>';
              },
              onEnd: function () {
                isRec = false;
                if (!session.answered) micBtn.textContent = "🎙️ 押して英語で発話 (Space)";
              }
            });
          }
          micBtn.addEventListener("click", triggerMic);
          session.triggerMic = triggerMic;
        }
      }

      setKeyHandler(function (e) {
        if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) {
          if (e.key === "Enter" && session.answered) {
            e.preventDefault();
            goNext();
          }
          return;
        }
        if (!session.answered && !isFreeInput && ["1", "2", "3", "4"].includes(e.key)) {
          const idx = Number(e.key) - 1;
          const btn = document.querySelector('#optionsGrid .option-btn[data-idx="' + idx + '"]');
          if (btn) btn.click();
        } else if (session.answered && e.key === "Enter") {
          e.preventDefault();
          goNext();
        } else if (e.code === "Space") {
          e.preventDefault();
          if (!session.answered && isVoice && session.triggerMic) {
            session.triggerMic();
          } else {
            Audio.speak(word.en);
          }
        }
      });
    }

    function renderSprintSummary() {
      clearRuntimeHooks();
      Audio.playComplete();

      const acc = Math.round((session.correctCount / session.queue.length) * 100);
      const avgMs = session.reactionList.length
        ? Math.round(session.reactionList.reduce(function (a, b) { return a + b; }, 0) / session.reactionList.length)
        : null;
      if (avgMs) Storage.recordSessionReaction(avgMs, "sprint");

      // Deduplicate weak words
      const seen = {};
      const uniqueWeak = session.weakWords.filter(function (w) {
        if (seen[w.id]) return false;
        seen[w.id] = true;
        return true;
      });

      appRoot.innerHTML =
        '<div class="game-shell">' +
          '<div class="card stack-md">' +
            '<div style="text-align:center;">' +
              '<span class="badge badge-reflex">MISSION COMPLETE</span>' +
              '<h1 style="margin:8px 0 4px;font-size:1.6rem;">🎉 ' + esc(session.title) + ' 完了！</h1>' +
              '<p class="muted-text">獲得XP: +' + session.earnedXp + ' XP</p>' +
            '</div>' +

            '<div class="grid-3">' +
              '<div class="detail-box" style="text-align:center;"><div class="detail-label">正答率</div><div class="kpi-value" style="color:var(--emerald)">' + acc + '%</div><div class="kpi-sub">' + session.correctCount + ' / ' + session.queue.length + ' 問</div></div>' +
              '<div class="detail-box" style="text-align:center;"><div class="detail-label">平均反応速度</div><div class="kpi-value" style="color:var(--cyan)">' + (avgMs ? (avgMs / 1000).toFixed(2) + "s" : "--") + '</div><div class="kpi-sub">目標 &lt; 2.10s</div></div>' +
              '<div class="detail-box" style="text-align:center;"><div class="detail-label">最大コンボ</div><div class="kpi-value" style="color:var(--amber)">x' + session.maxCombo + '</div><div class="kpi-sub">集中力スコア</div></div>' +
            '</div>' +

            (uniqueWeak.length
              ? '<div class="detail-box">' +
                  '<div class="detail-label">⚡ 次回に優先復習する単語（ミス・反応が遅かった ' + uniqueWeak.length + ' 語）</div>' +
                  '<div class="stack-md" style="margin-top:8px;">' +
                    uniqueWeak.map(function (w) {
                      return '<div class="nuance-item"><span class="nuance-word">' + esc(w.en) + '</span><span>' + esc(w.ja) + '</span></div>';
                    }).join("") +
                  '</div>' +
                '</div>'
              : '<div class="detail-box" style="text-align:center;color:var(--emerald);font-weight:700;">🌟 パーフェクト＆高速反応！そのまま Gemini Live で使ってみよう！</div>') +

            '<div class="btn-row" style="justify-content:center;">' +
              (uniqueWeak.length ? '<button class="btn btn-emerald" id="btnRetryWeak">🔥 弱点 ' + uniqueWeak.length + ' 語だけ即リベンジ</button>' : '') +
              (uniqueWeak.length ? '<button class="btn btn-secondary" id="btnCopyWeakLive">📋 弱点語で Gemini Live 練習プロンプト</button>' : '') +
              '<button class="btn btn-primary" id="btnPlayAgain">もう1セット挑戦</button>' +
              '<button class="btn btn-secondary" id="btnBackHome">ホームへ戻る</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      const retryBtn = document.getElementById("btnRetryWeak");
      if (retryBtn) {
        retryBtn.addEventListener("click", function () {
          startSprintSession(Object.assign({}, session.cfg, { customQueue: uniqueWeak, title: "弱点リベンジスプリント" }));
        });
      }
      const copyWeakBtn = document.getElementById("btnCopyWeakLive");
      if (copyWeakBtn) {
        copyWeakBtn.addEventListener("click", function () {
          const prompt = buildGeminiLivePrompt(uniqueWeak, TRACK_LABELS[session.cfg.track] || session.cfg.track);
          copyTextToClipboard(prompt, "📋 弱点 " + uniqueWeak.length + " 語の Gemini Live 練習プロンプトをコピーしました！");
        });
      }
      document.getElementById("btnPlayAgain").addEventListener("click", function () {
        startSprintSession(Object.assign({}, session.cfg));
      });
      document.getElementById("btnBackHome").addEventListener("click", function () { navigate("dashboard"); });
    }

    renderQuestion();
  }

  /* ========================================================================
     VIEW 3: MODE 2 — 類義語・言い換えアリーナ (SYNONYM ARENA)
     ======================================================================== */
  function renderSynonymSetup() {
    clearRuntimeHooks();
    const totalArenas = (window.ORBIT_LEX.SYNONYM_ARENAS || []).length;
    appRoot.innerHTML =
      '<div class="game-shell stack-lg">' +
        '<div class="card stack-md">' +
          '<div>' +
            '<span class="badge badge-toeic">MODE 2 // SYNONYM & PARAPHRASE ARENA</span>' +
            '<h1 style="margin:8px 0 4px;font-size:1.45rem;">🔀 類義語・言い換えアリーナ</h1>' +
            '<p class="muted-text">TOEICの言い換え問題・論文での語彙バリエーション・似た単語のニュアンスの壁をゲームで攻略します。</p>' +
          '</div>' +

          '<div class="detail-box">' +
            '<div class="detail-label">トレーニング形式を選択</div>' +
            '<div class="seg-group" id="synSubMode">' +
              segBtn("context", "A. 文脈・ニュアンス選択（4語比較表つき）", synonymConfig.subMode) +
              segBtn("match", "B. 言い換えスピードマッチ（5ペア早押し）", synonymConfig.subMode) +
            '</div>' +
          '</div>' +

          '<div class="detail-box' + (synonymConfig.subMode === "match" ? " hidden" : "") + '" id="synTrackWrap">' +
            '<div class="detail-label">トピック絞り込み（文脈選択モード用）</div>' +
            '<div class="seg-group" id="synTrack">' +
              segBtn("all", "すべて (" + totalArenas + "問)", synonymConfig.track) +
              segBtn("academic", "論文・学術", synonymConfig.track) +
              segBtn("materials", "材料・宇宙", synonymConfig.track) +
              segBtn("toeic", "TOEIC頻出・トラップ", synonymConfig.track) +
              segBtn("core", "基礎・汎用", synonymConfig.track) +
            '</div>' +
          '</div>' +

          '<div class="btn-row" style="justify-content:flex-end;">' +
            '<button class="btn btn-primary" id="btnStartSyn">🔀 アリーナ開始</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.querySelectorAll("#synSubMode .seg-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll("#synSubMode .seg-btn").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        synonymConfig.subMode = b.dataset.val;
        const wrap = document.getElementById("synTrackWrap");
        if (wrap) wrap.classList.toggle("hidden", synonymConfig.subMode === "match");
      });
    });

    document.querySelectorAll("#synTrack .seg-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll("#synTrack .seg-btn").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        synonymConfig.track = b.dataset.val;
      });
    });

    document.getElementById("btnStartSyn").addEventListener("click", function () {
      Audio.playClick();
      if (synonymConfig.subMode === "match") startParaphraseMatch();
      else startSynonymContext();
    });
  }

  function startSynonymContext() {
    clearRuntimeHooks();
    const all = window.ORBIT_LEX.SYNONYM_ARENAS || [];
    const filtered = synonymConfig.track === "all"
      ? all
      : all.filter(function (q) { return q.track === synonymConfig.track; });
    const queue = SRS.shuffle(filtered).slice(0, 10);
    if (!queue.length) {
      showToast("出題できる問題がありません。");
      renderSynonymSetup();
      return;
    }

    let index = 0, correct = 0, combo = 0, earnedXp = 0, answered = false;

    function renderQ() {
      clearRuntimeHooks();
      const q = queue[index];
      const opts = SRS.shuffle(q.options);
      answered = false;

      const sentenceHtml = esc(q.promptEn).replace("___", '<span class="blank-slot" id="blankSlot">_____</span>');

      appRoot.innerHTML =
        '<div class="game-shell">' +
          '<div class="card">' +
            '<div class="game-topbar">' +
              '<div class="btn-row">' +
                '<button class="btn btn-ghost btn-sm" id="btnExitSyn">← 戻る</button>' +
                '<span style="font-weight:700;">' + esc(q.groupTitle) + '</span>' +
              '</div>' +
              '<div class="game-stats">' +
                '<span>' + (index + 1) + ' / ' + queue.length + '</span>' +
                '<span class="combo-badge">COMBO x' + combo + '</span>' +
              '</div>' +
            '</div>' +

            '<div class="prompt-box">' +
              '<div class="prompt-meta">' + trackBadgeHtml(q.track) + '<span class="badge badge-new">文脈に最適な1語を選択</span></div>' +
              '<p class="prompt-sentence">' + sentenceHtml + '</p>' +
              '<div class="prompt-sub" style="text-align:left;">' + esc(q.promptJa) + '</div>' +
            '</div>' +

            '<div class="options-grid" id="synOptions">' +
              opts.map(function (opt, i) {
                return '<button class="option-btn" data-val="' + esc(opt) + '" data-idx="' + i + '"><span class="option-key">' + (i + 1) + '</span><span>' + esc(opt) + '</span></button>';
              }).join("") +
            '</div>' +

            '<div id="synFeedback"></div>' +
            '<div class="kbd-hint">キーボード: 1〜4 で選択 ・ Enter で次へ</div>' +
          '</div>' +
        '</div>';

      document.getElementById("btnExitSyn").addEventListener("click", function () { renderSynonymSetup(); });

      function choose(val) {
        if (answered) return;
        answered = true;
        const isCorrect = val === q.answer;
        if (isCorrect) {
          correct += 1;
          combo += 1;
          Audio.playCorrect(combo);
        } else {
          combo = 0;
          Audio.playWrong();
        }
        const xp = isCorrect ? 18 : 5;
        earnedXp += xp;
        Storage.addActivity({ mode: "synonym", track: q.track, isCorrect: isCorrect, xp: xp, combo: combo });
        updateHud();

        const slot = document.getElementById("blankSlot");
        if (slot) slot.textContent = q.answer;

        if (Storage.getState().settings.autoSpeak) {
          Audio.speak(q.promptEn.replace("___", q.answer));
        }

        document.querySelectorAll("#synOptions .option-btn").forEach(function (b) {
          b.disabled = true;
          if (b.dataset.val === q.answer) b.classList.add("correct");
          else if (b.dataset.val === val && !isCorrect) b.classList.add("wrong");
        });

        document.getElementById("synFeedback").innerHTML =
          '<div class="feedback-card ' + (isCorrect ? "is-correct" : "is-wrong") + '">' +
            '<div class="verdict-row">' +
              '<span class="verdict-pill ' + (isCorrect ? "verdict-reflex" : "verdict-wrong") + '">' +
                (isCorrect ? "✓ 正解！ニュアンス完璧 (+" + xp + " XP)" : "✕ 正解は " + esc(q.answer)) +
              '</span>' +
              '<div class="btn-row">' +
                '<button class="btn btn-secondary btn-sm" id="btnSpeakFull">🔊 完成文を聞く</button>' +
                '<button class="btn btn-primary btn-sm" id="btnNextSyn">' + (index + 1 < queue.length ? "次へ (Enter) →" : "結果を見る →") + '</button>' +
              '</div>' +
            '</div>' +
            '<div class="detail-label" style="margin-bottom:8px;">4語のニュアンス比較（ここを押さえると最強！）</div>' +
            '<div class="nuance-list">' +
              q.nuances.map(function (n) {
                const isAns = matchesAnswerHeadword(n.word, q.answer);
                return '<div class="nuance-item' + (isAns ? " is-answer" : "") + '"><span class="nuance-word">' + esc(n.word) + '</span><span>' + esc(n.note) + '</span></div>';
              }).join("") +
            '</div>' +
          '</div>';

        document.getElementById("btnSpeakFull").addEventListener("click", function () {
          Audio.speak(q.promptEn.replace("___", q.answer));
        });
        document.getElementById("btnNextSyn").addEventListener("click", nextQ);
      }

      function nextQ() {
        index += 1;
        if (index < queue.length) renderQ();
        else renderSimpleSummary("類義語・ニュアンス選択", correct, queue.length, earnedXp, startSynonymContext, renderSynonymSetup);
      }

      document.querySelectorAll("#synOptions .option-btn").forEach(function (b) {
        b.addEventListener("click", function () { choose(b.dataset.val); });
      });

      setKeyHandler(function (e) {
        if (!answered && ["1", "2", "3", "4"].includes(e.key)) {
          const btn = document.querySelector('#synOptions .option-btn[data-idx="' + (Number(e.key) - 1) + '"]');
          if (btn) btn.click();
        } else if (answered && e.key === "Enter") {
          e.preventDefault();
          nextQ();
        }
      });
    }

    renderQ();
  }

  function startParaphraseMatch() {
    clearRuntimeHooks();
    const pairs = SRS.shuffle(window.ORBIT_LEX.PARAPHRASE_PAIRS || []).slice(0, 5);
    if (!pairs.length) {
      showToast("出題できるペアがありません。");
      renderSynonymSetup();
      return;
    }
    const leftCards = SRS.shuffle(pairs.map(function (p, i) { return { id: i, text: p.source, tag: p.tag }; }));
    const rightCards = SRS.shuffle(pairs.map(function (p, i) { return { id: i, text: p.target, hint: p.hint }; }));

    let selectedLeft = null;
    let selectedRight = null;
    let matchedCount = 0;
    let mistakes = 0;
    let elapsedMs = 0;
    let lastTick = performance.now();

    appRoot.innerHTML =
      '<div class="game-shell">' +
        '<div class="card">' +
          '<div class="game-topbar">' +
            '<div class="btn-row">' +
              '<button class="btn btn-ghost btn-sm" id="btnExitMatch">← 戻る</button>' +
              '<span style="font-weight:700;">⚡ 言い換えスピードマッチ（' + pairs.length + 'ペア）</span>' +
            '</div>' +
            '<div class="game-stats">' +
              '<span id="matchProg">0 / ' + pairs.length + '</span>' +
              '<span class="stopwatch" id="matchWatch">0.0s</span>' +
            '</div>' +
          '</div>' +
          '<p class="muted-text" style="margin-bottom:14px;">左のターゲット語と、右の言い換え表現（パラフレーズ）を素早くペアにしてください。</p>' +

          '<div class="match-grid">' +
            '<div class="match-col" id="leftCol">' +
              leftCards.map(function (c) {
                return '<button class="match-card" data-side="L" data-id="' + c.id + '">' + esc(c.text) + '<div style="font-size:0.72rem;color:var(--text-muted);font-weight:500;">' + esc(c.tag) + '</div></button>';
              }).join("") +
            '</div>' +
            '<div class="match-col" id="rightCol">' +
              rightCards.map(function (c) {
                return '<button class="match-card" data-side="R" data-id="' + c.id + '">' + esc(c.text) + '<div style="font-size:0.72rem;color:var(--text-muted);font-weight:500;">' + esc(c.hint) + '</div></button>';
              }).join("") +
            '</div>' +
          '</div>' +
          '<div id="matchDoneSlot"></div>' +
        '</div>' +
      '</div>';

    document.getElementById("btnExitMatch").addEventListener("click", renderSynonymSetup);

    activeTimerId = setInterval(function () {
      const now = performance.now();
      if (isModalOpen()) { lastTick = now; return; }
      elapsedMs += (now - lastTick);
      lastTick = now;
      const w = document.getElementById("matchWatch");
      if (w) w.textContent = (elapsedMs / 1000).toFixed(1) + "s";
    }, 100);

    function tryPair() {
      if (!selectedLeft || !selectedRight) return;
      const lEl = selectedLeft;
      const rEl = selectedRight;
      selectedLeft = null;
      selectedRight = null;

      if (lEl.dataset.id === rEl.dataset.id) {
        matchedCount += 1;
        lEl.classList.remove("selected");
        rEl.classList.remove("selected");
        lEl.classList.add("matched");
        rEl.classList.add("matched");
        lEl.disabled = true;
        rEl.disabled = true;
        Audio.playCorrect(matchedCount);
        Storage.addActivity({ mode: "synonym", isCorrect: true, xp: 14, combo: matchedCount });
        updateHud();
        document.getElementById("matchProg").textContent = matchedCount + " / " + pairs.length;

        if (matchedCount === pairs.length) {
          clearInterval(activeTimerId);
          activeTimerId = null;
          const totalSec = (elapsedMs / 1000).toFixed(2);
          Audio.playComplete();
          document.getElementById("matchDoneSlot").innerHTML =
            '<div class="feedback-card is-correct" style="text-align:center;">' +
              '<div class="verdict-pill verdict-reflex" style="margin-bottom:10px;">⚡ CLEAR! ' + totalSec + '秒（ミス ' + mistakes + ' 回）</div>' +
              '<div class="btn-row" style="justify-content:center;">' +
                '<button class="btn btn-primary" id="btnNextMatch">次の' + pairs.length + 'ペアに挑戦 →</button>' +
                '<button class="btn btn-secondary" id="btnBackSyn">アリーナメニューへ</button>' +
              '</div>' +
            '</div>';
          document.getElementById("btnNextMatch").addEventListener("click", startParaphraseMatch);
          document.getElementById("btnBackSyn").addEventListener("click", renderSynonymSetup);
        }
      } else {
        mistakes += 1;
        Audio.playWrong();
        Storage.addActivity({ mode: "synonym", isCorrect: false, xp: 0, combo: 0, countDaily: false });
        lEl.classList.remove("selected");
        rEl.classList.remove("selected");
        lEl.classList.add("shake");
        rEl.classList.add("shake");
        setTimeout(function () {
          lEl.classList.remove("shake");
          rEl.classList.remove("shake");
        }, 380);
      }
    }

    document.querySelectorAll(".match-card").forEach(function (card) {
      card.addEventListener("click", function () {
        if (card.disabled) return;
        Audio.playClick();
        if (card.dataset.side === "L") {
          if (selectedLeft) selectedLeft.classList.remove("selected");
          selectedLeft = card;
          card.classList.add("selected");
          const pairObj = pairs[Number(card.dataset.id)];
          if (pairObj && Storage.getState().settings.autoSpeak) Audio.speak(pairObj.source);
        } else {
          if (selectedRight) selectedRight.classList.remove("selected");
          selectedRight = card;
          card.classList.add("selected");
        }
        tryPair();
      });
    });
  }

  /* ========================================================================
     VIEW 4: MODE 3 — 瞬間チャンク・文章ビルダー (SENTENCE BUILDER)
     ======================================================================== */
  function renderSentenceSetup() {
    clearRuntimeHooks();
    appRoot.innerHTML =
      '<div class="game-shell stack-lg">' +
        '<div class="card stack-md">' +
          '<div>' +
            '<span class="badge badge-materials">MODE 3 // SENTENCE & COLLOCATION BUILDER</span>' +
            '<h1 style="margin:8px 0 4px;font-size:1.45rem;">🧩 瞬間チャンク・文章ビルダー</h1>' +
            '<p class="muted-text">文章作成力を「①語順の型 → ②自然な語の組み合わせ → ③瞬発タイピング作文」の3段階で鍛えます。</p>' +
          '</div>' +

          '<div class="detail-box">' +
            '<div class="detail-label">ステップを選択</div>' +
            '<div class="seg-group" id="sentSubMode">' +
              segBtn("puzzle", "Step 1: 語順パズル", sentenceConfig.subMode) +
              segBtn("collocation", "Step 2: コロケーション穴埋め", sentenceConfig.subMode) +
              segBtn("writing", "Step 3: 瞬間ライティング", sentenceConfig.subMode) +
            '</div>' +
          '</div>' +

          '<div class="detail-box">' +
            '<div class="detail-label">トピック絞り込み</div>' +
            '<div class="seg-group" id="sentTrack">' +
              segBtn("all", "すべて", sentenceConfig.track) +
              segBtn("inanimate", "⚡ 無生物主語（論文特化）", sentenceConfig.track) +
              segBtn("academic", "論文・学術", sentenceConfig.track) +
              segBtn("materials", "材料・宇宙", sentenceConfig.track) +
              segBtn("core", "基礎・汎用", sentenceConfig.track) +
              segBtn("toeic", "TOEIC実戦", sentenceConfig.track) +
            '</div>' +
          '</div>' +

          '<div class="btn-row" style="justify-content:flex-end;">' +
            '<button class="btn btn-primary" id="btnStartSent">🧩 ビルダー開始</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.querySelectorAll("#sentSubMode .seg-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll("#sentSubMode .seg-btn").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        sentenceConfig.subMode = b.dataset.val;
      });
    });

    document.querySelectorAll("#sentTrack .seg-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll("#sentTrack .seg-btn").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        sentenceConfig.track = b.dataset.val;
      });
    });

    document.getElementById("btnStartSent").addEventListener("click", function () {
      Audio.playClick();
      if (sentenceConfig.subMode === "puzzle") startChunkPuzzle();
      else if (sentenceConfig.subMode === "collocation") startCollocationDrill();
      else startInstantWriting();
    });
  }

  function filterSentencePool(all) {
    if (sentenceConfig.track === "all") return all;
    if (sentenceConfig.track === "inanimate") {
      return all.filter(function (x) { return !!x.inanimate; });
    }
    return all.filter(function (x) { return x.track === sentenceConfig.track; });
  }

  /* Step 1: Chunk Ordering Puzzle */
  function startChunkPuzzle() {
    clearRuntimeHooks();
    const all = window.ORBIT_LEX.CHUNK_PUZZLES || [];
    const pool = filterSentencePool(all);
    const queue = SRS.shuffle(pool.length ? pool : all).slice(0, 8);
    if (!queue.length) {
      showToast("出題できる問題がありません。");
      renderSentenceSetup();
      return;
    }

    let index = 0, correct = 0, earnedXp = 0;

    function renderPuzzle() {
      clearRuntimeHooks();
      const item = queue[index];
      const bank = SRS.shuffle(item.chunks.map(function (text, i) { return { id: i, text: text }; }));
      const placed = [];
      let checked = false;

      function goNextPuz() {
        index += 1;
        if (index < queue.length) renderPuzzle();
        else renderSimpleSummary("語順パズル", correct, queue.length, earnedXp, startChunkPuzzle, renderSentenceSetup);
      }

      function draw() {
        appRoot.innerHTML =
          '<div class="game-shell">' +
            '<div class="card">' +
              '<div class="game-topbar">' +
                '<div class="btn-row"><button class="btn btn-ghost btn-sm" id="btnExitPuz">← 戻る</button><span style="font-weight:700;">Step 1: 語順パズル</span></div>' +
                '<div class="game-stats"><span>' + (index + 1) + ' / ' + queue.length + '</span></div>' +
              '</div>' +

              '<div class="prompt-box">' +
                '<div class="prompt-meta">' + trackBadgeHtml(item.track) + '<span class="badge badge-new">下のチャンクを並べて英文を完成</span></div>' +
                '<div style="font-size:1.12rem;font-weight:700;">' + esc(item.ja) + '</div>' +
              '</div>' +

              '<div class="chunk-zone" id="placedZone">' +
                (placed.length
                  ? placed.map(function (c, pos) {
                      return '<button class="chunk-pill placed" data-remove="' + pos + '"' + (checked ? " disabled" : "") + '>' + esc(c.text) + '</button>';
                    }).join("")
                  : '<span class="muted-text">ここにチャンクをタップして並べてください...</span>') +
              '</div>' +

              '<div class="chunk-bank" id="bankZone">' +
                bank.map(function (c) {
                  const used = placed.some(function (p) { return p.id === c.id; });
                  return used
                    ? ""
                    : '<button class="chunk-pill" data-add="' + c.id + '"' + (checked ? " disabled" : "") + '>' + esc(c.text) + '</button>';
                }).join("") +
              '</div>' +

              '<div class="btn-row">' +
                '<button class="btn btn-primary" id="btnCheckPuz"' + (placed.length < item.chunks.length || checked ? " disabled" : "") + '>✓ 答え合わせ</button>' +
                '<button class="btn btn-ghost" id="btnClearPuz"' + (checked ? " disabled" : "") + '>やり直す</button>' +
              '</div>' +

              '<div id="puzFeedback"></div>' +
            '</div>' +
          '</div>';

        document.getElementById("btnExitPuz").addEventListener("click", renderSentenceSetup);
        document.getElementById("btnClearPuz").addEventListener("click", function () {
          if (checked) return;
          placed.length = 0;
          draw();
        });

        document.querySelectorAll("[data-add]").forEach(function (b) {
          b.addEventListener("click", function () {
            if (checked) return;
            const id = Number(b.dataset.add);
            const found = bank.find(function (x) { return x.id === id; });
            if (found) {
              Audio.playClick();
              placed.push(found);
              draw();
            }
          });
        });

        document.querySelectorAll("[data-remove]").forEach(function (b) {
          b.addEventListener("click", function () {
            if (checked) return;
            placed.splice(Number(b.dataset.remove), 1);
            draw();
          });
        });

        document.getElementById("btnCheckPuz").addEventListener("click", function () {
          if (checked) return;
          checked = true;
          document.getElementById("btnCheckPuz").disabled = true;
          document.getElementById("btnClearPuz").disabled = true;
          document.querySelectorAll(".chunk-pill").forEach(function (pill) { pill.disabled = true; });

          const userStr = placed.map(function (c) { return c.text; }).join(" ");
          const modelStr = item.chunks.join(" ");
          const isOk = userStr === modelStr;
          if (isOk) {
            correct += 1;
            Audio.playCorrect(correct);
          } else {
            Audio.playWrong();
          }
          const xp = isOk ? 20 : 6;
          earnedXp += xp;
          Storage.addActivity({ mode: "sentence", track: item.track, isCorrect: isOk, xp: xp, combo: isOk ? correct : 0 });
          updateHud();

          if (Storage.getState().settings.autoSpeak) Audio.speak(modelStr);

          document.getElementById("puzFeedback").innerHTML =
            '<div class="feedback-card ' + (isOk ? "is-correct" : "is-wrong") + '">' +
              '<div class="verdict-row">' +
                '<span class="verdict-pill ' + (isOk ? "verdict-reflex" : "verdict-wrong") + '">' +
                  (isOk ? "✓ 完璧な語順！ (+" + xp + " XP)" : "✕ 語順を確認しよう") +
                '</span>' +
                '<div class="btn-row">' +
                  '<button class="btn btn-secondary btn-sm" id="btnSpeakPuz">🔊 音声再生</button>' +
                  '<button class="btn btn-primary btn-sm" id="btnNextPuz">' + (index + 1 < queue.length ? "次へ (Enter) →" : "結果を見る →") + '</button>' +
                '</div>' +
              '</div>' +
              '<div class="detail-box" style="margin-bottom:8px;"><div class="detail-label">模範英文</div><div style="font-weight:700;color:var(--cyan)">' + esc(modelStr) + '</div></div>' +
              '<div class="detail-box"><div class="detail-label">使える構文テンプレート</div>' + esc(item.grammarNote) + '</div>' +
            '</div>';

          document.getElementById("btnSpeakPuz").addEventListener("click", function () { Audio.speak(modelStr); });
          document.getElementById("btnNextPuz").addEventListener("click", goNextPuz);
          setKeyHandler(function (ev) {
            if (ev.key === "Enter") {
              ev.preventDefault();
              goNextPuz();
            }
          });
        });
      }

      draw();
    }

    renderPuzzle();
  }

  /* Step 2: Collocation Fill-in */
  function startCollocationDrill() {
    clearRuntimeHooks();
    const all = window.ORBIT_LEX.COLLOCATIONS || [];
    const pool = filterSentencePool(all);
    const queue = SRS.shuffle(pool.length ? pool : all).slice(0, 10);
    if (!queue.length) {
      showToast("出題できる問題がありません。");
      renderSentenceSetup();
      return;
    }

    let index = 0, correct = 0, combo = 0, earnedXp = 0, answered = false;

    function renderQ() {
      clearRuntimeHooks();
      const q = queue[index];
      const opts = SRS.shuffle(q.options);
      answered = false;

      const sentenceHtml = esc(q.sentenceEn).replace("___", '<span class="blank-slot" id="colBlank">___</span>');

      appRoot.innerHTML =
        '<div class="game-shell">' +
          '<div class="card">' +
            '<div class="game-topbar">' +
              '<div class="btn-row"><button class="btn btn-ghost btn-sm" id="btnExitCol">← 戻る</button><span style="font-weight:700;">Step 2: コロケーション穴埋め</span></div>' +
              '<div class="game-stats"><span>' + (index + 1) + ' / ' + queue.length + '</span><span class="combo-badge">COMBO x' + combo + '</span></div>' +
            '</div>' +

            '<div class="prompt-box">' +
              '<div class="prompt-meta">' + trackBadgeHtml(q.track) + '<span class="badge badge-new">自然な語の組み合わせを選択</span></div>' +
              '<p class="prompt-sentence">' + sentenceHtml + '</p>' +
              '<div class="prompt-sub" style="text-align:left;">' + esc(q.sentenceJa) + '</div>' +
            '</div>' +

            '<div class="options-grid" id="colOpts">' +
              opts.map(function (o, i) {
                return '<button class="option-btn" data-val="' + esc(o) + '" data-idx="' + i + '"><span class="option-key">' + (i + 1) + '</span><span>' + esc(o) + '</span></button>';
              }).join("") +
            '</div>' +
            '<div id="colFeedback"></div>' +
          '</div>' +
        '</div>';

      document.getElementById("btnExitCol").addEventListener("click", renderSentenceSetup);

      function pick(val) {
        if (answered) return;
        answered = true;
        const isOk = val === q.answer;
        if (isOk) { correct += 1; combo += 1; Audio.playCorrect(combo); }
        else { combo = 0; Audio.playWrong(); }
        const xp = isOk ? 16 : 4;
        earnedXp += xp;
        Storage.addActivity({ mode: "sentence", track: q.track, isCorrect: isOk, xp: xp, combo: combo });
        updateHud();

        const b = document.getElementById("colBlank");
        if (b) b.textContent = q.answer;
        const fullEn = q.sentenceEn.replace("___", q.answer);
        if (Storage.getState().settings.autoSpeak) Audio.speak(fullEn);

        document.querySelectorAll("#colOpts .option-btn").forEach(function (btn) {
          btn.disabled = true;
          if (btn.dataset.val === q.answer) btn.classList.add("correct");
          else if (btn.dataset.val === val && !isOk) btn.classList.add("wrong");
        });

        document.getElementById("colFeedback").innerHTML =
          '<div class="feedback-card ' + (isOk ? "is-correct" : "is-wrong") + '">' +
            '<div class="verdict-row">' +
              '<span class="verdict-pill ' + (isOk ? "verdict-reflex" : "verdict-wrong") + '">' + (isOk ? "✓ ナイスコロケーション！ (+" + xp + " XP)" : "✕ 正解は " + esc(q.answer)) + '</span>' +
              '<div class="btn-row">' +
                '<button class="btn btn-secondary btn-sm" id="btnSpeakCol">🔊 音声</button>' +
                '<button class="btn btn-primary btn-sm" id="btnNextCol">' + (index + 1 < queue.length ? "次へ (Enter) →" : "結果を見る →") + '</button>' +
              '</div>' +
            '</div>' +
            '<div class="detail-box"><div class="detail-label">コロケーション解説</div>' + esc(q.explanation) + '</div>' +
          '</div>';

        document.getElementById("btnSpeakCol").addEventListener("click", function () { Audio.speak(fullEn); });
        document.getElementById("btnNextCol").addEventListener("click", nextQ);
      }

      function nextQ() {
        index += 1;
        if (index < queue.length) renderQ();
        else renderSimpleSummary("コロケーション穴埋め", correct, queue.length, earnedXp, startCollocationDrill, renderSentenceSetup);
      }

      document.querySelectorAll("#colOpts .option-btn").forEach(function (btn) {
        btn.addEventListener("click", function () { pick(btn.dataset.val); });
      });

      setKeyHandler(function (e) {
        if (!answered && ["1", "2", "3", "4"].includes(e.key)) {
          const btn = document.querySelector('#colOpts .option-btn[data-idx="' + (Number(e.key) - 1) + '"]');
          if (btn) btn.click();
        } else if (answered && e.key === "Enter") {
          e.preventDefault();
          nextQ();
        }
      });
    }

    renderQ();
  }

  /* Step 3: Instant Typing Writing */
  function startInstantWriting() {
    clearRuntimeHooks();
    const all = window.ORBIT_LEX.INSTANT_WRITING || [];
    const pool = filterSentencePool(all);
    const queue = SRS.shuffle(pool.length ? pool : all).slice(0, 8);
    if (!queue.length) {
      showToast("出題できる問題がありません。");
      renderSentenceSetup();
      return;
    }

    let index = 0, correct = 0, earnedXp = 0;

    function normalizeEn(str) {
      return String(str || "")
        .toLowerCase()
        .replace(/[.,!?;:'"()-]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    }

    function renderW() {
      clearRuntimeHooks();
      const item = queue[index];
      let hintVisible = false;
      let checked = false;

      appRoot.innerHTML =
        '<div class="game-shell">' +
          '<div class="card">' +
            '<div class="game-topbar">' +
              '<div class="btn-row"><button class="btn btn-ghost btn-sm" id="btnExitWr">← 戻る</button><span style="font-weight:700;">Step 3: 瞬間ライティング</span></div>' +
              '<div class="game-stats"><span>' + (index + 1) + ' / ' + queue.length + '</span></div>' +
            '</div>' +

            '<div class="prompt-box">' +
              '<div class="prompt-meta">' + trackBadgeHtml(item.track) + '<span class="badge badge-new">日本語を英語に瞬間タイピング</span></div>' +
              '<div style="font-size:1.18rem;font-weight:800;">' + esc(item.ja) + '</div>' +
              '<div class="btn-row" style="justify-content:center;margin-top:12px;">' +
                '<span class="muted-text">キーワード:</span>' +
                item.keywords.map(function (k) { return '<span class="chip">' + esc(k) + '</span>'; }).join("") +
              '</div>' +
              '<div id="patternHintBox" class="prompt-sub hidden" style="font-family:var(--font-mono);color:var(--amber);"></div>' +
            '</div>' +

            '<form class="typing-form" id="writeForm" autocomplete="off">' +
              '<input class="text-input" id="writeInput" type="text" placeholder="英文を入力して Enter..." autofocus />' +
              '<button class="btn btn-primary" type="submit" id="btnSubWr">判定する</button>' +
              '<button class="btn btn-secondary" type="button" id="btnShowHint">💡 型ヒント</button>' +
            '</form>' +
            '<div id="writeFeedback"></div>' +
          '</div>' +
        '</div>';

      document.getElementById("btnExitWr").addEventListener("click", renderSentenceSetup);
      const inp = document.getElementById("writeInput");
      inp.focus();

      document.getElementById("btnShowHint").addEventListener("click", function () {
        hintVisible = !hintVisible;
        const box = document.getElementById("patternHintBox");
        box.textContent = "型のヒント: " + item.patternHint;
        box.classList.toggle("hidden", !hintVisible);
      });

      document.getElementById("writeForm").addEventListener("submit", function (e) {
        e.preventDefault();
        if (checked) return;
        checked = true;
        inp.disabled = true;
        const subBtn = document.getElementById("btnSubWr");
        if (subBtn) subBtn.disabled = true;

        const userNorm = normalizeEn(inp.value);
        const allTargets = [item.modelEn].concat(item.acceptedPatterns || []).map(normalizeEn);
        const exactMatch = allTargets.some(function (t) { return t === userNorm; });

        // Ordered token-level LCS similarity (rejects scrambled word order & extra-word negation)
        const userWords = userNorm ? userNorm.split(" ") : [];
        let bestSim = 0;
        allTargets.forEach(function (t) {
          const sim = orderedSimilarity(userWords, t ? t.split(" ") : []);
          if (sim > bestSim) bestSim = sim;
        });
        const isPass = exactMatch || bestSim >= 0.85;

        if (isPass) { correct += 1; Audio.playCorrect(correct); }
        else Audio.playWrong();

        const xp = exactMatch ? 26 : (isPass ? 18 : 7);
        earnedXp += xp;
        Storage.addActivity({ mode: "sentence", track: item.track, isCorrect: isPass, xp: xp, combo: isPass ? correct : 0 });
        updateHud();

        if (Storage.getState().settings.autoSpeak) Audio.speak(item.modelEn);

        document.getElementById("writeFeedback").innerHTML =
          '<div class="feedback-card ' + (isPass ? "is-correct" : "is-wrong") + '">' +
            '<div class="verdict-row">' +
              '<span class="verdict-pill ' + (exactMatch ? "verdict-reflex" : (isPass ? "verdict-good" : "verdict-wrong")) + '">' +
                (exactMatch ? "⚡ PERFECT WRITING! (+" + xp + " XP)" : (isPass ? "✓ 通じる自然な英文！ (+" + xp + " XP)" : "✕ 模範文と比べてみよう")) +
              '</span>' +
              '<div class="btn-row">' +
                '<button class="btn btn-secondary btn-sm" id="btnSpeakModel">🔊 模範音声</button>' +
                '<button class="btn btn-primary btn-sm" id="btnNextWr">' + (index + 1 < queue.length ? "次へ (Enter) →" : "結果を見る →") + '</button>' +
              '</div>' +
            '</div>' +
            '<div class="detail-box" style="margin-bottom:8px;"><div class="detail-label">模範英文</div><div style="font-weight:700;color:var(--cyan);font-size:1.02rem;">' + esc(item.modelEn) + '</div></div>' +
            '<div class="detail-box"><div class="detail-label">ライティング＆会話ポイント</div>' + esc(item.tip) + '</div>' +
          '</div>';

        function goNextWr() {
          index += 1;
          if (index < queue.length) renderW();
          else renderSimpleSummary("瞬間ライティング", correct, queue.length, earnedXp, startInstantWriting, renderSentenceSetup);
        }

        document.getElementById("btnSpeakModel").addEventListener("click", function () { Audio.speak(item.modelEn); });
        document.getElementById("btnNextWr").addEventListener("click", goNextWr);
        setKeyHandler(function (ev) {
          if (ev.key === "Enter") {
            ev.preventDefault();
            goNextWr();
          }
        });
      });
    }

    renderW();
  }

  /* ========================================================================
     VIEW 5: MODE 4 — TOEIC PART 5 スピード演習 (PART 5 BLITZ)
     ======================================================================== */
  function renderPart5Setup() {
    clearRuntimeHooks();
    appRoot.innerHTML =
      '<div class="game-shell">' +
        '<div class="card stack-md">' +
          '<div>' +
            '<span class="badge badge-toeic">MODE 4 // TOEIC PART 5 SPEED BLITZ</span>' +
            '<h1 style="margin:8px 0 4px;font-size:1.45rem;">⏱️ TOEIC Part 5 スピード演習</h1>' +
            '<p class="muted-text">TOEIC 800点突破の鍵は、Part 5を「1問10秒以内」で正確に捌き、Part 7に時間を残すこと。品詞・前置詞・語彙トラップを理工・技術系文脈で反復します。</p>' +
          '</div>' +
          '<div class="grid-3">' +
            '<div class="detail-box"><div class="detail-label">目標ペース</div>1問 10秒以内</div>' +
            '<div class="detail-box"><div class="detail-label">収録パターン</div>品詞 / 前置詞vs接続詞 / 語彙トラップ</div>' +
            '<div class="detail-box"><div class="detail-label">出題数</div>ランダム 10問セット</div>' +
          '</div>' +
          '<div class="btn-row" style="justify-content:flex-end;">' +
            '<button class="btn btn-primary" id="btnStartP5">⏱️ Part 5 ブリッツ開始（10問）</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.getElementById("btnStartP5").addEventListener("click", function () {
      Audio.playClick();
      startPart5Session();
    });
  }

  function startPart5Session() {
    clearRuntimeHooks();
    const queue = SRS.shuffle(window.ORBIT_LEX.PART5_QUESTIONS || []).slice(0, 10);
    if (!queue.length) {
      showToast("出題できる問題がありません。");
      renderPart5Setup();
      return;
    }
    let index = 0, correct = 0, combo = 0, withinTarget = 0, earnedXp = 0, answered = false;

    function renderQ() {
      clearRuntimeHooks();
      const q = queue[index];
      const opts = SRS.shuffle(q.options);
      answered = false;
      let elapsedMs = 0;
      let lastTick = performance.now();
      const targetMs = (q.targetSec || 10) * 1000;

      const sentenceHtml = esc(q.sentence).replace("___", '<span class="blank-slot" id="p5Blank">_____</span>');

      appRoot.innerHTML =
        '<div class="game-shell">' +
          '<div class="card">' +
            '<div class="game-topbar">' +
              '<div class="btn-row"><button class="btn btn-ghost btn-sm" id="btnExitP5">← 終了</button><span style="font-weight:700;">TOEIC Part 5 Blitz</span></div>' +
              '<div class="game-stats"><span>' + (index + 1) + ' / ' + queue.length + '</span><span class="combo-badge">COMBO x' + combo + '</span><span class="stopwatch" id="p5Watch">0.0s</span></div>' +
            '</div>' +

            '<div class="timer-bar-wrap"><div class="timer-bar" id="p5Bar"></div></div>' +

            '<div class="prompt-box">' +
              '<div class="prompt-meta"><span class="badge badge-toeic">' + esc(q.category) + '</span><span class="badge badge-new">目標 ' + q.targetSec + '秒</span></div>' +
              '<p class="prompt-sentence">' + sentenceHtml + '</p>' +
            '</div>' +

            '<div class="options-grid" id="p5Opts">' +
              opts.map(function (o, i) {
                return '<button class="option-btn" data-val="' + esc(o) + '" data-idx="' + i + '"><span class="option-key">' + String.fromCharCode(65 + i) + '</span><span>' + esc(o) + '</span></button>';
              }).join("") +
            '</div>' +
            '<div id="p5Feedback"></div>' +
            '<div class="kbd-hint">キーボード: 1〜4 (または A〜D) で解答 ・ Enter で次へ</div>' +
          '</div>' +
        '</div>';

      document.getElementById("btnExitP5").addEventListener("click", renderPart5Setup);

      activeTimerId = setInterval(function () {
        const now = performance.now();
        if (answered || isModalOpen()) { lastTick = now; return; }
        elapsedMs += (now - lastTick);
        lastTick = now;
        const elapsed = elapsedMs;
        const w = document.getElementById("p5Watch");
        if (w) w.textContent = (elapsed / 1000).toFixed(1) + "s";
        const ratio = Math.max(0, 1 - elapsed / targetMs);
        const bar = document.getElementById("p5Bar");
        if (bar) {
          bar.style.width = (ratio * 100).toFixed(1) + "%";
          bar.classList.toggle("warn", ratio < 0.4 && ratio > 0);
          bar.classList.toggle("danger", ratio === 0);
        }
      }, 80);

      function pick(val) {
        if (answered) return;
        answered = true;
        clearInterval(activeTimerId);
        activeTimerId = null;

        const elapsed = elapsedMs;
        const isOk = val === q.answer;
        const fast = elapsed <= targetMs;

        if (isOk) {
          correct += 1;
          combo += 1;
          if (fast) withinTarget += 1;
          if (fast) Audio.playReflex();
          else Audio.playCorrect(combo);
        } else {
          combo = 0;
          Audio.playWrong();
        }

        const xp = isOk ? (fast ? 22 : 15) : 5;
        earnedXp += xp;
        Storage.addActivity({ mode: "part5", track: "toeic", isCorrect: isOk, xp: xp, combo: combo });
        updateHud();

        const b = document.getElementById("p5Blank");
        if (b) b.textContent = q.answer;
        const fullEn = q.sentence.replace("___", q.answer);
        if (Storage.getState().settings.autoSpeak) Audio.speak(fullEn);

        document.querySelectorAll("#p5Opts .option-btn").forEach(function (btn) {
          btn.disabled = true;
          if (btn.dataset.val === q.answer) btn.classList.add("correct");
          else if (btn.dataset.val === val && !isOk) btn.classList.add("wrong");
        });

        document.getElementById("p5Feedback").innerHTML =
          '<div class="feedback-card ' + (isOk ? "is-correct" : "is-wrong") + '">' +
            '<div class="verdict-row">' +
              '<span class="verdict-pill ' + (isOk ? (fast ? "verdict-reflex" : "verdict-slow") : "verdict-wrong") + '">' +
                (isOk
                  ? (fast ? "⚡ 目標時間内クリア！ " : "✓ 正解（ペース超過） ") + (elapsed / 1000).toFixed(1) + "s (+" + xp + " XP)"
                  : "✕ 正解は " + esc(q.answer) + " (" + (elapsed / 1000).toFixed(1) + "s)") +
              '</span>' +
              '<div class="btn-row">' +
                '<button class="btn btn-secondary btn-sm" id="btnSpeakP5">🔊 読み上げ</button>' +
                '<button class="btn btn-primary btn-sm" id="btnNextP5">' + (index + 1 < queue.length ? "次へ (Enter) →" : "結果を見る →") + '</button>' +
              '</div>' +
            '</div>' +
            '<div class="detail-box" style="margin-bottom:8px;"><div class="detail-label">和訳</div>' + esc(q.translation) + '</div>' +
            '<div class="detail-box"><div class="detail-label">瞬殺の根拠（文法・語彙解説）</div>' + esc(q.explanation) + '</div>' +
          '</div>';

        document.getElementById("btnSpeakP5").addEventListener("click", function () { Audio.speak(fullEn); });
        document.getElementById("btnNextP5").addEventListener("click", nextQ);
      }

      function nextQ() {
        index += 1;
        if (index < queue.length) renderQ();
        else renderSimpleSummary("TOEIC Part 5 ブリッツ（目標時間内正解: " + withinTarget + "問）", correct, queue.length, earnedXp, startPart5Session, renderPart5Setup);
      }

      document.querySelectorAll("#p5Opts .option-btn").forEach(function (btn) {
        btn.addEventListener("click", function () { pick(btn.dataset.val); });
      });

      setKeyHandler(function (e) {
        const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
        const k = e.key.toLowerCase();
        if (!answered && k in keyMap) {
          const btn = document.querySelector('#p5Opts .option-btn[data-idx="' + keyMap[k] + '"]');
          if (btn) btn.click();
        } else if (answered && e.key === "Enter") {
          e.preventDefault();
          nextQ();
        }
      });
    }

    renderQ();
  }

  /* Shared Summary Card for Modes 2-4 */
  function renderSimpleSummary(title, correct, total, earnedXp, onReplay, onMenu) {
    clearRuntimeHooks();
    Audio.playComplete();
    const acc = Math.round((correct / Math.max(1, total)) * 100);

    appRoot.innerHTML =
      '<div class="game-shell">' +
        '<div class="card stack-md" style="text-align:center;">' +
          '<div>' +
            '<span class="badge badge-reflex">SESSION COMPLETE</span>' +
            '<h1 style="margin:8px 0 4px;font-size:1.5rem;">🎉 ' + esc(title) + '</h1>' +
            '<p class="muted-text">獲得XP: +' + earnedXp + ' XP</p>' +
          '</div>' +
          '<div class="grid-2">' +
            '<div class="detail-box"><div class="detail-label">正答率</div><div class="kpi-value" style="color:var(--emerald)">' + acc + '%</div><div class="kpi-sub">' + correct + ' / ' + total + ' 問</div></div>' +
            '<div class="detail-box"><div class="detail-label">ステータス</div><div class="kpi-value" style="color:var(--cyan);font-size:1.25rem;">' + (acc >= 80 ? "🔥 絶好調！" : "📈 着実に成長中") + '</div><div class="kpi-sub">レーダーチャートに反映済み</div></div>' +
          '</div>' +
          '<div class="btn-row" style="justify-content:center;">' +
            '<button class="btn btn-primary" id="btnSumReplay">もう1セット挑戦</button>' +
            '<button class="btn btn-secondary" id="btnSumMenu">モード選択へ</button>' +
            '<button class="btn btn-ghost" id="btnSumHome">ホーム</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.getElementById("btnSumReplay").addEventListener("click", onReplay);
    document.getElementById("btnSumMenu").addEventListener("click", onMenu);
    document.getElementById("btnSumHome").addEventListener("click", function () { navigate("dashboard"); });
  }

  /* ========================================================================
     VIEW 6: LEXICON & CUSTOM WORD DECK (単語図鑑・マイ単語追加)
     ======================================================================== */
  function renderLexicon() {
    const st = Storage.getState();
    const words = Storage.getAllWords();

    appRoot.innerHTML =
      '<div class="stack-lg">' +
        '<div class="card">' +
          '<div class="game-topbar" style="margin-bottom:14px;">' +
            '<div>' +
              '<h1 style="margin:0;font-size:1.35rem;">📚 単語図鑑 & マイ単語追加</h1>' +
              '<p class="muted-text">収録語数 ' + words.length + ' 語（うちカスタム ' + st.customWords.length + ' 語）。授業資料や論文の単語を追加すると瞬発スプリント＆SRSに自動組み込みされます。</p>' +
            '</div>' +
            '<div class="seg-group" id="lexTabGroup">' +
              segBtn("browse", "単語を検索・復習", lexiconFilter.tab) +
              segBtn("add", "＋ マイ単語を追加", lexiconFilter.tab) +
            '</div>' +
          '</div>' +
          '<div id="lexBody"></div>' +
        '</div>' +
      '</div>';

    document.querySelectorAll("#lexTabGroup .seg-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        lexiconFilter.tab = b.dataset.val;
        renderLexicon();
      });
    });

    if (lexiconFilter.tab === "add") {
      renderAddWordView();
    } else {
      renderBrowseLexicon(words, st.srs);
    }
  }

  function renderBrowseLexicon(words, srsMap) {
    const body = document.getElementById("lexBody");

    function drawList() {
      const q = lexiconFilter.query.trim().toLowerCase();
      const filtered = words.filter(function (w) {
        if (lexiconFilter.track !== "all" && w.track !== lexiconFilter.track) return false;
        const tier = SRS.getTier(srsMap[w.id]);
        if (lexiconFilter.tier === "due") {
          if (!SRS.isDue(srsMap[w.id])) return false;
        } else if (lexiconFilter.tier !== "all" && tier !== lexiconFilter.tier) {
          return false;
        }
        if (q) {
          const hay = (w.en + " " + w.ja + " " + (w.synonyms || []).join(" ") + " " + (w.nuance || "")).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      const listEl = document.getElementById("lexListWrap");
      if (!filtered.length) {
        listEl.innerHTML = '<p class="muted-text" style="padding:20px;text-align:center;">条件に一致する単語がありません。</p>';
        return;
      }

      listEl.innerHTML =
        '<div class="muted-text" style="margin-bottom:10px;">表示中: ' + filtered.length + ' 語</div>' +
        '<div class="lex-list">' +
          filtered.map(function (w) {
            const c = srsMap[w.id];
            const tier = SRS.getTier(c);
            const speedStr = c && c.avgReactionMs ? (c.avgReactionMs / 1000).toFixed(2) + "s" : "--";
            return (
              '<div class="lex-item">' +
                '<div class="lex-head">' +
                  '<div>' +
                    '<span class="lex-word">' + esc(w.en) + '</span>' +
                    (w.ipa ? '<span class="lex-ipa">' + esc(w.ipa) + '</span>' : '') +
                  '</div>' +
                  '<div class="btn-row" style="gap:6px;">' +
                    '<button class="icon-btn" style="width:28px;height:28px;font-size:0.8rem;" data-speak="' + esc(w.en) + '" title="発音">🔊</button>' +
                    (w.isCustom ? '<button class="icon-btn" style="width:28px;height:28px;font-size:0.75rem;color:var(--coral);" data-del="' + esc(w.id) + '" title="削除">🗑</button>' : '') +
                  '</div>' +
                '</div>' +
                '<div style="font-weight:700;font-size:0.92rem;">' + esc(w.ja) + '</div>' +
                '<div class="btn-row" style="gap:6px;">' +
                  trackBadgeHtml(w.track) +
                  tierBadgeHtml(tier) +
                  '<span class="badge badge-new">反応: ' + speedStr + '</span>' +
                '</div>' +
                (w.synonyms && w.synonyms.length ? '<div class="muted-text">類義語: ' + esc(w.synonyms.join(", ")) + '</div>' : '') +
                (w.morphology ? '<div class="muted-text">語源: ' + esc(w.morphology) + '</div>' : '') +
                (w.exampleEn ? '<div style="font-size:0.82rem;color:var(--text-sub);margin-top:2px;">' + esc(w.exampleEn) + '</div>' : '') +
              '</div>'
            );
          }).join("") +
        '</div>';

      listEl.querySelectorAll("[data-speak]").forEach(function (b) {
        b.addEventListener("click", function () { Audio.speak(b.dataset.speak); });
      });

      listEl.querySelectorAll("[data-del]").forEach(function (b) {
        b.addEventListener("click", function () {
          Storage.deleteCustomWord(b.dataset.del);
          showToast("カスタム単語を削除しました");
          renderLexicon();
        });
      });
    }

    body.innerHTML =
      '<div class="lex-controls">' +
        '<input class="text-input" id="lexSearch" style="max-width:280px;padding:9px 13px;font-size:0.9rem;" placeholder="英単語・日本語・類義語で検索..." value="' + esc(lexiconFilter.query) + '" />' +
        '<div class="seg-group" id="lexTrackGrp">' +
          segBtn("all", "すべて", lexiconFilter.track) +
          segBtn("core", "基礎コア", lexiconFilter.track) +
          segBtn("academic", "論文・学術", lexiconFilter.track) +
          segBtn("toeic", "TOEIC", lexiconFilter.track) +
          segBtn("materials", "材料・宇宙", lexiconFilter.track) +
        '</div>' +
        '<div class="seg-group" id="lexTierGrp">' +
          segBtn("all", "全ステータス", lexiconFilter.tier) +
          segBtn("due", "要復習", lexiconFilter.tier) +
          segBtn("reflex", "瞬発マスター", lexiconFilter.tier) +
          segBtn("slow", "速度強化中", lexiconFilter.tier) +
          segBtn("learning", "学習中", lexiconFilter.tier) +
          segBtn("new", "未学習", lexiconFilter.tier) +
        '</div>' +
      '</div>' +
      '<div id="lexListWrap"></div>';

    document.getElementById("lexSearch").addEventListener("input", function (e) {
      lexiconFilter.query = e.target.value;
      drawList();
    });

    document.querySelectorAll("#lexTrackGrp .seg-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll("#lexTrackGrp .seg-btn").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        lexiconFilter.track = b.dataset.val;
        drawList();
      });
    });

    document.querySelectorAll("#lexTierGrp .seg-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll("#lexTierGrp .seg-btn").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        lexiconFilter.tier = b.dataset.val;
        drawList();
      });
    });

    drawList();
  }

  function renderAddWordView() {
    const body = document.getElementById("lexBody");
    body.innerHTML =
      '<div class="grid-2">' +
        '<form class="detail-box stack-md" id="singleAddForm">' +
          '<div class="detail-label">1語ずつ登録（授業・論文・Gemini Liveで出会った単語）</div>' +
          '<div class="form-grid">' +
            '<div class="field"><label>英単語 *</label><input name="en" required placeholder="例: quench" /></div>' +
            '<div class="field"><label>日本語訳 *</label><input name="ja" required placeholder="例: 焼入れする、急冷する" /></div>' +
            '<div class="field"><label>トラック</label><select name="track"><option value="academic">論文・学術</option><option value="materials">材料・宇宙</option><option value="toeic">TOEIC実戦</option><option value="core">基礎コア</option></select></div>' +
            '<div class="field"><label>品詞</label><input name="pos" placeholder="verb / noun / adj" value="verb" /></div>' +
          '</div>' +
          '<div class="field"><label>類義語（カンマ区切り・任意）</label><input name="synonyms" placeholder="rapidly cool, chill" /></div>' +
          '<div class="field"><label>例文（任意）</label><input name="exampleEn" placeholder="The heated steel was quenched in water." /></div>' +
          '<div class="field"><label>メモ・ニュアンス（任意）</label><input name="nuance" placeholder="annealing（徐冷）の反対で急冷する熱処理" /></div>' +
          '<button class="btn btn-primary" type="submit">＋ マイ単語に登録</button>' +
        '</form>' +

        '<form class="detail-box stack-md" id="bulkAddForm">' +
          '<div class="detail-label">まとめて一括登録（1行1語・タブまたは「=」区切り）</div>' +
          '<p class="muted-text">授業の単語リストやExcelからコピーしてそのまま貼り付けできます。<br/>書式：<code>英単語 = 日本語訳 = 例文(任意)</code></p>' +
          '<div class="field"><label>一括入力エリア</label><textarea name="bulk" rows="7" placeholder="quench = 焼入れする、急冷する = The steel was quenched in oil.&#10;tempering = 焼戻し = Tempering reduces brittleness.&#10;propellant = 推進剤"></textarea></div>' +
          '<div class="field"><label>登録先トラック</label><select name="track"><option value="academic">論文・学術</option><option value="materials">材料・宇宙</option><option value="toeic">TOEIC実戦</option><option value="core">基礎コア</option></select></div>' +
          '<button class="btn btn-emerald" type="submit">📥 一括インポート</button>' +
        '</form>' +
      '</div>';

    document.getElementById("singleAddForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const fd = new FormData(e.target);
      const added = Storage.addCustomWord({
        en: fd.get("en"),
        ja: fd.get("ja"),
        track: fd.get("track"),
        pos: fd.get("pos"),
        synonyms: fd.get("synonyms"),
        exampleEn: fd.get("exampleEn"),
        nuance: fd.get("nuance")
      });
      if (added) {
        showToast("「" + added.en + "」をマイ単語に登録しました！");
        renderLexicon();
      }
    });

    document.getElementById("bulkAddForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const fd = new FormData(e.target);
      const lines = String(fd.get("bulk") || "").split(/\r?\n/);
      const track = fd.get("track");
      let count = 0;
      lines.forEach(function (line) {
        const trimmed = line.trim();
        if (!trimmed) return;
        const sep = trimmed.indexOf("\t") !== -1 ? "\t" : "=";
        const parts = trimmed.split(sep);
        if (parts.length >= 2) {
          const added = Storage.addCustomWord({
            en: parts[0],
            ja: parts[1],
            exampleEn: parts.slice(2).join(sep),
            track: track
          });
          if (added) count += 1;
        }
      });
      if (count > 0) {
        showToast(count + " 語を一括登録しました！");
        renderLexicon();
      } else {
        showToast("登録できる行がありませんでした。書式を確認してください。");
      }
    });
  }

  /* ========================================================================
     SETTINGS MODAL & GLOBAL EVENTS
     ======================================================================== */
  function initSettingsModal() {
    const modal = document.getElementById("settingsModal");
    const st = Storage.getState();
    Audio.setConfig(st.settings);

    function syncModalUi() {
      const cur = Storage.getState();
      document.getElementById("setSfx").checked = !!cur.settings.sfxEnabled;
      document.getElementById("setAutoSpeak").checked = !!cur.settings.autoSpeak;
      document.querySelectorAll("#setSpeechRate .seg-btn").forEach(function (b) {
        b.classList.toggle("active", Number(b.dataset.rate) === Number(cur.settings.speechRate));
      });
      document.querySelectorAll("#setDailyGoal .seg-btn").forEach(function (b) {
        b.classList.toggle("active", Number(b.dataset.goal) === Number(cur.dailyGoal));
      });
    }

    let lastTriggerEl = null;

    function openSettingsModal() {
      lastTriggerEl = document.activeElement;
      syncModalUi();
      modal.classList.remove("hidden");
      document.getElementById("btnCloseSettings").focus();
    }

    function closeSettingsModal() {
      modal.classList.add("hidden");
      if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
        lastTriggerEl.focus();
      }
    }

    document.getElementById("btnOpenSettings").addEventListener("click", openSettingsModal);
    document.getElementById("btnCloseSettings").addEventListener("click", closeSettingsModal);

    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeSettingsModal();
    });

    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modal.classList.contains("hidden")) {
        e.preventDefault();
        closeSettingsModal();
      }
    });

    document.getElementById("setSfx").addEventListener("change", function (e) {
      Storage.updateSettings({ sfxEnabled: e.target.checked });
      updateHud();
    });

    document.getElementById("setAutoSpeak").addEventListener("change", function (e) {
      Storage.updateSettings({ autoSpeak: e.target.checked });
    });

    document.querySelectorAll("#setSpeechRate .seg-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        Storage.updateSettings({ speechRate: Number(b.dataset.rate) });
        syncModalUi();
        Audio.speak("Materials engineering and space exploration.");
      });
    });

    document.querySelectorAll("#setDailyGoal .seg-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        const state = Storage.getState();
        state.dailyGoal = Number(b.dataset.goal);
        Storage.updateSettings({});
        syncModalUi();
        if (currentView === "dashboard") renderDashboard();
      });
    });

    document.getElementById("btnToggleAudio").addEventListener("click", function () {
      const cur = Storage.getState().settings.sfxEnabled;
      Storage.updateSettings({ sfxEnabled: !cur });
      updateHud();
      showToast(!cur ? "効果音 ON" : "効果音 OFF");
    });

    document.getElementById("btnExportData").addEventListener("click", function () {
      const blob = new Blob([Storage.exportJSON()], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "orbit-lex-backup-" + getLocalDateStr() + ".json";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      showToast("バックアップJSONを保存しました");
    });

    document.getElementById("inputImportData").addEventListener("change", function (e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function () {
        try {
          Storage.importJSON(reader.result);
          syncModalUi();
          showToast("データを復元しました！");
          updateHud();
          navigate(currentView);
        } catch (err) {
          showToast("読み込み失敗: " + err.message);
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    document.getElementById("btnResetProgress").addEventListener("click", function () {
      if (window.confirm("学習記録・XP・SRS履歴を初期化しますか？（マイ単語帳は保持されます）")) {
        Storage.resetProgress();
        updateHud();
        closeSettingsModal();
        navigate("dashboard");
        showToast("学習記録を初期化しました");
      }
    });
  }

  /* -------------------- Bootstrap -------------------- */
  document.querySelectorAll("#mainNav .nav-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      Audio.playClick();
      navigate(btn.dataset.view);
    });
  });

  bindActivate(document.getElementById("brandHome"), function () {
    Audio.playClick();
    navigate("dashboard");
  });

  initSettingsModal();
  navigate("dashboard");

  // Register Service Worker for offline PWA use & automatic update refresh
  if ("serviceWorker" in navigator && (window.location.protocol === "https:" || window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")) {
    window.addEventListener("load", function () {
      const hadController = !!navigator.serviceWorker.controller;
      let reloadTriggered = false;
      let lastCheckMs = 0;

      navigator.serviceWorker.addEventListener("controllerchange", function () {
        if (!hadController || reloadTriggered) return;
        // Avoid interrupting an active quiz/warmup/timer; reload cleanly on next screen switch
        if (!activeKeyHandler && !activeTimerId) {
          reloadTriggered = true;
          showToast("✨ 最新版に自動更新しています...");
          setTimeout(function () { window.location.reload(); }, 250);
        } else {
          pendingAppReload = true;
          showToast("✨ 最新版を準備済み（画面切替で自動反映）");
        }
      });

      navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).then(function (reg) {
        function checkForUpdate() {
          const now = Date.now();
          if (now - lastCheckMs < 30000) return;
          lastCheckMs = now;
          reg.update().catch(function () {});
        }

        if (reg.waiting) {
          reg.waiting.postMessage({ type: "SKIP_WAITING" });
        }
        reg.addEventListener("updatefound", function () {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener("statechange", function () {
            if (nw.state === "installed" && navigator.serviceWorker.controller) {
              nw.postMessage({ type: "SKIP_WAITING" });
            }
          });
        });

        checkForUpdate();
        document.addEventListener("visibilitychange", function () {
          if (document.visibilityState === "visible") checkForUpdate();
        });
        window.addEventListener("online", checkForUpdate);
      }).catch(function () {});
    });
  }
})();
