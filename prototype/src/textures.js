import * as THREE from 'three';

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}

function tex(c, repeat = true) {
  const t = new THREE.CanvasTexture(c);
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function rnd(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

function speckle(g, w, h, n, colors, r, sizeMax = 2) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = colors[Math.floor(r() * colors.length)];
    g.fillRect(r() * w, r() * h, 1 + r() * sizeMax, 1 + r() * sizeMax);
  }
}

// Sandstein-Fassade mit Fenster, Fensterladen, Blumenkasten. Eine Kachel = 1 Fensterachse x 1 Stockwerk.
export function facadeTexture() {
  const [c, g] = canvas(128, 128);
  const r = rnd(7);
  g.fillStyle = '#d9d2b6';
  g.fillRect(0, 0, 128, 128);
  speckle(g, 128, 128, 900, ['#cfc7a8', '#e2dcc3', '#c9c19f', '#d4ccae'], r);
  // Steinfugen
  g.strokeStyle = 'rgba(120,110,80,0.25)';
  g.lineWidth = 1;
  for (let y = 0; y < 128; y += 16) { g.beginPath(); g.moveTo(0, y + 0.5); g.lineTo(128, y + 0.5); g.stroke(); }
  for (let y = 0; y < 128; y += 16) {
    const off = (y / 16) % 2 ? 0 : 20;
    for (let x = off; x < 128; x += 40) { g.beginPath(); g.moveTo(x + 0.5, y); g.lineTo(x + 0.5, y + 16); g.stroke(); }
  }
  // Fenstergewände
  g.fillStyle = '#c4b998';
  g.fillRect(38, 22, 52, 76);
  // Fensterläden (grün)
  g.fillStyle = '#4f8a4a';
  g.fillRect(22, 26, 15, 68);
  g.fillRect(91, 26, 15, 68);
  g.fillStyle = 'rgba(0,0,0,0.18)';
  for (let y = 30; y < 92; y += 6) { g.fillRect(24, y, 11, 2); g.fillRect(93, y, 11, 2); }
  // Glas
  const grad = g.createLinearGradient(0, 26, 0, 94);
  grad.addColorStop(0, '#9cc6e0');
  grad.addColorStop(1, '#4d6f8c');
  g.fillStyle = grad;
  g.fillRect(43, 27, 42, 66);
  g.fillStyle = '#f4f1e6';
  g.fillRect(62, 27, 4, 66);
  g.fillRect(43, 52, 42, 4);
  g.fillStyle = 'rgba(255,255,255,0.35)';
  g.fillRect(46, 30, 8, 18);
  // Blumenkasten mit Geranien
  g.fillStyle = '#7a4a2a';
  g.fillRect(36, 96, 56, 9);
  for (let i = 0; i < 26; i++) {
    g.fillStyle = r() < 0.65 ? '#e5303a' : (r() < 0.5 ? '#ff6f91' : '#3f8f3a');
    g.beginPath(); g.arc(38 + r() * 52, 92 + r() * 6, 2.5 + r() * 2.5, 0, Math.PI * 2); g.fill();
  }
  // Gesims
  g.fillStyle = '#c8bf9f';
  g.fillRect(0, 120, 128, 8);
  return tex(c);
}

// Laubenrückwand: Ladenfront mit Schaufenster und Tür
export function shopTexture() {
  const [c, g] = canvas(128, 128);
  const r = rnd(11);
  g.fillStyle = '#cfc6a6';
  g.fillRect(0, 0, 128, 128);
  speckle(g, 128, 128, 500, ['#c2b997', '#d8d0b2'], r);
  // Schaufenster
  g.fillStyle = '#5a3c26';
  g.fillRect(8, 30, 70, 70);
  g.fillStyle = '#ffe9a8';
  g.fillRect(12, 34, 62, 60);
  // Auslage: bunte Dinge
  const cols = ['#e94f37', '#3f88c5', '#f6ae2d', '#44bba4', '#ff6f91', '#8e5bd6'];
  for (let i = 0; i < 14; i++) {
    g.fillStyle = cols[Math.floor(r() * cols.length)];
    g.fillRect(14 + r() * 52, 60 + r() * 26, 6 + r() * 6, 6 + r() * 6);
  }
  g.fillStyle = 'rgba(255,255,255,0.35)';
  g.fillRect(16, 38, 10, 30);
  // Tür
  g.fillStyle = '#6b3f22';
  g.fillRect(86, 26, 34, 102);
  g.fillStyle = '#8a5530';
  g.fillRect(90, 32, 26, 40);
  g.fillRect(90, 78, 26, 44);
  g.fillStyle = '#e8c15a';
  g.beginPath(); g.arc(112, 80, 2.5, 0, Math.PI * 2); g.fill();
  // Schild
  g.fillStyle = cols[2];
  g.fillRect(10, 8, 66, 16);
  g.fillStyle = '#5a3c26';
  g.font = 'bold 11px sans-serif';
  g.fillText('LADE', 28, 20);
  return tex(c);
}

export function roofTexture() {
  const [c, g] = canvas(128, 128);
  const r = rnd(3);
  g.fillStyle = '#a8432e';
  g.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 12) {
    const off = (y / 12) % 2 ? 0 : 8;
    for (let x = -8 + off; x < 128; x += 16) {
      const v = Math.floor(r() * 40);
      g.fillStyle = `rgb(${150 + v},${55 + v * 0.6},${38 + v * 0.3})`;
      g.beginPath();
      g.moveTo(x + 1, y);
      g.lineTo(x + 15, y);
      g.lineTo(x + 15, y + 9);
      g.quadraticCurveTo(x + 8, y + 14, x + 1, y + 9);
      g.closePath();
      g.fill();
      g.fillStyle = 'rgba(0,0,0,0.18)';
      g.fillRect(x + 1, y + 10, 14, 2);
    }
  }
  return tex(c);
}

export function cobbleTexture() {
  const [c, g] = canvas(256, 256);
  const r = rnd(5);
  g.fillStyle = '#8d8676';
  g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) {
    const off = (y / 16) % 2 ? 0 : 9;
    for (let x = -9 + off; x < 256; x += 18) {
      const v = Math.floor(r() * 45);
      g.fillStyle = `rgb(${150 + v},${143 + v},${128 + v})`;
      g.beginPath();
      g.ellipse(x + 9, y + 8, 7.6 + r(), 6.6 + r(), r() * 0.4, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(255,255,255,0.12)';
      g.beginPath();
      g.ellipse(x + 7, y + 6, 3.5, 2.5, 0, 0, Math.PI * 2);
      g.fill();
    }
  }
  return tex(c);
}

export function grassTexture() {
  const [c, g] = canvas(256, 256);
  const r = rnd(9);
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, 256, 256);
  speckle(g, 256, 256, 6000, ['#e8f0e0', '#f6fbef', '#dfe8d4', '#ffffff', '#eef4e6'], r, 3);
  return tex(c);
}

export function woodTexture() {
  const [c, g] = canvas(64, 64);
  const r = rnd(13);
  g.fillStyle = '#9a6a3c';
  g.fillRect(0, 0, 64, 64);
  for (let i = 0; i < 64; i += 8) {
    g.fillStyle = `rgba(60,35,15,${0.25 + r() * 0.2})`;
    g.fillRect(0, i, 64, 1);
  }
  speckle(g, 64, 64, 200, ['#8a5c30', '#ad7a48'], r, 3);
  return tex(c);
}

export function balloonTexture(colors) {
  const [c, g] = canvas(256, 128);
  const n = 12;
  for (let i = 0; i < n; i++) {
    g.fillStyle = colors[i % colors.length];
    g.fillRect((i * 256) / n, 0, 256 / n + 1, 128);
  }
  g.fillStyle = 'rgba(255,255,255,0.85)';
  g.fillRect(0, 60, 256, 8);
  // Herzen/Sterne für die gute Laune
  g.fillStyle = '#ffffff';
  for (let i = 0; i < 6; i++) {
    const x = 20 + i * 43, y = 36;
    g.beginPath();
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2 - Math.PI / 2;
      const rr = k % 2 ? 4 : 9;
      g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    g.fill();
  }
  const t = tex(c);
  t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

export function cloudTexture() {
  const [c, g] = canvas(256, 128);
  const r = rnd(21);
  for (let i = 0; i < 40; i++) {
    const x = 40 + r() * 176, y = 50 + r() * 40, rad = 18 + r() * 30;
    const grd = g.createRadialGradient(x, y, 0, x, y, rad);
    grd.addColorStop(0, 'rgba(255,255,255,0.9)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
  }
  return tex(c, false);
}

export function clockTexture() {
  const [c, g] = canvas(128, 128);
  g.fillStyle = '#1f3c7a';
  g.beginPath(); g.arc(64, 64, 62, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#f2c94c';
  g.lineWidth = 6;
  g.beginPath(); g.arc(64, 64, 56, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#f2c94c';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.fillRect(64 + Math.cos(a) * 46 - 3, 64 + Math.sin(a) * 46 - 3, 6, 6);
  }
  g.strokeStyle = '#f2c94c';
  g.lineWidth = 5;
  g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 26); g.stroke();
  g.beginPath(); g.moveTo(64, 64); g.lineTo(90, 70); g.stroke();
  return tex(c, false);
}

// ---------- Fantasy-Stil (weiche, gemalte Farben) ----------
// Fachwerk: heller Putz, dunkle Balken, kleines Holzfenster. Kachel = 3 m breit x 3 m Stockwerk.
export function timberTexture() {
  const [c, g] = canvas(128, 128);
  const r = rnd(21);
  g.fillStyle = '#f4efe2'; g.fillRect(0, 0, 128, 128);
  speckle(g, 128, 128, 500, ['#ece5d4', '#f8f4ea', '#e6dfcc'], r, 3);
  g.fillStyle = '#6b4a33';
  g.fillRect(0, 0, 128, 8); g.fillRect(0, 120, 128, 8); g.fillRect(0, 0, 8, 128);
  g.save(); g.translate(8, 8); g.rotate(0.62); g.fillRect(0, -3, 70, 6); g.restore();
  g.save(); g.translate(120, 8); g.rotate(Math.PI - 0.62); g.fillRect(0, -3, 70, 6); g.restore();
  // Fenster
  g.fillStyle = '#7a5537'; g.fillRect(44, 40, 40, 46);
  const gr = g.createLinearGradient(0, 44, 0, 82); gr.addColorStop(0, '#bfe0ee'); gr.addColorStop(1, '#5d86a3');
  g.fillStyle = gr; g.fillRect(48, 44, 32, 38);
  g.fillStyle = '#7a5537'; g.fillRect(62, 44, 4, 38); g.fillRect(48, 61, 32, 4);
  g.fillStyle = '#6b4a33'; g.fillRect(40, 86, 48, 5);
  // Blumen
  for (let i = 0; i < 9; i++) { g.fillStyle = ['#ff7a8a', '#ffd166', '#ffffff'][i % 3]; g.beginPath(); g.arc(44 + i * 5, 84, 2.6, 0, 6.3); g.fill(); }
  return tex(c);
}

// Grobe Steinquader, neutral grau (Farbe kommt über die Vertexfarbe)
export function stoneTexture() {
  const [c, g] = canvas(128, 128);
  const r = rnd(33);
  g.fillStyle = '#9d9a93'; g.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 21) {
    const off = (y / 21) % 2 ? 0 : 18;
    for (let x = -18 + off; x < 128; x += 36) {
      const v = Math.floor(r() * 40);
      g.fillStyle = `rgb(${190 + v},${188 + v},${180 + v})`;
      g.fillRect(x + 2, y + 2, 32, 17);
      g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(x + 2, y + 2, 32, 3);
    }
  }
  return tex(c);
}

// Holzschindeln, hell und neutral (Dachfarbe kommt über die Vertexfarbe)
export function shingleTexture() {
  const [c, g] = canvas(128, 128);
  const r = rnd(44);
  g.fillStyle = '#b9b9b9'; g.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 10) {
    const off = (y / 10) % 2 ? 0 : 7;
    for (let x = -7 + off; x < 128; x += 14) {
      const v = Math.floor(r() * 35);
      g.fillStyle = `rgb(${215 + v * 0.5},${215 + v * 0.5},${215 + v * 0.5})`;
      g.beginPath(); g.moveTo(x + 1, y); g.lineTo(x + 13, y); g.lineTo(x + 13, y + 8); g.quadraticCurveTo(x + 7, y + 12, x + 1, y + 8); g.closePath(); g.fill();
    }
  }
  return tex(c);
}

// Erdweg mit Kieseln
export function dirtTexture() {
  const [c, g] = canvas(128, 128);
  const r = rnd(55);
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 128);
  speckle(g, 128, 128, 1400, ['#efe6d6', '#e2d6c0', '#f7f1e6', '#d9cbb2'], r, 4);
  return tex(c);
}
