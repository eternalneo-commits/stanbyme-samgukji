/* =====================================================================
 * 동양풍 Web Audio API 사운드 엔진 (외부 파일 없이 가야금 · 북 · 징 · 검격 합성)
 * ===================================================================== */

class OrientalAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.bgmPlaying = false;
    this.bgmTimer = null;
    this.bgmMode = 'lobby';
    this.currentTrack = null;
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

  unlock() {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const kick = () => {
      try {
        // Silent 1-sample buffer unlock for webOS / iOS / Safari
        const buf = ctx.createBuffer(1, 1, 22050);
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.connect(ctx.destination);
        src.start(0);
      } catch {}
      if (this.enabled && !this.bgmPlaying) {
        this.startBGM(this.bgmMode || 'lobby');
      } else if (this.enabled && this.bgmPlaying && this.currentTrack && ctx.state === 'running' && this.step === 0) {
        const n = this.currentTrack.notes[0];
        this.currentTrack.play(n, 0);
        this.step = 1;
      }
    };
    if (ctx.state === 'running') {
      kick();
    } else {
      ctx.resume().then(kick).catch(() => {});
    }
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

  flute(freq, vol = 0.045, dur = 1.1, when = 0) {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    const vib = ctx.createOscillator();
    const vibGain = ctx.createGain();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    vib.type = 'sine';
    vib.frequency.setValueAtTime(5.2, t);
    vibGain.gain.setValueAtTime(freq * 0.008, t);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, t);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + Math.min(0.16, dur * 0.22));
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    vib.connect(vibGain);
    vibGain.connect(osc.frequency);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(t);
    vib.start(t);
    osc.stop(t + dur + 0.06);
    vib.stop(t + dur + 0.06);
  }

  chime(freq, vol = 0.04, dur = 1.4, when = 0) {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 3, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc2.start(t);
    osc.stop(t + dur + 0.06);
    osc2.stop(t + dur + 0.06);
  }

  startBGM(mode = 'lobby') {
    if (this.bgmPlaying && this.bgmMode === mode && this.bgmTimer) return;
    this.bgmMode = mode;
    if (!this.enabled) return;
    this.stopBGM();
    this.bgmPlaying = true;
    this.step = 0;

    // 5음계 기반 화면/장별 고유 선율 · 템포 · 악기 질감
    const TRACKS = {
      // 1) 첫 화면: 따뜻한 D장조 5음계 가야금 아르페지오
      lobby: {
        interval: 680,
        notes: [293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63, 293.66, 220.0, 261.63, 293.66],
        play: (n, s) => {
          this.pluck(n, 0.032, 1.35);
          if (s % 4 === 0) this.pluck(n / 2, 0.025, 2.0);
        }
      },
      // 2) 지도 화면: 천하를 굽어보는 행군 리듬 (G장조 5음계 + 잔잔한 북)
      map: {
        interval: 540,
        notes: [392.0, 440.0, 493.88, 587.33, 493.88, 440.0, 392.0, 329.63, 392.0, 493.88, 587.33, 659.25, 587.33, 493.88, 440.0, 392.0],
        play: (n, s) => {
          this.pluck(n, 0.03, 0.9);
          if (s % 4 === 0) {
            this.drum(86, 0.065, 0.28);
            this.pluck(n / 2, 0.026, 1.4);
          } else if (s % 4 === 2) {
            this.drum(112, 0.035, 0.16);
          }
          if (s % 8 === 0) this.flute(n * 0.75, 0.022, 1.8);
        }
      },
      // 3) 자유 배틀 · 일기토: 긴박한 D단조 전투 북 + 속주 가야금
      battle: {
        interval: 390,
        notes: [293.66, 293.66, 392.0, 440.0, 349.23, 329.63, 293.66, 261.63, 293.66, 349.23, 440.0, 523.25, 440.0, 349.23, 329.63, 261.63],
        play: (n, s) => {
          this.pluck(n, 0.038, 0.5);
          if (s % 2 === 0) this.drum(92, 0.08, 0.19);
          if (s % 4 === 3) this.drum(140, 0.055, 0.12);
        }
      },
      // 4) 영웅 · 파티 · 장비: 웅장하고 품격 있는 E장조 5음계 편경(종)
      generals: {
        interval: 600,
        notes: [329.63, 392.0, 493.88, 587.33, 493.88, 392.0, 369.99, 329.63, 293.66, 329.63, 440.0, 493.88],
        play: (n, s) => {
          this.chime(n, 0.028, 1.35);
          if (s % 3 === 0) this.pluck(n / 2, 0.028, 1.6);
          if (s % 6 === 0) this.drum(74, 0.055, 0.38);
        }
      },
      // 5) 지혜의 서(도감): 차분하고 학구적인 F장조 5음계 거문고 · 대금
      idioms: {
        interval: 780,
        notes: [349.23, 392.0, 440.0, 523.25, 587.33, 523.25, 440.0, 392.0, 349.23, 293.66, 261.63, 349.23],
        play: (n, s) => {
          if (s % 2 === 0) this.flute(n, 0.03, 1.7);
          this.pluck(n / 2, 0.022, 1.85);
          if (s % 6 === 0) this.chime(n * 2, 0.015, 2.0);
        }
      },
      // 6) 기본 이야기 테마 (대금 + 잔잔한 하프)
      story: {
        interval: 640,
        notes: [440.0, 523.25, 587.33, 659.25, 587.33, 523.25, 440.0, 392.0, 440.0, 493.88, 523.25, 440.0],
        play: (n, s) => {
          if (s % 2 === 0) this.flute(n, 0.034, 1.45);
          this.pluck(n / 2, 0.024, 1.3);
          if (s % 4 === 0) this.chime(n, 0.014, 1.5);
        }
      }
    };

    // 1~11장 이야기 시작 시 장별 분위기에 맞는 음고·템포 변주
    const CH_STORY_PROFILES = {
      1:  { interval: 660, ratio: 1.00, notes: [440.0, 523.25, 587.33, 659.25, 587.33, 523.25, 392.0, 440.0], mood: 'warm' },   // 도원결의: 따뜻한 복숭아밭
      2:  { interval: 520, ratio: 1.06, notes: [392.0, 440.0, 523.25, 587.33, 659.25, 587.33, 440.0, 392.0], mood: 'hero' },   // 호뢰관: 씩씩한 출진
      3:  { interval: 560, ratio: 0.94, notes: [329.63, 392.0, 440.0, 493.88, 440.0, 392.0, 349.23, 329.63], mood: 'tense' },  // 낙양: 긴장된 불길
      4:  { interval: 590, ratio: 1.00, notes: [293.66, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63, 293.66], mood: 'hero' },   // 오관참장: 묵직한 천리길
      5:  { interval: 740, ratio: 1.12, notes: [392.0, 440.0, 493.88, 587.33, 659.25, 587.33, 493.88, 440.0], mood: 'calm' },  // 융중 삼고초려: 눈길 고요함
      6:  { interval: 490, ratio: 1.00, notes: [349.23, 440.0, 523.25, 587.33, 523.25, 440.0, 392.0, 349.23], mood: 'tense' }, // 장판파: 긴박한 호송
      7:  { interval: 500, ratio: 0.89, notes: [329.63, 392.0, 493.88, 587.33, 493.88, 392.0, 349.23, 329.63], mood: 'fire' }, // 적벽: 거센 동남풍
      8:  { interval: 560, ratio: 1.06, notes: [293.66, 349.23, 440.0, 523.25, 440.0, 392.0, 349.23, 293.66], mood: 'hero' },  // 한중: 산악 결전
      9:  { interval: 760, ratio: 0.84, notes: [392.0, 349.23, 329.63, 293.66, 329.63, 349.23, 293.66, 261.63], mood: 'solemn' },// 백제탁고: 애잔한 약속
      10: { interval: 520, ratio: 1.12, notes: [293.66, 392.0, 329.63, 440.0, 392.0, 523.25, 440.0, 392.0], mood: 'tribal' },  // 남만: 경쾌한 북 장단
      11: { interval: 720, ratio: 0.94, notes: [440.0, 523.25, 587.33, 659.25, 523.25, 440.0, 392.0, 329.63], mood: 'solemn' } // 오장원: 장엄한 마무리
    };

    let track = TRACKS[mode];
    if (!track && mode.startsWith('story_')) {
      const chNum = Number(mode.replace('story_', '')) || 1;
      const p = CH_STORY_PROFILES[chNum] || CH_STORY_PROFILES[1];
      track = {
        interval: p.interval,
        notes: p.notes.map((f) => f * p.ratio),
        play: (n, s) => {
          if (p.mood === 'tribal') {
            this.pluck(n, 0.032, 0.65);
            this.drum(s % 2 === 0 ? 110 : 148, s % 2 === 0 ? 0.075 : 0.04, 0.16);
          } else if (p.mood === 'fire' || p.mood === 'tense') {
            this.pluck(n, 0.028, 0.72);
            if (s % 2 === 0) this.drum(90, 0.055, 0.22);
            if (s % 4 === 0) this.flute(n * 1.0, 0.028, 1.3);
          } else if (p.mood === 'solemn') {
            this.flute(n, 0.036, 1.9);
            if (s % 2 === 0) this.pluck(n / 2, 0.022, 2.0);
          } else if (p.mood === 'calm') {
            if (s % 2 === 0) this.flute(n, 0.032, 1.8);
            this.chime(n * 1.5, 0.016, 1.9);
          } else if (p.mood === 'hero') {
            this.pluck(n, 0.03, 0.9);
            if (s % 4 === 0) this.drum(82, 0.055, 0.25);
            if (s % 4 === 2) this.flute(n, 0.026, 1.15);
          } else {
            // warm
            if (s % 2 === 0) this.flute(n, 0.032, 1.45);
            this.pluck(n / 2, 0.024, 1.35);
            if (s % 4 === 0) this.chime(n, 0.014, 1.5);
          }
        }
      };
    }
    if (!track) track = TRACKS.lobby;
    this.currentTrack = track;

    const ctx = this.ensure();
    if (ctx && ctx.state === 'running') {
      track.play(track.notes[0], 0);
      this.step = 1;
    }

    this.bgmTimer = setInterval(() => {
      if (!this.enabled || !this.bgmPlaying || !this.ctx || this.ctx.state !== 'running') return;
      const n = track.notes[this.step % track.notes.length];
      track.play(n, this.step);
      this.step++;
    }, track.interval);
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
