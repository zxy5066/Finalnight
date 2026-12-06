// Basel aus echten OpenStreetMap-Daten (siehe tools/basel_osm.py).
// Baut Gelände mit Rhein, Gebäude (Grundriss + Höhe), Strassen, Brücken, Brunnen und Spielpunkte.
import * as THREE from 'three';
import { PolyCollider, Collider } from './collision.js';

export const WATER_Y = -6.5;
export const CELL = 2; // m, Rasterweite für Gelände/Wasser
const BANK = 8; // m, Uferböschung im Wasser (zum Hinausklettern)

// Höhen- und Wasserraster aus den Rhein-Polygonen
export class BaselMap {
  constructor(data) {
    // Ausdehnung aus allen Gebäuden bestimmen
    let x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
    const grow = (p) => { for (let i = 0; i < p.length; i += 2) { x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]); z0 = Math.min(z0, p[i + 1]); z1 = Math.max(z1, p[i + 1]); } };
    for (const b of data.buildings) grow(b[3]);
    for (const w of data.water) grow(w);
    this.x0 = Math.floor(x0 - 60); this.z0 = Math.floor(z0 - 60);
    this.nx = Math.ceil((x1 - x0 + 120) / CELL); this.nz = Math.ceil((z1 - z0 + 120) / CELL);
    const n = this.nx * this.nz;
    this.water = new Uint8Array(n);
    // Scanline-Füllung der Wasserpolygone
    for (const poly of data.water) this.fill(poly, this.water, 1);
    // Abstand zum Ufer (innen), Chamfer-Distanz in Zellen
    const dist = new Float32Array(n).fill(0);
    const INF = 1e9;
    for (let i = 0; i < n; i++) dist[i] = this.water[i] ? INF : 0;
    const nx = this.nx, nz = this.nz;
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i; if (!dist[k]) continue;
      let d = dist[k];
      if (i > 0) d = Math.min(d, dist[k - 1] + 1);
      if (j > 0) d = Math.min(d, dist[k - nx] + 1);
      if (i > 0 && j > 0) d = Math.min(d, dist[k - nx - 1] + 1.414);
      if (i < nx - 1 && j > 0) d = Math.min(d, dist[k - nx + 1] + 1.414);
      dist[k] = d;
    }
    for (let j = nz - 1; j >= 0; j--) for (let i = nx - 1; i >= 0; i--) {
      const k = j * nx + i; if (!dist[k]) continue;
      let d = dist[k];
      if (i < nx - 1) d = Math.min(d, dist[k + 1] + 1);
      if (j < nz - 1) d = Math.min(d, dist[k + nx] + 1);
      if (i < nx - 1 && j < nz - 1) d = Math.min(d, dist[k + nx + 1] + 1.414);
      if (i > 0 && j < nz - 1) d = Math.min(d, dist[k + nx - 1] + 1.414);
      dist[k] = d;
    }
    this.h = new Float32Array(n);
    for (let k = 0; k < n; k++) {
      if (!this.water[k]) continue;
      const d = dist[k] * CELL;
      this.h[k] = d < BANK ? -(d / BANK) * 9 : -9;
    }
    // Grünflächen-Maske (nur Farbe)
    this.green = new Uint8Array(n);
    for (const poly of data.green) this.fill(poly, this.green, 1);
    // Zufallswelt: Hügelgelände, Flussbett darunter
    this.terrain = data.terrain || null;
    if (this.terrain) {
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
        const k = j * nx + i, t = this.terrain(this.x0 + (i + 0.5) * CELL, this.z0 + (j + 0.5) * CELL);
        this.h[k] = this.water[k] ? Math.min(t, this.h[k]) : t;
      }
      this.village = new Uint8Array(n);
      for (const poly of data.village || []) this.fill(poly, this.village, 1);
    }
  }

  fill(poly, arr, v) {
    const nx = this.nx, nz = this.nz, m = poly.length / 2;
    for (let j = 0; j < nz; j++) {
      const z = this.z0 + (j + 0.5) * CELL;
      const xs = [];
      for (let a = 0, b = m - 1; a < m; b = a++) {
        const za = poly[a * 2 + 1], zb = poly[b * 2 + 1];
        if ((za > z) !== (zb > z)) {
          const xa = poly[a * 2], xb = poly[b * 2];
          xs.push(xa + ((z - za) / (zb - za)) * (xb - xa));
        }
      }
      xs.sort((p, q) => p - q);
      for (let s = 0; s + 1 < xs.length; s += 2) {
        const i0 = Math.max(0, Math.ceil((xs[s] - this.x0) / CELL - 0.5));
        const i1 = Math.min(nx - 1, Math.floor((xs[s + 1] - this.x0) / CELL - 0.5));
        for (let i = i0; i <= i1; i++) arr[j * nx + i] = v;
      }
    }
  }

  cell(x, z) {
    const i = Math.floor((x - this.x0) / CELL), j = Math.floor((z - this.z0) / CELL);
    if (i < 0 || j < 0 || i >= this.nx || j >= this.nz) return -1;
    return j * this.nx + i;
  }

  // bilinear interpoliert
  height(x, z) {
    const fx = (x - this.x0) / CELL - 0.5, fz = (z - this.z0) / CELL - 0.5;
    const i = Math.floor(fx), j = Math.floor(fz);
    if (i < 0 || j < 0 || i >= this.nx - 1 || j >= this.nz - 1) return this.edgeHeight(x, z);
    const tx = fx - i, tz = fz - j, k = j * this.nx + i, H = this.h;
    return (H[k] * (1 - tx) + H[k + 1] * tx) * (1 - tz) + (H[k + this.nx] * (1 - tx) + H[k + this.nx + 1] * tx) * tz;
  }

  // Hügel ausserhalb der Karte (Rand der Spielwelt)
  edgeHeight(x, z) {
    if (this.terrain) return this.terrain(x, z);
    const ex = Math.max(this.x0 - x, x - (this.x0 + this.nx * CELL), 0);
    const ez = Math.max(this.z0 - z, z - (this.z0 + this.nz * CELL), 0);
    const e = Math.max(ex, ez);
    return e * 0.6 + Math.sin(x * 0.03) * Math.min(e, 6);
  }

  isWater(x, z) { const k = this.cell(x, z); return k >= 0 && this.water[k] === 1; }
  isVillage(x, z) { const k = this.cell(x, z); return !!this.village && k >= 0 && this.village[k] === 1; }
  isGreen(x, z) { const k = this.cell(x, z); return k >= 0 && this.green[k] === 1; }
}

// Rhein fliesst in Basel von Südosten (Wettstein) nach Nordwesten (Johanniter)
export function baselCurrent() { return [-1.7, -1.0]; }

export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

// Basler Altstadtfarben
const FACADES = ['#f3ead2', '#efe0c0', '#e9d3b0', '#f2e6dc', '#e6d8c3', '#dfe6d6', '#f0dccc', '#e8c9a8', '#d9c7b0', '#f5efe4', '#d8b99a', '#c9d6dc'];
const ROOFS = ['#b5533c', '#a8472f', '#c0613f', '#9c4a36', '#b85c43'];
const NAMED = [
  [/rathaus/i, '#c23b2a'], [/münster|muenster/i, '#b0604f'], [/spalentor|st\. alban-tor|st\.johanns-tor/i, '#c9a27a'],
];

export const area = (p) => { let s = 0; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) s += p[j] * p[i + 1] - p[i] * p[j + 1]; return s / 2; };

export function insidePoint(p, c) {
  // Schwerpunkt, sonst Mittelpunkt einer Kante leicht nach innen versetzt
  let cx = 0, cz = 0; const m = p.length / 2;
  for (let i = 0; i < p.length; i += 2) { cx += p[i]; cz += p[i + 1]; }
  cx /= m; cz /= m;
  if (c.containsXZ(cx, cz)) return [cx, cz];
  for (let i = 0; i < p.length; i += 2) {
    const j = (i + 2) % p.length;
    const mx = (p[i] + p[j]) / 2, mz = (p[i + 1] + p[j + 1]) / 2;
    const tx = mx + (cx - mx) * 0.15, tz = mz + (cz - mz) * 0.15;
    if (c.containsXZ(tx, tz)) return [tx, tz];
  }
  return null;
}

export function buildBasel(world, data, map) {
  const scene = world.scene, col = world.collision, b = world.b, r = rng(4051);
  const tmpC = new THREE.Color();

  // ---------- Gelände (Boden, Ufer, Grünflächen) ----------
  {
    const W = map.nx * CELL + 1200, D = map.nz * CELL + 1200;
    const cx = map.x0 + map.nx * CELL / 2, cz = map.z0 + map.nz * CELL / 2;
    const sx = Math.round(W / 4), sz = Math.round(D / 4);
    const geo = new THREE.PlaneGeometry(W, D, sx, sz);
    geo.rotateX(-Math.PI / 2);
    geo.translate(cx, 0, cz);
    const pos = geo.attributes.position, uv = geo.attributes.uv;
    const cols = [];
    const town = new THREE.Color('#bdb5a3'), grass = new THREE.Color('#7cc456'), bank = new THREE.Color('#b9ab86'), bed = new THREE.Color('#6f8463'), hill = new THREE.Color('#86b95a');
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const h = map.height(x, z);
      pos.setY(i, h);
      uv.setXY(i, x / 6, z / 6);
      if (map.cell(x, z) < 0) tmpC.copy(hill);
      else if (h < -0.2) tmpC.copy(bank).lerp(bed, Math.min(1, -h / 9));
      else if (map.isGreen(x, z)) tmpC.copy(grass);
      else tmpC.copy(town);
      cols.push(tmpC.r, tmpC.g, tmpC.b);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    geo.computeVertexNormals();
    const ground = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, map: world.tex.cobble }));
    ground.receiveShadow = true;
    scene.add(ground);
    world.groundSize = [W, D, cx, cz];
  }

  // ---------- Strassen, Tramgleise ----------
  const roadMat = new THREE.MeshLambertMaterial({ color: '#8d8a86', polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const walkMat = new THREE.MeshLambertMaterial({ map: world.tex.cobble, color: '#e5ddcb', polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const tramMat = new THREE.MeshLambertMaterial({ color: '#55504b', polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  const ribbon = (pts, w, y, uvScale) => {
    const P = [], U = [], I = [];
    for (let i = 0; i + 3 < pts.length; i += 2) {
      const ax = pts[i], az = pts[i + 1], bx = pts[i + 2], bz = pts[i + 3];
      const dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz) || 1;
      const nx = (-dz / L) * w / 2, nz = (dx / L) * w / 2;
      const base = P.length / 3;
      // Enden etwas verlängern, damit Kreuzungen geschlossen sind
      const ex = (dx / L) * w * 0.3, ez = (dz / L) * w * 0.3;
      P.push(ax - ex + nx, y, az - ez + nz, ax - ex - nx, y, az - ez - nz, bx + ex - nx, y, bz + ez - nz, bx + ex + nx, y, bz + ez + nz);
      for (let k = 0; k < 4; k++) U.push(P[(base + k) * 3] / uvScale, P[(base + k) * 3 + 2] / uvScale);
      I.push(base, base + 2, base + 1, base, base + 3, base + 2);
    }
    return { P, U, I };
  };
  const merge = (parts, mat) => {
    const P = [], U = [], I = [];
    for (const p of parts) { const o = P.length / 3; P.push(...p.P); U.push(...p.U); for (const i of p.I) I.push(i + o); }
    if (!P.length) return;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
    g.setIndex(I);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat);
    m.receiveShadow = true;
    scene.add(m);
  };
  const roads = [], walks = [], trams = [];
  const bridges = [];
  for (const rd of data.roads) {
    const [w, br, , pts] = rd;
    if (br) { bridges.push(rd); continue; }
    if (w >= 7) roads.push(ribbon(pts, w, 0.03, 8));
    else walks.push(ribbon(pts, w, 0.035, 6));
  }
  for (const t of data.tram) trams.push(ribbon(t, 1.6, 0.05, 4));
  merge(roads, roadMat); merge(walks, walkMat); merge(trams, tramMat);

  // ---------- Brücken über den Rhein ----------
  const deckB = b.stone;
  for (const [w0, , , pts] of bridges) {
    const w = Math.max(w0, 6) + 1;
    for (let i = 0; i + 3 < pts.length; i += 2) {
      const ax = pts[i], az = pts[i + 1], bx = pts[i + 2], bz = pts[i + 3];
      const dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz) || 1;
      const nx = (-dz / L) * w / 2, nz = (dx / L) * w / 2;
      const ex = (dx / L) * 1.2, ez = (dz / L) * 1.2;
      const q = [ax - ex + nx, az - ez + nz, ax - ex - nx, az - ez - nz, bx + ex - nx, bz + ez - nz, bx + ex + nx, bz + ez + nz];
      const quad = area(q) < 0 ? [q[6], q[7], q[4], q[5], q[2], q[3], q[0], q[1]] : q;
      // Fahrbahn
      deckB.setColor('#b8b0a2');
      const top = 0.06, bot = -1.1;
      deckB.quad([quad[0], top, quad[1]], [quad[2], top, quad[3]], [quad[4], top, quad[5]], [quad[6], top, quad[7]]);
      deckB.quad([quad[0], top, quad[1]], [quad[6], top, quad[7]], [quad[4], top, quad[5]], [quad[2], top, quad[3]]);
      deckB.setColor('#9e9486');
      for (let k = 0; k < 4; k++) {
        const p0 = [quad[k * 2], quad[k * 2 + 1]], p1 = [quad[((k + 1) % 4) * 2], quad[((k + 1) % 4) * 2 + 1]];
        deckB.quad([p1[0], bot, p1[1]], [p0[0], bot, p0[1]], [p0[0], top, p0[1]], [p1[0], top, p1[1]]);
      }
      col.add(new PolyCollider(quad, bot, top, { tag: 'bridge' }));
      // Geländer
      deckB.setColor('#7d746a');
      for (const s of [1, -1]) {
        const rx = ax + nx * s, rz = az + nz * s, qx = bx + nx * s, qz = bz + nz * s;
        deckB.quad([rx, top, rz], [qx, top, qz], [qx, 1.0, qz], [rx, 1.0, rz]);
        deckB.quad([qx, top, qz], [rx, top, rz], [rx, 1.0, rz], [qx, 1.0, qz]);
      }
      // Pfeiler im Wasser
      const steps = Math.max(1, Math.floor(L / 30));
      for (let k = 1; k <= steps; k++) {
        const t = k / (steps + 1);
        const px = ax + dx * t, pz = az + dz * t;
        if (map.height(px, pz) > -5) continue;
        deckB.setColor('#a39886');
        deckB.box(px - 2.2, -10, pz - 2.2, px + 2.2, bot, pz + 2.2, { faces: 'nsew' });
      }
      // Spielpunkte auf der Brücke
      for (let t = 0.2; t < 1; t += 0.35) world.spots.bridge.push(new THREE.Vector3(ax + dx * t, top, az + dz * t));
    }
  }

  // ---------- Gebäude ----------
  const fac = b.facade, roof = b.roof;
  const roofs = [];
  for (const bd of data.buildings) {
    const [h, minh, kind, p, name] = bd;
    if (p.length < 6) continue;
    let tint = FACADES[Math.floor(r() * FACADES.length)];
    if (name) for (const [re, c] of NAMED) if (re.test(name)) tint = c;
    if (kind === 1 && !name) tint = '#c9b39a';
    const big = h > 26;
    fac.setColor(tint);
    // Wände (positive Fläche -> Kante Q->P ergibt Normale nach aussen)
    let u = 0;
    for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) {
      const ax = p[j], az = p[j + 1], bx = p[i], bz = p[i + 1];
      const L = Math.hypot(bx - ax, bz - az);
      const u0 = u / 3.4, u1 = (u + L) / 3.4;
      fac.quad([bx, minh, bz], [ax, minh, az], [ax, h, az], [bx, h, bz], [u1, minh / 3.1], [u0, minh / 3.1], [u0, h / 3.1], [u1, h / 3.1]);
      u += L;
    }
    // Dach (flach, begehbar)
    const contour = [];
    for (let i = 0; i < p.length; i += 2) contour.push(new THREE.Vector2(p[i], p[i + 1]));
    let tris;
    try { tris = THREE.ShapeUtils.triangulateShape(contour, []); } catch (e) { tris = []; }
    roof.setColor(big || kind === 2 ? '#9a9a96' : ROOFS[Math.floor(r() * ROOFS.length)]);
    for (const [a, c2, d] of tris) {
      const A = [p[a * 2], h, p[a * 2 + 1]], B = [p[c2 * 2], h, p[c2 * 2 + 1]], C = [p[d * 2], h, p[d * 2 + 1]];
      const ny = (B[2] - A[2]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[2] - A[2]);
      roof.tri(A, B, C, [A[0] / 4, A[2] / 4], [B[0] / 4, B[2] / 4], [C[0] / 4, C[2] / 4], ny < 0);
    }
    const c = col.add(new PolyCollider(p, minh, h, { tag: 'house' }));
    const ar = Math.abs(area(p));
    if (ar > 40) {
      const ip = insidePoint(p, c);
      if (ip) {
        const v = new THREE.Vector3(ip[0], h, ip[1]);
        if (h >= 32) world.spots.tower.push(v); else if (h > 5) { world.spots.roof.push(v); roofs.push([v, ar]); }
      }
    }
    // Basler Münster: zwei Türme an der Westseite
    if (name && /münster|muenster/i.test(name) && kind === 1) {
      let wi = 0; for (let i = 0; i < p.length; i += 2) if (p[i] < p[wi]) wi = i;
      const tx = p[wi] + 7, tz = p[wi + 1];
      for (const off of [-8.5, 8.5]) {
        fac.setColor('#b0604f');
        fac.box(tx - 3.5, 0, tz + off - 3.5, tx + 3.5, 52, tz + off + 3.5, { su: 3.4, sv: 3.1, faces: 'nsew' });
        roof.setColor('#8a4a3c');
        const top = [tx, 66, tz + off];
        const cs = [[tx - 3.5, tz + off - 3.5], [tx + 3.5, tz + off - 3.5], [tx + 3.5, tz + off + 3.5], [tx - 3.5, tz + off + 3.5]];
        for (let k = 0; k < 4; k++) {
          const a = cs[k], d = cs[(k + 1) % 4];
          roof.tri([d[0], 52, d[1]], [a[0], 52, a[1]], top, [0, 0], [1, 0], [0.5, 1]);
        }
        col.add(new Collider(tx - 3.5, 0, tz + off - 3.5, tx + 3.5, 52, tz + off + 3.5, { tag: 'house' }));
        world.spots.tower.push(new THREE.Vector3(tx, 52, tz + off));
      }
    }
  }

  // ---------- Spielpunkte auf Strassen ----------
  const free = (x, z) => {
    if (map.isWater(x, z) || map.cell(x, z) < 0) return false;
    const list = col.query(x, z, 1.5, []);
    for (const c of list) if (c.tag !== 'bridge' && c.containsXZ(x, z, 1.2)) return false;
    return true;
  };
  for (const [w, br, , pts, name] of data.roads) {
    if (br || w < 3) continue;
    for (let i = 0; i + 3 < pts.length; i += 2) {
      const ax = pts[i], az = pts[i + 1], bx = pts[i + 2], bz = pts[i + 3];
      const L = Math.hypot(bx - ax, bz - az);
      for (let s = 4; s < L; s += 11) {
        const x = ax + (bx - ax) * s / L, z = az + (bz - az) * s / L;
        if (!free(x, z)) continue;
        const v = new THREE.Vector3(x, 0, z);
        if (w >= 8 && /platz/i.test(name || '')) world.spots.square.push(v);
        world.spots.street.push(v);
      }
    }
  }
  // Ufer: Strassenpunkte nahe am Rhein
  for (const v of world.spots.street) {
    for (const [dx, dz] of [[18, 0], [-18, 0], [0, 18], [0, -18]]) if (map.isWater(v.x + dx, v.z + dz)) { world.spots.bank.push(v); break; }
  }
  // Lauben gibt es in Basel kaum: schmale Gassen übernehmen die Rolle
  world.spots.arcade = world.spots.street.filter((v, i) => i % 3 === 0);

  // ---------- Brunnen ----------
  const stoneMat = b.stone;
  for (const [fx, fz] of data.fountains) {
    if (!free(fx, fz)) continue;
    stoneMat.setColor('#9fb3a6');
    stoneMat.box(fx - 1.6, 0, fz - 1.6, fx + 1.6, 0.8, fz + 1.6, { faces: 'nsewt' });
    stoneMat.setColor('#7c8f84');
    stoneMat.box(fx - 0.25, 0.8, fz - 0.25, fx + 0.25, 2.4, fz + 0.25, { faces: 'nsewt' });
    col.add(new Collider(fx - 1.6, 0, fz - 1.6, fx + 1.6, 0.8, fz + 1.6, { tag: 'fountain' }));
  }

  // ---------- Trampoline: vor niedrigen Häusern, damit man auf die Dächer kommt ----------
  const CHEER = ['#ff5964', '#ffe74c', '#38618c', '#35a7ff', '#6bf178', '#ff9f1c', '#c77dff', '#ff70a6'];
  const trGeo = new THREE.CylinderGeometry(1.4, 1.4, 0.15, 24);
  const legGeo = new THREE.CylinderGeometry(1.5, 1.2, 0.5, 24, 1, true);
  const ringMat = new THREE.MeshLambertMaterial({ color: '#2b2d42', side: THREE.DoubleSide });
  const placed = [];
  const streets = world.spots.street;
  for (let i = 0; i < streets.length && placed.length < 160; i += 7) {
    const v = streets[i];
    if (placed.some((q) => q.distanceTo(v) < 45)) continue;
    // nur, wenn ein begehbares Dach in der Nähe ist
    if (!roofs.some(([rv]) => Math.hypot(rv.x - v.x, rv.z - v.z) < 22 && rv.y < 26)) continue;
    const g = new THREE.Group();
    const top = new THREE.Mesh(trGeo, new THREE.MeshLambertMaterial({ color: CHEER[placed.length % CHEER.length] }));
    top.position.y = 0.55;
    const ring = new THREE.Mesh(legGeo, ringMat);
    ring.position.y = 0.25;
    g.add(top, ring);
    g.position.set(v.x, 0, v.z);
    g.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
    scene.add(g);
    const c = col.add(new Collider(v.x - 1.4, 0, v.z - 1.4, v.x + 1.4, 0.6, v.z + 1.4, { tag: 'trampoline', data: { mesh: top } }));
    world.trampolines.push(c);
    placed.push(v);
  }

  // ---------- Bäume in Parks und am Ufer ----------
  const trees = [];
  for (let k = 0; k < 9000 && trees.length < 900; k++) {
    const x = map.x0 + r() * map.nx * CELL, z = map.z0 + r() * map.nz * CELL;
    if (!map.isGreen(x, z) || !free(x, z)) continue;
    trees.push([x, z, 0.8 + r() * 0.7]);
  }
  for (const v of world.spots.bank) if (r() < 0.25 && trees.length < 1200) trees.push([v.x + (r() - 0.5) * 3, v.z + (r() - 0.5) * 3, 0.9 + r() * 0.5]);
  const trunkGeo = new THREE.CylinderGeometry(0.25, 0.4, 3, 6); trunkGeo.translate(0, 1.5, 0);
  const crownGeo = new THREE.IcosahedronGeometry(2.6, 1); crownGeo.translate(0, 4.6, 0);
  const trunks = new THREE.InstancedMesh(trunkGeo, new THREE.MeshLambertMaterial({ color: '#7a5434' }), trees.length);
  const crowns = new THREE.InstancedMesh(crownGeo, new THREE.MeshLambertMaterial({ color: '#ffffff', flatShading: true }), trees.length);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3();
  const greens = ['#5fb544', '#77c94b', '#4fa63b', '#8fd14f', '#3e9a4a'];
  trees.forEach(([x, z, sc], i) => {
    P.set(x, -0.1, z); S.set(sc, sc, sc);
    Q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), r() * 6.28);
    M.compose(P, Q, S);
    trunks.setMatrixAt(i, M); crowns.setMatrixAt(i, M);
    crowns.setColorAt(i, tmpC.set(greens[i % greens.length]));
    col.add(new Collider(x - 0.4 * sc, -1, z - 0.4 * sc, x + 0.4 * sc, 3 * sc, z + 0.4 * sc));
  });
  trunks.castShadow = crowns.castShadow = true;
  scene.add(trunks, crowns);
}
