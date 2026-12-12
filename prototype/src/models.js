import * as THREE from 'three';
import { balloonTexture, woodTexture } from './textures.js';

export function rubberMat(color) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.32, metalness: 0.0 });
}

function eye(size) {
  const g = new THREE.Group();
  const white = new THREE.Mesh(new THREE.SphereGeometry(size, 14, 10), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.2 }));
  const pupil = new THREE.Mesh(new THREE.SphereGeometry(size * 0.5, 10, 8), new THREE.MeshBasicMaterial({ color: '#1b1b1b' }));
  pupil.position.z = size * 0.62;
  const shine = new THREE.Mesh(new THREE.SphereGeometry(size * 0.16, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
  shine.position.set(size * 0.18, size * 0.2, size * 0.98);
  g.add(white, pupil, shine);
  g.userData.pupil = pupil;
  return g;
}

function std(color, rough = 0.75, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: rough, ...extra });
}

function pivot(x, y, z) { const g = new THREE.Group(); g.position.set(x, y, z); return g; }

// Eigener Held im Neon-Cyber-Anzug. Lokal schaut die Figur in +z. Höhe ca. 2 m (mit Hörnern 2,45 m).
export function makeHero() {
  // Neon-Cyber-Anzug: schwarze Rüstung mit hellblauen Leuchtlinien, leuchtendes Code-Visier,
  // Kristallhörner, schwarze Stachelhaare, Kopfhörer mit Leuchtringen.
  const root = new THREE.Group();
  const inner = new THREE.Group();
  root.add(inner);
  const skin = std('#161a28', 0.55);                                  // Kopf (dunkel)
  const hair = std('#0c0d12', 0.7);                                   // Stachelhaare
  const suit = std('#0b0e18', 0.6);                                   // Unteranzug
  const plate = std('#141a2c', 0.35, { metalness: 0.55 });            // Panzerplatten
  const tunic = std('#1f5fbf', 0.4, { metalness: 0.3 });              // kleine Akzente (Bruder: rot)
  const dark = std('#07080d', 0.45, { metalness: 0.4 });
  const glow = new THREE.MeshBasicMaterial({ color: '#4ff0ff' });     // Neonlinien
  const horn = new THREE.MeshStandardMaterial({ color: '#7fe6ff', emissive: '#2fb8ff', emissiveIntensity: 0.9,
    roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.88, flatShading: true });
  // Visier: hellblau leuchtendes Band mit kleinen 1 und 0 (undurchsichtig)
  const vc = document.createElement('canvas'); vc.width = 256; vc.height = 64;
  const vg = vc.getContext('2d');
  const grd = vg.createLinearGradient(0, 0, 0, 64); grd.addColorStop(0, '#3fb8ff'); grd.addColorStop(1, '#1462d0');
  vg.fillStyle = grd; vg.fillRect(0, 0, 256, 64);
  vg.font = 'bold 9px monospace'; vg.textBaseline = 'top';
  for (let y = 3; y < 64; y += 10) for (let x = 3; x < 256; x += 7) {
    vg.fillStyle = Math.random() < 0.35 ? 'rgba(220,255,255,1)' : 'rgba(120,230,255,0.75)';
    vg.fillText(Math.random() < 0.5 ? '0' : '1', x, y);
  }
  vg.strokeStyle = '#bff8ff'; vg.lineWidth = 4; vg.strokeRect(2, 2, 252, 60);
  const vtex = new THREE.CanvasTexture(vc); vtex.colorSpace = THREE.SRGBColorSpace;
  const glass = new THREE.MeshBasicMaterial({ map: vtex, side: THREE.DoubleSide });

  const line = (w, h, x, y, z, rz = 0, d = 0.012) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), glow); m.position.set(x, y, z); m.rotation.z = rz; return m;
  };

  // Neon-Kanten (Tron-Look) für Blockteile
  const edgeMat = new THREE.LineBasicMaterial({ color: '#4ff0ff' });
  const box = (w, h, d, mat, x, y, z, edges = true) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z);
    if (edges) m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), edgeMat));
    return m;
  };
  // Beine (blockig, Panzerstiefel)
  const mkLeg = (x) => {
    const p = pivot(x, 0.9, 0);
    const s = Math.sign(x);
    p.add(
      box(0.26, 0.44, 0.28, suit, 0, -0.24, 0, false),
      box(0.27, 0.3, 0.1, plate, 0, -0.22, 0.12),
      box(0.18, 0.12, 0.06, plate, 0, -0.47, 0.15),
      box(0.3, 0.4, 0.32, plate, 0, -0.68, 0.02),
      box(0.3, 0.12, 0.14, dark, 0, -0.84, 0.22),
      line(0.025, 0.24, -s * 0.06, -0.22, 0.175), line(0.18, 0.022, 0, -0.1, 0.175),
      line(0.12, 0.02, 0, -0.47, 0.185),
      line(0.025, 0.3, s * 0.08, -0.66, 0.185), line(0.2, 0.022, 0, -0.52, 0.185), line(0.24, 0.02, 0, -0.79, 0.295));
    return p;
  };
  const legL = mkLeg(-0.15), legR = mkLeg(0.15);
  // Rumpf (Block-Torso mit Brustpanzer)
  const torso = box(0.62, 0.7, 0.4, suit, 0, 1.28, 0, false);
  const chest = box(0.7, 0.44, 0.46, plate, 0, 1.42, 0);
  const abs = box(0.58, 0.24, 0.44, dark, 0, 1.1, 0);
  const beltM = box(0.66, 0.1, 0.46, dark, 0, 0.97, 0);
  const buckle = box(0.18, 0.12, 0.04, tunic, 0, 0.97, 0.245);
  const hip = box(0.64, 0.18, 0.42, plate, 0, 0.86, 0);
  const collar = box(0.34, 0.08, 0.3, dark, 0, 1.66, 0, false);
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 12), std('#5cff8a', 0.3, { emissive: '#2bd65a', emissiveIntensity: 1 }));
  core.rotation.x = Math.PI / 2; core.position.set(0.12, 1.14, 0.225);
  const zf = 0.236, zb = -0.236;
  const torsoLines = [
    // Brust: Sechseck links, Emblem rechts, V-Linien
    line(0.12, 0.022, -0.17, 1.58, zf), line(0.12, 0.022, -0.17, 1.36, zf),
    line(0.022, 0.12, -0.25, 1.47, zf), line(0.022, 0.12, -0.09, 1.47, zf),
    line(0.16, 0.022, 0.14, 1.56, zf, 0.25), line(0.16, 0.022, 0.14, 1.38, zf, -0.25), line(0.022, 0.12, 0.23, 1.47, zf),
    line(0.05, 0.05, 0.13, 1.47, zf),
    line(0.3, 0.022, -0.12, 1.25, zf, 0.35), line(0.3, 0.022, 0.12, 1.25, zf, -0.35),
    // Bauch
    line(0.22, 0.02, 0, 1.15, 0.226), line(0.02, 0.18, -0.2, 1.1, 0.226), line(0.02, 0.18, 0.2, 1.1, 0.226),
    // Gürtel
    line(0.62, 0.018, 0, 0.92, 0.236),
    // Rücken
    line(0.022, 0.36, -0.12, 1.42, zb), line(0.022, 0.36, 0.12, 1.42, zb), line(0.4, 0.022, 0, 1.6, zb),
  ];
  // Arme (blockig, große Fäuste)
  const mkArm = (x) => {
    const p = pivot(x, 1.52, 0);
    const s = Math.sign(x);
    p.add(
      box(0.24, 0.34, 0.26, suit, 0, -0.2, 0, false),
      box(0.32, 0.2, 0.34, plate, s * 0.02, 0.02, 0),
      box(0.27, 0.32, 0.29, plate, 0, -0.5, 0),
      box(0.26, 0.24, 0.27, dark, 0, -0.76, 0, false),
      box(0.2, 0.06, 0.04, plate, 0, -0.72, 0.15, false),
      line(0.02, 0.26, 0, -0.5, 0.15), line(0.02, 0.26, s * 0.14, -0.5, 0, 0, 0.02), line(0.24, 0.02, 0, -0.62, 0.15),
      line(0.02, 0.18, 0, -0.18, 0.135), line(0.2, 0.02, 0, -0.34, 0.135));
    return p;
  };
  const armL = mkArm(-0.47), armR = mkArm(0.47);
  // Kopf
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 20, 16), skin); head.position.y = 1.88; head.scale.set(1.08, 1, 1);
  const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 0.24), skin); jaw.position.set(0, 1.74, 0.03);
  // Visier-Band
  const visor = new THREE.Mesh(new THREE.CylinderGeometry(0.272, 0.262, 0.13, 24, 1, true, -1.25, 2.5), glass); visor.position.y = 1.9; visor.scale.set(1.08, 1.25, 1);
  const vTop = new THREE.Mesh(new THREE.TorusGeometry(0.274, 0.012, 6, 24, Math.PI), glow); vTop.rotation.x = Math.PI / 2; vTop.position.y = 1.982; vTop.scale.set(1.08, 1, 1);
  const vBot = vTop.clone(); vBot.position.y = 1.818; vBot.scale.set(1.04, 0.965, 1);
  // Kopfhörer mit Leuchtringen + Bügel
  const ears = [];
  for (const s of [-1, 1]) {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 16), dark); cup.rotation.z = Math.PI / 2; cup.position.set(s * 0.29, 1.87, -0.02);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.016, 6, 18), glow); ring.rotation.y = Math.PI / 2; ring.position.set(s * 0.335, 1.87, -0.02);
    const dot = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.01, 10), glow); dot.rotation.z = Math.PI / 2; dot.position.set(s * 0.336, 1.87, -0.02);
    ears.push(cup, ring, dot);
  }
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.025, 6, 20, Math.PI), dark); band.position.set(0, 1.88, -0.02);
  // Schwarze Stachelhaare
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.262, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.42), hair); hairCap.position.set(0, 1.9, -0.01);
  const spikes = [];
  const spikeDirs = [[0, 1, 0.3], [0.4, 0.9, 0.5], [-0.4, 0.9, 0.5], [0.15, 0.6, 1], [-0.2, 0.55, 1], [0.6, 0.7, -0.2], [-0.6, 0.7, -0.2],
    [0.2, 0.7, -0.7], [-0.2, 0.7, -0.7], [0, 0.4, -1], [0.5, 0.3, -0.8], [-0.5, 0.3, -0.8]];
  for (const [dx, dy, dz] of spikeDirs) {
    const d = new THREE.Vector3(dx, dy, dz).normalize();
    const c = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.24, 6), hair);
    c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
    c.position.set(0, 1.9, 0).addScaledVector(d, 0.27);
    spikes.push(c);
  }
  // Kristallhörner (Sichel) mit Facettenkanten und hellem Kern
  const hornEdge = new THREE.LineBasicMaterial({ color: '#e8fdff' });
  const hornCore = new THREE.MeshBasicMaterial({ color: '#c8f8ff' });
  const horns = [];
  for (const s of [-1, 1]) {
    const pts = [];
    for (let i = 0; i <= 7; i++) {
      const t = i / 7;
      pts.push(new THREE.Vector3(s * (0.2 + 0.28 * Math.sin(t * Math.PI * 0.78)), 2.0 + 0.5 * t, 0.04 - 0.06 * t));
    }
    for (let i = 0; i < 7; i++) {
      const a = pts[i], b = pts[i + 1];
      const len = a.distanceTo(b);
      const r0 = 0.09 * (1 - i / 7) + 0.006, r1 = 0.09 * (1 - (i + 1) / 7) + 0.006;
      const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, len * 1.15, 5), horn);
      seg.quaternion.copy(q); seg.position.copy(mid);
      seg.add(new THREE.LineSegments(new THREE.EdgesGeometry(seg.geometry), hornEdge));
      const kern = new THREE.Mesh(new THREE.CylinderGeometry(r1 * 0.45, r0 * 0.45, len * 1.15, 5), hornCore);
      kern.quaternion.copy(q); kern.position.copy(mid);
      horns.push(seg, kern);
    }
  }
  // Rückenmodul; Umhang-Gelenk bleibt für die Animation
  const capePivot = pivot(0, 1.62, -0.3);
  const pack = box(0.46, 0.5, 0.18, plate, 0, 1.35, -0.32);
  const packLines = [line(0.02, 0.4, -0.12, 1.35, -0.415), line(0.02, 0.4, 0.12, 1.35, -0.415)];

  inner.add(legL, legR, torso, chest, abs, beltM, buckle, hip, collar, core, ...torsoLines, armL, armR,
    head, jaw, visor, vTop, vBot, ...ears, band, hairCap, ...spikes, ...horns, capePivot, pack, ...packLines);
  root.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  root.userData = { inner, legL, legR, armL, armR, cape: capePivot, flashMats: [tunic, skin, plate] };
  return root;
}

// Wichtel in aufblasbarer Gummi-Rüstung. chambers: [{ pos:[x,y,z], r, color }] (lokal, vor Skalierung)
export function makeWichtel(opts = {}) {
  const root = new THREE.Group();
  const inner = new THREE.Group();
  root.add(inner);
  const skin = std('#f4c7a1', 0.6), cloth = std(opts.cloth || '#5c7cfa', 0.85), boots = std('#5a3a22'),
    beard = std('#f5f5f5', 0.9), hatMat = std(opts.hat || '#e63946', 0.8);
  const mkLeg = (x) => {
    const p = pivot(x, 0.5, 0);
    const l = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.22, 4, 8), cloth);
    l.position.y = -0.2;
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), boots);
    b.scale.set(1, 0.7, 1.4); b.position.set(0, -0.42, 0.05);
    p.add(l, b);
    return p;
  };
  const legL = mkLeg(-0.13), legR = mkLeg(0.13);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.55, 12), cloth);
  body.position.y = 0.78;
  const mkArm = (x) => {
    const p = pivot(x, 1.0, 0);
    const a = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.3, 4, 8), cloth);
    a.position.y = -0.2;
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), skin);
    h.position.y = -0.42;
    p.add(a, h);
    return p;
  };
  const armL = mkArm(-0.36), armR = mkArm(0.36);
  armL.rotation.z = -0.5; armR.rotation.z = 0.5;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 12), skin);
  head.position.y = 1.3;
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), std('#ff8f8f', 0.5));
  nose.position.set(0, 1.28, 0.25);
  const beardM = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.42, 12), beard);
  beardM.rotation.x = Math.PI;
  beardM.position.set(0, 1.08, 0.13);
  const eyeMat = new THREE.MeshBasicMaterial({ color: '#1d1d1d' });
  const eL = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), eyeMat), eR = eL.clone();
  eL.position.set(-0.09, 1.37, 0.22); eR.position.set(0.09, 1.37, 0.22);
  const hat = new THREE.Mesh(new THREE.ConeGeometry(0.27, 0.7, 14), hatMat);
  hat.position.y = 1.7;
  hat.rotation.z = 0.15;
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), beard);
  pom.position.set(-0.05, 0.36, 0);
  hat.add(pom);
  // Wurfschleuder (Schaumball-Werfer) in der Hand
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), std('#ff70a6', 0.6));
  ball.position.y = -0.5;
  armR.add(ball);
  // Schaumstoff-Keule für den Nahkampf
  const club = new THREE.Group();
  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.3, 8), std('#6b4a2b', 0.8));
  const foam = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.35, 4, 10), std('#ffd23f', 0.7));
  foam.position.y = -0.32;
  club.add(stick, foam);
  club.position.set(0, -0.52, 0.12);
  club.rotation.x = 1.25;
  armR.add(club);
  inner.add(legL, legR, body, armL, armR, head, nose, beardM, eL, eR, hat);

  // Gummi-Rüstung (Luftkammern)
  const chambers = (opts.chambers || [{ pos: [0, 0.82, 0], r: 0.6 }]).map((c, i) => {
    const col = c.color || opts.armor || '#ffd166';
    const mat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.25, metalness: 0.0 });
    const m = new THREE.Mesh(new THREE.SphereGeometry(c.r, 22, 16), mat);
    m.position.set(c.pos[0], c.pos[1], c.pos[2]);
    if (c.squash !== false) m.scale.set(1, 0.92, 1);
    // Wulst-Streifen wie bei einem Gummiboot
    const stripe = new THREE.Mesh(new THREE.TorusGeometry(c.r * 0.98, c.r * 0.12, 8, 26), std('#ffffff', 0.3));
    stripe.rotation.x = Math.PI / 2;
    m.add(stripe);
    const valve = new THREE.Mesh(new THREE.CylinderGeometry(c.r * 0.07, c.r * 0.09, c.r * 0.25, 8), std('#333333', 0.4));
    valve.position.set(c.r * 0.7, c.r * 0.45, c.r * 0.45);
    valve.rotation.z = -0.8;
    m.add(valve);
    m.castShadow = true;
    inner.add(m);
    return { mesh: m, mat, local: new THREE.Vector3(...c.pos), r: c.r, hp: c.hp || 1, maxHp: c.hp || 1, alive: true, wobble: 0 };
  });
  root.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  root.userData = { inner, legL, legR, armL, armR, hat, chambers, flashMats: chambers.map((c) => c.mat) };
  return root;
}

// Soldat (Gegner oder Verbündeter): Helm, Uniform, Schaumstoff-Schlagstock, Polster-Rüstung (Luftkammern)
export function makeSoldier(opts = {}) {
  const root = new THREE.Group();
  const inner = new THREE.Group();
  root.add(inner);
  const skin = std(opts.skin || '#e9b48f', 0.6), cloth = std(opts.cloth || '#5d6b3f', 0.85), dark = std(opts.pants || '#3d4530', 0.85),
    boots = std('#2b2420', 0.7), helmMat = std(opts.helmet || '#56603a', 0.55), belt = std('#3a2c1e', 0.7);
  const mkLeg = (x) => {
    const p = pivot(x, 0.62, 0);
    const l = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.34, 4, 8), dark);
    l.position.y = -0.26;
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.16, 0.3), boots);
    b.position.set(0, -0.56, 0.05);
    p.add(l, b);
    return p;
  };
  const legL = mkLeg(-0.13), legR = mkLeg(0.13);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.27, 0.62, 12), cloth);
  body.position.y = 0.95;
  const beltM = new THREE.Mesh(new THREE.CylinderGeometry(0.275, 0.275, 0.08, 12), belt);
  beltM.position.y = 0.68;
  const mkArm = (x) => {
    const p = pivot(x, 1.2, 0);
    const a = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.36, 4, 8), cloth);
    a.position.y = -0.24;
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), std('#3a3a32', 0.8));
    h.position.y = -0.48;
    p.add(a, h);
    return p;
  };
  const armL = mkArm(-0.36), armR = mkArm(0.36);
  armL.rotation.z = -0.35; armR.rotation.z = 0.35;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.12, 8), skin);
  neck.position.y = 1.31;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.21, 16, 12), skin);
  head.scale.set(1, 1.08, 1);
  head.position.y = 1.5;
  const eyeMat = new THREE.MeshBasicMaterial({ color: '#1d1d1d' });
  const eL = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), eyeMat), eR = eL.clone();
  eL.position.set(-0.075, 1.53, 0.19); eR.position.set(0.075, 1.53, 0.19);
  const brow = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.025, 0.02), std('#3a2a1e'));
  brow.position.set(0, 1.585, 0.2);
  // Helm mit Krempe
  const hat = new THREE.Group();
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), helmMat);
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.035, 18), helmMat);
  hat.add(dome, rim);
  hat.position.y = 1.6;
  if (opts.plume) {
    const pl = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.35, 8), std(opts.plume, 0.6));
    pl.position.y = 0.38; hat.add(pl);
  }
  // Schaumstoff-Schlagstock für den Nahkampf (Gitarrist: E-Gitarre)
  if (opts.pistol) {
    const gun = new THREE.Group();
    const dark = std('#26282c', 0.5);
    const slide = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.09, 0.3), dark); slide.position.set(0, 0.02, 0.08);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.08), std('#3b2f25', 0.7)); grip.position.set(0, -0.08, -0.03); grip.rotation.x = -0.25;
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.05, 0.03), std('#ff3b3b', 0.4)); tip.position.set(0, 0.03, 0.24);
    gun.add(slide, grip, tip);
    gun.position.set(0, -0.6, 0.05);
    gun.rotation.x = Math.PI / 2;
    gun.scale.setScalar(1.4);
    armR.add(gun);
  } else if (opts.guitar) {
    const gt = makeGuitar();
    gt.position.set(0.18, -0.45, -0.1);
    gt.rotation.set(2.75, 0, -0.55);
    gt.scale.setScalar(1.9);
    armR.add(gt);
  } else {
    const club = new THREE.Group();
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.3, 8), std('#2f2f2f', 0.8));
    const foam = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.45, 4, 10), std(opts.foam || '#ff7b3a', 0.7));
    foam.position.y = -0.36;
    club.add(stick, foam);
    club.position.set(0, -0.56, 0.12);
    club.rotation.x = 1.25;
    armR.add(club);
  }
  inner.add(legL, legR, body, beltM, armL, armR, neck, head, eL, eR, brow, hat);

  // Polster-Rüstung (Luftkammern) – platzt bei Treffern
  const chambers = (opts.chambers || []).map((c) => {
    const mat = new THREE.MeshStandardMaterial({ color: c.color || '#c9b26b', roughness: 0.3 });
    const m = new THREE.Mesh(new THREE.SphereGeometry(c.r * 0.92, 20, 14), mat);
    m.position.set(c.pos[0], c.pos[1] + 0.15, c.pos[2]);
    m.scale.set(1, 0.95, 0.85);
    const stripe = new THREE.Mesh(new THREE.TorusGeometry(c.r * 0.9, c.r * 0.08, 6, 24), std('#2b2b2b', 0.5));
    stripe.rotation.x = Math.PI / 2;
    m.add(stripe);
    inner.add(m);
    return { mesh: m, mat, local: new THREE.Vector3(c.pos[0], c.pos[1] + 0.15, c.pos[2]), r: c.r, hp: c.hp || 1, maxHp: c.hp || 1, alive: true, wobble: 0 };
  });
  root.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  root.userData = { inner, legL, legR, armL, armR, hat, chambers, flashMats: chambers.map((c) => c.mat) };
  return root;
}

// Gummiboot (für Fluss-Boss)
export function makeDinghy(color = '#ffbe0b') {
  const g = new THREE.Group();
  const tube = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.45, 12, 32), rubberMat(color));
  tube.rotation.x = Math.PI / 2;
  tube.scale.set(1.5, 1, 1);
  tube.position.y = 0.45;
  const floor = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 0.1, 24), rubberMat('#333333'));
  floor.scale.set(1.5, 1, 1);
  floor.position.y = 0.15;
  const stripe = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.47, 6, 32, Math.PI * 2), rubberMat('#ffffff'));
  stripe.rotation.x = Math.PI / 2; stripe.scale.set(1.5, 1, 0.15); stripe.position.y = 0.45;
  g.add(tube, floor, stripe);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// Gummi-Luftschiff (für Luft-Boss)
export function makeBlimp() {
  const g = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.SphereGeometry(4, 28, 18), rubberMat('#c77dff'));
  hull.scale.set(2.4, 1, 1);
  hull.position.y = 6;
  const band = new THREE.Mesh(new THREE.TorusGeometry(4.02, 0.25, 8, 40), rubberMat('#ffe74c'));
  band.rotation.y = Math.PI / 2; band.position.y = 6;
  const finMat = rubberMat('#ff70a6');
  for (const [ry, rx] of [[0, 0], [0, Math.PI / 2]]) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(2.5, 3.2, 0.3), finMat);
    fin.position.set(-9, 6, 0);
    fin.rotation.x = rx;
    g.add(fin);
  }
  const gondola = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.9, 2), std('#8b5e34'));
  gondola.position.y = 0.45;
  g.add(hull, band, gondola);
  for (const x of [-1.4, 1.4]) for (const z of [-0.9, 0.9]) {
    const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x, 0.9, z), new THREE.Vector3(x * 1.5, 2.5, z * 1.5)]);
    g.add(new THREE.Line(geo, new THREE.LineBasicMaterial({ color: '#333' })));
  }
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  g.userData = { hull };
  return g;
}

// Steinschleuder: Holzgabel + Gummiband (Linie) + Lederschlaufe.
// Energiewaffen (eigenes Design): Lauf entlang +z, im Arm um x gedreht, damit er in Armrichtung zeigt
function glowMat(c, k = 1) { return new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: k, roughness: 0.3 }); }
// Furzkanone: kurzes Holzrohr mit grünem Gummi-Blasebalg hinten
export function makeFartCannon() {
  const g = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({ color: '#8a5a2b', roughness: 0.8 });
  const green = new THREE.MeshStandardMaterial({ color: '#8fd14f', roughness: 0.4 });
  const brass = new THREE.MeshStandardMaterial({ color: '#c9a227', metalness: 0.7, roughness: 0.3 });
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.6, 12, 1, true), wood); tube.rotation.x = Math.PI / 2; tube.position.z = 0.3;
  tube.material.side = THREE.DoubleSide;
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.025, 6, 14), brass); mouth.position.z = 0.6;
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10), green); bulb.scale.set(1, 0.85, 1.2); bulb.position.z = -0.08;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.02, 6, 14), brass); ring.position.z = 0.03;
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.08), wood); grip.position.set(0, -0.14, 0.12); grip.rotation.x = -0.3;
  g.add(tube, mouth, bulb, ring, grip);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// Giga-Pistole: goldene Pistole mit leuchtendem Regenbogen-Kern
export function makeGigaPistol() {
  const g = new THREE.Group();
  const gold = new THREE.MeshStandardMaterial({ color: '#ffd54a', metalness: 0.8, roughness: 0.25, emissive: '#7a5600', emissiveIntensity: 0.4 });
  const core = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#7df9ff', emissiveIntensity: 2.2 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.13, 0.36), gold); body.position.z = 0.1;
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.3, 10), gold); barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0.02, 0.38);
  const glow = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.32, 8), core); glow.rotation.x = Math.PI / 2; glow.position.set(0, 0.075, 0.12);
  const rings = ['#ff4d6d', '#ffd23f', '#4cd964', '#3ec5ff', '#b06bff'].map((c, i) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 6, 14), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 1.5 })); r.position.set(0, 0.02, 0.27 + i * 0.05); return r; });
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.18, 0.09), gold); grip.position.set(0, -0.12, -0.02); grip.rotation.x = -0.25;
  g.add(body, barrel, glow, ...rings, grip);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// Hyper-Skin: schwarz mit goldenen und pinken Leuchtlinien
function hyperMats() {
  return {
    shell: new THREE.MeshStandardMaterial({ color: '#1c1f2b', metalness: 0.6, roughness: 0.3 }),
    gold: new THREE.MeshStandardMaterial({ color: '#ffcf4a', emissive: '#ffb000', emissiveIntensity: 1.4 }),
    glow: new THREE.MeshStandardMaterial({ color: '#ff7bf2', emissive: '#ff2fd8', emissiveIntensity: 1.8 }),
  };
}

// Hyper-Sniper: sehr langer Lauf, riesiges Zielfernrohr, Zweibein
export function makeHyperSniper(boom = false) {
  const g = new THREE.Group(), { shell, gold } = hyperMats();
  const glow = boom ? new THREE.MeshStandardMaterial({ color: '#ff8a2a', emissive: '#ff4a00', emissiveIntensity: 1.8 }) : hyperMats().glow;
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.15, 0.7), shell); body.position.z = 0.1;
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 1.4, 10), shell); barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0.02, 1.1);
  const brake = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.07, 0.16), gold); brake.position.set(0, 0.02, 1.82);
  const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.55, 14), shell); scope.rotation.x = Math.PI / 2; scope.position.set(0, 0.17, 0.12);
  const lensF = new THREE.Mesh(new THREE.CircleGeometry(0.062, 16), glow); lensF.position.set(0, 0.17, 0.4);
  const sr = [-0.12, 0.36].map((z) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.014, 6, 16), gold); r.position.set(0, 0.17, z); return r; });
  const lines = [-0.055, 0.055].map((x) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.02, 0.65), glow); l.position.set(x, 0, 0.1); return l; });
  const rings = [0.7, 1.0, 1.3].map((z) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.012, 6, 14), gold); r.position.set(0, 0.02, z); return r; });
  const stock = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.16, 0.36), shell); stock.position.set(0, -0.02, -0.4);
  const pad = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.18, 0.04), gold); pad.position.set(0, -0.02, -0.6);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.17, 0.09), shell); grip.position.set(0, -0.14, -0.05); grip.rotation.x = -0.25;
  const bip = [-1, 1].map((s) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 5), shell); b.position.set(s * 0.06, -0.13, 0.62); b.rotation.z = s * 0.35; return b; });
  g.add(body, barrel, brake, scope, lensF, ...sr, ...lines, ...rings, stock, pad, grip, ...bip);
  if (boom) {
    // Raketen-Trommel unter dem Lauf
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.14, 14), glow); drum.rotation.z = Math.PI / 2; drum.position.set(0, -0.13, 0.22);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.12, 10), glow); tip.rotation.x = Math.PI / 2; tip.position.set(0, 0.02, 1.96);
    g.add(drum, tip);
  }
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// Hyper-RPG: dickes Rohr mit goldenen Ringen, pinker Mündung und sichtbarer Raketenspitze
export function makeHyperRPG() {
  const g = new THREE.Group(), { shell, gold, glow } = hyperMats();
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.2, 14), shell); tube.rotation.x = Math.PI / 2; tube.position.z = 0.25;
  const front = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.1, 0.16, 14), gold); front.rotation.x = Math.PI / 2; front.position.z = 0.88;
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.02, 6, 18), glow); mouth.position.z = 0.96;
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.28, 12), glow); tip.rotation.x = Math.PI / 2; tip.position.z = 1.08;
  const back = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.14, 14), gold); back.rotation.x = Math.PI / 2; back.position.z = -0.38;
  const rings = [0.0, 0.3, 0.6].map((z) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.015, 6, 18), glow); r.position.z = z; return r; });
  const sight = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.1, 0.16), shell); sight.position.set(0.11, 0.1, 0.35);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.17, 0.09), shell); grip.position.set(0, -0.17, 0.05); grip.rotation.x = -0.25;
  g.add(tube, front, mouth, tip, back, ...rings, sight, grip);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// Energie-AR im Hypersniper-Look: langer Lauf, grosses Zielfernrohr, goldene Leuchtlinien
// Profi-Laubbläser (Motorgerät, kein Akku) – liegend, gross genug zum Draufstehen.
// Lokale Achsen: +z = vorne (Griff), Luftrohr zeigt nach hinten-unten.
export function makeRideBlower() {
  const g = new THREE.Group();
  const orange = new THREE.MeshStandardMaterial({ color: '#e8542a', roughness: 0.5 });
  const dark = new THREE.MeshStandardMaterial({ color: '#26282c', roughness: 0.6 });
  const grey = new THREE.MeshStandardMaterial({ color: '#9aa0a8', metalness: 0.5, roughness: 0.4 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.42, 1.3), orange); body.position.y = 0.36;
  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.05, 1.1), dark); deck.position.y = 0.6;
  const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.3, 16), dark); motor.rotation.z = Math.PI / 2; motor.position.set(0.55, 0.36, 0.1);
  const fins = [0, 1, 2, 3].map((i) => { const f = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.5, 0.06), grey); f.position.set(0.62 + i * 0.0, 0.36, -0.12 + i * 0.12); return f; });
  // Ansauggitter mit Lüfterrad
  const grill = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 6, 20), grey); grill.rotation.y = Math.PI / 2; grill.position.set(-0.47, 0.36, 0.05);
  const fan = new THREE.Group(); fan.position.set(-0.47, 0.36, 0.05); fan.rotation.y = Math.PI / 2;
  for (let i = 0; i < 5; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.36, 0.02), dark); b.rotation.z = (i / 5) * Math.PI; fan.add(b); }
  // Luftrohr nach hinten-unten
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 1.3, 14), orange); tube.rotation.x = Math.PI / 2 - 0.5; tube.position.set(0, 0.22, -1.1);
  const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.12, 14), dark); tip.rotation.x = Math.PI / 2 - 0.5; tip.position.set(0, -0.05, -1.65);
  // Griff vorne und Zugstarter (statt Akku)
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 6, 14, Math.PI), dark); handle.position.set(0, 0.62, 0.55); handle.rotation.y = Math.PI / 2;
  const pull = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), dark); pull.position.set(-0.47, 0.55, 0.45);
  const tank = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.16, 0.35), grey); tank.position.set(0.3, 0.12, 0.45);
  g.add(body, deck, motor, ...fins, grill, fan, tube, tip, handle, pull, tank);
  g.userData.fan = fan;
  g.userData.nozzleLocal = new THREE.Vector3(0, -0.1, -1.7);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// Revolver: Trommel mit 6 Kammern, langer Lauf, Holzgriff
export function makeRevolver() {
  const g = new THREE.Group();
  const steel = new THREE.MeshStandardMaterial({ color: '#5d6470', metalness: 0.8, roughness: 0.3 });
  const wood = new THREE.MeshStandardMaterial({ color: '#7a4a28', roughness: 0.6 });
  const brass = new THREE.MeshStandardMaterial({ color: '#d4a537', metalness: 0.7, roughness: 0.3 });
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.12, 0.26), steel); frame.position.z = 0.02;
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.42, 10), steel); barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0.03, 0.34);
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.12, 6), steel); drum.rotation.x = Math.PI / 2; drum.position.set(0, 0.0, 0.08);
  const sight = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.03, 0.02), brass); sight.position.set(0, 0.07, 0.53);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.18, 0.08), wood); grip.position.set(0, -0.12, -0.08); grip.rotation.x = -0.35;
  const hammer = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.05, 0.04), steel); hammer.position.set(0, 0.07, -0.1);
  g.add(frame, barrel, drum, sight, grip, hammer);
  g.userData.drum = drum;
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// Netzkanone: dicker Lauf mit Netz-Trichter vorne
export function makeNetGun() {
  const g = new THREE.Group();
  const green = new THREE.MeshStandardMaterial({ color: '#3d7a4a', roughness: 0.6 });
  const dark = new THREE.MeshStandardMaterial({ color: '#2a2d33', roughness: 0.5 });
  const rope = new THREE.MeshStandardMaterial({ color: '#d9c38a', roughness: 0.9 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.5), green); body.position.z = 0.05;
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.5, 12), dark); tube.rotation.x = Math.PI / 2; tube.position.set(0, 0.03, 0.45);
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.1, 0.2, 12, 1, true), dark); cone.rotation.x = Math.PI / 2; cone.position.set(0, 0.03, 0.78);
  const net = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), new THREE.MeshBasicMaterial({ color: '#d9c38a', wireframe: true })); net.position.set(0, 0.03, 0.8);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.17, 0.09), dark); grip.position.set(0, -0.15, -0.05); grip.rotation.x = -0.25;
  const coil = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.025, 6, 14), rope); coil.position.set(0, 0.03, 0.3);
  g.add(body, tube, cone, net, grip, coil);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// Rundschild: Holz mit Eisenrand, Buckel und Sonnen-Emblem
export function makeShield() {
  const g = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({ color: '#2f5fb0', roughness: 0.7 });
  const iron = new THREE.MeshStandardMaterial({ color: '#c9ccd2', metalness: 0.7, roughness: 0.3 });
  const gold = new THREE.MeshStandardMaterial({ color: '#ffcf4a', emissive: '#a87400', emissiveIntensity: 0.3 });
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.07, 28), wood);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.045, 8, 32), iron); rim.rotation.x = Math.PI / 2;
  const boss = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), iron); boss.position.y = 0.035;
  g.add(disc, rim, boss);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const ray = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.02, 0.22), gold);
    ray.position.set(Math.sin(a) * 0.3, 0.045, Math.cos(a) * 0.3); ray.rotation.y = a;
    g.add(ray);
  }
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// Minigun: sechs Läufe um eine Achse, die Trommel (userData.spin) dreht sich beim Feuern
export function makeMinigun(hyper = false) {
  const g = new THREE.Group();
  const H = hyper ? hyperMats() : null;
  const dark = H ? H.shell : new THREE.MeshStandardMaterial({ color: '#2b2f36', metalness: 0.7, roughness: 0.3 });
  const steel = H ? H.gold : new THREE.MeshStandardMaterial({ color: '#8d96a3', metalness: 0.8, roughness: 0.25 });
  const orange = H ? H.glow : new THREE.MeshStandardMaterial({ color: '#ff8a1f', emissive: '#ff6a00', emissiveIntensity: 0.6 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.22, 0.5), dark); body.position.z = 0.05;
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.22), orange); box.position.set(-0.16, -0.04, 0.0);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.018, 6, 14, Math.PI), dark); handle.position.set(0, 0.13, 0.05); handle.rotation.y = Math.PI / 2;
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.17, 0.09), dark); grip.position.set(0, -0.16, -0.08); grip.rotation.x = -0.25;
  const spin = new THREE.Group(); spin.position.z = 0.3;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.8, 8), steel);
    b.rotation.x = Math.PI / 2; b.position.set(Math.cos(a) * 0.06, Math.sin(a) * 0.06, 0.4);
    spin.add(b);
  }
  for (const z of [0.1, 0.55, 0.78]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.05, 14), dark); r.rotation.x = Math.PI / 2; r.position.z = z; spin.add(r); }
  g.add(body, box, handle, grip, spin);
  g.userData.spin = spin;
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

export function makeHyperRifle() {
  const g = new THREE.Group();
  const shell = new THREE.MeshStandardMaterial({ color: '#1c1f2b', metalness: 0.6, roughness: 0.3 });
  const gold = new THREE.MeshStandardMaterial({ color: '#ffcf4a', emissive: '#ffb000', emissiveIntensity: 1.4 });
  const glow = new THREE.MeshStandardMaterial({ color: '#ff7bf2', emissive: '#ff2fd8', emissiveIntensity: 1.8 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.16, 0.62), shell); body.position.z = 0.12;
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 1.0, 10), shell); barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0.02, 0.9);
  const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.12, 10), gold); muzzle.rotation.x = Math.PI / 2; muzzle.position.set(0, 0.02, 1.42);
  const rings = [0.55, 0.75, 0.95].map((z) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.014, 6, 16), glow); r.position.set(0, 0.02, z); return r; });
  const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.42, 12), shell); scope.rotation.x = Math.PI / 2; scope.position.set(0, 0.15, 0.12);
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.048, 14), glow); lens.position.set(0, 0.15, 0.335);
  const lineL = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.02, 0.55), gold); lineL.position.set(-0.058, 0, 0.12);
  const lineR = lineL.clone(); lineR.position.x = 0.058;
  const stock = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.14, 0.3), shell); stock.position.set(0, -0.03, -0.32);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.17, 0.09), shell); grip.position.set(0, -0.14, -0.02); grip.rotation.x = -0.25;
  const mag = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.1), glow); mag.position.set(0, -0.13, 0.2);
  g.add(body, barrel, muzzle, ...rings, scope, lens, lineL, lineR, stock, grip, mag);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

export function makeEnergyRifle() {
  const g = new THREE.Group();
  const shell = new THREE.MeshStandardMaterial({ color: '#e9eef5', metalness: 0.4, roughness: 0.25 });
  const dark = new THREE.MeshStandardMaterial({ color: '#202833', metalness: 0.6, roughness: 0.35 });
  const glow = glowMat('#3ee8ff', 1.4);
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.2, 0.75), shell); body.position.z = 0.15;
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.06, 0.6), dark); top.position.set(0, 0.13, 0.15);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.065, 0.5, 12), dark); barrel.rotation.x = Math.PI / 2; barrel.position.z = 0.75;
  const coil1 = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.022, 8, 18), glow); coil1.position.z = 0.62;
  const coil2 = coil1.clone(); coil2.position.z = 0.78;
  const coil3 = coil1.clone(); coil3.position.z = 0.94;
  const stripeL = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.05, 0.6), glow); stripeL.position.set(-0.085, 0, 0.15);
  const stripeR = stripeL.clone(); stripeR.position.x = 0.085;
  const cell = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.2, 12), glow); cell.position.set(0, -0.15, 0.05);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.2, 0.1), dark); grip.position.set(0, -0.14, -0.12); grip.rotation.x = -0.3;
  const stock = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.16, 0.3), shell); stock.position.set(0, -0.03, -0.35);
  g.add(body, top, barrel, coil1, coil2, coil3, stripeL, stripeR, cell, grip, stock);
  g.userData.muzzle = new THREE.Vector3(0, 0, 1.02);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

export function makeEnergyPistol(color = '#ff4fd8') {
  const g = new THREE.Group();
  const shell = new THREE.MeshStandardMaterial({ color: '#f2f4f8', metalness: 0.4, roughness: 0.25 });
  const dark = new THREE.MeshStandardMaterial({ color: '#232a35', metalness: 0.6, roughness: 0.35 });
  const glow = glowMat(color, 1.5);
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.13, 0.36), shell); body.position.z = 0.1;
  const emit = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.12, 10), glow); emit.rotation.x = Math.PI / 2; emit.position.z = 0.32;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.015, 8, 16), glow); ring.position.z = 0.22;
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.05, 0.28), glow); fin.position.set(0, 0.085, 0.1);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.16, 0.09), dark); grip.position.set(0, -0.11, -0.02); grip.rotation.x = -0.25;
  g.add(body, emit, ring, fin, grip);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// Boost-Sense: langer Stiel, geschwungene violett leuchtende Klinge (Griff im Ursprung, Stiel entlang +z)
export function makeScythe() {
  const g = new THREE.Group();
  const shaft = new THREE.MeshStandardMaterial({ color: '#2b2f3a', metalness: 0.5, roughness: 0.4 });
  const trim = new THREE.MeshStandardMaterial({ color: '#c9a227', metalness: 0.8, roughness: 0.3 });
  const glow = new THREE.MeshStandardMaterial({ color: '#c7b6ff', emissive: '#8b5cff', emissiveIntensity: 1.6, metalness: 0.3, roughness: 0.2 });
  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 1.7, 8), shaft);
  stick.rotation.x = Math.PI / 2; stick.position.z = 0.55;
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), trim); cap.position.z = -0.3;
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.1, 10), trim);
  collar.rotation.x = Math.PI / 2; collar.position.z = 1.38;
  // Klinge: flacher Viertelring, quer zum Stiel
  const blade = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.045, 6, 20, Math.PI * 0.62), glow);
  blade.scale.set(1, 1, 0.35);
  blade.rotation.set(0, Math.PI / 2, 0);
  blade.position.set(0, -0.42, 1.38);
  g.add(stick, cap, collar, blade);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// Einfaches Abenteurer-Schwert (Klinge entlang +z, Griff im Ursprung)
export function makeSword() {
  const g = new THREE.Group();
  const steel = new THREE.MeshStandardMaterial({ color: '#dfe6ee', metalness: 0.85, roughness: 0.25 });
  const brass = new THREE.MeshStandardMaterial({ color: '#c9a227', metalness: 0.7, roughness: 0.35 });
  const leather = new THREE.MeshStandardMaterial({ color: '#2f6f9f', roughness: 0.8 });
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.2, 8), leather);
  grip.rotation.x = Math.PI / 2;
  const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), brass);
  pommel.position.z = -0.12;
  const guard = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 0.05), brass);
  guard.position.z = 0.11;
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.018, 0.85), steel);
  blade.position.z = 0.56;
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 4), steel);
  tip.rotation.x = Math.PI / 2; tip.rotation.y = Math.PI / 4; tip.scale.set(1, 1, 0.26);
  tip.position.z = 1.05;
  g.add(grip, pommel, guard, blade, tip);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

export function makeSlingshot() {
  const g = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({ color: '#8a5a2b', roughness: 0.8 });
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.28, 8), wood);
  handle.position.y = -0.14;
  const armA = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.24, 8), wood);
  armA.position.set(-0.07, 0.09, 0); armA.rotation.z = 0.5;
  const armB = armA.clone(); armB.position.x = 0.07; armB.rotation.z = -0.5;
  g.add(handle, armA, armB);
  const tipL = new THREE.Vector3(-0.13, 0.19, 0), tipR = new THREE.Vector3(0.13, 0.19, 0);
  const bandGeo = new THREE.BufferGeometry().setFromPoints([tipL, new THREE.Vector3(0, 0.19, 0), tipR]);
  const band = new THREE.Line(bandGeo, new THREE.LineBasicMaterial({ color: '#ff3d7f', linewidth: 2 }));
  g.add(band);
  const pouch = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshStandardMaterial({ color: '#5b3a1e' }));
  pouch.position.set(0, 0.19, 0);
  g.add(pouch);
  const stone = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshStandardMaterial({ color: '#9c9c9c', roughness: 0.9 }));
  pouch.add(stone);
  g.userData = { band, bandGeo, pouch, tipL, tipR, stone };
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

export function setSlingshotTension(sling, t) {
  const u = sling.userData;
  const back = -0.05 - t * 0.55;
  u.pouch.position.set(0, 0.19 - t * 0.05, back);
  const arr = u.bandGeo.attributes.position.array;
  arr[3] = 0; arr[4] = 0.19 - t * 0.05; arr[5] = back;
  u.bandGeo.attributes.position.needsUpdate = true;
  u.stone.visible = t > 0.02;
}

// Heissluftballon mit Laubbläser-Antrieb.
export function makeBalloon(colors) {
  const g = new THREE.Group();
  // Hülle: Lathe (Tropfenform)
  const pts = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    const a = t * Math.PI;
    const r = Math.max(Math.sin(a) * 6.2 * (0.7 + 0.3 * t), t < 0.35 ? 1.0 : 0.01);
    const y = -Math.cos(a) * 7.5;
    pts.push(new THREE.Vector2(r, y));
  }
  const envGeo = new THREE.LatheGeometry(pts, 32);
  const env = new THREE.Mesh(envGeo, new THREE.MeshStandardMaterial({ map: balloonTexture(colors), roughness: 0.55, side: THREE.DoubleSide }));
  env.position.y = 13.5;
  g.add(env);
  // Korb
  const wood = new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.9 });
  const basket = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.2, 2.4), wood);
  basket.position.y = 0.6;
  g.add(basket);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.1, 6, 4), new THREE.MeshStandardMaterial({ color: '#6b4423' }));
  rim.rotation.x = Math.PI / 2; rim.rotation.z = Math.PI / 4;
  rim.position.y = 1.2;
  g.add(rim);
  // Seile
  const ropeMat = new THREE.LineBasicMaterial({ color: '#4a3b2a' });
  for (const [x, z] of [[-1.15, -1.15], [1.15, -1.15], [1.15, 1.15], [-1.15, 1.15]]) {
    const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x, 1.2, z), new THREE.Vector3(x * 1.8, 6.4, z * 1.8)]);
    g.add(new THREE.Line(geo, ropeMat));
  }
  // Brenner + Flamme
  const burner = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.5, 12), new THREE.MeshStandardMaterial({ color: '#9aa0a6', metalness: 0.7, roughness: 0.3 }));
  burner.position.y = 4.2;
  g.add(burner);
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.4, 1.6, 10), new THREE.MeshBasicMaterial({ color: '#ffb703', transparent: true, opacity: 0.85 }));
  flame.position.y = 5.2;
  flame.visible = false;
  g.add(flame);
  // Laubbläser am Korb (zeigt nach hinten, lokal -z)
  const blower = makeLeafBlower(1.3);
  blower.position.set(0, 1.0, -1.6);
  g.add(blower);
  const fan = blower.userData.fan;
  // Bordgeschütz vorne am Korb (Schwenkkopf: Drehung um y, Rohr kippt um x)
  const metal = new THREE.MeshStandardMaterial({ color: '#4a5560', metalness: 0.8, roughness: 0.35 });
  const cannon = new THREE.Group();
  cannon.position.set(0, 1.45, 1.35);
  const mount = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.3, 14), metal);
  const pitch = new THREE.Group();
  pitch.position.y = 0.25;
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 1.6, 14), metal);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.z = 0.7;
  const muzzle = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.05, 8, 16), new THREE.MeshStandardMaterial({ color: '#ffd23f', metalness: 0.6, roughness: 0.4 }));
  muzzle.position.z = 1.5;
  const breech = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), metal);
  pitch.add(barrel, muzzle, breech);
  cannon.add(mount, pitch);
  g.add(cannon);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; } });
  g.userData = { env, flame, blower, fan, cannon, cannonPitch: pitch, muzzleLocal: new THREE.Vector3(0, 0, 1.6), nozzleLocal: new THREE.Vector3(0, 1.0, -5.2) };
  return g;
}

export function makeHeart() {
  const s = new THREE.Shape();
  s.moveTo(0, -0.35);
  s.bezierCurveTo(-0.1, -0.2, -0.45, -0.05, -0.4, 0.18);
  s.bezierCurveTo(-0.35, 0.4, -0.08, 0.4, 0, 0.22);
  s.bezierCurveTo(0.08, 0.4, 0.35, 0.4, 0.4, 0.18);
  s.bezierCurveTo(0.45, -0.05, 0.1, -0.2, 0, -0.35);
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.14, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3 });
  geo.center();
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: '#ff2e63', roughness: 0.3, emissive: '#5a0010' }));
  m.castShadow = true;
  const g = new THREE.Group();
  g.add(m);
  m.position.y = 1;
  m.scale.setScalar(1.3);
  return g;
}

// Akku-Laubbläser: rotes Gehäuse mit Griffbügel, langes schwarzes Blasrohr (zeigt lokal nach -z).
export function makeLeafBlower(scale = 1) {
  const g = new THREE.Group();
  const red = new THREE.MeshStandardMaterial({ color: '#d7261e', roughness: 0.45 });
  const black = new THREE.MeshStandardMaterial({ color: '#1e1e1e', roughness: 0.5 });
  const grey = new THREE.MeshStandardMaterial({ color: '#3a3a3a', roughness: 0.6 });
  // Gehäuse
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.55, 0.9), red);
  const snail = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.52, 20), red);
  snail.rotation.z = Math.PI / 2;
  snail.position.set(0, -0.08, 0.15);
  const intake = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.54, 16), grey);
  intake.rotation.z = Math.PI / 2;
  intake.position.copy(snail.position);
  // Griffbügel
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.06, 8, 16, Math.PI * 1.1), red);
  handle.rotation.y = Math.PI / 2;
  handle.position.set(0, 0.25, 0.35);
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.36, 10), black);
  grip.rotation.x = Math.PI / 2;
  grip.position.set(0, 0.52, 0.38);
  // Akku
  const battery = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 0.5), black);
  battery.position.set(0, -0.36, 0.42);
  // Rohr
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.15, 2.2, 16), black);
  tube.rotation.x = Math.PI / 2;
  tube.position.z = -1.5;
  const ringM = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.12, 16), black);
  ringM.rotation.x = Math.PI / 2;
  ringM.position.z = -0.45;
  const lip = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.03, 6, 16), black);
  lip.position.z = -2.6;
  // Lüfterrad sichtbar im Ansaugstutzen
  const fan = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.3, 0.05), new THREE.MeshStandardMaterial({ color: '#555' }));
  fan.rotation.y = Math.PI / 2;
  fan.position.copy(snail.position);
  g.add(body, snail, intake, handle, grip, battery, tube, ringM, lip, fan);
  g.scale.setScalar(scale);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  g.userData = { fan, nozzle: new THREE.Vector3(0, 0, -2.7) };
  return g;
}

// Luftbus: fliegender Berner Bus mit vier Laubbläsern als Antrieb. Fährt lokal in +z.
export function makeAirBus() {
  const g = new THREE.Group();
  const red = new THREE.MeshStandardMaterial({ color: '#e2231a', roughness: 0.4 });
  const yellow = new THREE.MeshStandardMaterial({ color: '#ffcd00', roughness: 0.45 });
  const glass = new THREE.MeshStandardMaterial({ color: '#9fd8ff', roughness: 0.1, metalness: 0.2 });
  const dark = new THREE.MeshStandardMaterial({ color: '#2b2d42', roughness: 0.6 });
  const L = 12, W = 3.2, H = 3.2;
  const body = new THREE.Mesh(new THREE.BoxGeometry(W, H, L), red);
  body.position.y = H / 2;
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(W + 0.05, 0.5, L + 0.05), yellow);
  stripe.position.y = 0.9;
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(W / 2, W / 2, L, 16, 1, false, 0, Math.PI), red);
  roof.rotation.set(Math.PI / 2, 0, Math.PI / 2);
  roof.scale.set(1, 1, 0.35);
  roof.position.y = H;
  // Fenster
  for (let i = 0; i < 5; i++) {
    for (const s of [-1, 1]) {
      const w = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.1, 1.6), glass);
      w.position.set(s * (W / 2 + 0.01), 2.2, -L / 2 + 1.6 + i * 2.1);
      g.add(w);
    }
  }
  const front = new THREE.Mesh(new THREE.BoxGeometry(W - 0.4, 1.4, 0.06), glass);
  front.position.set(0, 2.2, L / 2 + 0.01);
  // Tür offen (rechte Seite hinten) – hier springt man ab
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.4, 1.4), dark);
  door.position.set(W / 2 + 0.02, 1.3, -L / 2 + 1.4);
  // Scheinwerfer
  for (const s of [-1, 1]) {
    const l = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.1, 12), new THREE.MeshBasicMaterial({ color: '#fff6b0' }));
    l.rotation.x = Math.PI / 2;
    l.position.set(s * 1.05, 0.9, L / 2 + 0.05);
    g.add(l);
  }
  // Stummelflügel mit Laubbläsern
  const blowers = [];
  for (const s of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.2, 2.4), yellow);
    wing.position.set(s * (W / 2 + 1.2), 1.4, 0);
    g.add(wing);
    for (const z of [-2.8, 2.6]) {
      const b = makeLeafBlower(1.5);
      b.position.set(s * (W / 2 + 2.0), 1.0, z + 1.5);
      b.rotation.z = s * 0.1;
      g.add(b);
      blowers.push(b);
    }
  }
  // Fahrwerk eingeklappt
  for (const z of [-4, 4]) for (const s of [-1, 1]) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.4, 14), dark);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(s * 1.4, 0.1, z);
    g.add(wheel);
  }
  g.add(body, stripe, roof, front, door);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  g.userData = { blowers, doorLocal: new THREE.Vector3(W / 2 + 0.6, 0.2, -L / 2 + 1.4) };
  return g;
}

// Fallschirm (Kappe + Leinen). Befestigungspunkt bei y=0.
export function makeParachute() {
  const g = new THREE.Group();
  const cols = ['#ff5964', '#ffffff', '#ffe74c', '#35a7ff'];
  const n = 12;
  for (let i = 0; i < n; i++) {
    const seg = new THREE.Mesh(new THREE.SphereGeometry(3.2, 3, 8, (i / n) * Math.PI * 2, (Math.PI * 2) / n, 0, Math.PI * 0.4),
      new THREE.MeshStandardMaterial({ color: cols[i % cols.length], roughness: 0.7, side: THREE.DoubleSide }));
    seg.scale.set(1, 0.6, 1);
    seg.position.y = 2.6;
    g.add(seg);
  }
  const lineMat = new THREE.LineBasicMaterial({ color: '#444' });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const r = 3.2 * Math.sin(Math.PI * 0.4);
    const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(Math.cos(a) * r, 2.6 + 3.2 * 0.6 * Math.cos(Math.PI * 0.4), Math.sin(a) * r)]);
    g.add(new THREE.Line(geo, lineMat));
  }
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// Nunchaku: zwei Holzstäbe an einer Kette; userData.spin dreht sich
export function makeNunchaku() {
  const g = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({ color: '#2b1a12', roughness: 0.5 });
  const band = new THREE.MeshStandardMaterial({ color: '#d4a537', metalness: 0.6, roughness: 0.3 });
  const chainM = new THREE.MeshStandardMaterial({ color: '#c9ccd2', metalness: 0.8, roughness: 0.3 });
  const stick = () => {
    const s = new THREE.Group();
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.42, 10), wood);
    const r = new THREE.Mesh(new THREE.CylinderGeometry(0.043, 0.043, 0.03, 10), band); r.position.y = 0.19;
    s.add(b, r); return s;
  };
  const s1 = stick(); s1.rotation.x = Math.PI / 2; s1.position.z = 0.06; // in der Hand
  const spin = new THREE.Group(); spin.position.z = 0.29;
  const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.14, 4), chainM); chain.rotation.x = Math.PI / 2; chain.position.z = 0.07;
  const s2 = stick(); s2.rotation.x = Math.PI / 2; s2.position.z = 0.35;
  spin.add(chain, s2);
  g.add(s1, spin);
  g.userData.spin = spin;
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// Sterne-Pistole: goldene Pistole mit leuchtendem Stern
export function makeStarPistol() {
  const g = new THREE.Group();
  const gold = new THREE.MeshStandardMaterial({ color: '#ffcf4a', metalness: 0.8, roughness: 0.25, emissive: '#7a5200', emissiveIntensity: 0.3 });
  const dark = new THREE.MeshStandardMaterial({ color: '#3a2a10', roughness: 0.5 });
  const glow = new THREE.MeshBasicMaterial({ color: '#fff6a0' });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.11, 0.34), gold); body.position.z = 0.1;
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.18, 10), gold); barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0.02, 0.33);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.17, 0.08), dark); grip.position.set(0, -0.12, -0.03); grip.rotation.x = -0.3;
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.035 : 0.08, a = (i / 10) * Math.PI * 2 + Math.PI / 2; const x = Math.cos(a) * r, y = Math.sin(a) * r; if (i) shape.lineTo(x, y); else shape.moveTo(x, y); }
  const star = new THREE.Mesh(new THREE.ShapeGeometry(shape), glow); star.position.set(0.04, 0.02, 0.1); star.rotation.y = Math.PI / 2;
  const star2 = star.clone(); star2.position.x = -0.04; star2.rotation.y = -Math.PI / 2;
  g.add(body, barrel, grip, star, star2);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// E-Gitarre (Gitarrist-Gegner schlägt damit zu): Griff oben in der Hand, Korpus unten
export function makeGuitar() {
  const g = new THREE.Group();
  const red = new THREE.MeshStandardMaterial({ color: '#d62839', roughness: 0.35, metalness: 0.1 });
  const white = new THREE.MeshStandardMaterial({ color: '#f4f1e8', roughness: 0.5 });
  const wood = new THREE.MeshStandardMaterial({ color: '#6b4226', roughness: 0.6 });
  const metal = new THREE.MeshStandardMaterial({ color: '#cfd3d8', metalness: 0.8, roughness: 0.3 });
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.16, 0.03), wood); head.position.y = 0.06;
  const neck = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.62, 0.035), wood); neck.position.y = -0.33;
  const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.07, 20), red); b1.rotation.x = Math.PI / 2; b1.position.y = -0.74;
  const b2 = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.07, 20), red); b2.rotation.x = Math.PI / 2; b2.position.y = -0.98;
  b2.position.y = -0.95;
  const guard = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.075, 16), white); guard.rotation.x = Math.PI / 2; guard.position.set(0.05, -0.82, 0);
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.03, 0.08), metal); bridge.position.y = -0.9;
  const strings = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.95, 0.005), metal); strings.position.set(0, -0.44, 0.022);
  g.add(head, neck, b1, b2, guard, bridge, strings);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

// Unsichtbarkeitstrank: Glasflasche mit violett leuchtender Flüssigkeit
export function makePotion() {
  const g = new THREE.Group();
  const glassM = new THREE.MeshStandardMaterial({ color: '#d8ecff', roughness: 0.05, transparent: true, opacity: 0.45 });
  const liq = new THREE.MeshStandardMaterial({ color: '#b07cff', emissive: '#7b3dff', emissiveIntensity: 0.9, roughness: 0.2 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 10), glassM);
  const fill = new THREE.Mesh(new THREE.SphereGeometry(0.095, 14, 10), liq); fill.userData.noGhost = true;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.1, 10), glassM); neck.position.y = 0.13;
  const cork = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.035, 0.05, 10), new THREE.MeshStandardMaterial({ color: '#a0703c', roughness: 0.9 })); cork.position.y = 0.2;
  g.add(body, fill, neck, cork);
  return g;
}

// Holztruhe mit Metallbeschlägen und goldenem Schloss (Vorderseite +z)
export function makeChest() {
  const g = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({ color: '#8a5a2b', roughness: 0.85 });
  const woodD = new THREE.MeshStandardMaterial({ color: '#6b421d', roughness: 0.9 });
  const iron = new THREE.MeshStandardMaterial({ color: '#3d4046', roughness: 0.4, metalness: 0.7 });
  const gold = new THREE.MeshStandardMaterial({ color: '#ffcf3a', roughness: 0.3, metalness: 0.8, emissive: '#5a3c00', emissiveIntensity: 0.4 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.55, 0.8), wood); body.position.y = 0.275;
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 1.2, 18), woodD);
  lid.rotation.z = Math.PI / 2; lid.position.y = 0.55; lid.scale.set(0.55, 1, 1);
  g.add(body, lid);
  for (const x of [-0.45, 0.45]) {
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.57, 0.82), iron); band.position.set(x, 0.285, 0);
    const lb = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.41, 0.08, 18), iron);
    lb.rotation.z = Math.PI / 2; lb.position.set(x, 0.55, 0); lb.scale.set(0.57, 1, 1.02);
    g.add(band, lb);
  }
  const lock = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.2, 0.05), gold); lock.position.set(0, 0.52, 0.42);
  g.add(lock);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

// Echte AR: Sturmgewehr mit gebogenem Magazin und Ladehebel (Lauf in +z)
export function makeRealAR() {
  const g = new THREE.Group();
  const black = new THREE.MeshStandardMaterial({ color: '#23262b', metalness: 0.6, roughness: 0.4 });
  const dark = new THREE.MeshStandardMaterial({ color: '#3a3f45', metalness: 0.5, roughness: 0.5 });
  const tan = new THREE.MeshStandardMaterial({ color: '#8a7a5a', roughness: 0.7 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.42), black); body.position.set(0, 0.02, 0.08);
  const guard = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.09, 0.3), tan); guard.position.set(0, 0.02, 0.44);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.3, 8), black); barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0.03, 0.72);
  const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.07, 8), dark); tip.rotation.x = Math.PI / 2; tip.position.set(0, 0.03, 0.88);
  const rail = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.025, 0.5), dark); rail.position.set(0, 0.095, 0.22);
  const sight = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.08), black); sight.position.set(0, 0.13, 0.12);
  const stock = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.13, 0.26), tan); stock.position.set(0, -0.01, -0.26);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.07), black); grip.position.set(0, -0.1, -0.04); grip.rotation.x = -0.3;
  const mag = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.22, 0.09), dark); mag.position.set(0, -0.12, 0.16); mag.rotation.x = 0.25;
  const bolt = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.03, 0.05), dark); bolt.position.set(0.05, 0.05, 0.02);
  g.add(body, guard, barrel, tip, rail, sight, stock, grip, mag, bolt);
  g.userData = { mag, magY: mag.position.y, bolt, boltZ: bolt.position.z };
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}
