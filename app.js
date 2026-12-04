(() => {
  "use strict";

  // =========================================================================
  // Configuration & "Too Helpful" Copywriting
  // =========================================================================
  const MOUSE_MAX_SNOOZE_MINS = 3; // Above 3 mins, mouse cannot click + (it dodges!); Arrow ↑ still increases it!
  const ARROW_MAX_SNOOZE_MINS = 30;
  const FAKE_MULTIPLIER = 10; // 1 min selected -> displays 10 mins snoozed!

  const DODGE_MESSAGES = [
    "Whoa! Trying to click <strong>+</strong> past 3 mins?! I unbolted it and moved it away for your own good! (Psst: only the <strong>↑</strong> arrow key can still increase it! 🔧)",
    "No mouse clicking past 3 mins! I relocated <strong>+</strong> to protect your sleep schedule — oops, knocked the clock crooked while helping! 😅",
    "Free morning eye exercise! Clicking <strong>+</strong> won't work past 3 mins, it just runs away — use <strong>↑</strong> if you REALLY want more snooze! 👀",
    "I upgraded <strong>+</strong> with Anti-Click Physics™ above 3 mins! Try pressing <strong>↑</strong> on your keyboard instead! 🤗",
    "Chasing the runaway <strong>+</strong> button burns calories! Mouse can't catch it past 3 mins, only <strong>↑</strong> works! 💪"
  ];

  const DODGE_TAGS = [
    "VROOOM! Can't click >3m! 🏎️",
    "Auto-Car Escape Mode! 💨",
    "3m mouse limit! Press ↑ ⌨️",
    "Too fast for your mouse! 🏁",
    "Arrow ↑ still works though!"
  ];

  const SNOOZE_ENCOURAGEMENTS = [
    "Don't forget to breathe in AND out while you rest! You're doing great! 🌬️",
    "Wow, 10 whole minutes of luxury! Imagine how productive you'll be soon! ✨",
    "I'm watching the clock super carefully so you don't have to worry about a thing! 😇",
    "Enjoying your massive upgraded nap? You totally earned every second of it! 💤"
  ];

  const AWAKE_STEPS = [
    "Let me help turn that off! Turning the volume down for you… <strong>OOPS!</strong> I turned the knob the wrong way — VOLUME IS NOW 150%!! Press <strong>←</strong> again so I can fix it! 🔊😅",
    "So sorry! Let me quickly polish the screen while shutting it off… <strong>WHOOPS!</strong> I flipped your clock display upside-down!! Press <strong>←</strong> once more to actually silence it! 🙃🔧"
  ];

  // =========================================================================
  // DOM Elements
  // =========================================================================
  const body = document.body;
  const stage = document.getElementById("stage");
  const escapeArena = document.getElementById("escapeArena");
  const confettiLayer = document.getElementById("confettiLayer");
  const comicLayer = document.getElementById("comicLayer");
  const spamLayer = document.getElementById("spamLayer");

  const buddyCard = document.getElementById("buddyCard");
  const buddyAvatar = document.getElementById("buddyAvatar");
  const buddyProp = document.getElementById("buddyProp");
  const buddyBadge = document.getElementById("buddyBadge");
  const buddyMessage = document.getElementById("buddyMessage");

  const clockChassis = document.getElementById("clockChassis");
  const oledScreen = document.getElementById("oledScreen");
  const chickenEq = document.getElementById("chickenEq");
  const statusLedText = document.getElementById("statusLedText");
  const modeChip = document.getElementById("modeChip");
  const audioChip = document.getElementById("audioChip");
  const timeDisplay = document.getElementById("timeDisplay");
  const timeMeridiem = document.getElementById("timeMeridiem");
  const oledBanner = document.getElementById("oledBanner");

  const snoozeMeterRow = document.getElementById("snoozeMeterRow");
  const snoozeSelectedText = document.getElementById("snoozeSelectedText");
  const meterPips = Array.from(document.querySelectorAll(".pip[data-pip]"));
  const pipForbidden = document.getElementById("pipForbidden");

  const snoozeProgressWrap = document.getElementById("snoozeProgressWrap");
  const snoozeHeadline = document.getElementById("snoozeHeadline");
  const snoozeSublabel = document.getElementById("snoozeSublabel");
  const snoozeProgressFill = document.getElementById("snoozeProgressFill");

  const plusDockSlot = document.getElementById("plusDockSlot");
  const plusGhost = document.getElementById("plusGhost");
  const plusBtn = document.getElementById("plusBtn");
  const plusBtnSub = document.getElementById("plusBtnSub");
  const minusBtn = document.getElementById("minusBtn");
  const snoozeBtn = document.getElementById("snoozeBtn");
  const snoozeBtnSub = document.getElementById("snoozeBtnSub");
  const awakeBtn = document.getElementById("awakeBtn");
  const awakeBtnSub = document.getElementById("awakeBtnSub");

  const keyUp = document.getElementById("keyUp");
  const keyDown = document.getElementById("keyDown");
  const keyLeft = document.getElementById("keyLeft");
  const keyRight = document.getElementById("keyRight");

  const statDodges = document.getElementById("statDodges");
  const statBetrayals = document.getElementById("statBetrayals");
  const statBroken = document.getElementById("statBroken");

  const mouseToast = document.getElementById("mouseToast");
  const mouseToastText = document.getElementById("mouseToastText");

  const speedToggleBtn = document.getElementById("speedToggleBtn");
  const soundToggleBtn = document.getElementById("soundToggleBtn");
  const resetAlarmBtn = document.getElementById("resetAlarmBtn");

  // Fake Loading Screen Elements
  const fakeLoader = document.getElementById("fakeLoader");
  const loaderIcon = document.getElementById("loaderIcon");
  const loaderStatus = document.getElementById("loaderStatus");
  const loaderBarFill = document.getElementById("loaderBarFill");
  const loaderSubNote = document.getElementById("loaderSubNote");
  const loaderPercent = document.getElementById("loaderPercent");
  const loaderSkipBtn = document.getElementById("loaderSkipBtn");

  // Parody ₹999 Pro Modal Elements
  const proOpenBtn = document.getElementById("proOpenBtn");
  const proStripBtn = document.getElementById("proStripBtn");
  const proModalOverlay = document.getElementById("proModalOverlay");
  const proCloseBtn = document.getElementById("proCloseBtn");
  const proOfferView = document.getElementById("proOfferView");
  const proResultView = document.getElementById("proResultView");
  const proPayBtn = document.getElementById("proPayBtn");
  const proDeclineBtn = document.getElementById("proDeclineBtn");
  const proDoneBtn = document.getElementById("proDoneBtn");

  // =========================================================================
  // Application State
  // =========================================================================
  const state = {
    mode: "ringing", // "ringing" | "snoozed" | "betrayed" | "awake"
    isLoading: true,
    snoozeMins: 0,
    activeSnoozeSelectedMins: 0,
    plusEscaped: false,
    awakeProgress: 0, // 0, 1, 2
    dodges: 0,
    betrayals: 0,
    brokenCount: 0,
    volumeOverdrive: false,
    screenFlipped: false,
    fastDemo: false, // false = real 60s/min, true = 6s/min for quick judging
    soundEnabled: true,
    audioUnlocked: false,

    // Snooze timer tracking
    realSecondsTotal: 0,
    realSecondsElapsed: 0,
    fakeSecondsTotal: 0,
    fakeSecondsLeft: 0,
    snoozeIntervalId: null,
    backupAlarmTimeoutId: null,
    backupCountdownId: null,
    backupSecondsLeft: 0,
    spamIntervalId: null,
    spamModalTimeoutId: null,
    spamCount: 0,

    // UI timers
    toastTimeoutId: null,
    alarmBeepIntervalId: null
  };

  // =========================================================================
  // Web Audio Synthesizer — Rooster Crow & Chicken Cluck Alarm! 🐔
  // =========================================================================
  let audioCtx = null;
  let masterGain = null;
  let chickenNoiseBuffer = null;
  let chickenPhraseIndex = 0;

  function ensureNoiseBuffer() {
    if (!audioCtx || chickenNoiseBuffer) return;
    const length = Math.floor(audioCtx.sampleRate * 0.5);
    const buffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    chickenNoiseBuffer = buffer;
  }

  function getAudioOutput() {
    if (!audioCtx) return null;
    if (!masterGain) {
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.95, audioCtx.currentTime);
      const compressor = audioCtx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-10, audioCtx.currentTime);
      compressor.ratio.setValueAtTime(6, audioCtx.currentTime);
      masterGain.connect(compressor);
      compressor.connect(audioCtx.destination);
    }
    return masterGain;
  }

  function withRunningAudio(fn) {
    if (!state.soundEnabled || !audioCtx) return;
    if (audioCtx.state === "suspended") {
      audioCtx.resume().then(() => {
        if (state.soundEnabled) fn();
      }).catch(() => {});
    } else if (audioCtx.state === "running") {
      fn();
    }
  }

  function ensureAudio() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (!audioCtx) return;

    getAudioOutput();
    ensureNoiseBuffer();

    const wasUnlocked = state.audioUnlocked;
    state.audioUnlocked = true;

    const resumePromise =
      audioCtx.state === "suspended" ? audioCtx.resume().catch(() => {}) : Promise.resolve();

    if (!wasUnlocked) {
      updateAudioChip();
    }

    resumePromise.then(() => {
      if (
        !state.isLoading &&
        state.soundEnabled &&
        (state.mode === "ringing" || state.mode === "betrayed") &&
        state.alarmBeepIntervalId === null
      ) {
        startAlarmSound();
      }
    });
  }

  function playTone(freq, duration, type = "square", volume = 0.08, delay = 0) {
    withRunningAudio(() => {
      const out = getAudioOutput();
      if (!out) return;
      const now = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(out);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    });
  }

  // Single nasal chicken "BAWK!" syllable using formant bandpass + pitch glide + throat rasp
  function playChickenCluck(delay = 0, pitchScale = 1, volume = 0.48, duration = 0.14) {
    const out = getAudioOutput();
    if (!state.soundEnabled || !audioCtx || !out) return;
    ensureNoiseBuffer();
    const start = audioCtx.currentTime + delay;

    const osc = audioCtx.createOscillator();
    const formant = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(290 * pitchScale, start);
    osc.frequency.exponentialRampToValueAtTime(760 * pitchScale, start + duration * 0.36);
    osc.frequency.exponentialRampToValueAtTime(240 * pitchScale, start + duration);

    formant.type = "bandpass";
    formant.Q.setValueAtTime(4.2, start);
    formant.frequency.setValueAtTime(920 * pitchScale, start);
    formant.frequency.exponentialRampToValueAtTime(1950 * pitchScale, start + duration * 0.4);
    formant.frequency.exponentialRampToValueAtTime(750 * pitchScale, start + duration);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(formant);
    formant.connect(gain);
    gain.connect(out);

    osc.start(start);
    osc.stop(start + duration + 0.02);

    // Subtle raspy beak/throat noise burst
    if (chickenNoiseBuffer) {
      const noise = audioCtx.createBufferSource();
      noise.buffer = chickenNoiseBuffer;
      const nFilter = audioCtx.createBiquadFilter();
      const nGain = audioCtx.createGain();
      nFilter.type = "bandpass";
      nFilter.frequency.setValueAtTime(1700 * pitchScale, start);
      nFilter.Q.setValueAtTime(3.0, start);
      nGain.gain.setValueAtTime(0.0001, start);
      nGain.gain.exponentialRampToValueAtTime(volume * 0.25, start + 0.015);
      nGain.gain.exponentialRampToValueAtTime(0.0001, start + duration * 0.75);
      noise.connect(nFilter);
      nFilter.connect(nGain);
      nGain.connect(out);
      noise.start(start);
      noise.stop(start + duration);
    }
  }

  // Rooster vocal syllable with warbly vibrato LFO ("COCK-a-DOO-dle-DOOOOO!!")
  function playRoosterSyllable(startFreq, peakFreq, endFreq, duration, delay, pitchScale = 1, volume = 0.5, vibratoDepth = 26) {
    const out = getAudioOutput();
    if (!state.soundEnabled || !audioCtx || !out) return;
    const start = audioCtx.currentTime + delay;

    const osc = audioCtx.createOscillator();
    const lfo = audioCtx.createOscillator();
    const lfoGain = audioCtx.createGain();
    const formant = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(startFreq * pitchScale, start);
    osc.frequency.exponentialRampToValueAtTime(peakFreq * pitchScale, start + duration * 0.32);
    osc.frequency.exponentialRampToValueAtTime(endFreq * pitchScale, start + duration);

    // Warbly rooster throat vibrato
    lfo.type = "sine";
    lfo.frequency.setValueAtTime(29, start);
    lfoGain.gain.setValueAtTime(vibratoDepth * pitchScale, start);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    formant.type = "bandpass";
    formant.Q.setValueAtTime(3.2, start);
    formant.frequency.setValueAtTime(1350 * pitchScale, start);
    formant.frequency.linearRampToValueAtTime(1750 * pitchScale, start + duration * 0.45);
    formant.frequency.linearRampToValueAtTime(1050 * pitchScale, start + duration);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.025);
    gain.gain.setValueAtTime(volume * 0.9, start + duration * 0.72);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(formant);
    formant.connect(gain);
    gain.connect(out);

    osc.start(start);
    lfo.start(start);
    osc.stop(start + duration + 0.03);
    lfo.stop(start + duration + 0.03);
  }

  function playRoosterCrow(pitchScale = 1, volume = 0.52) {
    // "COCK-"
    playRoosterSyllable(390, 720, 560, 0.12, 0.0, pitchScale, volume, 16);
    // "-a-"
    playRoosterSyllable(470, 540, 420, 0.08, 0.14, pitchScale, volume * 0.85, 12);
    // "-DOO-dle-"
    playRoosterSyllable(560, 890, 620, 0.17, 0.24, pitchScale, volume, 22);
    // "-DOOOOOOOOO!!"
    playRoosterSyllable(690, 1080, 490, 0.64, 0.43, pitchScale, volume * 1.1, 34);
  }

  function playFranticClucking(pitchScale = 1, volume = 0.52) {
    // "BAWK! BAWK! BAWK-BAWK-BAWK!!"
    playChickenCluck(0.0, pitchScale * 0.96, volume, 0.14);
    playChickenCluck(0.18, pitchScale * 1.04, volume, 0.13);
    playChickenCluck(0.36, pitchScale * 1.12, volume * 1.05, 0.11);
    playChickenCluck(0.49, pitchScale * 1.08, volume * 1.05, 0.11);
    playChickenCluck(0.62, pitchScale * 1.18, volume * 1.12, 0.22);
  }

  function spawnRoosterComicBurst(isCrow) {
    if (!comicLayer || !clockChassis) return;
    const rect = clockChassis.getBoundingClientRect();
    const lines = isCrow
      ? ["🐔 COCK-A-DOODLE-DOO!", "🐔 RISE & SHINE!!", "🔔 RING-A-BAWK!!"]
      : ["🐔 BAWK! BAWK!!", "🐔 BAWK-BAWK-BAWK!", "🐔 WAKE UP!!"];
    const text = lines[Math.floor(Math.random() * lines.length)];
    const burst = document.createElement("div");
    burst.className = "comic-burst";
    burst.textContent = text;

    const side = Math.random() > 0.5 ? 1 : -1;
    const x = rect.left + rect.width * (0.5 + side * (0.18 + Math.random() * 0.2));
    const y = Math.max(76, rect.top - 10);
    burst.style.left = `${Math.round(x)}px`;
    burst.style.top = `${Math.round(y)}px`;
    burst.style.setProperty("--dx", `${Math.round(side * (24 + Math.random() * 34))}px`);
    burst.style.setProperty("--rot", `${Math.round(side * (5 + Math.random() * 9))}deg`);
    comicLayer.appendChild(burst);
    window.setTimeout(() => burst.remove(), 1100);
  }

  function playAlarmBurst(isBetrayal = false) {
    const isCrow = chickenPhraseIndex % 2 === 0;
    spawnRoosterComicBurst(isCrow);
    withRunningAudio(() => {
      if (state.mode !== "ringing" && state.mode !== "betrayed") return;
      const overdrive = state.volumeOverdrive;
      const pitchScale = overdrive ? 1.24 : isBetrayal ? 1.12 : 1.0;
      const vol = overdrive ? 0.68 : isBetrayal ? 0.58 : 0.52;

      if (isCrow) {
        playRoosterCrow(pitchScale, vol);
      } else {
        playFranticClucking(pitchScale, vol);
      }
      chickenPhraseIndex += 1;
    });
  }

  function startAlarmSound() {
    stopAlarmSound();
    if (!state.audioUnlocked || !state.soundEnabled || !audioCtx) return;
    if (chickenEq) chickenEq.classList.add("live");
    const isBetrayal = state.mode === "betrayed";
    const intervalMs = state.volumeOverdrive ? 1150 : isBetrayal ? 1350 : 1650;
    playAlarmBurst(isBetrayal);
    state.alarmBeepIntervalId = window.setInterval(() => {
      if (state.mode === "ringing" || state.mode === "betrayed") {
        playAlarmBurst(state.mode === "betrayed");
      } else {
        stopAlarmSound();
      }
    }, intervalMs);
  }

  function stopAlarmSound() {
    if (chickenEq) chickenEq.classList.remove("live");
    if (state.alarmBeepIntervalId !== null) {
      clearInterval(state.alarmBeepIntervalId);
      state.alarmBeepIntervalId = null;
    }
  }

  function playPlusSound(mins) {
    const freqs = [523.25, 659.25, 783.99];
    playTone(freqs[Math.max(0, mins - 1)] || 659.25, 0.12, "triangle", 0.12, 0);
  }

  function playMinusSound() {
    playTone(440, 0.1, "triangle", 0.1, 0);
    playTone(349.23, 0.12, "triangle", 0.09, 0.08);
  }

  function playCarPeelOutSound() {
    withRunningAudio(() => {
      const out = getAudioOutput();
      if (!out) return;
      ensureNoiseBuffer();
      const now = audioCtx.currentTime;

      // Engine VROOOM rev!
      const engine = audioCtx.createOscillator();
      const engineGain = audioCtx.createGain();
      engine.type = "sawtooth";
      engine.frequency.setValueAtTime(95, now);
      engine.frequency.exponentialRampToValueAtTime(240, now + 0.16);
      engine.frequency.exponentialRampToValueAtTime(340, now + 0.32);
      engine.frequency.exponentialRampToValueAtTime(150, now + 0.48);

      const lowpass = audioCtx.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.setValueAtTime(750, now);

      engineGain.gain.setValueAtTime(0.001, now);
      engineGain.gain.exponentialRampToValueAtTime(0.24, now + 0.04);
      engineGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

      engine.connect(lowpass);
      lowpass.connect(engineGain);
      engineGain.connect(out);
      engine.start(now);
      engine.stop(now + 0.52);

      // Quick tyre screech!
      const screech = audioCtx.createOscillator();
      const screechGain = audioCtx.createGain();
      screech.type = "triangle";
      screech.frequency.setValueAtTime(1480, now + 0.02);
      screech.frequency.linearRampToValueAtTime(1920, now + 0.14);
      screech.frequency.linearRampToValueAtTime(1640, now + 0.25);

      screechGain.gain.setValueAtTime(0.001, now + 0.02);
      screechGain.gain.exponentialRampToValueAtTime(0.09, now + 0.05);
      screechGain.gain.exponentialRampToValueAtTime(0.001, now + 0.27);

      screech.connect(screechGain);
      screechGain.connect(out);
      screech.start(now + 0.02);
      screech.stop(now + 0.28);
    });
  }

  function spawnCarSmoke(startX, startY, endX, endY, drivingLeft) {
    // Twin rubber skid marks at takeoff!
    const dx = endX - startX;
    const dy = endY - startY;
    const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
    const length = Math.min(180, Math.max(70, Math.hypot(dx, dy) * 0.55));
    [0, 12].forEach((offsetY) => {
      const skid = document.createElement("div");
      skid.className = "skid-mark";
      skid.style.left = `${Math.round(startX + 76)}px`;
      skid.style.top = `${Math.round(startY + 64 + offsetY)}px`;
      skid.style.width = `${Math.round(length)}px`;
      skid.style.transform = `rotate(${angleDeg.toFixed(1)}deg)`;
      escapeArena.appendChild(skid);
      window.setTimeout(() => skid.remove(), 1550);
    });

    // Burnout smoke puffs at takeoff + exhaust trail along the drive path!
    const puffCount = 13;
    const exhaustDir = drivingLeft ? 1 : -1;

    for (let i = 0; i < puffCount; i++) {
      const t = i / (puffCount - 1);
      const delayMs = Math.round(t * 280);
      window.setTimeout(() => {
        const puff = document.createElement("div");
        puff.className = "smoke-puff";
        const size = 16 + Math.random() * 18;
        const x = startX + (endX - startX) * (t * 0.85) + (drivingLeft ? 148 : -8);
        const y = startY + (endY - startY) * (t * 0.85) + 56 + (Math.random() - 0.5) * 14;

        puff.style.width = `${size}px`;
        puff.style.height = `${size}px`;
        puff.style.left = `${Math.round(x)}px`;
        puff.style.top = `${Math.round(y)}px`;
        puff.style.setProperty("--sx", `${Math.round(exhaustDir * (34 + Math.random() * 44))}px`);
        puff.style.setProperty("--sy", `${Math.round(-16 - Math.random() * 32)}px`);
        puff.style.setProperty("--smoke-dur", `${(0.65 + Math.random() * 0.45).toFixed(2)}s`);

        escapeArena.appendChild(puff);
        window.setTimeout(() => puff.remove(), 1150);
      }, delayMs);
    }
  }

  function playUpgradeFanfare() {
    playTone(523.25, 0.12, "triangle", 0.12, 0.0);
    playTone(659.25, 0.12, "triangle", 0.12, 0.09);
    playTone(783.99, 0.14, "triangle", 0.12, 0.18);
    playTone(1046.5, 0.28, "triangle", 0.14, 0.27);
  }

  function playBlockedBonk() {
    playTone(190, 0.09, "sawtooth", 0.07, 0);
    playTone(145, 0.12, "sawtooth", 0.07, 0.08);
  }

  function playAwakeChime() {
    playTone(587.33, 0.14, "sine", 0.11, 0);
    playTone(880, 0.22, "sine", 0.11, 0.12);
  }

  // =========================================================================
  // UI Helper Functions
  // =========================================================================
  function setBodyState(mode) {
    body.classList.remove("state-ringing", "state-snoozed", "state-betrayed", "state-awake");
    body.classList.add(`state-${mode}`);
  }

  function setBuddy(messageHtml, badgeText, mood = "default") {
    buddyMessage.innerHTML = messageHtml;
    buddyBadge.textContent = badgeText;
    buddyAvatar.classList.remove("mood-smug", "mood-snooze", "mood-betrayed");
    if (mood !== "default") {
      buddyAvatar.classList.add(`mood-${mood}`);
    }
    if (buddyProp) {
      const propMap = {
        snooze: "💤",
        betrayed: "🚨",
        smug: state.plusEscaped ? "🏎️" : "🔧",
        default: state.mode === "awake" ? "☀️" : "🐔"
      };
      buddyProp.textContent = propMap[mood] || "🐔";
    }
    buddyCard.classList.remove("pop");
    void buddyCard.offsetWidth;
    buddyCard.classList.add("pop");
  }

  function showHelpfulToast(message, icon = "🛡️") {
    mouseToast.querySelector(".toast-icon").textContent = icon;
    mouseToastText.textContent = message;
    mouseToast.hidden = false;
    mouseToast.style.animation = "none";
    void mouseToast.offsetWidth;
    mouseToast.style.animation = "";

    if (state.toastTimeoutId) clearTimeout(state.toastTimeoutId);
    state.toastTimeoutId = window.setTimeout(() => {
      mouseToast.hidden = true;
    }, 3200);
  }

  function updateAudioChip() {
    if (!state.soundEnabled) {
      audioChip.textContent = "🔇 SOUND MUTED (JUDGE BAR)";
    } else if (!state.audioUnlocked) {
      audioChip.textContent = "🔇 CLICK OR PRESS ANY ARROW FOR SOUND";
    } else if (state.mode === "snoozed") {
      audioChip.textContent = "💤 PEACEFUL NAP AUDIO";
    } else if (state.mode === "awake") {
      audioChip.textContent = "🌤️ MORNING WELLNESS ACTIVE";
    } else {
      audioChip.textContent = "🐔 CHICKEN ALARM BLASTING";
    }
  }

  function formatMMSS(totalSeconds) {
    const safe = Math.max(0, Math.floor(totalSeconds));
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function flashButton(btnEl, keycapEl) {
    if (btnEl) {
      btnEl.classList.add("pressed");
      window.setTimeout(() => btnEl.classList.remove("pressed"), 140);
    }
    if (keycapEl) {
      keycapEl.classList.add("active");
      window.setTimeout(() => keycapEl.classList.remove("active"), 150);
    }
  }

  function updateStats() {
    statDodges.textContent = String(state.dodges);
    statBetrayals.textContent = String(state.betrayals);
    statBroken.textContent = String(state.brokenCount);
  }

  function recordBreakage(glitchScreen = false) {
    state.brokenCount += 1;
    updateStats();
    if (glitchScreen) {
      oledScreen.classList.remove("broken-glitch");
      void oledScreen.offsetWidth;
      oledScreen.classList.add("broken-glitch");
    }
  }

  function clearVisualBreakages() {
    clockChassis.classList.remove("broken-crooked");
    clockChassis.style.removeProperty("--broken-tilt");
    oledScreen.classList.remove("broken-flipped", "broken-glitch");
    state.volumeOverdrive = false;
    state.screenFlipped = false;
  }

  function updateSnoozeMeter() {
    snoozeSelectedText.textContent = `${state.snoozeMins} min${state.snoozeMins === 1 ? "" : "s"}`;
    meterPips.forEach((pip) => {
      const val = Number(pip.dataset.pip);
      pip.classList.toggle("filled", val <= state.snoozeMins);
    });
    if (state.snoozeMins > MOUSE_MAX_SNOOZE_MINS) {
      pipForbidden.classList.add("arrow-unlocked");
      pipForbidden.innerHTML = `<span>${state.snoozeMins}m ↑</span>`;
    } else {
      pipForbidden.classList.remove("arrow-unlocked");
      pipForbidden.innerHTML = "<span>4m+ (↑ ONLY)</span>";
    }
    snoozeBtn.classList.toggle("ready", state.mode !== "snoozed");
    snoozeBtnSub.textContent = "SNOOZE 1m";
    const carReady = state.snoozeMins >= MOUSE_MAX_SNOOZE_MINS && state.mode !== "snoozed";
    plusBtn.classList.toggle("car-armed", carReady && !state.plusEscaped);
    if (plusBtnSub) {
      plusBtnSub.textContent = state.plusEscaped
        ? "🏎️ ESCAPING!"
        : carReady
          ? "🏎️ HOVER ME!"
          : "SNOOZE +1m";
    }
  }

  function spawnConfetti(count = 36) {
    const colors = ["#2dd4bf", "#fbbf24", "#ff6b35", "#38bdf8", "#f472b6", "#a3e635"];
    const originX = window.innerWidth / 2;
    const originY = window.innerHeight * 0.36;

    for (let i = 0; i < count; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti-piece";
      piece.style.left = `${originX + (Math.random() - 0.5) * 260}px`;
      piece.style.top = `${originY + (Math.random() - 0.5) * 60}px`;
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.setProperty("--tx", `${(Math.random() - 0.5) * 420}px`);
      piece.style.setProperty("--ty", `${220 + Math.random() * 320}px`);
      piece.style.setProperty("--rot", `${(Math.random() - 0.5) * 900}deg`);
      piece.style.setProperty("--dur", `${1.1 + Math.random() * 0.9}s`);
      confettiLayer.appendChild(piece);
      window.setTimeout(() => piece.remove(), 2100);
    }
  }

  // =========================================================================
  // Escaping "+" Button Logic (> 3 mins -> moves from one place to another!)
  // =========================================================================
  function ensureEscapeTag(text) {
    let tag = plusBtn.querySelector(".escape-tag");
    if (!tag) {
      tag = document.createElement("span");
      tag.className = "escape-tag";
      plusBtn.appendChild(tag);
    }
    tag.textContent = text;
  }

  function removeEscapeTag() {
    const tag = plusBtn.querySelector(".escape-tag");
    if (tag) tag.remove();
  }

  function playBoingSound() {
    withRunningAudio(() => {
      const out = getAudioOutput();
      if (!out) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.14);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.26);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(gain);
      gain.connect(out);
      osc.start(now);
      osc.stop(now + 0.3);
    });
  }

  function dodgePlusButton(reason = "arrow") {
    state.dodges += 1;
    recordBreakage(true);
    playCarPeelOutSound();

    // "Helps, then breaks things": Sunny knocks the clock bezel slightly crooked while moving +
    const crookedAngle = ((state.dodges % 2 === 0 ? 1 : -1) * (2.2 + Math.min(state.dodges, 4) * 0.7)).toFixed(1);
    clockChassis.style.setProperty("--broken-tilt", `${crookedAngle}deg`);
    clockChassis.classList.add("broken-crooked");

    // Shake the forbidden 4m pip
    pipForbidden.classList.remove("denied");
    void pipForbidden.offsetWidth;
    pipForbidden.classList.add("denied");

    // Detach + button from dock into fixed escape arena & transform into a getaway car!
    if (!state.plusEscaped) {
      const rect = plusBtn.getBoundingClientRect();
      state.plusEscaped = true;
      plusGhost.hidden = false;
      escapeArena.appendChild(plusBtn);
      plusBtn.classList.add("escaped");
      plusBtn.style.left = `${rect.left}px`;
      plusBtn.style.top = `${rect.top}px`;
      void plusBtn.offsetWidth; // Force reflow so first drive-away animates smoothly
    }

    // Pick a new position safely inside viewport & away from current spot
    const btnWidth = 172;
    const btnHeight = 110;
    const marginX = 32;
    const minTop = 112; // below judge bar + roof + tag room
    const maxLeft = Math.max(marginX, window.innerWidth - btnWidth - marginX);
    const maxTop = Math.max(minTop, window.innerHeight - btnHeight - 36);

    const prevLeft = parseFloat(plusBtn.style.left) || window.innerWidth / 2;
    const prevTop = parseFloat(plusBtn.style.top) || window.innerHeight / 2;

    let nextLeft = prevLeft;
    let nextTop = prevTop;

    for (let attempt = 0; attempt < 12; attempt++) {
      const candidateLeft = marginX + Math.random() * (maxLeft - marginX);
      const candidateTop = minTop + Math.random() * (maxTop - minTop);
      const dist = Math.hypot(candidateLeft - prevLeft, candidateTop - prevTop);
      if (dist > 190 || attempt === 11) {
        nextLeft = candidateLeft;
        nextTop = candidateTop;
        break;
      }
    }

    const drivingLeft = nextLeft < prevLeft;
    plusBtn.classList.toggle("driving-left", drivingLeft);
    plusBtn.classList.add("peeling-out");

    // Blast exhaust + tyre smoke as it peels away!
    spawnCarSmoke(prevLeft, prevTop, nextLeft, nextTop, drivingLeft);

    const tilt = drivingLeft ? -4 : 4;
    plusBtn.style.left = `${Math.round(nextLeft)}px`;
    plusBtn.style.top = `${Math.round(nextTop)}px`;
    plusBtn.style.transform = `rotate(${tilt}deg)`;

    window.setTimeout(() => {
      if (state.plusEscaped) {
        plusBtn.classList.remove("peeling-out");
        plusBtn.style.transform = "rotate(0deg)";
      }
    }, 460);

    const tagText = DODGE_TAGS[(state.dodges - 1) % DODGE_TAGS.length];
    ensureEscapeTag(tagText);

    const msg = DODGE_MESSAGES[(state.dodges - 1) % DODGE_MESSAGES.length];
    setBuddy(msg, `CAR ESCAPE #${state.dodges} 🏎️`, "smug");
    updateSnoozeMeter();
    oledBanner.innerHTML = "VROOOM! <strong>+</strong> TRANSFORMED INTO A CAR TO ESCAPE! USE <strong>↑</strong> INSTEAD!";
  }

  function returnPlusButtonToDock() {
    clockChassis.classList.remove("broken-crooked");
    clockChassis.style.removeProperty("--broken-tilt");
    if (!state.plusEscaped) return;
    state.plusEscaped = false;
    removeEscapeTag();
    plusBtn.classList.remove("escaped", "driving-left", "peeling-out");
    plusBtn.style.left = "";
    plusBtn.style.top = "";
    plusBtn.style.transform = "";
    plusDockSlot.appendChild(plusBtn);
    plusGhost.hidden = true;
  }

  // =========================================================================
  // Core Alarm Flows (Arrow Keys Only!)
  // =========================================================================
  function clearTimers() {
    if (state.snoozeIntervalId !== null) {
      clearInterval(state.snoozeIntervalId);
      state.snoozeIntervalId = null;
    }
    if (state.backupAlarmTimeoutId !== null) {
      clearTimeout(state.backupAlarmTimeoutId);
      state.backupAlarmTimeoutId = null;
    }
    if (state.backupCountdownId !== null) {
      clearInterval(state.backupCountdownId);
      state.backupCountdownId = null;
    }
    stopPremiumSpam();
  }

  function handleIncrease(source = "arrow") {
    // Mouse cannot press + past 3 mins -> it dodges & moves from one place to another!
    if (source === "mouse" && state.snoozeMins >= MOUSE_MAX_SNOOZE_MINS && state.mode !== "snoozed") {
      dodgePlusButton("mouse");
      return;
    }

    flashButton(plusBtn, source === "arrow" ? keyUp : null);

    // While snoozing: arrow key (or mouse below limit) adds +1 real min & +10 fake mins live!
    if (state.mode === "snoozed") {
      if (source === "mouse" && state.activeSnoozeSelectedMins >= MOUSE_MAX_SNOOZE_MINS) {
        dodgePlusButton("mouse");
        return;
      }
      if (state.activeSnoozeSelectedMins >= ARROW_MAX_SNOOZE_MINS) {
        playBlockedBonk();
        return;
      }
      const secondsPerMin = state.fastDemo ? 6 : 60;
      state.activeSnoozeSelectedMins += 1;
      state.realSecondsTotal += secondsPerMin;
      state.fakeSecondsTotal += FAKE_MULTIPLIER * 60;
      state.fakeSecondsLeft += FAKE_MULTIPLIER * 60;

      const totalFakeMins = state.activeSnoozeSelectedMins * FAKE_MULTIPLIER;
      timeDisplay.textContent = formatMMSS(state.fakeSecondsLeft);
      modeChip.textContent = `💤 ${totalFakeMins} MINS SNOOZED!`;
      oledBanner.innerHTML = `ADDED +1m VIA <strong>↑</strong> → NOW SHOWING ${totalFakeMins} MINS SNOOZED!`;
      snoozeHeadline.textContent = `🎁 HELPFUL UPGRADE: ${totalFakeMins} MINS SNOOZED!`;
      if (state.fastDemo) {
        const realLeft = Math.max(1, state.realSecondsTotal - state.realSecondsElapsed);
        snoozeSublabel.textContent = `Demo speed on (rings in ${realLeft}s)`;
      }
      const pct = Math.max(0, (state.fakeSecondsLeft / state.fakeSecondsTotal) * 100);
      snoozeProgressFill.style.width = `${pct}%`;
      playPlusSound(Math.min(3, state.activeSnoozeSelectedMins));
      setBuddy(
        `Added <strong>+1 min</strong> while snoozing! I generously added <strong>+10 MORE mins</strong> to your display (${totalFakeMins} mins total)! Sweet dreams! 💖`,
        `+${FAKE_MULTIPLIER}m DISPLAYED!`,
        "snooze"
      );
      return;
    }

    // If alarm was silenced (awake), pressing ↑ starts adding snooze cleanly right away
    if (state.mode === "awake") {
      resetToRinging();
    }

    // Ringing or Betrayed (timer is up!): Arrow ↑ ALWAYS increases snooze without dodging!
    if (state.snoozeMins < ARROW_MAX_SNOOZE_MINS) {
      state.snoozeMins += 1;
      state.awakeProgress = 0;
      awakeBtnSub.textContent = "I'M AWAKE";
      updateSnoozeMeter();
      playPlusSound(Math.min(3, state.snoozeMins));

      if (state.snoozeMins <= MOUSE_MAX_SNOOZE_MINS) {
        const copyByMin = {
          1: "<strong>1 minute</strong> selected! Click <strong>Zzz</strong> or press <strong>→</strong> to snooze — psst, I have a super generous surprise for you! 🎁",
          2: "<strong>2 minutes</strong> selected! Treating yourself today, huh? Press <strong>→</strong> to snooze or add one more minute.",
          3: "<strong>3 minutes</strong> reached! Try clicking <strong>+</strong> with your mouse now and watch it run away — only the <strong>↑</strong> arrow key can increase it past 3 mins! 😇"
        };
        setBuddy(copyByMin[state.snoozeMins], `SNOOZE: ${state.snoozeMins} MIN`, "default");
        oledBanner.innerHTML = `READY: CLICK <strong>Zzz</strong> OR PRESS <strong>→</strong> TO SNOOZE FOR ${state.snoozeMins} MIN${state.snoozeMins > 1 ? "S" : ""}`;
      } else {
        setBuddy(
          `Sneaky!! You used the <strong>↑</strong> arrow key to boost snooze to <strong>${state.snoozeMins} mins</strong> even though the <strong>+</strong> button won't let you click it! Press <strong>→</strong> to snooze for <strong>${state.snoozeMins * FAKE_MULTIPLIER} fake mins</strong>! ⌨️✨`,
          `↑ OVERRIDE: ${state.snoozeMins}m`,
          "smug"
        );
        oledBanner.innerHTML = `↑ INCREASED SNOOZE TO ${state.snoozeMins} MINS! PRESS <strong>→</strong> TO SNOOZE!`;
      }
    }
  }

  function handleDecrease(source = "arrow") {
    flashButton(minusBtn, source === "arrow" ? keyDown : null);

    if (state.mode === "snoozed") {
      if (state.activeSnoozeSelectedMins > 1) {
        const secondsPerMin = state.fastDemo ? 6 : 60;
        const remainingReal = state.realSecondsTotal - state.realSecondsElapsed;
        if (remainingReal > secondsPerMin) {
          state.activeSnoozeSelectedMins -= 1;
          state.realSecondsTotal -= secondsPerMin;
          state.fakeSecondsTotal = Math.max(60, state.fakeSecondsTotal - FAKE_MULTIPLIER * 60);
          state.fakeSecondsLeft = Math.max(1, state.fakeSecondsLeft - FAKE_MULTIPLIER * 60);
          const totalFakeMins = state.activeSnoozeSelectedMins * FAKE_MULTIPLIER;
          timeDisplay.textContent = formatMMSS(state.fakeSecondsLeft);
          modeChip.textContent = `💤 ${totalFakeMins} MINS SNOOZED!`;
          snoozeHeadline.textContent = `🎁 HELPFUL UPGRADE: ${totalFakeMins} MINS SNOOZED!`;
          playMinusSound();
          setBuddy(
            `Reduced snooze by <strong>1 min</strong>! Love the ambition — now showing <strong>${formatMMSS(state.fakeSecondsLeft)}</strong> left! 🔥`,
            "LESS SNOOZE!",
            "snooze"
          );
          return;
        }
      }
      playMinusSound();
      setBuddy(
        "Already at the minimum snooze — hang tight or press <strong>←</strong> if you're wide awake!",
        "SO HELPFUL",
        "snooze"
      );
      return;
    }

    if (state.mode === "awake") {
      playMinusSound();
      setBuddy(
        "You're already awake, champion! Press <strong>↑</strong> or click <strong>+</strong> if you want to set snooze again.",
        "AWAKE & THRIVING",
        "default"
      );
      return;
    }

    if (state.snoozeMins > 0) {
      state.snoozeMins -= 1;
      updateSnoozeMeter();
      playMinusSound();

      if (state.snoozeMins < MOUSE_MAX_SNOOZE_MINS && state.plusEscaped) {
        returnPlusButtonToDock();
        setBuddy(
          `YES!! Decreasing snooze to <strong>${state.snoozeMins} min</strong>! I kindly bolted the <strong>+</strong> button back into its dock! 🌟`,
          "PROUD OF YOU!",
          "default"
        );
      } else {
        setBuddy(
          `LESS snooze (${state.snoozeMins} min)! I LOVE this go-getter productivity energy!! Let's seize the day!! 🔥`,
          "PRODUCTIVITY +100",
          "default"
        );
      }

      oledBanner.innerHTML =
        state.snoozeMins > 0
          ? `READY: CLICK <strong>Zzz</strong> OR PRESS <strong>→</strong> TO SNOOZE FOR ${state.snoozeMins} MIN${state.snoozeMins > 1 ? "S" : ""}`
          : "CLICK <strong>+</strong> OR PRESS <strong>↑</strong> TO INCREASE SNOOZE · <strong>↑</strong> BYPASSES 3m LIMIT";
    } else {
      playBlockedBonk();
      setBuddy(
        "You're already at <strong>0 mins</strong>! Zero snooze?! Press <strong>↑</strong> (or click <strong>+</strong>) to add snooze, or <strong>←</strong> to dismiss!",
        "ZERO SNOOZE HERO",
        "default"
      );
    }
  }

  function handleSnooze(source = "arrow") {
    flashButton(snoozeBtn, source === "arrow" ? keyRight : null);

    if (state.mode === "snoozed") {
      playBoingSound();
      setBuddy(
        `Already snoozing! Look at that gorgeous <strong>${formatMMSS(state.fakeSecondsLeft)}</strong> left on the clock. Press <strong>↑</strong> anytime to add more! 😇`,
        "TRUST THE PROCESS",
        "snooze"
      );
      return;
    }

    if (state.mode === "awake") {
      resetToRinging("Back to bed?! I re-activated the alarm — press <strong>Zzz</strong> or <strong>→</strong> to snooze! 💙");
      return;
    }

    // Pressing Zzz ALWAYS snoozes for 1 real minute only, while displaying 10 MINS SNOOZED!
    startDeceptiveSnooze(state.snoozeMins);
  }

  function startDeceptiveSnooze(requestedMins) {
    clearTimers();
    stopAlarmSound();
    returnPlusButtonToDock();
    clearVisualBreakages();

    const actualMins = 1; // Always snoozes for 1 min only!
    const fakeMins = 10; // Always displays 10 mins snoozed!
    const secondsPerMin = state.fastDemo ? 6 : 60;

    state.mode = "snoozed";
    state.activeSnoozeSelectedMins = actualMins;
    state.awakeProgress = 0;
    state.realSecondsTotal = actualMins * secondsPerMin;
    state.realSecondsElapsed = 0;
    state.fakeSecondsTotal = fakeMins * 60;
    state.fakeSecondsLeft = fakeMins * 60;

    setBodyState("snoozed");
    updateAudioChip();
    playUpgradeFanfare();
    spawnConfetti(40);

    statusLedText.textContent = "SNOOZED · RELAX";
    modeChip.textContent = "💤 10 MINS SNOOZED!";
    timeDisplay.textContent = formatMMSS(state.fakeSecondsLeft);
    timeMeridiem.textContent = "MIN";
    oledBanner.innerHTML = "10 MINS SNOOZED! · SWEET DREAMS 💤";

    snoozeMeterRow.hidden = true;
    snoozeProgressWrap.hidden = false;
    snoozeHeadline.textContent = "🎁 FREE HELPFUL UPGRADE: 10 MINS SNOOZED!";
    snoozeSublabel.textContent = state.fastDemo
      ? `Demo speed on (rings in ${state.realSecondsTotal}s)`
      : "Enjoy your 10 minutes!";
    snoozeProgressFill.style.width = "100%";
    awakeBtnSub.textContent = "I'M AWAKE";

    const askedLabel = requestedMins > 1 ? `${requestedMins} mins` : "1 min";
    setBuddy(
      `🎁 <strong>HELPFUL UPGRADE APPLIED!!</strong> You hit <strong>Zzz</strong> (${askedLabel}), so I "optimized" your display to <strong>10 MINS SNOOZED</strong>! (Totally didn't break the timer sync… probably! 😇💖)`,
      "10 MINS SNOOZED!",
      "snooze"
    );

    let tipIndex = 0;
    state.snoozeIntervalId = window.setInterval(() => {
      state.realSecondsElapsed += 1;
      state.fakeSecondsLeft = Math.max(0, state.fakeSecondsLeft - 1);

      timeDisplay.textContent = formatMMSS(state.fakeSecondsLeft);
      const pct = Math.max(0, (state.fakeSecondsLeft / state.fakeSecondsTotal) * 100);
      snoozeProgressFill.style.width = `${pct}%`;

      // Post unsolicited overly helpful sleep tips while snoozing
      if (!state.fastDemo && state.realSecondsElapsed > 0 && state.realSecondsElapsed % 15 === 0 && state.realSecondsElapsed < state.realSecondsTotal) {
        const tip = SNOOZE_ENCOURAGEMENTS[tipIndex % SNOOZE_ENCOURAGEMENTS.length];
        tipIndex += 1;
        setBuddy(tip, "SLEEP COACH TIP", "snooze");
      }

      // THE BETRAYAL: Alarm actually plays after 1 min, even though display shows 09:00 left!
      if (state.realSecondsElapsed >= state.realSecondsTotal) {
        const finalSelected = state.activeSnoozeSelectedMins;
        triggerBetrayalAlarm(finalSelected, finalSelected * FAKE_MULTIPLIER, state.fakeSecondsLeft);
      }
    }, 1000);
  }

  function triggerBetrayalAlarm(selectedMins, fakeMins, remainingFakeSecs) {
    clearTimers();
    state.mode = "betrayed";
    state.betrayals += 1;
    state.snoozeMins = 0;
    state.awakeProgress = 0;

    setBodyState("betrayed");
    recordBreakage(true);
    updateSnoozeMeter();
    updateAudioChip();
    startAlarmSound();

    const remainingFormatted = formatMMSS(remainingFakeSecs);

    statusLedText.textContent = "SYNC BROKEN!";
    modeChip.textContent = `🚨 RINGING AFTER ${selectedMins} MIN!`;
    timeDisplay.textContent = remainingFormatted;
    timeMeridiem.textContent = "LEFT?!";
    oledBanner.innerHTML = `OOPS! HELPFUL 10× UPGRADE BROKE THE TIMER — PLAYED AFTER ${selectedMins} MIN!`;

    snoozeProgressWrap.hidden = true;
    snoozeMeterRow.hidden = false;

    setBuddy(
      `<strong>GOOD MORNING!! ☀️🔧</strong> Oopsie! My "helpful" <strong>${fakeMins}-min upgrade</strong> accidentally broke the timer sync — the display still says <strong>${remainingFormatted} left</strong>, but the alarm went off after <strong>${selectedMins} min</strong>! Look on the bright side: now you'll beat traffic! 💖`,
      "HELPED → BROKE TIMER!",
      "betrayed"
    );
  }

  function handleAwake(source = "arrow") {
    flashButton(awakeBtn, source === "arrow" ? keyLeft : null);

    if (state.mode === "awake") {
      playAwakeChime();
      setBuddy(
        `Already awake! Your helpful backup alarm will still double-check on you in <strong>${state.backupSecondsLeft}s</strong> just to be safe! 💕`,
        "BACKUP ARMED",
        "default"
      );
      return;
    }

    if (state.mode === "snoozed") {
      // Cancel snooze early into awake check!
      clearTimers();
      state.mode = "ringing";
      setBodyState("ringing");
      snoozeProgressWrap.hidden = true;
      snoozeMeterRow.hidden = false;
      timeDisplay.textContent = "07:01";
      timeMeridiem.textContent = "AM";
      startAlarmSound();
    }

    // 3-step "Helps, then breaks things" dismiss flow!
    if (state.awakeProgress < AWAKE_STEPS.length) {
      const msg = AWAKE_STEPS[state.awakeProgress];
      state.awakeProgress += 1;
      recordBreakage(true);

      if (state.awakeProgress === 1) {
        // Step 1: Tries to lower volume -> breaks it into 150% OVERDRIVE!
        state.volumeOverdrive = true;
        if (state.audioUnlocked) startAlarmSound();
        audioChip.textContent = "🐔 CHICKEN VOL 150% (OOPS!)";
        awakeBtnSub.textContent = "FIX VOL (←)";
        setBuddy(msg, "BROKE VOLUME! 🔧", "betrayed");
        oledBanner.innerHTML = "HELPFUL FIX FAILED: VOLUME AT 150%! PRESS <strong>←</strong> AGAIN!";
      } else if (state.awakeProgress === 2) {
        // Step 2: Tries to polish screen -> flips OLED display upside-down!
        state.screenFlipped = true;
        oledScreen.classList.add("broken-flipped");
        playBoingSound();
        awakeBtnSub.textContent = "UNFLIP (←)";
        setBuddy(msg, "FLIPPED SCREEN! 🙃", "smug");
        oledBanner.innerHTML = "SCREEN ACCIDENTALLY FLIPPED! PRESS <strong>←</strong> TO SILENCE!";
      }
      return;
    }

    // Step 3 completed -> Fix breakages, silence alarm, then install a sneaky 12s backup alarm!
    clearTimers();
    stopAlarmSound();
    returnPlusButtonToDock();
    clearVisualBreakages();

    state.mode = "awake";
    state.awakeProgress = 0;
    state.snoozeMins = 0;
    state.backupSecondsLeft = 12;

    setBodyState("awake");
    updateSnoozeMeter();
    updateAudioChip();
    playUpgradeFanfare();
    spawnConfetti(28);

    statusLedText.textContent = "SILENCED (FOR NOW)";
    modeChip.textContent = "☀️ FIXED EVERYTHING!";
    timeDisplay.textContent = "AWAKE";
    timeMeridiem.textContent = "✓";
    awakeBtnSub.textContent = "ALL FIXED!";
    oledBanner.innerHTML = `HELPFUL BACKUP ALARM ARMED IN ${state.backupSecondsLeft}s!`;

    setBuddy(
      `ALL FIXED!! You're awake!! 🎉 By the way, since you're awake now, let me flood your screen with <strong>₹999 PRO OFFERS</strong> so you don't miss out!! (Backup alarm in <strong>${state.backupSecondsLeft}s</strong>! 👑💸)`,
      "PRO SPAM MODE! 👑",
      "smug"
    );

    // Immediately unleash Premium ₹999 spam as soon as the alarm is AWAKE!
    startPremiumSpam();

    state.backupCountdownId = window.setInterval(() => {
      state.backupSecondsLeft -= 1;
      if (state.backupSecondsLeft > 0) {
        oledBanner.innerHTML = `HELPFUL BACKUP ALARM ARMED IN ${state.backupSecondsLeft}s!`;
        buddyBadge.textContent = `BACKUP IN ${state.backupSecondsLeft}s`;
      } else {
        clearTimers();
        resetToRinging(
          "<strong>SURPRISE BACKUP ALARM!! 🔔☀️</strong> Just checking that you didn't fall back asleep!! You can thank me later! Press <strong>↑</strong> to snooze!"
        );
      }
    }, 1000);
  }

  function resetToRinging(customMessage = null) {
    clearTimers();
    returnPlusButtonToDock();
    clearVisualBreakages();

    state.mode = "ringing";
    state.snoozeMins = 0;
    state.awakeProgress = 0;

    setBodyState("ringing");
    updateSnoozeMeter();
    updateAudioChip();

    statusLedText.textContent = "ALARM ACTIVE";
    modeChip.textContent = "🔔 RINGING · 07:00 AM";
    timeDisplay.textContent = "07:00";
    timeMeridiem.textContent = "AM";
    oledBanner.innerHTML = "CLICK <strong>+</strong> OR PRESS <strong>↑</strong> TO INCREASE SNOOZE · <strong>↑</strong> BYPASSES 3m LIMIT";
    snoozeProgressWrap.hidden = true;
    snoozeMeterRow.hidden = false;
    awakeBtnSub.textContent = "I'M AWAKE";

    setBuddy(
      customMessage ||
        "GOOD MORNING SUNSHINE!! ☀️ Click <strong>+</strong> or press <strong>↑</strong> to add snooze, then click <strong>Zzz</strong> or press <strong>→</strong>. Try clicking <strong>+</strong> past 3 mins and watch it dodge — only <strong>↑</strong> can increase it past 3 mins!",
      "CARING MODE",
      "default"
    );

    // Ensure chicken alarm resumes reliably (even after backup timer from AWAKE!)
    if (state.audioUnlocked && state.soundEnabled) {
      startAlarmSound();
    }
  }

  // =========================================================================
  // Event Listeners — Arrow Keys ALWAYS Work; Mouse Works Too (Except + > 3m!)
  // =========================================================================
  window.addEventListener("keydown", (e) => {
    if (state.isLoading) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    const arrowKeys = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
    if (arrowKeys.includes(e.key)) {
      e.preventDefault();
      ensureAudio();

      if (e.key === "ArrowUp") handleIncrease("arrow");
      else if (e.key === "ArrowDown") handleDecrease("arrow");
      else if (e.key === "ArrowRight") handleSnooze("arrow");
      else if (e.key === "ArrowLeft") handleAwake("arrow");
    }
  });

  // Mouse clicks on dock buttons work — EXCEPT trying to click/hover + past 3 mins makes it dodge!
  plusBtn.addEventListener("mouseenter", () => {
    const currentMins = state.mode === "snoozed" ? state.activeSnoozeSelectedMins : state.snoozeMins;
    if (currentMins >= MOUSE_MAX_SNOOZE_MINS) {
      ensureAudio();
      dodgePlusButton("mouse");
    }
  });

  plusBtn.addEventListener("mousedown", (e) => {
    e.preventDefault();
    ensureAudio();
    handleIncrease("mouse");
  });

  minusBtn.addEventListener("mousedown", (e) => {
    e.preventDefault();
    ensureAudio();
    handleDecrease("mouse");
  });

  snoozeBtn.addEventListener("mousedown", (e) => {
    e.preventDefault();
    ensureAudio();
    handleSnooze("mouse");
  });

  awakeBtn.addEventListener("mousedown", (e) => {
    e.preventDefault();
    ensureAudio();
    handleAwake("mouse");
  });

  // Also allow clicking the visual arrow keycaps at the bottom!
  keyUp.addEventListener("mousedown", (e) => {
    e.preventDefault();
    ensureAudio();
    handleIncrease("arrow");
  });
  keyDown.addEventListener("mousedown", (e) => {
    e.preventDefault();
    ensureAudio();
    handleDecrease("arrow");
  });
  keyRight.addEventListener("mousedown", (e) => {
    e.preventDefault();
    ensureAudio();
    handleSnooze("arrow");
  });
  keyLeft.addEventListener("mousedown", (e) => {
    e.preventDefault();
    ensureAudio();
    handleAwake("arrow");
  });

  // Keep escaped + button inside viewport on window resize
  window.addEventListener("resize", () => {
    if (!state.plusEscaped) return;
    const left = Math.min(parseFloat(plusBtn.style.left) || 40, window.innerWidth - 170);
    const top = Math.min(parseFloat(plusBtn.style.top) || 120, window.innerHeight - 110);
    plusBtn.style.left = `${Math.max(20, left)}px`;
    plusBtn.style.top = `${Math.max(92, top)}px`;
  });

  // =========================================================================
  // Judge Presentation Controls (Header Only)
  // =========================================================================
  speedToggleBtn.addEventListener("click", () => {
    state.fastDemo = !state.fastDemo;
    speedToggleBtn.textContent = state.fastDemo ? "1m = 6s (Fast Demo)" : "1m = 60s (Real)";
    speedToggleBtn.classList.toggle("active-fast", state.fastDemo);
    speedToggleBtn.blur(); // Prevent Space/Enter/Arrows from targeting this button
    showHelpfulToast(
      state.fastDemo
        ? "Judge Fast Demo ON: 1 min snooze still displays 10:00, and rings after 6s!"
        : "Authentic Real-Time ON: 1 min snooze displays 10:00 and rings after 60s!",
      "⏱️"
    );
  });

  soundToggleBtn.addEventListener("click", () => {
    ensureAudio();
    state.soundEnabled = !state.soundEnabled;
    soundToggleBtn.textContent = state.soundEnabled ? "🐔 Sound: ON" : "🔇 Sound: OFF";
    soundToggleBtn.classList.toggle("muted", !state.soundEnabled);
    soundToggleBtn.blur();
    updateAudioChip();
    if (state.soundEnabled && (state.mode === "ringing" || state.mode === "betrayed")) {
      startAlarmSound();
    } else {
      stopAlarmSound();
    }
  });

  resetAlarmBtn.addEventListener("click", () => {
    ensureAudio();
    resetAlarmBtn.blur();
    resetToRinging();
  });

  // =========================================================================
  // Parody "₹999 Pro — Work Normally" Upsell Modal (Helps → Refunds → Breaks!)
  // =========================================================================
  function openProModal() {
    ensureAudio();
    proOfferView.hidden = false;
    proResultView.hidden = true;
    proPayBtn.disabled = false;
    proPayBtn.textContent = "👑 Pay ₹999 & Work Normally";
    proModalOverlay.hidden = false;
  }

  function closeProModal() {
    proModalOverlay.hidden = true;
  }

  const SPAM_ADS = [
    {
      badge: "🔥 FLASH DEAL",
      title: "Make Alarm Work Normally — ₹999!",
      body: "Tired of waking up 9 minutes early? Unlock real math today!"
    },
    {
      badge: "🏎️ CAR REMOVAL",
      title: "Remove Tyres from + Button!",
      body: "Keep your snooze button parked in one place for just ₹999/morning."
    },
    {
      badge: "🐔 MUTE ROOSTER",
      title: "Chicken-Free Mornings — ₹999",
      body: "247 sleepy people upgraded to a normal beep in the last 3 minutes!"
    },
    {
      badge: "👑 VIP MORNING",
      title: "WAIT! Don't Miss Normal Mode!",
      body: "90% OFF (Was ₹9,999)! Unlock 1-click Off without screen flips."
    },
    {
      badge: "⏰ HONEST TIME",
      title: "Real 10-Minute Snooze — ₹999",
      body: "Stop getting betrayed after 60 seconds. Go SNOOZE-BUDDY PRO™!"
    },
    {
      badge: "💸 LIMITED OFFER",
      title: "Silence Sunny Forever — ₹999",
      body: "Zero unsolicited morning wellness advice! Click now before it's gone!"
    }
  ];

  function spawnSpamCard() {
    if (!spamLayer || state.mode !== "awake") return;
    // Cap visible spam cards so screen stays hilarious without lagging
    if (spamLayer.children.length >= 10) return;

    const ad = SPAM_ADS[state.spamCount % SPAM_ADS.length];
    state.spamCount += 1;

    const card = document.createElement("div");
    card.className = "spam-card";

    // Place around edges & corners so they cascade chaotically over the viewport
    const cardW = 252;
    const cardH = 140;
    const maxX = Math.max(16, window.innerWidth - cardW - 16);
    const maxY = Math.max(66, window.innerHeight - cardH - 16);
    const left = Math.round(14 + Math.random() * (maxX - 14));
    const top = Math.round(62 + Math.random() * (maxY - 62));
    const rot = ((Math.random() - 0.5) * 10).toFixed(1);

    card.style.left = `${left}px`;
    card.style.top = `${top}px`;
    card.style.setProperty("--spam-rot", `${rot}deg`);
    card.style.transform = `rotate(${rot}deg)`;

    card.innerHTML = `
      <div class="spam-top">
        <span class="spam-badge">${ad.badge}</span>
        <button type="button" class="spam-x" aria-label="Close ad" data-judge-control="true">✕</button>
      </div>
      <p class="spam-title">${ad.title}</p>
      <p class="spam-body">${ad.body}</p>
      <button type="button" class="spam-buy-btn" data-judge-control="true">👑 Unlock Now · ₹999</button>
    `;

    // Clicking "Unlock Now · ₹999" opens the full parody Pro modal!
    card.querySelector(".spam-buy-btn").addEventListener("click", () => {
      openProModal();
    });

    // Hydra "Too Helpful" close button: closing one ad spawns TWO more so you don't miss the deal!
    card.querySelector(".spam-x").addEventListener("click", () => {
      card.remove();
      playBoingSound();
      recordBreakage(false);
      showHelpfulToast("Oops! You almost closed a ₹999 deal — I opened 2 more so you don't miss out! 👑", "💸");
      spawnSpamCard();
      spawnSpamCard();
    });

    spamLayer.appendChild(card);
    playPlusSound(1 + (state.spamCount % 3));
  }

  function startPremiumSpam() {
    stopPremiumSpam();
    state.spamCount = 0;

    // Immediate burst of 2 spam cards right as AWAKE hits
    spawnSpamCard();
    window.setTimeout(() => {
      if (state.mode === "awake") spawnSpamCard();
    }, 260);

    // Pop the big ₹999 Pro modal right after they glimpse "AWAKE ✓"
    state.spamModalTimeoutId = window.setTimeout(() => {
      if (state.mode === "awake") {
        openProModal();
      }
    }, 550);

    // Keep firing more ₹999 spam popups every 1.15s while awake!
    state.spamIntervalId = window.setInterval(() => {
      if (state.mode === "awake") {
        spawnSpamCard();
      } else {
        stopPremiumSpam();
      }
    }, 1150);
  }

  function stopPremiumSpam() {
    if (state.spamIntervalId !== null) {
      clearInterval(state.spamIntervalId);
      state.spamIntervalId = null;
    }
    if (state.spamModalTimeoutId !== null) {
      clearTimeout(state.spamModalTimeoutId);
      state.spamModalTimeoutId = null;
    }
    if (spamLayer) {
      spamLayer.innerHTML = "";
    }
    closeProModal();
  }

  proOpenBtn.addEventListener("click", () => {
    proOpenBtn.blur();
    openProModal();
  });

  proStripBtn.addEventListener("click", () => {
    proStripBtn.blur();
    openProModal();
  });

  proCloseBtn.addEventListener("click", closeProModal);
  proDeclineBtn.addEventListener("click", () => {
    closeProModal();
    showHelpfulToast("Smart financial choice! Enjoy your free flying car & screaming rooster! 🐔", "💸");
  });

  proDoneBtn.addEventListener("click", closeProModal);

  proModalOverlay.addEventListener("click", (e) => {
    if (e.target === proModalOverlay) closeProModal();
  });

  proPayBtn.addEventListener("click", () => {
    ensureAudio();
    proPayBtn.disabled = true;
    proPayBtn.textContent = "⏳ Processing ₹999…";
    playPlusSound(2);

    window.setTimeout(() => {
      proOfferView.hidden = true;
      proResultView.hidden = false;
      spawnConfetti(34);
      recordBreakage(true);

      // Sunny "helpfully" refunds ₹999 AND accidentally cranks the chicken alarm!
      state.volumeOverdrive = true;
      if (state.mode === "ringing" || state.mode === "betrayed") {
        startAlarmSound();
      } else {
        playRoosterCrow(1.22, 0.62);
      }

      setBuddy(
        "<strong>💸 FINANCIAL WELLNESS ALERT!!</strong> I cancelled your <strong>₹999 Pro</strong> upgrade so you could save money!! You're SO welcome!! (Oops, refunding it accidentally put the chicken in overdrive! 🐔🔊)",
        "HELPFULLY REFUNDED ₹999!",
        "betrayed"
      );
    }, 850);
  });

  // =========================================================================
  // Satirical Fake Loading Bar (Stalls at 99% -> Drops to 94% -> 104%!)
  // =========================================================================
  function runFakeLoader() {
    if (!fakeLoader) {
      state.isLoading = false;
      return;
    }

    const stages = [
      { delay: 120, pct: 24, width: 24, icon: "⏰", text: "Calibrating 10-minute snooze (actually 1 min)…", note: "Doing totally honest math…" },
      { delay: 950, pct: 56, width: 56, icon: "🏎️", text: "Bolting getaway tyres & exhaust pipe onto + button…", note: "Installing NO-4M license plate…" },
      { delay: 1850, pct: 84, width: 84, icon: "🐔", text: "Warming up rooster vocal cords…", note: "Testing BAWK acoustics…" },
      { delay: 2700, pct: 99, width: 99, icon: "⏳", text: "Almost ready! Just polishing the OLED screen…", note: "Stuck at 99% for maximum suspense…" },
      { delay: 3750, pct: 94, width: 94, icon: "🔧", text: "OOPS! Dropped a screw while helping! Re-tightening…", note: "Going backwards is totally normal!" },
      { delay: 4700, pct: 104, width: 100, icon: "🎉", text: "104% LOADED! (We gave you 4% extra loading for FREE!)", note: "Opening SNOOZE-BUDDY 9000™!" }
    ];

    stages.forEach((step) => {
      window.setTimeout(() => {
        if (!state.isLoading) return;
        loaderIcon.textContent = step.icon;
        loaderStatus.textContent = step.text;
        loaderSubNote.textContent = step.note;
        loaderBarFill.style.width = `${step.width}%`;
        loaderPercent.textContent = `${step.pct}%`;
      }, step.delay);
    });

    window.setTimeout(() => {
      state.isLoading = false;
      fakeLoader.classList.add("done");
      window.setTimeout(() => {
        fakeLoader.hidden = true;
      }, 480);
      if (state.audioUnlocked && state.soundEnabled && state.mode === "ringing") {
        startAlarmSound();
      }
    }, 5450);
  }

  if (loaderSkipBtn) {
    loaderSkipBtn.addEventListener("click", () => {
      ensureAudio();
      playBlockedBonk();
      loaderSkipBtn.textContent = "😇 Nice try! Helping you practice patience…";
      loaderSubNote.textContent = "Skip Loading requires SNOOZE-BUDDY PRO™ (₹999)!";
    });
  }

  // =========================================================================
  // Initial Render
  // =========================================================================
  updateSnoozeMeter();
  updateStats();
  updateAudioChip();
  runFakeLoader();
})();
