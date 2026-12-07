// Alle Klänge werden zur Laufzeit synthetisiert (WebAudio) – keine Audiodateien nötig.

export class Audio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.musicGain = null;
    this.musicOn = true;
    this.musicTimer = null;
    this.stretchOsc = null;
    this.blower = null;
  }

  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.7;
    this.master.connect(this.ctx.destination);
    this.sfx = this.ctx.createGain();
    this.sfx.gain.value = 0.9;
    this.sfx.connect(this.master);
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = this.musicOn ? 0.22 : 0;
    this.musicGain.connect(this.master);
    // Rauschpuffer
    const len = this.ctx.sampleRate * 1.5;
    this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.startMusic();
  }

  get t() { return this.ctx ? this.ctx.currentTime : 0; }

  tone(freq, dur, type = 'sine', vol = 0.3, freqEnd = null, delay = 0) {
    if (!this.ctx) return;
    const t = this.t + delay;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (freqEnd) o.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.sfx);
    o.start(t); o.stop(t + dur + 0.02);
  }

  noiseBurst(dur, vol = 0.3, filterFreq = 2000, type = 'bandpass', freqEnd = null, delay = 0) {
    if (!this.ctx) return;
    const t = this.t + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(filterFreq, t);
    if (freqEnd) f.frequency.exponentialRampToValueAtTime(freqEnd, t + dur);
    f.Q.value = 1.2;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(this.sfx);
    src.start(t, Math.random() * 0.5); src.stop(t + dur + 0.02);
  }

  // Positionsabhängige Lautstärke
  att(dist) { return Math.max(0.05, Math.min(1, 18 / (dist + 6))); }

  // Energieschuss: Blitzkanone (tief, knisternd) oder Pistolen (hell, sehr kurz)
  zap(kind) {
    if (!this.ctx) return;
    if (kind === 'ear') {
      this.tone(900, 0.09, 'sawtooth', 0.16, 2400);
      this.noiseBurst(0.06, 0.12, 6000);
    } else if (kind === 'blitz') {
      this.tone(1400, 0.16, 'sawtooth', 0.22, 120);
      this.tone(2600, 0.08, 'square', 0.08, 400);
      this.noiseBurst(0.12, 0.18, 5000);
    } else {
      const now = this.t;
      if (this._zapT && now - this._zapT < 0.028) return; // max. ~35 Töne/s
      this._zapT = now;
      this.tone(2200 + Math.random() * 600, 0.045, 'square', 0.07, 900);
    }
  }

  // Furz: tiefe Sägezahn-Schwingung mit Flattern, durch Tiefpass, dazu etwas Rauschen
  fart(dist = 0) {
    if (!this.ctx) return;
    const v = this.att(dist), t = this.t, dur = 0.3 + Math.random() * 0.35;
    const o = this.ctx.createOscillator(); o.type = 'sawtooth';
    const base = 65 + Math.random() * 55;
    o.frequency.setValueAtTime(base * 1.5, t); o.frequency.exponentialRampToValueAtTime(base * 0.7, t + dur);
    const lfo = this.ctx.createOscillator(); lfo.frequency.value = 16 + Math.random() * 16;
    const lg = this.ctx.createGain(); lg.gain.value = base * 0.4; lfo.connect(lg); lg.connect(o.frequency);
    const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 650; f.Q.value = 5;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5 * v, t + 0.02);
    g.gain.setValueAtTime(0.45 * v, t + dur * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f); f.connect(g); g.connect(this.sfx);
    o.start(t); lfo.start(t); o.stop(t + dur + 0.05); lfo.stop(t + dur + 0.05);
    this.noiseBurst(dur * 0.8, 0.1 * v, 320, 'lowpass');
  }

  boom(dist = 0) {
    const v = this.att(dist);
    this.noiseBurst(0.9, 0.6 * v, 260, 'lowpass', 60);
    this.tone(90, 0.6, 'sine', 0.5 * v, 30);
    this.noiseBurst(0.25, 0.25 * v, 3000, 'bandpass', 800);
  }
  rocket() { this.noiseBurst(0.35, 0.25, 900, 'bandpass', 2500); this.tone(300, 0.25, 'sawtooth', 0.08, 700); }
  sniperShot() { this.tone(1800, 0.12, 'square', 0.12, 300); this.noiseBurst(0.25, 0.35, 2500, 'bandpass', 600); }

  // Giga-Pistole: durchgehendes Surren (gedrosselt)
  giga() {
    if (!this.ctx) return;
    if (this._gigaT && this.t - this._gigaT < 0.05) return;
    this._gigaT = this.t;
    this.tone(3200 + Math.random() * 800, 0.06, 'square', 0.05, 2600);
    this.tone(110, 0.07, 'sawtooth', 0.08, 90);
  }

  shoot(power) { this.tone(180 + power * 200, 0.18, 'triangle', 0.35, 60); this.noiseBurst(0.08, 0.2, 3000); }
  jump() { this.tone(300, 0.18, 'sine', 0.25, 620); }
  boing() { this.tone(160, 0.45, 'sine', 0.4, 900); this.tone(240, 0.3, 'triangle', 0.15, 1200, 0.05); }
  land() { this.noiseBurst(0.06, 0.12, 400, 'lowpass'); }
  // Gitarrenschlag: kurzer verzerrter Powerchord
  guitar() { for (const f of [82.4, 123.5, 164.8]) this.tone(f, 0.5, 'sawtooth', 0.12, f * 0.98); this.tone(1800, 0.06, 'square', 0.08, 900); }
  squeak(dist = 0) { const v = this.att(dist); this.tone(900 + Math.random() * 300, 0.12, 'square', 0.12 * v, 1500); this.tone(700, 0.15, 'sine', 0.2 * v, 400, 0.05); }
  hiss(dist = 0) { this.noiseBurst(0.5, 0.12 * this.att(dist), 6000, 'highpass'); }
  pop(dist = 0) {
    const v = this.att(dist);
    this.noiseBurst(0.18, 0.7 * v, 1200, 'lowpass', 200);
    this.tone(120, 0.25, 'sine', 0.6 * v, 40);
    // fröhlicher Konfetti-Klang
    [784, 988, 1175, 1568].forEach((f, i) => this.tone(f, 0.18, 'triangle', 0.12 * v, null, 0.06 + i * 0.05));
  }
  thud(dist = 0) { this.noiseBurst(0.07, 0.2 * this.att(dist), 700, 'lowpass'); }
  splash(dist = 0) { this.noiseBurst(0.35, 0.3 * this.att(dist), 1500, 'bandpass', 400); }
  hurt() { this.tone(500, 0.25, 'square', 0.12, 250); this.noiseBurst(0.3, 0.15, 5000, 'highpass'); }
  enemyShoot(dist) { this.tone(260, 0.14, 'triangle', 0.18 * this.att(dist), 120); }
  pickup() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.15, 'triangle', 0.2, null, i * 0.06)); }
  win() { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => this.tone(f, 0.25, 'triangle', 0.25, null, i * 0.12)); }
  lose() { this.noiseBurst(1.2, 0.3, 4000, 'bandpass', 300); this.tone(400, 1.2, 'sawtooth', 0.08, 80); }
  click() { this.tone(660, 0.05, 'square', 0.08); }
  burner() { this.noiseBurst(0.4, 0.25, 500, 'lowpass', 900); }

  stretch(tension) {
    if (!this.ctx) return;
    if (tension <= 0) {
      if (this.stretchOsc) { this.stretchG.gain.setTargetAtTime(0, this.t, 0.02); this.stretchOsc.stop(this.t + 0.1); this.stretchOsc = null; }
      return;
    }
    if (!this.stretchOsc) {
      this.stretchOsc = this.ctx.createOscillator();
      this.stretchOsc.type = 'sawtooth';
      this.stretchG = this.ctx.createGain();
      this.stretchG.gain.value = 0;
      const f = this.ctx.createBiquadFilter();
      f.type = 'lowpass'; f.frequency.value = 900;
      this.stretchOsc.connect(f); f.connect(this.stretchG); this.stretchG.connect(this.sfx);
      this.stretchOsc.start();
    }
    this.stretchOsc.frequency.setTargetAtTime(70 + tension * 160, this.t, 0.03);
    this.stretchG.gain.setTargetAtTime(0.03 + tension * 0.04, this.t, 0.03);
  }

  blowerSound(on, amount = 1) {
    if (!this.ctx) return;
    if (!this.blower) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noise; src.loop = true;
      const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 0.6;
      const g = this.ctx.createGain(); g.gain.value = 0;
      src.connect(f); f.connect(g); g.connect(this.sfx); src.start();
      this.blower = { src, f, g };
    }
    this.blower.g.gain.setTargetAtTime(on ? 0.12 * amount : 0, this.t, 0.1);
    this.blower.f.frequency.setTargetAtTime(600 + amount * 900, this.t, 0.1);
  }

  setMusic(on) {
    this.musicOn = on;
    if (this.musicGain) this.musicGain.gain.setTargetAtTime(on ? 0.22 : 0, this.t, 0.2);
  }

  // Fröhliche, prozedurale Hintergrundmusik in C-Dur (Akkordfolge I-V-vi-IV)
  startMusic() {
    if (!this.ctx) return;
    const bpm = 128;
    const step = 60 / bpm / 2; // Achtel
    const chords = [
      [60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60],
    ];
    const melody = [
      72, 74, 76, 79, 76, 74, 72, -1, 71, 72, 74, 79, 74, 71, 67, -1,
      69, 71, 72, 76, 72, 71, 69, -1, 65, 67, 69, 72, 74, 72, 69, 67,
      76, 76, 79, 76, 74, 72, 74, -1, 74, 74, 79, 74, 71, 67, 71, -1,
      72, 72, 76, 72, 69, 72, 76, 81, 77, 76, 74, 72, 69, 67, 65, -1,
    ];
    const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
    let next = this.ctx.currentTime + 0.1;
    let i = 0;
    const note = (f, t, dur, type, vol) => {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(this.musicGain);
      o.start(t); o.stop(t + dur + 0.05);
    };
    const schedule = () => {
      while (next < this.ctx.currentTime + 0.3) {
        const bar = Math.floor(i / 8) % 4;
        const ch = chords[bar];
        const pos = i % 8;
        // Bass
        if (pos === 0 || pos === 4) note(mtof(ch[0] - 24), next, step * 1.8, 'triangle', 0.5);
        // Off-beat Akkord ("Oompah"-Stil, fröhlich)
        if (pos % 2 === 1) ch.forEach((m) => note(mtof(m), next, step * 0.6, 'square', 0.04));
        // Melodie (nur jede zweite Runde, damit es nicht nervt)
        const mi = i % 64;
        const round = Math.floor(i / 64) % 3;
        if (round !== 2 && melody[mi] > 0) note(mtof(melody[mi]), next, step * 0.9, 'triangle', 0.22);
        // Hi-Hat
        if (pos % 2 === 0) {
          const src = this.ctx.createBufferSource(); src.buffer = this.noise;
          const f = this.ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 7000;
          const g = this.ctx.createGain();
          g.gain.setValueAtTime(0.08, next); g.gain.exponentialRampToValueAtTime(0.0001, next + 0.04);
          src.connect(f); f.connect(g); g.connect(this.musicGain);
          src.start(next, Math.random()); src.stop(next + 0.05);
        }
        next += step;
        i++;
      }
    };
    this.musicTimer = setInterval(schedule, 100);
  }
}
