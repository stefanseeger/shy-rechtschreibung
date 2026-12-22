/**
 * Gentle procedural Web Audio API sound effects + German Web Speech API reader.
 * Designed to be calm and non-punitive for children with Rechtschreibschwäche (LRS).
 */

class AudioManager {
  constructor() {
    this.ctx = null;
    this.soundEnabled = true;
    this.germanVoice = null;
    this._initVoices();
  }

  setSoundEnabled(enabled) {
    this.soundEnabled = Boolean(enabled);
  }

  _ensureContext() {
    if (!this.soundEnabled) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  /**
   * Soft, warm kalimba/marimba two-tone chime for a correct word.
   */
  playSuccess() {
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99]; // C5 -> E5 -> G5
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.085);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.085);
      gain.gain.exponentialRampToValueAtTime(0.11, now + idx * 0.085 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.085 + 0.42);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.085);
      osc.stop(now + idx * 0.085 + 0.45);
    });
  }

  /**
   * Warm golden pentatonic arpeggio when a rare animal (Löwe, Leopard, Elefant) arrives!
   */
  playRareSuccess() {
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.1);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.12, now + idx * 0.1 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.1 + 0.65);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.1);
      osc.stop(now + idx * 0.1 + 0.7);
    });
  }

  /**
   * Joyful warm streak milestone fanfare (for 3, 5, 10... in a row).
   */
  playStreakMilestone(isBigMilestone = false) {
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = isBigMilestone
      ? [523.25, 587.33, 659.25, 783.99, 1046.5] // C5 D5 E5 G5 C6
      : [523.25, 659.25, 783.99, 880.0];         // C5 E5 G5 A5

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = isBigMilestone ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.085);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.085);
      gain.gain.exponentialRampToValueAtTime(0.125, now + idx * 0.085 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.085 + 0.58);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.085);
      osc.stop(now + idx * 0.085 + 0.62);
    });
  }

  /**
   * Gentle savanna grass rustle / soft wooden thump when an animal gets startled.
   * Never harsh, never a red-buzzer sound!
   */
  playStartle() {
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // 1. Soft filtered noise (grass rustle / breeze)
    const bufferSize = Math.floor(ctx.sampleRate * 0.32);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.4;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(700, now);
    filter.frequency.exponentialRampToValueAtTime(320, now + 0.3);
    filter.Q.value = 1.4;

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.001, now);
    noiseGain.gain.linearRampToValueAtTime(0.09, now + 0.05);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);

    // 2. Soft descending wooden note
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(310, now);
    osc.frequency.exponentialRampToValueAtTime(215, now + 0.22);

    oscGain.gain.setValueAtTime(0.001, now);
    oscGain.gain.linearRampToValueAtTime(0.07, now + 0.02);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.27);
  }

  /**
   * Gentle marimba/kalimba note for interactive animal mini-games (bubbles, snow, melody).
   */
  playNote(freq = 523.25) {
    if (!this.soundEnabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.36);
  }

  // -------------------------------------------------------------------------
  // German Speech Synthesis (Vorlesen)
  // -------------------------------------------------------------------------

  _initVoices() {
    this.preferredVoiceName = '';
    this.voiceListeners = new Set();
    this.availableGermanVoices = [];

    if (!('speechSynthesis' in window)) return;

    const refreshVoices = () => {
      const voices = window.speechSynthesis.getVoices() || [];
      const german = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith('de'));

      // Sort German voices: de-DE first, then natural/Google/Apple names, then alphabetical
      german.sort((a, b) => {
        const aDE = a.lang.toLowerCase() === 'de-de' ? 0 : 1;
        const bDE = b.lang.toLowerCase() === 'de-de' ? 0 : 1;
        if (aDE !== bDE) return aDE - bDE;
        const aGood = /natural|online|google|anna|helena|katja|petra|conrad|amala/i.test(a.name) ? 0 : 1;
        const bGood = /natural|online|google|anna|helena|katja|petra|conrad|amala/i.test(b.name) ? 0 : 1;
        if (aGood !== bGood) return aGood - bGood;
        return a.name.localeCompare(b.name, 'de');
      });

      this.availableGermanVoices = german;
      this._resolveActiveVoice();
      this.voiceListeners.forEach(cb => {
        try { cb(this.availableGermanVoices); } catch (_) {}
      });
    };

    refreshVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
  }

  _resolveActiveVoice() {
    const german = this.availableGermanVoices || [];
    if (this.preferredVoiceName) {
      const matched = german.find(
        v => v.voiceURI === this.preferredVoiceName || v.name === this.preferredVoiceName
      );
      if (matched) {
        this.germanVoice = matched;
        return;
      }
    }

    // Automatic fallback: best natural de-DE voice
    this.germanVoice =
      german.find(v => v.lang.toLowerCase() === 'de-de' && /natural|online|google|anna|helena|katja|petra/i.test(v.name)) ||
      german.find(v => v.lang.toLowerCase() === 'de-de') ||
      german[0] ||
      null;
  }

  setPreferredVoice(voiceId = '') {
    this.preferredVoiceName = String(voiceId || '');
    this._resolveActiveVoice();
  }

  getGermanVoices() {
    if (this.isSpeechSupported() && (!this.availableGermanVoices || this.availableGermanVoices.length === 0)) {
      const voices = window.speechSynthesis.getVoices() || [];
      if (voices.length > 0) {
        this.availableGermanVoices = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith('de'));
        this._resolveActiveVoice();
      }
    }
    return this.availableGermanVoices || [];
  }

  onVoicesChanged(callback) {
    if (typeof callback === 'function') {
      this.voiceListeners.add(callback);
    }
  }

  isSpeechSupported() {
    return 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
  }

  stopSpeaking() {
    if (this.isSpeechSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
  }

  speak(text, { rate = 0.86, onStart, onEnd } = {}) {
    if (!this.isSpeechSupported() || !text) {
      if (onEnd) onEnd();
      return false;
    }

    try {
      window.speechSynthesis.cancel();
      this._resolveActiveVoice();
      const utterance = new window.SpeechSynthesisUtterance(text);
      utterance.lang = this.germanVoice?.lang || 'de-DE';
      utterance.rate = rate;
      utterance.pitch = 1.02;
      if (this.germanVoice) {
        utterance.voice = this.germanVoice;
      }
      if (onStart) utterance.onstart = onStart;
      if (onEnd) {
        utterance.onend = onEnd;
        utterance.onerror = onEnd;
      }
      window.speechSynthesis.speak(utterance);
      return true;
    } catch (_) {
      if (onEnd) onEnd();
      return false;
    }
  }
}

export const audio = new AudioManager();
