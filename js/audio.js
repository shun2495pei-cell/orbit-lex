/* ==========================================================================
   ORBIT LEX — Audio Engine (Web Speech API TTS + Web Audio API Game SFX)
   Zero external audio assets required; works completely offline.
   ========================================================================== */
window.ORBIT_LEX = window.ORBIT_LEX || {};

window.ORBIT_LEX.Audio = (function () {
  let audioCtx = null;
  let preferredVoice = null;
  let sfxEnabled = true;
  let speechRate = 1.0;
  let activeRecognition = null;

  function isRecognitionSupported() {
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  function cleanSpokenEnglish(raw) {
    return String(raw || "")
      .toLowerCase()
      .replace(/[.,!?;:"'()\[\]]/g, " ")
      .replace(/\b(um+|uh+|er+|ah+|hmm+|you know|i mean|like|well|so|actually|basically)\b/gi, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function stopListening() {
    if (activeRecognition) {
      try { activeRecognition.onresult = null; activeRecognition.onerror = null; activeRecognition.onend = null; activeRecognition.abort(); } catch (e) {}
      activeRecognition = null;
    }
  }

  function startListening(opts) {
    stopListening();
    const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Rec) {
      if (opts && opts.onError) opts.onError("unsupported");
      return false;
    }
    try {
      stopSpeech();
      const rec = new Rec();
      rec.lang = (opts && opts.lang) || "en-US";
      rec.interimResults = true;
      rec.maxAlternatives = 3;
      rec.continuous = false;
      activeRecognition = rec;

      rec.onresult = function (event) {
        let interim = "";
        let finalText = "";
        const alts = [];
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          const t = res[0] ? res[0].transcript : "";
          if (res.isFinal) {
            finalText += " " + t;
            for (let a = 0; a < res.length; a++) {
              if (res[a] && res[a].transcript) alts.push(res[a].transcript);
            }
          } else {
            interim += " " + t;
          }
        }
        if (interim && opts && opts.onInterim) {
          opts.onInterim(cleanSpokenEnglish(interim), interim.trim());
        }
        if (finalText && opts && opts.onFinal) {
          const cleaned = cleanSpokenEnglish(finalText);
          const cleanedAlts = alts.map(cleanSpokenEnglish).filter(Boolean);
          opts.onFinal(cleaned, finalText.trim(), cleanedAlts);
        }
      };

      rec.onerror = function (ev) {
        activeRecognition = null;
        if (opts && opts.onError) opts.onError(ev && ev.error ? ev.error : "error");
      };

      rec.onend = function () {
        if (activeRecognition === rec) activeRecognition = null;
        if (opts && opts.onEnd) opts.onEnd();
      };

      rec.start();
      return true;
    } catch (e) {
      activeRecognition = null;
      if (opts && opts.onError) opts.onError("start-failed");
      return false;
    }
  }

  function ensureContext() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return;

    // Prefer crisp natural US/UK English voices
    const priorities = [
      function (v) { return /en-US/i.test(v.lang) && /Natural|Aria|Jenny|Google US/i.test(v.name); },
      function (v) { return /en-US/i.test(v.lang) && /Microsoft|Samantha|Alex|Google/i.test(v.name); },
      function (v) { return /en-US/i.test(v.lang); },
      function (v) { return /^en/i.test(v.lang); }
    ];

    for (let i = 0; i < priorities.length; i++) {
      const found = voices.find(priorities[i]);
      if (found) {
        preferredVoice = found;
        return;
      }
    }
  }

  if ("speechSynthesis" in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function speak(text, rateOverride) {
    if (!text || !("speechSynthesis" in window)) return false;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      utter.rate = rateOverride || speechRate || 1.0;
      utter.pitch = 1.0;
      if (!preferredVoice) loadVoices();
      if (preferredVoice) utter.voice = preferredVoice;
      window.speechSynthesis.speak(utter);
      return true;
    } catch (e) {
      return false;
    }
  }

  function stopSpeech() {
    stopListening();
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
  }

  function playTone(freq, durationSec, type, volume, delaySec) {
    if (!sfxEnabled) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + (delaySec || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume || 0.12, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  function playCorrect(combo) {
    // Rising harmonic pitch as combo increases
    const step = Math.min(combo || 1, 10);
    const base = 523.25 * Math.pow(1.045, step - 1); // C5 upward
    playTone(base, 0.11, "triangle", 0.12, 0);
    playTone(base * 1.25, 0.16, "sine", 0.11, 0.07);
  }

  function playReflex() {
    // Extra crisp double-chime for super fast (<2.1s) recall
    playTone(659.25, 0.09, "triangle", 0.12, 0);
    playTone(880.0, 0.11, "triangle", 0.12, 0.06);
    playTone(1046.5, 0.18, "sine", 0.11, 0.12);
  }

  function playWrong() {
    playTone(220, 0.14, "sawtooth", 0.07, 0);
    playTone(185, 0.2, "sawtooth", 0.06, 0.09);
  }

  function playClick() {
    playTone(440, 0.04, "sine", 0.05, 0);
  }

  function playComplete() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach(function (n, idx) {
      playTone(n, 0.22, "triangle", 0.11, idx * 0.09);
    });
  }

  function setConfig(cfg) {
    if (typeof cfg.sfxEnabled === "boolean") sfxEnabled = cfg.sfxEnabled;
    if (typeof cfg.speechRate === "number") speechRate = cfg.speechRate;
  }

  return {
    speak: speak,
    stopSpeech: stopSpeech,
    isRecognitionSupported: isRecognitionSupported,
    cleanSpokenEnglish: cleanSpokenEnglish,
    startListening: startListening,
    stopListening: stopListening,
    playCorrect: playCorrect,
    playReflex: playReflex,
    playWrong: playWrong,
    playClick: playClick,
    playComplete: playComplete,
    setConfig: setConfig
  };
})();
