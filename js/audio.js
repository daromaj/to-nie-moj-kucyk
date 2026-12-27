// Zaawansowany silnik dźwiękowy Web Audio API dla Laboratorium MLP (Showcase Indie Audio!)
// Harmonijna synteza + foley z bufora szumu (szelest papieru, stuk pieczątki, metaliczna roleta, perkusja)
// + 3 nastroje muzyczne w tle ('normal', 'tense', 'boss') — 0 plików zewnętrznych!

class LabAudio {
  constructor() {
    this.ctx = null;
    this.noiseBuffer = null;
    this.muted = false;
    this.musicEnabled = true;
    this.musicMood = 'normal'; // 'normal' | 'tense' | 'boss'
    this.musicTimer = null;
    this.musicStep = 0;
    this.musicPlaying = false;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        try {
          this.ctx = new AudioCtx();
          this._buildNoiseBuffer();
        } catch (_) {
          return;
        }
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  _buildNoiseBuffer() {
    if (!this.ctx || this.noiseBuffer) return;
    const len = Math.floor(this.ctx.sampleRate * 0.45);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buf;
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) {
      window.haniaVoice?.stop();
      this.stopMusic();
    } else if (this.musicEnabled && this.musicPlaying) {
      this._scheduleMusic();
    }
    return this.muted;
  }

  toggleMusic() {
    this.musicEnabled = !this.musicEnabled;
    if (!this.musicEnabled) {
      this._clearMusicTimer();
    } else if (!this.muted && this.musicPlaying) {
      this.init();
      this._scheduleMusic();
    }
    return this.musicEnabled;
  }

  startMusic(mood = 'normal') {
    this.musicMood = mood;
    this.musicPlaying = true;
    if (this.muted || !this.musicEnabled) return;
    this.init();
    this._scheduleMusic();
  }

  setMusicMood(mood) {
    if (this.musicMood === mood) return;
    this.musicMood = mood;
    this.musicStep = 0;
    if (this.musicPlaying && !this.muted && this.musicEnabled) {
      this._scheduleMusic();
    }
  }

  stopMusic() {
    this.musicPlaying = false;
    this._clearMusicTimer();
  }

  _clearMusicTimer() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  _scheduleMusic() {
    this._clearMusicTimer();
    if (this.muted || !this.musicEnabled || !this.musicPlaying) return;

    // Mroczniejsza, tajemnicza muzyczka nocnej zmiany (d-moll harmoniczny: pozytywka + głęboki bas + mroczne akordy!)
    const normalMelody = [
      293.66, 0, 349.23, 0, 329.63, 0, 277.18, 0,
      293.66, 0, 440.00, 0, 466.16, 440.00, 349.23, 0,
      329.63, 0, 293.66, 0, 277.18, 0, 220.00, 0,
      233.08, 0, 277.18, 0, 293.66, 0, 0, 0
    ];
    const normalBass = [
      73.42, 0, 0, 0, 0, 0, 73.42, 0,
      69.30, 0, 0, 0, 65.41, 0, 0, 0,
      58.27, 0, 0, 0, 55.00, 0, 0, 0,
      58.27, 0, 55.00, 0, 73.42, 0, 0, 0
    ];
    const normalChords = [
      [146.83, 174.61, 220.00], 0, 0, 0, 0, 0, 0, 0,
      [138.59, 174.61, 220.00], 0, 0, 0, 0, 0, 0, 0,
      [116.54, 146.83, 174.61], 0, 0, 0, [110.00, 138.59, 164.81], 0, 0, 0,
      [116.54, 146.83, 220.00], 0, 0, 0, [146.83, 174.61, 220.00], 0, 0, 0
    ];

    const bossMelody = [
      293.66, 0, 311.13, 293.66, 277.18, 0, 349.23, 329.63,
      293.66, 0, 466.16, 440.00, 349.23, 329.63, 277.18, 293.66
    ];
    const bossBass = [
      73.42, 73.42, 77.78, 73.42, 69.30, 69.30, 73.42, 65.41,
      58.27, 58.27, 65.41, 58.27, 55.00, 55.00, 69.30, 73.42
    ];

    const stepMs = this.musicMood === 'boss' ? 165 : (this.musicMood === 'tense' ? 270 : 325);

    this.musicTimer = setInterval(() => {
      if (this.muted || !this.musicEnabled || !this.ctx || this.ctx.state !== 'running') return;
      const isBoss = this.musicMood === 'boss';
      const duck = this.ducked ? 0.35 : 1;
      const mel = isBoss ? bossMelody : normalMelody;
      const bas = isBoss ? bossBass : normalBass;
      const i = this.musicStep % mel.length;
      this.musicStep += 1;

      const mNote = mel[i];
      const bNote = bas[i];
      if (mNote > 0) {
        // Tajemnicza, lekko przytłumiona melodia jak z nocnej pozytywki
        this.playTone(mNote, isBoss ? 0.14 : 0.28, isBoss ? 'sawtooth' : 'sine', (isBoss ? 0.036 : 0.034) * duck, null, isBoss ? 1400 : 1650);
      }
      if (bNote > 0) {
        // Głęboki, mroczny bas
        this.playTone(bNote, isBoss ? 0.18 : 0.42, 'triangle', (isBoss ? 0.06 : 0.052) * duck, null, 420);
      }
      if (!isBoss) {
        const chord = normalChords[i % normalChords.length];
        if (chord) {
          chord.forEach(n => this.playTone(n, 0.55, 'sine', 0.015 * duck, null, 900));
        }
        if (i % 8 === 4) {
          this.playNoise(0.04, 0.008, 3200, 'bandpass');
        }
      } else {
        if (i % 2 === 1) this.playNoise(0.035, 0.016, 4800, 'highpass');
        if (i % 4 === 0) this.playTone(82, 0.1, 'sine', 0.065, 38);
      }
    }, stepMs);
  }

  playTone(freq, duration = 0.12, type = 'triangle', volume = 0.12, slideTo = null, cutoff = 4200) {
    if (this.muted) return;
    this.init();
    if (!this.ctx || this.ctx.state !== 'running') return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
      }

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(cutoff, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.025);
    } catch (_) {}
  }

  playNoise(duration = 0.08, volume = 0.05, freq = 1800, filterType = 'bandpass') {
    if (this.muted) return;
    this.init();
    if (!this.ctx || this.ctx.state !== 'running') return;
    if (!this.noiseBuffer) this._buildNoiseBuffer();
    if (!this.noiseBuffer) return;

    try {
      const now = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.setValueAtTime(freq, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      src.start(now);
      src.stop(now + duration + 0.02);
    } catch (_) {}
  }

  // Realistyczny szelest kartki / teczki!
  paper() {
    this.playNoise(0.09, 0.055, 2400, 'bandpass');
    this.playTone(340, 0.06, 'sine', 0.05, 520);
  }

  // Satysfakcjonujący stuk pieczątki tuszowej na szybie / raporcie!
  stamp() {
    this.playTone(155, 0.09, 'sine', 0.16, 52);
    this.playNoise(0.055, 0.08, 900, 'lowpass');
    setTimeout(() => this.playTone(640, 0.08, 'triangle', 0.07, 820), 45);
  }

  click() {
    this.playTone(560, 0.045, 'triangle', 0.08, 420);
    this.playNoise(0.02, 0.025, 3200, 'highpass');
  }

  poke() {
    this.playTone(460, 0.07, 'sine', 0.11, 780);
    setTimeout(() => this.playTone(760, 0.07, 'triangle', 0.09, 590), 55);
  }

  knock() {
    this.playTone(175, 0.08, 'sine', 0.14, 110);
    this.playNoise(0.03, 0.04, 700, 'lowpass');
    setTimeout(() => {
      this.playTone(195, 0.08, 'sine', 0.14, 120);
      this.playNoise(0.03, 0.04, 750, 'lowpass');
    }, 135);
    setTimeout(() => this.playTone(170, 0.09, 'sine', 0.13, 105), 275);
  }

  scannerBeam() {
    this.playTone(310, 0.3, 'sine', 0.085, 880);
    this.playTone(620, 0.25, 'triangle', 0.04, 1240);
    setTimeout(() => this.playTone(880, 0.26, 'triangle', 0.075, 410), 220);
  }

  scannerClean() {
    this.playTone(587.33, 0.09, 'sine', 0.1);
    setTimeout(() => this.playTone(880, 0.16, 'triangle', 0.11), 90);
    setTimeout(() => this.playTone(1174.66, 0.14, 'sine', 0.08), 165);
  }

  scannerAlert() {
    this.playTone(460, 0.09, 'sawtooth', 0.07, 350, 1800);
    setTimeout(() => this.playTone(580, 0.12, 'sawtooth', 0.075, 300, 2000), 105);
  }

  powerFlicker() {
    this.playTone(150, 0.12, 'sawtooth', 0.07, 88, 1200);
    this.playNoise(0.08, 0.045, 2200, 'bandpass');
    setTimeout(() => this.playTone(210, 0.08, 'square', 0.05, 110, 1400), 155);
    setTimeout(() => this.playTone(130, 0.18, 'sawtooth', 0.07, 72, 1100), 305);
  }

  // Tajemnicze szumy i zakłócenia radiowe z głębokiego Piętra -5
  radioStatic() {
    this.playNoise(0.18, 0.055, 1900, 'bandpass');
    this.playTone(320, 0.09, 'sawtooth', 0.035, 210, 900);
    setTimeout(() => {
      this.playNoise(0.14, 0.05, 2600, 'bandpass');
      this.playTone(250, 0.08, 'square', 0.03, 180, 1000);
    }, 170);
  }

  // Ciężka metalowa roleta z iskrami i brzękiem!
  shutterClose() {
    this.playNoise(0.16, 0.08, 1400, 'bandpass');
    this.playTone(250, 0.17, 'sawtooth', 0.1, 80, 1600);
    setTimeout(() => {
      this.playTone(115, 0.14, 'square', 0.12, 56, 900);
      this.playNoise(0.07, 0.09, 3200, 'highpass');
    }, 135);
  }

  shutterOpen() {
    this.playNoise(0.14, 0.05, 1800, 'bandpass');
    this.playTone(135, 0.18, 'triangle', 0.1, 320);
    setTimeout(() => this.playTone(360, 0.11, 'sine', 0.085, 460), 130);
  }

  shutterBang() {
    this.playTone(145, 0.15, 'sawtooth', 0.15, 52, 1100);
    this.playNoise(0.12, 0.11, 800, 'lowpass');
    setTimeout(() => this.playTone(92, 0.16, 'square', 0.12, 46, 800), 85);
  }

  shieldCharge(step = 1) {
    const base = 340 + step * 78;
    this.playTone(base, 0.09, 'triangle', 0.12, base * 1.25);
    this.playTone(base * 1.5, 0.08, 'sine', 0.06, base * 1.8);
  }

  shieldBurst() {
    this.playTone(440, 0.1, 'triangle', 0.13, 880);
    setTimeout(() => this.playTone(659.25, 0.12, 'triangle', 0.13, 1046.5), 85);
    setTimeout(() => {
      this.playTone(1046.5, 0.28, 'sine', 0.14, 1318.5);
      this.playTone(523.25, 0.25, 'triangle', 0.09);
    }, 180);
  }

  shieldBreak() {
    this.playTone(310, 0.16, 'sawtooth', 0.1, 135, 1600);
    this.playNoise(0.11, 0.07, 2600, 'highpass');
    setTimeout(() => this.playTone(215, 0.22, 'triangle', 0.11, 90), 125);
  }

  chaosAlert() {
    this.playTone(480, 0.12, 'sawtooth', 0.09, 320, 2200);
    setTimeout(() => this.playTone(480, 0.12, 'sawtooth', 0.09, 320, 2200), 155);
    setTimeout(() => this.playTone(360, 0.22, 'square', 0.08, 190, 1800), 310);
  }

  jellyBoing() {
    this.playTone(210, 0.18, 'sine', 0.14, 490);
    setTimeout(() => this.playTone(490, 0.22, 'triangle', 0.12, 165), 140);
    setTimeout(() => this.playTone(330, 0.14, 'sine', 0.08, 420), 270);
  }

  phoneRing() {
    this.playTone(660, 0.11, 'sine', 0.085);
    this.playTone(830, 0.11, 'sine', 0.04);
    setTimeout(() => this.playTone(880, 0.13, 'sine', 0.085), 130);
    setTimeout(() => this.playTone(660, 0.11, 'sine', 0.075), 290);
  }

  cleanupDispatch() {
    this.playTone(520, 0.12, 'square', 0.065, 680, 2000);
    setTimeout(() => this.playTone(680, 0.14, 'square', 0.065, 860, 2200), 135);
  }

  tick() {
    this.playTone(780, 0.045, 'sine', 0.065, 620);
  }

  areaClear() {
    this.playTone(523.25, 0.11, 'triangle', 0.12);
    setTimeout(() => this.playTone(659.25, 0.11, 'triangle', 0.12), 95);
    setTimeout(() => this.playTone(783.99, 0.12, 'triangle', 0.12), 190);
    setTimeout(() => {
      this.playTone(1046.5, 0.24, 'triangle', 0.13);
      this.playTone(523.25, 0.22, 'sine', 0.08);
    }, 295);
  }

  weirdGlitch() {
    this.playTone(390, 0.06, 'sawtooth', 0.06, 210, 2000);
    setTimeout(() => this.playTone(610, 0.07, 'square', 0.05, 290, 2200), 65);
  }

  approve() {
    this.stamp();
    setTimeout(() => this.playTone(523.25, 0.11, 'triangle', 0.11), 50);
    setTimeout(() => this.playTone(659.25, 0.11, 'triangle', 0.11), 135);
    setTimeout(() => this.playTone(783.99, 0.22, 'triangle', 0.13), 220);
  }

  success() {
    this.playTone(587.33, 0.1, 'triangle', 0.12);
    setTimeout(() => {
      this.playTone(880, 0.22, 'triangle', 0.13);
      this.playTone(1174.66, 0.16, 'sine', 0.07);
    }, 95);
  }

  comboUp(streak = 2) {
    const base = 523.25 * Math.pow(1.06, Math.min(streak, 8));
    this.playTone(base, 0.09, 'triangle', 0.11);
    setTimeout(() => this.playTone(base * 1.25, 0.11, 'triangle', 0.11), 75);
    setTimeout(() => {
      this.playTone(base * 1.5, 0.2, 'sine', 0.12);
      this.playTone(base * 2, 0.14, 'triangle', 0.06);
    }, 155);
  }

  badgeUnlock() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, i) => {
      setTimeout(() => this.playTone(n, 0.17, 'triangle', 0.12), i * 72);
    });
  }

  mistake() {
    this.playTone(280, 0.18, 'sawtooth', 0.09, 185, 1600);
    setTimeout(() => this.playTone(205, 0.28, 'sawtooth', 0.09, 125, 1400), 185);
  }

  dayComplete() {
    this.stamp();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      setTimeout(() => this.playTone(n, 0.19, 'triangle', 0.13), 60 + i * 105);
    });
  }

  victoryFanfare() {
    const notes = [523.25, 659.25, 783.99, 659.25, 783.99, 1046.5];
    const delays = [0, 105, 210, 325, 425, 535];
    notes.forEach((n, i) => {
      setTimeout(() => {
        this.playTone(n, i === 5 ? 0.46 : 0.15, 'triangle', 0.13);
        if (i === 5) this.playTone(523.25, 0.42, 'sine', 0.09);
      }, delays[i]);
    });
  }

  cutsceneNext() {
    this.paper();
    this.playTone(430, 0.08, 'triangle', 0.075, 620);
  }
}

window.labAudio = new LabAudio();
