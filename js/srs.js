/* ==========================================================================
   ORBIT LEX — Reaction-Time-Aware Spaced Repetition (SRS) Engine
   Combines SM-2 forgetting curve with recall speed (ms) so words you know
   but recall slowly are prioritized until they become true reflexes.
   ========================================================================== */
window.ORBIT_LEX = window.ORBIT_LEX || {};

window.ORBIT_LEX.SRS = (function () {
  const DAY_MS = 24 * 60 * 60 * 1000;
  const REFLEX_MS = 2100;   // <= 2.1s = Reflex level (瞬発マスター)
  const GOOD_MS = 3800;     // <= 3.8s = Solid recall; > 3.8s = Known (Slow)

  function createEmptyCard() {
    return {
      reps: 0,
      intervalDays: 0,
      easeFactor: 2.5,
      lapses: 0,
      nextReviewAt: 0,
      lastReviewedAt: 0,
      totalAttempts: 0,
      correctAttempts: 0,
      avgReactionMs: null,
      bestReactionMs: null
    };
  }

  /**
   * Compute recall quality (0-5) from correctness and reaction time.
   * For typing mode, thresholds are slightly more generous because typing takes longer.
   */
  function computeQuality(isCorrect, reactionMs, isTyping) {
    if (!isCorrect) return 1;
    const reflexLimit = isTyping ? 4200 : REFLEX_MS;
    const goodLimit = isTyping ? 7500 : GOOD_MS;

    if (reactionMs <= reflexLimit) return 5; // Instant reflex
    if (reactionMs <= goodLimit) return 4;   // Good recall
    return 3;                                // Slow recall -> review sooner!
  }

  function recordResult(existingCard, isCorrect, reactionMs, isTyping) {
    const now = Date.now();
    const card = Object.assign(createEmptyCard(), existingCard || {});
    const rawMs = (typeof reactionMs === "number" && isFinite(reactionMs)) ? reactionMs : 2500;
    const safeMs = Math.max(150, Math.min(30000, Math.round(rawMs)));
    // Normalize typing latency to choice-equivalent scale so fast typing earns Reflex tier
    const effectiveMs = isTyping ? Math.round(safeMs * 0.55) : safeMs;

    card.totalAttempts += 1;
    card.lastReviewedAt = now;

    if (isCorrect) {
      card.correctAttempts += 1;
      card.avgReactionMs = card.avgReactionMs == null
        ? effectiveMs
        : Math.round(card.avgReactionMs * 0.65 + effectiveMs * 0.35);
      card.bestReactionMs = card.bestReactionMs == null
        ? safeMs
        : Math.min(card.bestReactionMs, safeMs);
    }

    const quality = computeQuality(isCorrect, safeMs, !!isTyping);

    if (quality < 3) {
      card.reps = 0;
      card.lapses += 1;
      card.intervalDays = 0.08; // ~2 hours later
      card.easeFactor = Math.max(1.3, card.easeFactor - 0.2);
    } else {
      if (card.reps === 0) {
        card.intervalDays = quality === 5 ? 1.5 : (quality === 4 ? 1 : 0.4);
      } else if (card.reps === 1) {
        card.intervalDays = quality === 5 ? 4 : (quality === 4 ? 3 : 1);
      } else {
        const speedBonus = quality === 5 ? 1.15 : (quality === 3 ? 0.65 : 1.0);
        card.intervalDays = Math.min(90, +(card.intervalDays * card.easeFactor * speedBonus).toFixed(2));
      }
      card.reps += 1;
      card.easeFactor = Math.max(
        1.3,
        +(card.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))).toFixed(2)
      );
    }

    card.nextReviewAt = now + Math.round(card.intervalDays * DAY_MS);
    return { card, quality };
  }

  /**
   * Mastery tier for visual badges & filtering:
   * - 'new'      : Never practiced
   * - 'learning' : Still shaky (reps < 2 or accuracy < 65%)
   * - 'slow'     : Known (reps >= 2) but avg reaction time > 2.5s
   * - 'reflex'   : Mastered & fast (reps >= 2 and avgReactionMs <= 2500)
   */
  function getTier(card) {
    if (!card || !card.totalAttempts) return "new";
    const acc = card.correctAttempts / card.totalAttempts;
    if (card.reps >= 2 && acc >= 0.7 && card.avgReactionMs != null && card.avgReactionMs <= 2500) {
      return "reflex";
    }
    if (card.reps >= 2 && acc >= 0.65) {
      return "slow";
    }
    return "learning";
  }

  function getTierLabel(tier) {
    switch (tier) {
      case "reflex": return "瞬発マスター";
      case "slow": return "定着（速度強化中）";
      case "learning": return "学習中";
      default: return "未学習";
    }
  }

  function isDue(card, now) {
    if (!card || !card.totalAttempts) return false;
    return card.nextReviewAt <= (now || Date.now());
  }

  function countDue(words, srsMap) {
    const now = Date.now();
    let due = 0;
    for (let i = 0; i < words.length; i++) {
      if (isDue(srsMap[words[i].id], now)) due++;
    }
    return due;
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  /**
   * Build a smart prioritized drill queue:
   * 1. Due SRS cards (overdue first)
   * 2. Slow-recall cards (for reflex training)
   * 3. Learning / lapsed cards
   * 4. Unseen new cards
   * 5. Remaining cards (shuffled) if count still not met
   */
  function buildQueue(words, srsMap, count, focusMode) {
    const now = Date.now();
    const due = [];
    const slow = [];
    const learning = [];
    const fresh = [];
    const mastered = [];

    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      const c = srsMap[w.id];
      const tier = getTier(c);

      if (c && isDue(c, now)) {
        due.push({ w, urgency: now - c.nextReviewAt });
      } else if (tier === "slow") {
        slow.push(w);
      } else if (tier === "learning") {
        learning.push(w);
      } else if (tier === "new") {
        fresh.push(w);
      } else {
        mastered.push(w);
      }
    }

    due.sort(function (a, b) { return b.urgency - a.urgency; });
    const dueWords = due.map(function (x) { return x.w; });

    let ordered = [];
    if (focusMode === "review") {
      ordered = dueWords.concat(shuffle(learning), shuffle(slow), shuffle(fresh), shuffle(mastered));
    } else if (focusMode === "warmup") {
      // Warmup mixes known + slow + due words to wake up active retrieval fast
      ordered = shuffle(dueWords.concat(slow, learning)).concat(shuffle(fresh), shuffle(mastered));
    } else {
      // Balanced mix: prioritize due + slow/learning + fresh, keeping overflow in rest
      const dueSlice = dueWords.slice(0, Math.ceil(count * 0.45));
      const slowLearning = shuffle(slow.concat(learning));
      const slowSlice = slowLearning.slice(0, Math.ceil(count * 0.25));
      const freshSlice = shuffle(fresh);
      const rest = shuffle(
        dueWords.slice(dueSlice.length)
          .concat(slowLearning.slice(slowSlice.length), mastered)
      );
      ordered = dueSlice.concat(slowSlice, freshSlice, rest);
    }

    // Deduplicate while preserving priority, then slice and lightly shuffle
    const seen = {};
    const unique = [];
    for (let i = 0; i < ordered.length && unique.length < count; i++) {
      if (!seen[ordered[i].id]) {
        seen[ordered[i].id] = true;
        unique.push(ordered[i]);
      }
    }
    return shuffle(unique);
  }

  return {
    REFLEX_MS: REFLEX_MS,
    GOOD_MS: GOOD_MS,
    createEmptyCard: createEmptyCard,
    recordResult: recordResult,
    getTier: getTier,
    getTierLabel: getTierLabel,
    isDue: isDue,
    countDue: countDue,
    buildQueue: buildQueue,
    shuffle: shuffle
  };
})();
