// Zufällige Fantasy-Welt: Hügel, Fluss, Dörfer, Wachtürme, Ruinen, Wälder und eine Festung.
// Liefert Daten im selben Format wie die Basel-Karte (buildings/roads/water/green/...),
// dazu eine Geländefunktion und Ankerpunkte für die 8 Level-Schauplätze.

function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

function makeNoise(seed) {
  const hash = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7 + seed * 0.001) * 43758.5453; return s - Math.floor(s); };
  const vn = (x, z) => {
    const i = Math.floor(x), j = Math.floor(z), fx = x - i, fz = z - j;
    const u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz);
    const a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1);
    return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
  };
  return (x, z) => { let s = 0, a = 0.5, f = 1; for (let o = 0; o < 4; o++) { s += vn(x * f, z * f) * a; f *= 2.03; a *= 0.5; } return s / 0.9375; };
}

const area = (p) => { let s = 0; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) s += p[j] * p[i + 1] - p[i] * p[j + 1]; return s / 2; };
const ccw = (p) => { if (area(p) >= 0) return p; const q = []; for (let i = p.length - 2; i >= 0; i -= 2) q.push(p[i], p[i + 1]); return q; };
// gedrehtes Rechteck: Mitte, halbe Längen, Winkel
const rect = (cx, cz, hx, hz, a = 0) => {
  const c = Math.cos(a), s = Math.sin(a), out = [];
  for (const [u, v] of [[-hx, -hz], [hx, -hz], [hx, hz], [-hx, hz]]) out.push(+(cx + u * c - v * s).toFixed(2), +(cz + u * s + v * c).toFixed(2));
  return ccw(out);
};
const distSeg = (px, pz, ax, az, bx, bz) => {
  const dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz || 1;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / L2));
  return Math.hypot(px - ax - dx * t, pz - az - dz * t);
};

export const BOUNDS = { x: 390, z: 270 };

export function generateWorld(seed, opts = {}) {
  const SEL = !!opts.selenit; // zweite Welt: Selenitturm in der Mitte
  const r = rng(seed);
  const noise = makeNoise(seed % 100000);
  const BX = BOUNDS.x, BZ = BOUNDS.z;

  // ---------- Fluss (fliesst von West nach Ost, schlängelt sich) ----------
  let zr = (r() - 0.5) * 140;
  if (SEL) zr = (zr < 0 ? -1 : 1) * (175 + Math.abs(zr) * 0.3); // Fluss weg von der Mitte
  const A1 = 30 + r() * 40, k1 = 0.006 + r() * 0.004, p1 = r() * 6.28, A2 = 10 + r() * 15, k2 = 0.017 + r() * 0.01, p2 = r() * 6.28;
  const HW = 22;
  const riverZ = (x) => zr + A1 * Math.sin(x * k1 + p1) + A2 * Math.sin(x * k2 + p2);
  const riverDist = (x, z) => {
    const s = A1 * k1 * Math.cos(x * k1 + p1) + A2 * k2 * Math.cos(x * k2 + p2);
    return Math.abs(z - riverZ(x)) / Math.sqrt(1 + s * s);
  };
  const rawH = (x, z) => Math.max(0, noise(x / 170 + 11, z / 170 + 7) * 46 - 16);

  // ---------- Dörfer ----------
  const villages = [];
  for (let t = 0; t < 800 && villages.length < 6; t++) {
    const x = (r() - 0.5) * 2 * (BX - 90), z = (r() - 0.5) * 2 * (BZ - 80);
    if (riverDist(x, z) < HW + 70) continue;
    if (SEL && Math.hypot(x, z) < 190) continue;
    if (villages.some((v) => Math.hypot(v.x - x, v.z - z) < 185)) continue;
    villages.push({ x, z, R: 55 + r() * 25, h: Math.min(6, rawH(x, z)) });
  }
  // ---------- Festung auf dem höchsten freien Hügel ----------
  let castle = null, best = -1;
  for (let t = 0; t < 600; t++) {
    const x = (r() - 0.5) * 2 * (BX - 70), z = (r() - 0.5) * 2 * (BZ - 70);
    if (riverDist(x, z) < HW + 80 || villages.some((v) => Math.hypot(v.x - x, v.z - z) < v.R + 90)) continue;
    if (SEL && Math.hypot(x, z) < 170) continue;
    const h = rawH(x, z);
    if (h > best) { best = h; castle = { x, z, h: Math.min(18, h) }; }
  }
  if (!castle) castle = { x: BX - 120, z: -BZ + 110, h: 6 };
  const flats = [...villages.map((v) => ({ x: v.x, z: v.z, R: v.R + 10, h: v.h })), { x: castle.x, z: castle.z, R: 52, h: castle.h }];
  const selenit = SEL ? { x: 0, z: 0, h: Math.min(5, rawH(0, 0)) } : null;
  if (selenit) flats.push({ x: 0, z: 0, R: 45, h: selenit.h });

  const terrain = (x, z) => {
    let h = rawH(x, z);
    h *= smooth(HW + 4, HW + 70, riverDist(x, z));
    for (const f of flats) { const d = Math.hypot(x - f.x, z - f.z); if (d < f.R + 45) h = f.h + (h - f.h) * smooth(f.R, f.R + 45, d); }
    const e = Math.max(Math.abs(x) - BX, Math.abs(z) - BZ, 0);
    // Rand: erst steil (Weltgrenze), dann flache Voralpen-Hügel, damit die Alpen dahinter sichtbar bleiben
    return h + (e < 40 ? e * 0.9 : 36 + (e - 40) * 0.1);
  };

  const buildings = [], roads = [], green = [], fountains = [], villagePolys = [];
  const placed = []; // [x, z, radius] gegen Überlappung
  if (SEL) placed.push([0, 0, 40]);
  const lanes = []; // [ax, az, bx, bz, w]
  const clear = (x, z, rad) => placed.every(([px, pz, pr]) => Math.hypot(px - x, pz - z) > pr + rad) && lanes.every(([ax, az, bx, bz, w]) => distSeg(x, z, ax, az, bx, bz) > rad * 0.75 + w / 2 + 0.6);
  const addLane = (pts, w, name) => { roads.push([w, 0, 0, pts.map((v) => +v.toFixed(2)), name]); for (let i = 0; i + 3 < pts.length; i += 2) lanes.push([pts[i], pts[i + 1], pts[i + 2], pts[i + 3], w]); };
  const house = (cx, cz, a, sx, sz) => {
    const rad = Math.hypot(sx, sz) / 2;
    if (!clear(cx, cz, rad) || riverDist(cx, cz) < HW + 12) return false;
    placed.push([cx, cz, rad]);
    const wall = 5 + r() * 3.5 + (r() < 0.2 ? 3 : 0);
    buildings.push([wall, 0, 5, rect(cx, cz, sx / 2, sz / 2, a)]);
    return true;
  };

  villages.forEach((v, vi) => {
    // Dorfplatz mit Brunnen
    const P = 13;
    addLane([v.x - P, v.z, v.x + P, v.z], 10, 'Dorfplatz');
    addLane([v.x, v.z - P, v.x, v.z + P], 10, 'Dorfplatz');
    addLane([v.x - P, v.z - P * 0.6, v.x + P, v.z - P * 0.6], 8, 'Dorfplatz');
    addLane([v.x - P, v.z + P * 0.6, v.x + P, v.z + P * 0.6], 8, 'Dorfplatz');
    fountains.push([+(v.x + 5).toFixed(1), +(v.z + 5).toFixed(1)]);
    placed.push([v.x, v.z, P + 1]);
    // Gassen sternförmig + Ring
    const n = 4 + Math.floor(r() * 3), a0 = r() * 6.28;
    v.lanes = [];
    for (let i = 0; i < n; i++) {
      const a = a0 + (i / n) * 6.28 + (r() - 0.5) * 0.4;
      const pts = [];
      for (let s = P; s <= v.R + 8; s += 12) pts.push(v.x + Math.cos(a) * s + (r() - 0.5) * 2, v.z + Math.sin(a) * s + (r() - 0.5) * 2);
      addLane(pts, 5, 'Gasse');
      v.lanes.push([a, pts]);
    }
    const ring = [], rr = v.R * 0.62;
    for (let i = 0; i <= 18; i++) { const a = (i / 18) * 6.28; ring.push(v.x + Math.cos(a) * rr, v.z + Math.sin(a) * rr); }
    addLane(ring, 4.5, 'Ringgasse');
    // Häuser entlang der Gassen und des Rings
    for (const [a, pts] of v.lanes) {
      for (let s = P + 8; s < v.R; s += 11 + r() * 4) for (const side of [1, -1]) {
        const sx = 7 + r() * 4, sz = 6.5 + r() * 3.5, off = 2.5 + 1.2 + sz / 2;
        const cx = v.x + Math.cos(a) * s - Math.sin(a) * off * side, cz = v.z + Math.sin(a) * s + Math.cos(a) * off * side;
        house(cx, cz, a, sx, sz);
      }
    }
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * 6.28, side = i % 2 ? 1 : -1;
      const sx = 7 + r() * 3, sz = 6.5 + r() * 3, off = 2.25 + 1.2 + sz / 2;
      house(v.x + Math.cos(a) * (rr + off * side), v.z + Math.sin(a) * (rr + off * side), a + Math.PI / 2, sx, sz);
    }
    // Wachturm am Dorfrand
    for (let t = 0; t < 30; t++) {
      const a = r() * 6.28, d = v.R * (0.8 + r() * 0.3), x = v.x + Math.cos(a) * d, z = v.z + Math.sin(a) * d;
      if (!clear(x, z, 5)) continue;
      placed.push([x, z, 5]);
      buildings.push([17 + r() * 8, 0, 1, rect(x, z, 3.2, 3.2, a)]);
      v.tower = [x, z];
      break;
    }
    const vp = []; for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.28; vp.push(v.x + Math.cos(a) * (v.R + 6), v.z + Math.sin(a) * (v.R + 6)); }
    villagePolys.push(ccw(vp.map((q) => +q.toFixed(1))));
    v.name = vi;
  });

  // ---------- Festung ----------
  {
    const { x, z } = castle, S = 34, T = 1.6;
    const wall = (cx, cz, hx, hz) => buildings.push([castle.h + 11, castle.h - 2, 6, rect(cx, cz, hx, hz)]);
    wall(x, z - S, S, T); wall(x - S, z, T, S); wall(x + S, z, T, S);
    wall(x - S / 2 - 3, z + S, S / 2 - 3, T); wall(x + S / 2 + 3, z + S, S / 2 - 3, T); // Tor im Süden
    for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) buildings.push([castle.h + 19, castle.h - 2, 7, rect(x + dx * S, z + dz * S, 4.5, 4.5)]);
    buildings.push([castle.h + 26, castle.h - 2, 7, rect(x, z - 8, 9, 9)]);
    addLane([x - 22, z + 14, x + 22, z + 14], 9, 'Burghof');
    addLane([x, z + 6, x, z + S + 30], 6, 'Burgweg');
    placed.push([x, z, S + 6]);
  }

  // ---------- Wege zwischen den Dörfern (Spannbaum + Burg) ----------
  const nodes = [...villages.map((v) => [v.x, v.z, v.R]), [castle.x, castle.z + 34 + 30, 0]];
  const edges = [];
  const inTree = [0];
  while (inTree.length < nodes.length) {
    let bd = Infinity, be = null;
    for (const i of inTree) for (let j = 0; j < nodes.length; j++) {
      if (inTree.includes(j)) continue;
      const d = Math.hypot(nodes[i][0] - nodes[j][0], nodes[i][1] - nodes[j][1]);
      if (d < bd) { bd = d; be = [i, j]; }
    }
    edges.push(be); inTree.push(be[1]);
  }
  // zusätzliche Querverbindung + garantierte Brücke in der Mitte
  if (nodes.length > 3) edges.push([0, nodes.length - 2]);
  const bridgesOut = [];
  const path = (ax, az, bx, bz, w, name) => {
    const L = Math.hypot(bx - ax, bz - az), n = Math.max(2, Math.round(L / 4));
    const nx = -(bz - az) / L, nz = (bx - ax) / L, wig = (r() - 0.5) * L * 0.18, ph = r() * 6.28;
    const pts = [];
    for (let i = 0; i <= n; i++) { const t = i / n, o = Math.sin(t * Math.PI) * wig + Math.sin(t * 9 + ph) * 3 * Math.sin(t * Math.PI); pts.push([ax + (bx - ax) * t + nx * o, az + (bz - az) * t + nz * o]); }
    // in Land- und Wasserabschnitte zerlegen
    let run = [], wet = false, lastDry = null;
    const flush = () => { if (run.length >= 2) { const f = []; for (let i = 0; i < run.length; i += 2) f.push(...run[i]); if ((run.length - 1) % 2) f.push(...run[run.length - 1]); addLane(f, w, name); } run = []; };
    for (const p of pts) {
      const isWet = riverDist(p[0], p[1]) < HW + 3;
      if (isWet && !wet) { flush(); wet = true; }
      if (!isWet && wet) {
        wet = false;
        if (lastDry) { const b = [lastDry[0], lastDry[1], p[0], p[1]]; roads.push([7, 1, 1, b.map((q) => +q.toFixed(2)), 'Alte Brücke']); bridgesOut.push(b); }
      }
      if (!isWet) { run.push(p); lastDry = p; }
    }
    flush();
  };
  for (const [i, j] of edges) {
    const [ax, az, ar] = nodes[i], [bx, bz, br] = nodes[j];
    const d = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / d, uz = (bz - az) / d;
    path(ax + ux * ar * 0.9, az + uz * ar * 0.9, bx - ux * br * 0.9, bz - uz * br * 0.9, 5, 'Pfad');
  }
  if (!bridgesOut.length) { const x = (r() - 0.5) * 160; path(x, riverZ(x) - 110, x + 20, riverZ(x + 20) + 110, 6, 'Pfad'); }
  // Uferwege
  for (const side of [1, -1]) {
    const pts = []; for (let x = -BX + 10; x <= BX - 10; x += 8) pts.push(x, riverZ(x) + side * (HW + 9));
    // nicht durch Dörfer/Burg legen
    let seg = [];
    for (let i = 0; i < pts.length; i += 2) {
      const ok = clear(pts[i], pts[i + 1], 1);
      if (ok) seg.push(pts[i], pts[i + 1]); else { if (seg.length >= 4) addLane(seg, 4, 'Uferweg'); seg = []; }
    }
    if (seg.length >= 4) addLane(seg, 4, 'Uferweg');
  }

  // ---------- Ruinen ----------
  const ruins = [];
  for (let t = 0; t < 400 && ruins.length < 12; t++) {
    const x = (r() - 0.5) * 2 * (BX - 40), z = (r() - 0.5) * 2 * (BZ - 40);
    if (riverDist(x, z) < HW + 20 || !clear(x, z, 14) || (SEL && Math.hypot(x, z) < 80)) continue;
    const g = terrain(x, z);
    const a = r() * 3.14;
    for (let k = 0; k < 3 + Math.floor(r() * 4); k++) {
      const px = x + (r() - 0.5) * 18, pz = z + (r() - 0.5) * 18;
      if (r() < 0.55) buildings.push([g + 3 + r() * 7, g - 2, 6, rect(px, pz, 1.1, 1.1, a)]);
      else buildings.push([g + 2 + r() * 3.5, g - 2, 6, rect(px, pz, 4 + r() * 3, 0.8, a + (r() < 0.5 ? 0 : 1.57))]);
    }
    placed.push([x, z, 14]);
    ruins.push([x, z]);
  }

  // ---------- Wälder ----------
  const forests = [];
  for (let t = 0; t < 300 && forests.length < 14; t++) {
    const x = (r() - 0.5) * 2 * BX, z = (r() - 0.5) * 2 * BZ, R = 28 + r() * 45;
    if (riverDist(x, z) < HW + 10 || (SEL && Math.hypot(x, z) < 60 + R) || villages.some((v) => Math.hypot(v.x - x, v.z - z) < v.R + R) || Math.hypot(castle.x - x, castle.z - z) < 60 + R) continue;
    const poly = []; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.28, rr = R * (0.7 + r() * 0.4); poly.push(+(x + Math.cos(a) * rr).toFixed(1), +(z + Math.sin(a) * rr).toFixed(1)); }
    green.push(ccw(poly));
    forests.push([x, z, R]);
  }

  // ---------- Fluss-Polygon ----------
  const top = [], bot = [];
  for (let x = -560; x <= 560; x += 8) { top.push(x, +(riverZ(x) - HW).toFixed(2)); bot.push(x, +(riverZ(x) + HW).toFixed(2)); }
  const water = [[...top, ...(() => { const q = []; for (let i = bot.length - 2; i >= 0; i -= 2) q.push(bot[i], bot[i + 1]); return q; })()]];

  // ---------- Ankerpunkte für die Schauplätze ----------
  const byCenter = [...villages].sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z));
  const V = (i) => byCenter[i % byCenter.length];
  const toward = (x, z, d) => { const l = Math.hypot(x, z) || 1; return [x - (x / l) * d, z - (z / l) * d]; };
  const anchor = (bx, bz, rad = 230, startD = 100) => ({ start: toward(bx, bz, startD), region: { c: [bx, bz], r: rad }, boss: [bx, bz] });
  const br = bridgesOut[Math.floor(bridgesOut.length / 2)] || [0, riverZ(0) - 30, 0, riverZ(0) + 30];
  const bm = [(br[0] + br[2]) / 2, (br[1] + br[3]) / 2];
  const bankX = Math.abs(bm[0]) > 150 ? -bm[0] * 0.6 : (bm[0] > 0 ? bm[0] - 200 : bm[0] + 200);
  const ruinC = ruins.length ? ruins[Math.floor(r() * ruins.length)] : [0, 0];
  const forC = forests.length ? forests.reduce((a, b) => (b[2] > a[2] ? b : a)) : [0, 0];
  const tv = V(2).tower || [V(2).x, V(2).z];
  const anchors = [
    anchor(V(0).x, V(0).z),
    { ...anchor(bm[0], bm[1], 240, 90), start: (() => { const dx = br[0] - br[2], dz = br[1] - br[3], l = Math.hypot(dx, dz) || 1; return [bm[0] + dx / l * 75, bm[1] + dz / l * 75]; })() },
    anchor(V(1).x, V(1).z, 220),
    SEL ? { ...anchor(0, 0, 240, 70) } : anchor(tv[0], tv[1], 230),
    anchor(bankX, riverZ(bankX) + HW + 9, 300),
    anchor(ruinC[0], ruinC[1], 260, 110),
    anchor(forC[0], forC[1], 260, 110),
    anchor(castle.x, castle.z + 20, 300, 140),
  ];

  return {
    style: 'fantasy', seed,
    buildings, roads, water, green, village: villagePolys, tram: [], fountains, names: {}, credit: '',
    terrain, riverDist, riverZ, riverHW: HW, castle, villages, anchors, selenit,
  };
}
