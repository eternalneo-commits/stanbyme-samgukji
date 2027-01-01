/* =====================================================================
 * 동양풍 Web Audio API 사운드 엔진 (외부 파일 없이 가야금 · 북 · 징 · 검격 합성)
 * ===================================================================== */

class OrientalAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.bgmPlaying = false;
    this.bgmTimer = null;
    this.bgmMode = 'lobby'; // 'lobby' | 'battle'
    this.step = 0;
  }

  ensure() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggle() {
    this.enabled = !this.enabled;
    if (!this.enabled) {
      this.stopBGM();
    } else {
      this.ensure();
      this.playClick();
      this.startBGM(this.bgmMode);
    }
    return this.enabled;
  }

  pluck(freq, vol = 0.09, dur = 0.9, when = 0) {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, t);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, t);
    filter.frequency.exponentialRampToValueAtTime(420, t + dur);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(t);
    osc2.start(t);
    osc.stop(t + dur + 0.05);
    osc2.stop(t + dur + 0.05);
  }

  drum(pitch = 105, vol = 0.22, dur = 0.35, when = 0) {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, t);
    osc.frequency.exponentialRampToValueAtTime(36, t + dur);
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }

  slash() {
    const ctx = this.ensure();
    if (!ctx) return;
    const dur = 0.18;
    const bufSize = ctx.sampleRate * dur;
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufSize);
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1800, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(420, ctx.currentTime + dur);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.16, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();
    this.drum(130, 0.25, 0.28);
  }

  gong() {
    const ctx = this.ensure();
    if (!ctx) return;
    [130.8, 196, 293.7, 415.3].forEach((f, i) => {
      this.pluck(f, 0.08 / (i + 1) * 1.6, 2.2, i * 0.015);
    });
    this.drum(72, 0.28, 0.65);
  }

  playClick() {
    this.pluck(587.33, 0.05, 0.14);
  }

  playCorrect() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.pluck(f, 0.085, 0.55, i * 0.06);
    });
  }

  playWrong() {
    this.drum(88, 0.22, 0.32);
    this.pluck(207.65, 0.06, 0.38, 0.05);
  }

  playVictory() {
    this.gong();
    [392.0, 440.0, 523.25, 659.25, 783.99].forEach((f, i) => {
      this.pluck(f, 0.09, 1.0, 0.18 + i * 0.09);
    });
  }

  startBGM(mode = 'lobby') {
    this.bgmMode = mode;
    if (!this.enabled) return;
    this.stopBGM();
    this.bgmPlaying = true;
    this.step = 0;

    // 5음계 (궁·상·각·치·우)
    const lobbyNotes = [293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63, 293.66, 220.0, 261.63, 293.66];
    const battleNotes = [293.66, 293.66, 392.0, 440.0, 349.23, 329.63, 293.66, 261.63];

    const interval = mode === 'battle' ? 420 : 680;
    this.bgmTimer = setInterval(() => {
      if (!this.enabled || !this.bgmPlaying || !this.ctx || this.ctx.state !== 'running') return;
      if (this.bgmMode === 'lobby') {
        const n = lobbyNotes[this.step % lobbyNotes.length];
        this.pluck(n, 0.032, 1.35);
        if (this.step % 4 === 0) this.pluck(n / 2, 0.025, 2.0);
      } else {
        const n = battleNotes[this.step % battleNotes.length];
        this.pluck(n, 0.038, 0.55);
        if (this.step % 2 === 0) this.drum(92, 0.075, 0.2);
      }
      this.step++;
    }, interval);
  }

  stopBGM() {
    this.bgmPlaying = false;
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }
}

window.audio = new OrientalAudio();
