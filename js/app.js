/* ============================================================
   星笺 · 电子信封
   Particle text powered by particle-bubbles (MIT).
   ============================================================ */

(function () {
  "use strict";

  const $ = (selector, scope) => (scope || document).querySelector(selector);

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  const prefersReducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const THEMES = {
    violet: {
      label: "星云紫",
      vars: {
        "--bg-deep": "#06040d",
        "--bg-mid": "#0d0820",
        "--bg-soft": "#1a1030",
        "--ink": "#fbf2e8",
        "--muted": "rgba(244, 232, 240, 0.62)",
        "--faint": "rgba(244, 232, 240, 0.34)",
        "--accent": "#e8b07e",
        "--accent-2": "#d58db9",
        "--accent-3": "#9c86ff",
        "--planet-core": "#6d49bd",
        "--planet-glow": "rgba(148, 90, 211, 0.34)",
        "--wax": "#a83b50",
        "--wax-deep": "#722335",
        "--wax-light": "#d76c7a",
        "--paper": "#f7eedf",
        "--paper-deep": "#e9d6bd",
        "--paper-ink": "#2c2533",
        "--paper-muted": "#7e7080",
        "--line": "rgba(232, 176, 126, 0.28)",
        "--glass": "rgba(14, 9, 27, 0.68)"
      },
      planet: {
        core: "#6d49bd",
        glow: "rgba(148, 90, 211, 0.34)",
        sphere: ["#4b228f", "#6d38c2", "#9a62e8", "#c18cff", "#f0c8ff", "#d64c91", "#8a52dc"],
        ring: ["#ffe2ad", "#ffc77d", "#f2a7c0", "#c79bff", "#ffd8b4", "#e8b07e"]
      }
    },
    rose: {
      label: "玫瑰金",
      vars: {
        "--bg-deep": "#10050a",
        "--bg-mid": "#1c0912",
        "--bg-soft": "#35101e",
        "--ink": "#fff0e7",
        "--muted": "rgba(255, 231, 225, 0.62)",
        "--faint": "rgba(255, 231, 225, 0.34)",
        "--accent": "#edc09b",
        "--accent-2": "#e28da8",
        "--accent-3": "#b96f9a",
        "--planet-core": "#a44767",
        "--planet-glow": "rgba(205, 102, 128, 0.3)",
        "--wax": "#9f3148",
        "--wax-deep": "#671b2d",
        "--wax-light": "#d86c7b",
        "--paper": "#fbf0e5",
        "--paper-deep": "#eddbca",
        "--paper-ink": "#38262c",
        "--paper-muted": "#846a70",
        "--line": "rgba(226, 171, 139, 0.28)",
        "--glass": "rgba(30, 9, 18, 0.68)"
      },
      planet: {
        core: "#a53d60",
        glow: "rgba(204, 91, 124, 0.31)",
        sphere: ["#963e61", "#c96380", "#e993a5", "#ffd1cb", "#fff0e6", "#b44f75", "#eab0bb"],
        ring: ["#fff5df", "#ffd8ae", "#f3b8bd", "#e9a1b6", "#fffdf8", "#edc09b"]
      }
    },
    midnight: {
      label: "午夜蓝",
      vars: {
        "--bg-deep": "#020711",
        "--bg-mid": "#041020",
        "--bg-soft": "#08243b",
        "--ink": "#edf8ff",
        "--muted": "rgba(226, 244, 255, 0.62)",
        "--faint": "rgba(226, 244, 255, 0.34)",
        "--accent": "#a9dcf7",
        "--accent-2": "#7fb8e8",
        "--accent-3": "#7790ed",
        "--planet-core": "#225783",
        "--planet-glow": "rgba(67, 143, 196, 0.32)",
        "--wax": "#3f627c",
        "--wax-deep": "#253b51",
        "--wax-light": "#7298b1",
        "--paper": "#f2f0e8",
        "--paper-deep": "#deddd2",
        "--paper-ink": "#23303a",
        "--paper-muted": "#6c7b84",
        "--line": "rgba(176, 218, 241, 0.28)",
        "--glass": "rgba(5, 16, 30, 0.7)"
      },
      planet: {
        core: "#245f8e",
        glow: "rgba(66, 148, 202, 0.31)",
        sphere: ["#2c6493", "#4c94c7", "#8ac8ec", "#d5f1ff", "#f4fdff", "#4276ad", "#79b9df"],
        ring: ["#e8fbff", "#b9e3f6", "#96c8ec", "#d7f3ff", "#ffffff", "#a9dcf7"]
      }
    },
    champagne: {
      label: "香槟金",
      vars: {
        "--bg-deep": "#080704",
        "--bg-mid": "#121007",
        "--bg-soft": "#28200f",
        "--ink": "#fff7e8",
        "--muted": "rgba(250, 240, 220, 0.6)",
        "--faint": "rgba(250, 240, 220, 0.32)",
        "--accent": "#e8c98e",
        "--accent-2": "#cfaa66",
        "--accent-3": "#9f8458",
        "--planet-core": "#705938",
        "--planet-glow": "rgba(171, 135, 76, 0.3)",
        "--wax": "#8d5c3f",
        "--wax-deep": "#5d3927",
        "--wax-light": "#bd8561",
        "--paper": "#f8f0df",
        "--paper-deep": "#e6d8c0",
        "--paper-ink": "#332c22",
        "--paper-muted": "#7f725f",
        "--line": "rgba(230, 200, 150, 0.28)",
        "--glass": "rgba(20, 16, 8, 0.7)"
      },
      planet: {
        core: "#79613e",
        glow: "rgba(170, 137, 82, 0.29)",
        sphere: ["#7a603a", "#ad8a52", "#ddbd82", "#f5e4be", "#fff8e8", "#9a794b", "#c6a568"],
        ring: ["#fff9e9", "#f1d8a6", "#d7b677", "#f9e8c6", "#fffdf6", "#e8c98e"]
      }
    }
  };

  const DEFAULT_CONFIG = JSON.parse(JSON.stringify(window.CARD_CONFIG || {}));
  const STORAGE_KEY = "star-letter-config-v1";

  const STRING_KEYS = [
    "heroEyebrow", "heroLine1", "heroLine2", "heroSubtitle",
    "envelopeTo", "envelopeMonogram",
    "letterKicker", "letterRecipient", "letterTitle", "letterOpening",
    "letterClosing", "sender", "date",
    "finalKicker", "celebrationText", "finalLine", "finalHint"
  ];

  function splitParagraphs(value) {
    if (Array.isArray(value)) {
      return value.map((item) => String(item).trim()).filter(Boolean);
    }
    const text = String(value || "").replace(/\r/g, "").trim();
    if (!text) return [];
    const chunks = /\n\s*\n/.test(text) ? text.split(/\n\s*\n/) : text.split(/\n/);
    return chunks.map((item) => item.trim()).filter(Boolean);
  }

  function normalizeConfig(raw) {
    const source = raw && typeof raw === "object" ? raw : {};
    const next = Object.assign({}, DEFAULT_CONFIG);

    STRING_KEYS.forEach((key) => {
      if (typeof source[key] === "string") next[key] = source[key];
    });

    if (source.letterParagraphs !== undefined) {
      const paragraphs = splitParagraphs(source.letterParagraphs);
      if (paragraphs.length) next.letterParagraphs = paragraphs;
    }

    if (typeof source.theme === "string" && THEMES[source.theme]) {
      next.theme = source.theme;
    }

    if (source.music !== undefined) next.music = Boolean(source.music);
    if (typeof source.musicFile === "string") next.musicFile = source.musicFile.trim();
    if (source.showCustomizer !== undefined) next.showCustomizer = source.showCustomizer !== false;

    const volume = Number(source.musicVolume);
    if (Number.isFinite(volume)) next.musicVolume = clamp(volume, 0, 1);

    const density = Number(source.particleDensity);
    if (Number.isFinite(density)) {
      next.particleDensity = clamp(density, 0.5, 1.5);
    }

    return next;
  }

  function loadSavedConfig() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      return normalizeConfig(JSON.parse(raw));
    } catch (error) {
      return {};
    }
  }

  function saveConfig() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch (error) {
      /* file:// or private mode can reject storage; the card still works. */
    }
  }

  let config = normalizeConfig(Object.assign({}, DEFAULT_CONFIG, loadSavedConfig()));

  // Visibility is controlled by the code, never by a recipient's saved settings.
  config.showCustomizer = DEFAULT_CONFIG.showCustomizer !== false;

  const elements = {
    body: document.body,
    spaceCanvas: $("#spaceCanvas"),
    particleCanvas: $("#particleCanvas"),
    hero: $("#hero"),
    heroEyebrow: $("#heroEyebrow"),
    heroLine1: $("#heroLine1"),
    heroLine2: $("#heroLine2"),
    heroSubtitle: $("#heroSubtitle"),
    envelopeWrap: $("#envelopeWrap"),
    envelope: $("#envelope"),
    envelopeTo: $("#envelopeTo"),
    envelopeMonogram: $("#envelopeMonogram"),
    openHint: $("#openHint"),
    soundToggle: $("#soundToggle"),
    customizeToggle: $("#customizeToggle"),
    reader: $("#reader"),
    readerBackdrop: $("#readerBackdrop"),
    readerClose: $("#readerClose"),
    readerSound: $("#readerSound"),
    letterCard: $("#letterCard"),
    letterActions: $("#letterActions"),
    typeCursor: $("#typeCursor"),
    letterKicker: $("#letterKicker"),
    letterRecipient: $("#letterRecipient"),
    letterTitle: $("#letterTitle"),
    letterOpening: $("#letterOpening"),
    letterBody: $("#letterBody"),
    letterClosing: $("#letterClosing"),
    sender: $("#sender"),
    letterDate: $("#letterDate"),
    acceptButton: $("#acceptButton"),
    foldButton: $("#foldButton"),
    finale: $("#finale"),
    finalKicker: $("#finalKicker"),
    finalLine: $("#finalLine"),
    finalHint: $("#finalHint"),
    replayButton: $("#replayButton"),
    finalCustomize: $("#finalCustomize"),
    customizer: $("#customizer"),
    customizerClose: $("#customizerClose"),
    panelScrim: $("#panelScrim"),
    themeGrid: $("#themeGrid"),
    applyCustomize: $("#applyCustomize"),
    resetCustomize: $("#resetCustomize"),
    toast: $("#toast"),
    brandHome: $("#brandHome"),
    fields: {
      letterRecipient: $("#fieldRecipient"),
      sender: $("#fieldSender"),
      envelopeTo: $("#fieldEnvelopeTo"),
      heroLine1: $("#fieldHeroLine1"),
      heroLine2: $("#fieldHeroLine2"),
      heroSubtitle: $("#fieldHeroSubtitle"),
      letterTitle: $("#fieldLetterTitle"),
      paragraphs: $("#fieldParagraphs"),
      letterClosing: $("#fieldClosing"),
      date: $("#fieldDate"),
      celebrationText: $("#fieldCelebration"),
      finalLine: $("#fieldFinalLine")
    }
  };

  const state = {
    readerOpen: false,
    finaleOpen: false,
    panelOpen: false,
    letterWasOpened: false,
    soundOn: false,
    soundChosen: false,
    draftTheme: config.theme,
    particleEngine: null,
    readerTimer: 0,
    typingTimer: 0,
    typeChars: [],
    typeIndex: 0,
    typingComplete: false,
    toastTimer: 0
  };

  const reduceMotion = () => prefersReducedMotion;

  /* ------------------------------------------------------------------
     Theme
  ------------------------------------------------------------------ */

  function paintTheme(themeName) {
    const theme = THEMES[themeName] || THEMES.violet;
    const root = document.documentElement;

    Object.keys(theme.vars).forEach((key) => {
      root.style.setProperty(key, theme.vars[key]);
    });

    document.body.dataset.theme = themeName;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme.vars["--bg-deep"]);

    if (scene) scene.setTheme(themeName);

    elements.themeGrid.querySelectorAll(".theme-swatch").forEach((button) => {
      const active = button.dataset.theme === themeName;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function setDraftTheme(themeName) {
    if (!THEMES[themeName]) return;
    state.draftTheme = themeName;
    paintTheme(themeName);
  }

  /* ------------------------------------------------------------------
     Content
  ------------------------------------------------------------------ */

  function setText(element, value, fallback) {
    if (!element) return;
    const text = String(value == null || value === "" ? (fallback || "") : value);
    element.textContent = text;
  }

  function withColon(value) {
    const text = String(value || "").trim();
    if (!text) return "亲爱的你：";
    return /[：:]$/.test(text) ? text : text + "：";
  }

  function renderContent() {
    setText(elements.heroEyebrow, config.heroEyebrow);
    setText(elements.heroLine1, config.heroLine1);
    setText(elements.heroLine2, config.heroLine2);
    setText(elements.heroSubtitle, config.heroSubtitle);
    setText(elements.envelopeTo, config.envelopeTo);
    setText(elements.envelopeMonogram, config.envelopeMonogram);
    setText(elements.letterKicker, config.letterKicker);
    setText(elements.letterRecipient, withColon(config.letterRecipient));
    setText(elements.letterTitle, config.letterTitle);
    setText(elements.letterOpening, config.letterOpening);
    setText(elements.letterClosing, config.letterClosing);
    setText(elements.sender, config.sender);
    setText(elements.letterDate, config.date);
    setText(elements.finalKicker, config.finalKicker);
    setText(elements.finalLine, config.finalLine);
    setText(elements.finalHint, config.finalHint);

    const paragraphs = splitParagraphs(config.letterParagraphs);
    elements.letterBody.replaceChildren();
    (paragraphs.length ? paragraphs : ["生日快乐。"]).forEach((paragraph) => {
      const p = document.createElement("p");
      p.textContent = paragraph;
      elements.letterBody.appendChild(p);
    });

    const shortName = String(config.letterRecipient || "")
      .replace(/[：:]\s*$/, "")
      .replace(/^(亲爱的|致)\s*/, "")
      .trim();
    document.title = shortName
      ? config.letterTitle + " · 致" + shortName
      : config.letterTitle + " · 一封来自宇宙的信";

    document.dispatchEvent(new CustomEvent("starletter:content"));
  }

  /* ------------------------------------------------------------------
     Ambient music
  ------------------------------------------------------------------ */

  class AmbientMusic {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.bus = null;
      this.filter = null;
      this.running = false;
      this.muted = false;
      this.chordIndex = 0;
      this.chordTimer = 0;
      this.bellTimer = 0;
      this.chords = [
        [110.00, 164.81, 261.63, 329.63, 493.88],
        [87.31, 130.81, 220.00, 329.63, 392.00],
        [130.81, 196.00, 261.63, 329.63, 493.88],
        [98.00, 146.83, 246.94, 329.63, 392.00]
      ];
    }

    init() {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return false;

      this.ctx = new AudioContext();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.0001;

      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -22;
      compressor.knee.value = 18;
      compressor.ratio.value = 3;
      compressor.attack.value = 0.02;
      compressor.release.value = 0.6;

      this.master.connect(compressor);
      compressor.connect(this.ctx.destination);

      this.bus = this.ctx.createGain();
      this.bus.gain.value = 0.56;

      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = "lowpass";
      this.filter.frequency.value = 1250;
      this.filter.Q.value = 0.5;

      this.bus.connect(this.filter);
      this.filter.connect(this.master);

      const convolver = this.ctx.createConvolver();
      convolver.buffer = this.makeImpulse(3.2, 2.4);
      const wet = this.ctx.createGain();
      wet.gain.value = 0.42;
      this.filter.connect(convolver);
      convolver.connect(wet);
      wet.connect(this.master);

      return true;
    }

    makeImpulse(seconds, decay) {
      const rate = this.ctx.sampleRate;
      const length = Math.floor(rate * seconds);
      const impulse = this.ctx.createBuffer(2, length, rate);
      for (let channel = 0; channel < 2; channel++) {
        const data = impulse.getChannelData(channel);
        for (let i = 0; i < length; i++) {
          const envelope = Math.pow(1 - i / length, decay);
          data[i] = (Math.random() * 2 - 1) * envelope * 0.55;
        }
      }
      return impulse;
    }

    async start() {
      try {
        if (!this.ctx && !this.init()) return false;
        if (this.ctx.state === "suspended") await this.ctx.resume();
        if (this.running) {
          this.setMuted(false);
          return true;
        }

        this.running = true;
        const now = this.ctx.currentTime;
        this.master.gain.cancelScheduledValues(now);
        this.master.gain.setValueAtTime(0.0001, now);
        this.master.gain.exponentialRampToValueAtTime(0.2, now + 2.4);

        this.playChord();
        this.chordTimer = window.setInterval(() => this.playChord(), 8200);
        this.bellTimer = window.setInterval(() => {
          if (Math.random() > 0.34) this.playBell();
        }, 2800);

        return true;
      } catch (error) {
        return false;
      }
    }

    setMuted(muted) {
      this.muted = muted;
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const target = muted ? 0.0001 : 0.2;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(target, now, 0.35);
    }

    playChord() {
      if (!this.ctx || !this.running) return;
      const now = this.ctx.currentTime + 0.08;
      const chord = this.chords[this.chordIndex % this.chords.length];
      this.chordIndex++;

      chord.forEach((frequency, index) => {
        if (index > 3 && Math.random() > 0.5) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = index % 2 === 0 ? "sine" : "triangle";
        osc.frequency.value = frequency;
        osc.detune.value = index % 2 === 0 ? -3 : 4;

        const peak = index === 0 ? 0.035 : 0.022;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(peak, now + 3.2);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 8.9);

        osc.connect(gain);
        gain.connect(this.bus);
        osc.start(now);
        osc.stop(now + 9.1);
        osc.onended = () => {
          try {
            osc.disconnect();
            gain.disconnect();
          } catch (error) { /* already disconnected */ }
        };
      });
    }

    playBell() {
      if (!this.ctx || !this.running) return;
      const notes = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50];
      const frequency = notes[Math.floor(Math.random() * notes.length)];
      const now = this.ctx.currentTime + 0.04;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const pan = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;

      osc.type = "sine";
      osc.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.017, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.4);

      osc.connect(gain);
      if (pan) {
        pan.pan.value = Math.random() * 1.4 - 0.7;
        gain.connect(pan);
        pan.connect(this.bus);
      } else {
        gain.connect(this.bus);
      }

      osc.start(now);
      osc.stop(now + 4.7);
      osc.onended = () => {
        try {
          osc.disconnect();
          gain.disconnect();
          if (pan) pan.disconnect();
        } catch (error) { /* already disconnected */ }
      };
    }
  }

  class FileMusic {
    constructor(src, volume) {
      this.src = src;
      this.volume = clamp(Number(volume) || 0.55, 0, 1);
      this.audio = null;
      this.running = false;
      this.muted = false;
    }

    init() {
      const audio = new Audio();
      audio.src = this.src;
      audio.loop = true;
      audio.preload = "metadata";
      audio.volume = this.volume;
      audio.setAttribute("playsinline", "");
      this.audio = audio;
    }

    async start() {
      try {
        if (!this.audio) this.init();
        this.audio.muted = false;
        this.audio.volume = this.volume;
        await this.audio.play();
        this.running = true;
        return true;
      } catch (error) {
        this.running = false;
        return false;
      }
    }

    setMuted(muted) {
      this.muted = muted;
      if (this.audio) this.audio.muted = muted;
    }
  }

  const music = config.musicFile
    ? new FileMusic(config.musicFile, config.musicVolume)
    : new AmbientMusic();

  function setSoundUI(on) {
    state.soundOn = Boolean(on);
    [elements.soundToggle, elements.readerSound].forEach((button) => {
      if (!button) return;
      button.setAttribute("aria-pressed", String(state.soundOn));
      button.setAttribute("aria-label", state.soundOn ? "关闭背景音乐" : "开启背景音乐");
    });
    const label = elements.soundToggle.querySelector(".action-label");
    if (label) label.textContent = state.soundOn ? "音乐 · 开" : "音乐";
  }

  async function enableMusic(options) {
    const silent = options && options.silent;
    const enabled = await music.start();
    if (enabled) {
      setSoundUI(true);
      return true;
    }
    if (!silent) {
      toast(config.musicFile
        ? "音乐没有播放成功，请检查 musicFile 路径和文件格式。"
        : "浏览器没有允许声音播放，点一下音乐按钮再试试。");
    }
    return false;
  }

  async function toggleSound() {
    state.soundChosen = true;
    if (state.soundOn) {
      music.setMuted(true);
      setSoundUI(false);
      return;
    }
    music.setMuted(false);
    await enableMusic();
  }

  /* ------------------------------------------------------------------
     Cosmic particle scene
  ------------------------------------------------------------------ */

  class CosmicScene {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d", { alpha: true });
      this.theme = config.theme;
      this.palette = (THEMES[this.theme] || THEMES.violet).planet;
      this.sprites = {};
      this.w = 0;
      this.h = 0;
      this.dpr = 1;
      this.isMobile = window.innerWidth < 760;
      this.R = 200;
      this.time = 0;
      this.spin = 0;
      this.last = performance.now();
      this.pointer = { x: 0, y: 0, tx: 0, ty: 0 };
      this.view = { x: 0, y: 0, scale: 1 };
      this.target = { x: 0, y: 0, scale: 1 };
      this.mode = "hero";
      this.shooting = null;
      this.shootingCooldown = 3 + Math.random() * 4;
      this.paused = false;
      this.raf = 0;

      this.buildSprites();
      this.buildParticles();
      this.ringTexture = this.buildRingTexture();
      this.bind();
      this.resize();
      this.tick = this.tick.bind(this);
      this.raf = window.requestAnimationFrame(this.tick);
    }

    bind() {
      this.onResize = () => this.resize();
      this.onPointerMove = (event) => {
        const x = (event.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
        const y = (event.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
        this.pointer.tx = clamp(x, -1, 1);
        this.pointer.ty = clamp(y, -1, 1);
      };
      this.onVisibility = () => {
        if (document.hidden) {
          this.paused = true;
          if (this.raf) window.cancelAnimationFrame(this.raf);
          this.raf = 0;
        } else if (this.paused) {
          this.paused = false;
          this.last = performance.now();
          this.raf = window.requestAnimationFrame(this.tick);
        }
      };

      window.addEventListener("resize", this.onResize);
      window.addEventListener("pointermove", this.onPointerMove, { passive: true });
      document.addEventListener("visibilitychange", this.onVisibility);
    }

    parseColor(color) {
      const hex = String(color).replace("#", "");
      if (hex.length === 3) {
        return [
          parseInt(hex[0] + hex[0], 16),
          parseInt(hex[1] + hex[1], 16),
          parseInt(hex[2] + hex[2], 16)
        ];
      }
      return [
        parseInt(hex.slice(0, 2), 16) || 255,
        parseInt(hex.slice(2, 4), 16) || 245,
        parseInt(hex.slice(4, 6), 16) || 230
      ];
    }

    makeSprite(color) {
      const size = 14;
      const sprite = document.createElement("canvas");
      sprite.width = size;
      sprite.height = size;
      const ctx = sprite.getContext("2d");
      const [r, g, b] = this.parseColor(color);
      const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);

      gradient.addColorStop(0, "rgba(255, 247, 255, 0.9)");
      gradient.addColorStop(0.2, "rgba(" + r + ", " + g + ", " + b + ", 1)");
      gradient.addColorStop(0.55, "rgba(" + r + ", " + g + ", " + b + ", 0.55)");
      gradient.addColorStop(0.82, "rgba(" + r + ", " + g + ", " + b + ", 0.14)");
      gradient.addColorStop(1, "rgba(" + r + ", " + g + ", " + b + ", 0)");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, size, size);
      return sprite;
    }

    buildSprites() {
      this.sprites = {};
      const colors = this.palette.sphere.concat(this.palette.ring, ["#ffffff"]);
      colors.forEach((color) => {
        if (!this.sprites[color]) this.sprites[color] = this.makeSprite(color);
      });
    }

    buildParticles() {
      const density = clamp(Number(config.particleDensity) || 1, 0.5, 1.5);
      const mobile = window.innerWidth < 760;
      const sphereCount = Math.floor((mobile ? 3800 : 7000) * density);
      const ringCount = Math.floor((mobile ? 1300 : 2400) * density);
      const starCount = mobile ? 105 : 175;
      const dustCount = mobile ? 38 : 72;

      this.sphere = [];
      this.ring = [];
      this.stars = [];
      this.dust = [];

      for (let i = 0; i < sphereCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const shell = Math.random() < 0.4;
        const radius = shell
          ? 0.985 + (Math.random() - 0.5) * 0.04
          : Math.cbrt(Math.random()) * 0.92;

        const colorRoll = Math.random();
        let colorIndex = 0;
        if (colorRoll > 0.22) colorIndex = 1;
        if (colorRoll > 0.41) colorIndex = 2;
        if (colorRoll > 0.6) colorIndex = 3;
        if (colorRoll > 0.73) colorIndex = 4;
        if (colorRoll > 0.86) colorIndex = 5;
        if (colorRoll > 0.94) colorIndex = 6;

        this.sphere.push({
          x: radius * Math.sin(phi) * Math.cos(theta),
          y: radius * Math.cos(phi),
          z: radius * Math.sin(phi) * Math.sin(theta),
          size: 1.25 + Math.pow(Math.random(), 1.55) * 2.8,
          colorIndex,
          alpha: 0.58 + Math.random() * 0.42,
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 1.1
        });
      }

      const coreCount = Math.floor(sphereCount * 0.18);
      for (let i = 0; i < coreCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const radius = Math.pow(Math.random(), 0.58) * 0.6;
        const colorRoll = Math.random();

        this.sphere.push({
          x: radius * Math.sin(phi) * Math.cos(theta),
          y: radius * Math.cos(phi),
          z: radius * Math.sin(phi) * Math.sin(theta),
          size: 1.1 + Math.pow(Math.random(), 1.7) * 2.4,
          colorIndex: colorRoll > 0.52 ? 2 : colorRoll > 0.25 ? 3 : 4,
          alpha: 0.42 + Math.random() * 0.5,
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 1.2
        });
      }

      for (let i = 0; i < ringCount; i++) {
        let radius;
        do {
          radius = 1.28 + Math.pow(Math.random(), 0.84) * 0.92;
        } while ((radius > 1.57 && radius < 1.65) || (radius > 1.85 && radius < 1.9));

        const theta = Math.random() * Math.PI * 2;
        this.ring.push({
          x: radius * Math.cos(theta),
          y: (Math.random() - 0.5) * 0.028,
          z: radius * Math.sin(theta),
          size: 1.1 + Math.pow(Math.random(), 1.5) * 2.5,
          colorIndex: Math.floor(Math.random() * this.palette.ring.length),
          alpha: 0.4 + Math.random() * 0.6,
          phase: Math.random() * Math.PI * 2,
          speed: 0.7 + Math.random() * 1.4
        });
      }

      for (let i = 0; i < starCount; i++) {
        this.stars.push({
          x: Math.random(),
          y: Math.random(),
          depth: 0.25 + Math.random() * 0.75,
          size: 0.9 + Math.random() * 2.3,
          alpha: 0.24 + Math.random() * 0.64,
          phase: Math.random() * Math.PI * 2,
          speed: 0.25 + Math.random() * 0.7,
          bright: Math.random() > 0.84
        });
      }

      for (let i = 0; i < dustCount; i++) {
        this.dust.push({
          x: Math.random(),
          y: Math.random(),
          size: 0.7 + Math.random() * 2.2,
          alpha: 0.1 + Math.random() * 0.4,
          phase: Math.random() * Math.PI * 2,
          speed: 0.15 + Math.random() * 0.4,
          colorIndex: Math.floor(Math.random() * this.palette.ring.length)
        });
      }
    }

    buildRingTexture() {
      const size = 1024;
      const center = size / 2;
      const outer = center * 0.95;
      const inner = outer * 0.52;
      const squash = 0.335;
      const texture = document.createElement("canvas");
      texture.width = size;
      texture.height = size;
      const ctx = texture.getContext("2d");

      ctx.translate(center, center);
      ctx.scale(1, squash);
      ctx.globalCompositeOperation = "source-over";

      const band = ctx.createRadialGradient(0, 0, inner * 0.92, 0, 0, outer);
      band.addColorStop(0, "rgba(255, 240, 210, 0)");
      band.addColorStop(0.045, this.colorWithAlpha(this.palette.ring[1], 0.09));
      band.addColorStop(0.16, this.colorWithAlpha(this.palette.ring[0], 0.24));
      band.addColorStop(0.3, this.colorWithAlpha(this.palette.ring[2], 0.18));
      band.addColorStop(0.42, this.colorWithAlpha(this.palette.ring[1], 0.12));
      band.addColorStop(0.5, this.colorWithAlpha(this.palette.ring[1], 0.015));
      band.addColorStop(0.56, this.colorWithAlpha(this.palette.ring[1], 0.015));
      band.addColorStop(0.64, this.colorWithAlpha(this.palette.ring[0], 0.2));
      band.addColorStop(0.8, this.colorWithAlpha(this.palette.ring[3], 0.12));
      band.addColorStop(1, "rgba(255, 255, 255, 0)");

      ctx.fillStyle = band;
      ctx.beginPath();
      ctx.arc(0, 0, outer, 0, Math.PI * 2);
      ctx.fill();

      const count = 11500;
      for (let i = 0; i < count; i++) {
        let radius;
        do {
          radius = inner + Math.pow(Math.random(), 0.88) * (outer - inner);
        } while (
          (radius > outer * 0.63 && radius < outer * 0.68) ||
          (radius > outer * 0.82 && radius < outer * 0.85)
        );

        const theta = Math.random() * Math.PI * 2;
        const color = this.palette.ring[Math.floor(Math.random() * this.palette.ring.length)];
        const sprite = this.sprites[color];
        if (!sprite) continue;

        const x = Math.cos(theta) * radius;
        const y = Math.sin(theta) * radius;
        const particleSize = 1.1 + Math.pow(Math.random(), 1.7) * 4.4;
        ctx.globalAlpha = 0.22 + Math.random() * 0.72;
        ctx.drawImage(sprite, x - particleSize / 2, y - particleSize / 2, particleSize, particleSize);
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      return texture;
    }

    setTheme(themeName) {
      const theme = THEMES[themeName] || THEMES.violet;
      this.theme = themeName;
      this.palette = theme.planet;
      this.buildSprites();
      this.ringTexture = this.buildRingTexture();
    }

    setMode(mode) {
      this.mode = mode;
      this.updateTarget();
    }

    resize() {
      this.w = Math.max(window.innerWidth, 1);
      this.h = Math.max(window.innerHeight, 1);
      this.isMobile = this.w < 760;
      this.dpr = Math.min(window.devicePixelRatio || 1, 1.65);
      this.canvas.width = Math.round(this.w * this.dpr);
      this.canvas.height = Math.round(this.h * this.dpr);
      this.canvas.style.width = this.w + "px";
      this.canvas.style.height = this.h + "px";
      this.R = Math.min(this.w, this.h) * (this.isMobile ? 0.3 : 0.265);
      this.updateTarget();
      if (!this.view.x) this.view = Object.assign({}, this.target);
    }

    updateTarget() {
      let x = this.w * 0.56;
      let y = this.h * 0.4;
      let scale = 1;

      if (this.isMobile) {
        x = this.w * 0.5;
        y = this.h * 0.365;
      }

      if (this.mode === "letter") {
        x = this.w * (this.isMobile ? 0.5 : 0.61);
        y = this.h * (this.isMobile ? 0.34 : 0.31);
        scale = this.isMobile ? 0.9 : 0.86;
      } else if (this.mode === "finale") {
        x = this.w * 0.5;
        y = this.h * 0.43;
        scale = this.isMobile ? 0.82 : 0.92;
      }

      this.target.x = x;
      this.target.y = y;
      this.target.scale = scale;
    }

    project(particle, R, cx, cy, spin, tiltX, tiltZ) {
      const cosSpin = Math.cos(spin);
      const sinSpin = Math.sin(spin);
      const x1 = particle.x * cosSpin - particle.z * sinSpin;
      const z1 = particle.x * sinSpin + particle.z * cosSpin;
      const y1 = particle.y;

      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const y2 = y1 * cosX - z1 * sinX;
      const z2 = y1 * sinX + z1 * cosX;

      const cosZ = Math.cos(tiltZ);
      const sinZ = Math.sin(tiltZ);
      const x3 = x1 * cosZ - y2 * sinZ;
      const y3 = x1 * sinZ + y2 * cosZ;

      const perspective = 6 / (6 - z2);

      return {
        x: cx + x3 * R * perspective,
        y: cy + y3 * R * perspective,
        z: z2,
        scale: perspective
      };
    }

    drawParticle(particle, projected, colors, baseAlpha) {
      const color = colors[particle.colorIndex % colors.length];
      const sprite = this.sprites[color];
      if (!sprite) return;

      const depth = clamp((projected.z + 2.2) / 4.4, 0, 1);
      const twinkle = 0.86 + Math.sin(this.time * particle.speed + particle.phase) * 0.14;
      const alpha = clamp(
        baseAlpha * particle.alpha * (0.18 + depth * 0.82) * twinkle,
        0,
        0.96
      );
      const size = particle.size * (0.62 + depth * 0.76);

      this.ctx.globalAlpha = alpha;
      this.ctx.drawImage(
        sprite,
        projected.x - size / 2,
        projected.y - size / 2,
        size,
        size
      );
    }

    drawStars() {
      const sprite = this.sprites["#ffffff"];
      if (!sprite) return;

      for (let i = 0; i < this.stars.length; i++) {
        const star = this.stars[i];
        const twinkle = 0.58 + Math.sin(this.time * star.speed + star.phase) * 0.42;
        const x = star.x * this.w + this.pointer.x * 13 * star.depth;
        const y = star.y * this.h + this.pointer.y * 8 * star.depth;
        const size = star.size * (0.55 + star.depth * 0.85);
        const alpha = star.alpha * twinkle;

        this.ctx.globalAlpha = alpha;
        this.ctx.drawImage(sprite, x - size / 2, y - size / 2, size, size);

        if (star.bright && twinkle > 0.62) {
          this.ctx.strokeStyle = "rgba(255, 246, 230, " + (alpha * 0.18) + ")";
          this.ctx.lineWidth = 0.55;
          this.ctx.beginPath();
          this.ctx.moveTo(x - size * 2.8, y);
          this.ctx.lineTo(x + size * 2.8, y);
          this.ctx.moveTo(x, y - size * 2.8);
          this.ctx.lineTo(x, y + size * 2.8);
          this.ctx.stroke();
        }
      }
    }

    colorWithAlpha(color, alpha) {
      const [r, g, b] = this.parseColor(color);
      return "rgba(" + r + ", " + g + ", " + b + ", " + alpha + ")";
    }

    drawGlow(cx, cy, R) {
      const glow = this.ctx.createRadialGradient(cx, cy, R * 0.15, cx, cy, R * 2.5);
      glow.addColorStop(0, this.palette.glow);
      glow.addColorStop(0.33, this.colorWithAlpha(this.palette.sphere[2], 0.13));
      glow.addColorStop(0.7, "rgba(110, 65, 160, 0.035)");
      glow.addColorStop(1, "rgba(60, 30, 100, 0)");
      this.ctx.fillStyle = glow;
      this.ctx.beginPath();
      this.ctx.arc(cx, cy, R * 2.5, 0, Math.PI * 2);
      this.ctx.fill();
    }

    drawRingTexture(front, cx, cy, R) {
      if (!this.ringTexture) return;
      const ctx = this.ctx;
      const extent = R * 2.28;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.075);
      ctx.beginPath();
      if (front) {
        ctx.rect(-extent, 0, extent * 2, extent);
      } else {
        ctx.rect(-extent, -extent, extent * 2, extent);
      }
      ctx.clip();
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = front ? 1 : 0.6;
      ctx.drawImage(this.ringTexture, -extent, -extent, extent * 2, extent * 2);
      ctx.restore();
    }

    drawPlanetBody(cx, cy, R) {
      this.ctx.save();
      this.ctx.globalCompositeOperation = "source-over";

      const shade = this.ctx.createRadialGradient(
        cx - R * 0.28,
        cy - R * 0.28,
        R * 0.08,
        cx,
        cy,
        R * 1.02
      );
      shade.addColorStop(0, "rgba(22, 12, 40, 0.08)");
      shade.addColorStop(0.62, "rgba(8, 5, 18, 0.5)");
      shade.addColorStop(0.91, "rgba(4, 2, 10, 0.76)");
      shade.addColorStop(1, "rgba(4, 2, 10, 0)");

      this.ctx.fillStyle = shade;
      this.ctx.beginPath();
      this.ctx.arc(cx, cy, R * 1.02, 0, Math.PI * 2);
      this.ctx.fill();

      const core = this.ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
      core.addColorStop(0, this.colorWithAlpha(this.palette.sphere[5], 0.3));
      core.addColorStop(0.55, this.colorWithAlpha(this.palette.sphere[1], 0.22));
      core.addColorStop(0.86, this.colorWithAlpha(this.palette.sphere[0], 0.12));
      core.addColorStop(1, "rgba(20, 10, 35, 0)");
      this.ctx.fillStyle = core;
      this.ctx.beginPath();
      this.ctx.arc(cx, cy, R * 1.02, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.restore();

      this.ctx.save();
      this.ctx.globalCompositeOperation = "lighter";
      this.ctx.strokeStyle = "rgba(210, 184, 255, 0.075)";
      this.ctx.lineWidth = Math.max(1, R * 0.008);
      this.ctx.beginPath();
      this.ctx.arc(cx, cy, R * 1.008, 0, Math.PI * 2);
      this.ctx.stroke();
      this.ctx.restore();
    }

    drawRing(front, cx, cy, R, spin, tiltX, tiltZ) {
      this.ctx.globalCompositeOperation = front ? "source-over" : "lighter";
      const base = front ? 0.92 : 0.4;

      for (let i = 0; i < this.ring.length; i++) {
        const particle = this.ring[i];
        const projected = this.project(particle, R, cx, cy, spin, tiltX, tiltZ);
        if (front ? projected.z < 0 : projected.z >= 0) continue;
        this.drawParticle(particle, projected, this.palette.ring, base);
      }

      this.ctx.globalCompositeOperation = "lighter";
    }

    drawDust() {
      const sprite = this.sprites["#ffffff"];
      if (!sprite) return;

      for (let i = 0; i < this.dust.length; i++) {
        const particle = this.dust[i];
        const x = ((particle.x + Math.sin(this.time * 0.035 + particle.phase) * 0.008) % 1 + 1) % 1;
        const y = ((particle.y - this.time * 0.003 * particle.speed) % 1 + 1) % 1;
        const alpha = particle.alpha * (0.55 + Math.sin(this.time * particle.speed + particle.phase) * 0.45);
        const size = particle.size;

        this.ctx.globalAlpha = alpha;
        this.ctx.drawImage(
          sprite,
          x * this.w + this.pointer.x * 22 - size / 2,
          y * this.h + this.pointer.y * 14 - size / 2,
          size,
          size
        );
      }
    }

    updateShooting(dt) {
      if (!this.shooting) {
        this.shootingCooldown -= dt;
        if (this.shootingCooldown <= 0 && this.mode !== "finale") {
          const fromLeft = Math.random() > 0.5;
          this.shooting = {
            x: this.w * (fromLeft ? 0.78 : 0.22),
            y: this.h * (0.08 + Math.random() * 0.18),
            vx: this.w * (fromLeft ? -0.26 : 0.26),
            vy: this.h * (0.08 + Math.random() * 0.06),
            life: 0,
            ttl: 0.85 + Math.random() * 0.35
          };
          this.shootingCooldown = 6 + Math.random() * 8;
        }
        return;
      }

      this.shooting.life += dt;
      this.shooting.x += this.shooting.vx * dt;
      this.shooting.y += this.shooting.vy * dt;
      if (this.shooting.life > this.shooting.ttl) this.shooting = null;
    }

    drawShooting() {
      if (!this.shooting) return;
      const star = this.shooting;
      const tailX = star.x - star.vx * 0.075;
      const tailY = star.y - star.vy * 0.075;
      const fade = Math.sin(clamp(star.life / star.ttl, 0, 1) * Math.PI);

      const gradient = this.ctx.createLinearGradient(star.x, star.y, tailX, tailY);
      gradient.addColorStop(0, "rgba(255, 246, 224, " + (0.82 * fade) + ")");
      gradient.addColorStop(0.28, "rgba(241, 194, 137, " + (0.32 * fade) + ")");
      gradient.addColorStop(1, "rgba(197, 143, 255, 0)");

      this.ctx.globalCompositeOperation = "lighter";
      this.ctx.strokeStyle = gradient;
      this.ctx.lineWidth = 1.15;
      this.ctx.beginPath();
      this.ctx.moveTo(star.x, star.y);
      this.ctx.lineTo(tailX, tailY);
      this.ctx.stroke();

      const sprite = this.sprites["#ffffff"];
      if (sprite) {
        this.ctx.globalAlpha = 0.75 * fade;
        this.ctx.drawImage(sprite, star.x - 4, star.y - 4, 8, 8);
      }
    }

    render() {
      const ctx = this.ctx;
      const dpr = this.dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, this.w, this.h);

      this.view.x += (this.target.x - this.view.x) * 0.045;
      this.view.y += (this.target.y - this.view.y) * 0.045;
      this.view.scale += (this.target.scale - this.view.scale) * 0.045;

      const cx = this.view.x + this.pointer.x * 12;
      const cy = this.view.y + this.pointer.y * 7;
      const R = this.R * this.view.scale;
      const tiltX = -0.295 + this.pointer.y * 0.006;
      const tiltZ = -0.085 + this.pointer.x * 0.008;

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      this.drawStars();
      this.drawGlow(cx, cy, R);
      this.drawRingTexture(false, cx, cy, R);
      this.drawRing(false, cx, cy, R, this.spin, tiltX, tiltZ);
      ctx.restore();

      this.drawPlanetBody(cx, cy, R);

      ctx.save();
      ctx.globalCompositeOperation = "source-over";
      const sphereStep = this.mode === "finale" ? 3 : 1;
      for (let i = 0; i < this.sphere.length; i += sphereStep) {
        const particle = this.sphere[i];
        const projected = this.project(particle, R, cx, cy, this.spin, tiltX, tiltZ);
        this.drawParticle(particle, projected, this.palette.sphere, 1.12);
      }
      ctx.restore();

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      this.drawRingTexture(true, cx, cy, R);
      if (this.mode !== "finale") {
        this.drawRing(true, cx, cy, R, this.spin, tiltX, tiltZ);
        this.drawDust();
      }
      this.drawShooting();
      ctx.restore();
      ctx.globalAlpha = 1;
    }

    tick(now) {
      if (this.paused) return;
      const dt = Math.min((now - this.last) / 1000, 0.05);
      this.last = now;
      this.time += dt;
      this.spin += dt * (prefersReducedMotion ? 0.009 : 0.052);
      this.pointer.x += (this.pointer.tx - this.pointer.x) * 0.035;
      this.pointer.y += (this.pointer.ty - this.pointer.y) * 0.035;

      this.updateShooting(dt);
      this.render();
      this.raf = window.requestAnimationFrame(this.tick);
    }
  }

  let scene = null;

  /* ------------------------------------------------------------------
     Reader flow
  ------------------------------------------------------------------ */

  function focusWithoutScroll(element) {
    if (!element) return;
    try {
      element.focus({ preventScroll: true });
    } catch (error) {
      element.focus();
    }
  }

  function stopLetterTyping() {
    window.clearTimeout(state.typingTimer);
    state.typingTimer = 0;
    elements.reader.classList.remove("is-typing");
  }

  function buildTypedLetter() {
    const paragraphs = splitParagraphs(config.letterParagraphs);
    const chars = [];
    elements.letterBody.replaceChildren();

    (paragraphs.length ? paragraphs : ["生日快乐。"]).forEach((text, paragraphIndex) => {
      const paragraph = document.createElement("p");
      paragraph.setAttribute("aria-label", text);
      const fragment = document.createDocumentFragment();

      Array.from(text).forEach((character) => {
        const span = document.createElement("span");
        span.className = "letter-char";
        span.setAttribute("aria-hidden", "true");
        span.textContent = character;
        fragment.appendChild(span);
        chars.push({ span, character, paragraphIndex });
      });

      paragraph.appendChild(fragment);
      elements.letterBody.appendChild(paragraph);
    });

    state.typeChars = chars;
    state.typeIndex = 0;
    state.typingComplete = false;
  }

  function moveTypeCursor(span) {
    if (!span) return;
    const rect = span.getBoundingClientRect();
    if (!rect.width && !rect.height) return;
    const x = Math.min(rect.right + 3, window.innerWidth - 12);
    const y = rect.top + rect.height * 0.16;
    elements.typeCursor.style.left = x + "px";
    elements.typeCursor.style.top = y + "px";
  }

  function keepCursorInView(span) {
    const rect = span.getBoundingClientRect();
    const cutoff = window.innerHeight - 120;
    if (rect.bottom > cutoff) {
      elements.reader.scrollTop += rect.bottom - cutoff;
    }
  }

  function completeLetterTyping() {
    window.clearTimeout(state.typingTimer);
    state.typingTimer = 0;
    state.typingComplete = true;
    elements.reader.classList.remove("is-typing");
    elements.reader.classList.add("is-complete");
    moveTypeCursor(null);
    elements.typeCursor.style.opacity = "0";

    window.setTimeout(() => {
      if (!state.readerOpen) return;
      elements.letterActions.scrollIntoView({
        block: "nearest",
        behavior: reduceMotion() ? "auto" : "smooth"
      });
    }, 420);
  }

  function startLetterTyping() {
    stopLetterTyping();
    buildTypedLetter();
    elements.reader.classList.remove("is-complete");
    elements.reader.scrollTop = 0;
    elements.typeCursor.style.opacity = "";

    if (!state.typeChars.length) {
      completeLetterTyping();
      return;
    }

    if (reduceMotion()) {
      state.typeChars.forEach((item) => item.span.classList.add("is-on"));
      state.typeIndex = state.typeChars.length;
      completeLetterTyping();
      return;
    }

    elements.reader.classList.add("is-typing");
    window.requestAnimationFrame(() => moveTypeCursor(state.typeChars[0].span));
    state.typingTimer = window.setTimeout(typeNextCharacter, 620);
  }

  function typeNextCharacter() {
    if (!state.readerOpen || state.finaleOpen) return;
    const item = state.typeChars[state.typeIndex];

    if (!item) {
      completeLetterTyping();
      return;
    }

    item.span.classList.add("is-on");
    keepCursorInView(item.span);
    moveTypeCursor(item.span);
    state.typeIndex++;

    let delay = 200 + Math.random() * 17;
    if ("，。！？；：、".indexOf(item.character) !== -1) delay += 220;
    const next = state.typeChars[state.typeIndex];
    if (!next || next.paragraphIndex !== item.paragraphIndex) delay += 380;

    state.typingTimer = window.setTimeout(typeNextCharacter, delay);
  }

  function openReader() {
    if (state.readerOpen || state.finaleOpen || state.panelOpen) return;
    state.readerOpen = true;
    state.letterWasOpened = true;

    elements.body.classList.add("reader-open");
    elements.envelopeWrap.classList.add("is-open");
    elements.envelopeWrap.setAttribute("aria-expanded", "true");
    scene.setMode("letter");

    if (config.music && !state.soundChosen) {
      enableMusic({ silent: true });
    }

    window.clearTimeout(state.readerTimer);
    const delay = reduceMotion() ? 40 : 760;
    state.readerTimer = window.setTimeout(() => {
      elements.reader.classList.add("is-visible");
      elements.reader.setAttribute("aria-hidden", "false");
      elements.reader.scrollTop = 0;
      startLetterTyping();
      focusWithoutScroll(elements.readerClose);
    }, delay);
  }

  function hideReader() {
    stopLetterTyping();
    elements.reader.classList.remove("is-visible", "is-typing", "is-complete");
    elements.reader.setAttribute("aria-hidden", "true");
    elements.body.classList.remove("reader-open");
    elements.typeCursor.style.opacity = "0";
    state.readerOpen = false;
  }

  function resetExperience() {
    window.clearTimeout(state.readerTimer);
    hideReader();

    elements.finale.classList.remove("is-visible");
    elements.finale.setAttribute("aria-hidden", "true");
    elements.body.classList.remove("is-finale");
    elements.envelopeWrap.classList.remove("is-open");
    elements.envelopeWrap.setAttribute("aria-expanded", "false");
    elements.envelopeWrap.style.removeProperty("pointer-events");

    state.finaleOpen = false;
    state.letterWasOpened = false;

    if (state.particleEngine) {
      try { state.particleEngine.destroy(); } catch (error) { /* noop */ }
      state.particleEngine = null;
    }

    const ctx = elements.particleCanvas.getContext("2d");
    ctx.clearRect(0, 0, elements.particleCanvas.width, elements.particleCanvas.height);

    scene.setMode("hero");
    window.setTimeout(() => {
      if (!state.readerOpen && !state.finaleOpen) focusWithoutScroll(elements.envelopeWrap);
    }, 180);
  }

  function foldLetter() {
    hideReader();
    scene.setMode("hero");
    window.setTimeout(() => {
      if (!state.finaleOpen) {
        elements.envelopeWrap.classList.remove("is-open");
        elements.envelopeWrap.setAttribute("aria-expanded", "false");
        state.letterWasOpened = false;
        focusWithoutScroll(elements.envelopeWrap);
      }
    }, 520);
    toast("信已合上，火漆印还在等你。");
  }

  function createParticleText() {
    const Bubbles = window.ParticleBubbles &&
      (window.ParticleBubbles.default || window.ParticleBubbles);

    if (!Bubbles) {
      elements.finalLine.textContent = config.finalLine + " " + (config.celebrationText || "生日快乐") + "。";
      return;
    }

    if (state.particleEngine) {
      try { state.particleEngine.destroy(); } catch (error) { /* noop */ }
      state.particleEngine = null;
    }

    const accent = getComputedStyle(document.documentElement)
      .getPropertyValue("--accent")
      .trim() || "#e8b07e";

    const engine = new Bubbles(elements.particleCanvas, {
      color: accent,
      autoClear: true,
      defaultDelay: 6000,
      fonts: '"STSong", "Songti SC", "SimSun", "Noto Serif SC", serif'
    });

    state.particleEngine = engine;
    const text = String(config.celebrationText || "生日快乐").slice(0, 12);
    engine.start([
      {
        type: "letter",
        args: [text],
        fast: true,
        delay: 0
      }
    ]);
  }

  function showFinale() {
    if (state.finaleOpen) return;
    hideReader();
    state.finaleOpen = true;

    elements.body.classList.add("is-finale");
    elements.finale.classList.add("is-visible");
    elements.finale.setAttribute("aria-hidden", "false");
    scene.setMode("finale");

    window.setTimeout(createParticleText, reduceMotion() ? 40 : 520);
    window.setTimeout(() => {
      focusWithoutScroll(elements.replayButton);
    }, reduceMotion() ? 120 : 1600);
  }

  /* ------------------------------------------------------------------
     Customizer
  ------------------------------------------------------------------ */

  function applyCustomizerVisibility() {
    const visible = config.showCustomizer !== false;
    elements.customizeToggle.hidden = !visible;
    elements.finalCustomize.hidden = !visible;
    if (!visible && state.panelOpen) closePanel();
  }

  function fillPanel() {
    elements.fields.letterRecipient.value = config.letterRecipient || "";
    elements.fields.sender.value = config.sender || "";
    elements.fields.envelopeTo.value = config.envelopeTo || "";
    elements.fields.heroLine1.value = config.heroLine1 || "";
    elements.fields.heroLine2.value = config.heroLine2 || "";
    elements.fields.heroSubtitle.value = config.heroSubtitle || "";
    elements.fields.letterTitle.value = config.letterTitle || "";
    elements.fields.paragraphs.value = splitParagraphs(config.letterParagraphs).join("\n\n");
    elements.fields.letterClosing.value = config.letterClosing || "";
    elements.fields.date.value = config.date || "";
    elements.fields.celebrationText.value = config.celebrationText || "";
    elements.fields.finalLine.value = config.finalLine || "";
    elements.themeGrid.querySelectorAll(".theme-swatch").forEach((button) => {
      const active = button.dataset.theme === config.theme;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    state.draftTheme = config.theme;
  }

  function openPanel() {
    if (state.panelOpen || !config.showCustomizer) return;
    state.panelOpen = true;
    fillPanel();
    elements.customizer.classList.add("is-open");
    elements.customizer.setAttribute("aria-hidden", "false");
    elements.panelScrim.classList.add("is-visible");
    elements.body.classList.add("panel-open");
    elements.customizeToggle.setAttribute("aria-expanded", "true");
    window.setTimeout(() => focusWithoutScroll(elements.customizerClose), 120);
  }

  function closePanel(options) {
    const keepPreview = options && options.keepPreview;
    if (!state.panelOpen) return;
    state.panelOpen = false;
    elements.customizer.classList.remove("is-open");
    elements.customizer.setAttribute("aria-hidden", "true");
    elements.panelScrim.classList.remove("is-visible");
    elements.body.classList.remove("panel-open");
    elements.customizeToggle.setAttribute("aria-expanded", "false");

    if (!keepPreview) paintTheme(config.theme);
    if (elements.finale.classList.contains("is-visible")) {
      focusWithoutScroll(elements.replayButton);
    } else if (state.readerOpen) {
      focusWithoutScroll(elements.readerClose);
    } else {
      focusWithoutScroll(elements.customizeToggle);
    }
  }

  function collectPanel() {
    const next = Object.assign({}, config);
    next.theme = state.draftTheme;
    next.letterRecipient = elements.fields.letterRecipient.value.trim() || DEFAULT_CONFIG.letterRecipient;
    next.sender = elements.fields.sender.value.trim() || DEFAULT_CONFIG.sender;
    next.envelopeTo = elements.fields.envelopeTo.value.trim() || DEFAULT_CONFIG.envelopeTo;
    next.heroLine1 = elements.fields.heroLine1.value.trim() || DEFAULT_CONFIG.heroLine1;
    next.heroLine2 = elements.fields.heroLine2.value.trim() || DEFAULT_CONFIG.heroLine2;
    next.heroSubtitle = elements.fields.heroSubtitle.value.trim() || DEFAULT_CONFIG.heroSubtitle;
    next.letterTitle = elements.fields.letterTitle.value.trim() || DEFAULT_CONFIG.letterTitle;
    next.letterParagraphs = splitParagraphs(elements.fields.paragraphs.value);
    if (!next.letterParagraphs.length) next.letterParagraphs = splitParagraphs(DEFAULT_CONFIG.letterParagraphs);
    next.letterClosing = elements.fields.letterClosing.value.trim() || DEFAULT_CONFIG.letterClosing;
    next.date = elements.fields.date.value.trim() || DEFAULT_CONFIG.date;
    next.celebrationText = elements.fields.celebrationText.value.trim() || DEFAULT_CONFIG.celebrationText;
    next.finalLine = elements.fields.finalLine.value.trim() || DEFAULT_CONFIG.finalLine;
    return normalizeConfig(next);
  }

  function applyCustomization() {
    config = collectPanel();
    paintTheme(config.theme);
    renderContent();
    saveConfig();
    closePanel({ keepPreview: true });
    toast("已换成你的版本。");

    if (state.finaleOpen) {
      if (state.particleEngine) {
        try { state.particleEngine.destroy(); } catch (error) { /* noop */ }
        state.particleEngine = null;
      }
      window.setTimeout(createParticleText, 80);
    }
  }

  function resetCustomization() {
    try { window.localStorage.removeItem(STORAGE_KEY); } catch (error) { /* noop */ }
    config = normalizeConfig(DEFAULT_CONFIG);
    paintTheme(config.theme);
    renderContent();
    fillPanel();
    toast("已恢复默认文案。");

    if (state.finaleOpen) {
      if (state.particleEngine) {
        try { state.particleEngine.destroy(); } catch (error) { /* noop */ }
        state.particleEngine = null;
      }
      window.setTimeout(createParticleText, 80);
    }
  }

  function toast(message) {
    window.clearTimeout(state.toastTimer);
    elements.toast.textContent = message;
    elements.toast.classList.add("is-visible");
    state.toastTimer = window.setTimeout(() => {
      elements.toast.classList.remove("is-visible");
    }, 2600);
  }

  /* ------------------------------------------------------------------
     Events
  ------------------------------------------------------------------ */

  function bindEvents() {
    const activateEnvelope = () => {
      if (state.readerOpen || state.finaleOpen || state.panelOpen) return;
      openReader();
    };

    elements.envelopeWrap.addEventListener("click", activateEnvelope);
    elements.envelopeWrap.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activateEnvelope();
      }
    });

    elements.readerClose.addEventListener("click", foldLetter);
    elements.foldButton.addEventListener("click", foldLetter);
    elements.readerBackdrop.addEventListener("click", foldLetter);
    elements.acceptButton.addEventListener("click", showFinale);

    elements.soundToggle.addEventListener("click", toggleSound);
    elements.readerSound.addEventListener("click", toggleSound);
    elements.customizeToggle.addEventListener("click", () => {
      if (state.panelOpen) closePanel();
      else openPanel();
    });
    elements.customizerClose.addEventListener("click", () => closePanel());
    elements.panelScrim.addEventListener("click", () => closePanel());
    elements.applyCustomize.addEventListener("click", applyCustomization);
    elements.resetCustomize.addEventListener("click", resetCustomization);

    elements.themeGrid.addEventListener("click", (event) => {
      const button = event.target.closest(".theme-swatch");
      if (!button) return;
      setDraftTheme(button.dataset.theme);
    });

    elements.replayButton.addEventListener("click", resetExperience);
    elements.finalCustomize.addEventListener("click", openPanel);

    elements.brandHome.addEventListener("click", (event) => {
      event.preventDefault();
      if (state.panelOpen) closePanel();
      if (state.readerOpen || state.finaleOpen) resetExperience();
      else window.scrollTo({ top: 0, behavior: reduceMotion() ? "auto" : "smooth" });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (state.panelOpen) {
        closePanel();
      } else if (state.readerOpen) {
        foldLetter();
      } else if (state.finaleOpen) {
        /* Let the finale breathe; replay is explicit. */
      }
    });

  }

  /* ------------------------------------------------------------------
     Boot
  ------------------------------------------------------------------ */

  function boot() {
    scene = new CosmicScene(elements.spaceCanvas);
    paintTheme(config.theme);
    renderContent();

    if (config.music) {
      elements.soundToggle.setAttribute("aria-label", "开启背景音乐");
    }

    bindEvents();
    fillPanel();
    applyCustomizerVisibility();
    setSoundUI(state.soundOn);

    document.documentElement.classList.add("is-ready");

    window.setTimeout(() => {
      if (!state.readerOpen && !state.finaleOpen) {
        focusWithoutScroll(elements.envelopeWrap);
      }
    }, 900);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
