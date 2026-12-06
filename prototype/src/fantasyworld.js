// Baut die zufällige Fantasy-Welt aus generateWorld()-Daten: Hügelgelände, Erdwege, Fachwerkdörfer,
// Steintürme, Ruinen, Festung, Brücken, Wälder, Felsen und Sprungpilze (Trampoline).
import * as THREE from 'three';
import { PolyCollider, Collider } from './collision.js';
import { GeoBuilder } from './geobuilder.js';
import { CELL, rng, area, insidePoint } from './basel.js';
import { toonMat } from './toon.js';
import * as TX from './textures.js';
import { buildSelenit } from './selenit.js';

const ROOFS = ['#c8553d', '#3f72b5', '#5d8a3a', '#8b5a3c', '#b8433a', '#d08a2e', '#6b4f9e'];

export function buildFantasy(world, data, map) {
  const scene = world.scene, col = world.collision, r = rng(data.seed ^ 0x5bd1e995);
  const H = (x, z) => map.height(x, z);
  const tmpC = new THREE.Color();
  const tex = { timber: TX.timberTexture(), stone: TX.stoneTexture(), shingle: TX.shingleTexture(), dirt: TX.dirtTexture(), grass: world.tex.grass, cobble: world.tex.cobble };

  // ---------- Gelände ----------
  {
    const W = map.nx * CELL + 900, D = map.nz * CELL + 900;
    const cx = map.x0 + map.nx * CELL / 2, cz = map.z0 + map.nz * CELL / 2;
    const geo = new THREE.PlaneGeometry(W, D, Math.round(W / 4), Math.round(D / 4));
    geo.rotateX(-Math.PI / 2);
    geo.translate(cx, 0, cz);
    const pos = geo.attributes.position, uv = geo.attributes.uv;
    const cols = [];
    const meadow = new THREE.Color('#7fc24f'), meadow2 = new THREE.Color('#a9d45a'), forest = new THREE.Color('#4f9a3e'),
      village = new THREE.Color('#c9b98c'), rock = new THREE.Color('#a49c8c'), sand = new THREE.Color('#e0d19a'), bed = new THREE.Color('#6d8f86'), high = new THREE.Color('#c6d66a');
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const h = H(x, z);
      pos.setY(i, h);
      uv.setXY(i, x / 7, z / 7);
      const slope = Math.hypot(H(x + 2, z) - H(x - 2, z), H(x, z + 2) - H(x, z - 2)) / 4;
      const n = 0.5 + 0.5 * Math.sin(x * 0.045 + Math.sin(z * 0.03) * 2) * Math.cos(z * 0.05);
      if (h < -0.4) tmpC.copy(sand).lerp(bed, Math.min(1, -h / 7));
      else if (map.isVillage(x, z)) tmpC.copy(village).lerp(meadow, 0.25);
      else if (map.isGreen(x, z)) tmpC.copy(forest);
      else tmpC.copy(meadow).lerp(meadow2, n * 0.7);
      if (h > 14) tmpC.lerp(high, Math.min(1, (h - 14) / 20) * 0.5);
      if (slope > 0.55) tmpC.lerp(rock, Math.min(1, (slope - 0.55) * 2.5));
      cols.push(tmpC.r, tmpC.g, tmpC.b);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    geo.computeVertexNormals();
    const ground = new THREE.Mesh(geo, toonMat({ vertexColors: true, map: tex.grass }));
    ground.receiveShadow = true;
    scene.add(ground);
    world.groundSize = [W, D, cx, cz];
  }

  // ---------- Wege (folgen dem Gelände) ----------
  const ribbon = (pts, w, lift, uvScale, out) => {
    for (let i = 0; i + 3 < pts.length; i += 2) {
      const ax = pts[i], az = pts[i + 1], bx = pts[i + 2], bz = pts[i + 3];
      const dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz) || 1;
      const nx = (-dz / L) * w / 2, nz = (dx / L) * w / 2;
      const ex = (dx / L) * w * 0.25, ez = (dz / L) * w * 0.25;
      const n = Math.max(1, Math.ceil(L / 3));
      for (let k = 0; k < n; k++) {
        const t0 = k / n, t1 = (k + 1) / n;
        const x0 = ax + dx * t0 - (k === 0 ? ex : 0), z0 = az + dz * t0 - (k === 0 ? ez : 0);
        const x1 = ax + dx * t1 + (k === n - 1 ? ex : 0), z1 = az + dz * t1 + (k === n - 1 ? ez : 0);
        const q = [[x0 + nx, z0 + nz], [x0 - nx, z0 - nz], [x1 - nx, z1 - nz], [x1 + nx, z1 + nz]];
        const base = out.P.length / 3;
        for (const [x, z] of q) { out.P.push(x, H(x, z) + lift, z); out.U.push(x / uvScale, z / uvScale); }
        out.I.push(base, base + 2, base + 1, base, base + 3, base + 2);
      }
    }
  };
  const mesh = (o, mat) => {
    if (!o.P.length) return;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(o.P, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(o.U, 2));
    g.setIndex(o.I);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat);
    m.receiveShadow = true;
    scene.add(m);
  };
  const paths = { P: [], U: [], I: [] }, plazas = { P: [], U: [], I: [] };
  const bridges = [];
  for (const rd of data.roads) {
    const [w, br, , pts, name] = rd;
    if (br) { bridges.push(rd); continue; }
    if (/platz|hof/i.test(name || '')) ribbon(pts, w, 0.08, 5, plazas);
    else ribbon(pts, w, 0.07, 6, paths);
  }
  const po = { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 };
  mesh(paths, toonMat({ map: tex.dirt, color: '#c9a46e', ...po }));
  mesh(plazas, toonMat({ map: tex.cobble, color: '#e4dccb', ...po }));

  // ---------- Geometrie-Sammler ----------
  const B = { timber: new GeoBuilder(), stone: new GeoBuilder(), roof: new GeoBuilder(), wood: new GeoBuilder() };
  const mats = {
    timber: toonMat({ map: tex.timber, vertexColors: true }),
    stone: toonMat({ map: tex.stone, vertexColors: true }),
    roof: toonMat({ map: tex.shingle, vertexColors: true, side: THREE.DoubleSide }),
    wood: toonMat({ map: world.tex.wood, vertexColors: true }),
  };
  const walls = (b, p, y0, y1, su, sv) => {
    let u = 0;
    for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) {
      const ax = p[j], az = p[j + 1], bx = p[i], bz = p[i + 1];
      const L = Math.hypot(bx - ax, bz - az);
      b.quad([bx, y0, bz], [ax, y0, az], [ax, y1, az], [bx, y1, bz], [(u + L) / su, y0 / sv], [u / su, y0 / sv], [u / su, y1 / sv], [(u + L) / su, y1 / sv]);
      u += L;
    }
  };
  const flatTop = (b, p, y, s = 4) => {
    const contour = []; for (let i = 0; i < p.length; i += 2) contour.push(new THREE.Vector2(p[i], p[i + 1]));
    let tris; try { tris = THREE.ShapeUtils.triangulateShape(contour, []); } catch (e) { tris = []; }
    for (const [a, c, d] of tris) {
      const A = [p[a * 2], y, p[a * 2 + 1]], Bv = [p[c * 2], y, p[c * 2 + 1]], C = [p[d * 2], y, p[d * 2 + 1]];
      const ny = (Bv[2] - A[2]) * (C[0] - A[0]) - (Bv[0] - A[0]) * (C[2] - A[2]);
      b.tri(A, Bv, C, [A[0] / s, A[2] / s], [Bv[0] / s, Bv[2] / s], [C[0] / s, C[2] / s], ny < 0);
    }
  };
  // Zinnen entlang des Umrisses
  const crenels = (p, y) => {
    for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) {
      const ax = p[j], az = p[j + 1], bx = p[i], bz = p[i + 1];
      const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.floor(L / 2.2));
      for (let k = 0; k < n; k += 2) {
        const t0 = k / n, t1 = Math.min(1, (k + 1) / n);
        const x0 = ax + (bx - ax) * t0, z0 = az + (bz - az) * t0, x1 = ax + (bx - ax) * t1, z1 = az + (bz - az) * t1;
        B.stone.box(Math.min(x0, x1) - 0.35, y, Math.min(z0, z1) - 0.35, Math.max(x0, x1) + 0.35, y + 1.1, Math.max(z0, z1) + 0.35, { su: 3, faces: 'nsewt' });
      }
    }
  };
  const groundRange = (p) => { let lo = Infinity, hi = -Infinity; for (let i = 0; i < p.length; i += 2) { const h = H(p[i], p[i + 1]); lo = Math.min(lo, h); hi = Math.max(hi, h); } return [lo, hi]; };
  const roofs = [];

  // ---------- Gebäude ----------
  for (const bd of data.buildings) {
    const [h, minh, kind, p] = bd;
    if (kind === 5) {
      // Fachwerkhaus mit Satteldach
      const [lo, hi] = groundRange(p);
      const y0 = lo - 0.6, top = hi + h;
      B.timber.setColor(['#ffffff', '#fff6e8', '#f3f7ff', '#fff0f0'][Math.floor(r() * 4)]);
      walls(B.timber, p, y0, top, 3, 3);
      // Sockel aus Stein
      B.stone.setColor('#cfc8b8');
      walls(B.stone, p, y0, hi + 0.7, 3, 3);
      // Dachfirst entlang der langen Seite
      const P = [[p[0], p[1]], [p[2], p[3]], [p[4], p[5]], [p[6], p[7]]];
      const l01 = Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]), l12 = Math.hypot(P[2][0] - P[1][0], P[2][1] - P[1][1]);
      const [a, b2, c, d] = l01 >= l12 ? [0, 1, 2, 3] : [1, 2, 3, 0];
      const short = Math.min(l01, l12), rh = short * 0.6;
      const ov = 0.6;
      const grow = (q, cx, cz) => { const dx = q[0] - cx, dz = q[1] - cz, l = Math.hypot(dx, dz) || 1; return [q[0] + dx / l * ov, q[1] + dz / l * ov]; };
      const cx = (P[0][0] + P[2][0]) / 2, cz = (P[0][1] + P[2][1]) / 2;
      const Q = P.map((q) => grow(q, cx, cz));
      const m1 = [(Q[a][0] + Q[d][0]) / 2, (Q[a][1] + Q[d][1]) / 2], m2 = [(Q[b2][0] + Q[c][0]) / 2, (Q[b2][1] + Q[c][1]) / 2];
      const ty = top + rh;
      B.roof.setColor(ROOFS[Math.floor(r() * ROOFS.length)]);
      const L = Math.max(l01, l12);
      B.roof.quad([Q[a][0], top, Q[a][1]], [Q[b2][0], top, Q[b2][1]], [m2[0], ty, m2[1]], [m1[0], ty, m1[1]], [0, 0], [L / 3, 0], [L / 3, short / 3], [0, short / 3]);
      B.roof.quad([Q[c][0], top, Q[c][1]], [Q[d][0], top, Q[d][1]], [m1[0], ty, m1[1]], [m2[0], ty, m2[1]], [0, 0], [L / 3, 0], [L / 3, short / 3], [0, short / 3]);
      // Giebel
      B.timber.setColor('#fff6e8');
      const g1 = [(P[a][0] + P[d][0]) / 2, (P[a][1] + P[d][1]) / 2], g2 = [(P[b2][0] + P[c][0]) / 2, (P[b2][1] + P[c][1]) / 2];
      B.timber.tri([P[d][0], top, P[d][1]], [P[a][0], top, P[a][1]], [g1[0], ty - 0.3, g1[1]], [0, 0], [short / 3, 0], [short / 6, rh / 3]);
      B.timber.tri([P[b2][0], top, P[b2][1]], [P[c][0], top, P[c][1]], [g2[0], ty - 0.3, g2[1]], [0, 0], [short / 3, 0], [short / 6, rh / 3]);
      // Kamin
      if (r() < 0.5) { const t = 0.3 + r() * 0.4, kx = m1[0] + (m2[0] - m1[0]) * t, kz = m1[1] + (m2[1] - m1[1]) * t; B.stone.setColor('#b9b1a2'); B.stone.box(kx - 0.45, top + rh * 0.4, kz - 0.45, kx + 0.45, ty + 1.2, kz + 0.45, { su: 3, faces: 'nsewt' }); }
      const walk = top + rh * 0.5;
      const c2 = col.add(new PolyCollider(p, y0, walk, { tag: 'house' }));
      const ip = insidePoint(p, c2);
      if (ip) { const v = new THREE.Vector3(ip[0], walk, ip[1]); world.spots.roof.push(v); roofs.push(v); }
    } else {
      // Stein: Turm (1 = relativ zum Boden, 7 = absolut), Mauer/Ruine (6 = absolut)
      let y0 = minh, top = h;
      if (kind === 1) { const [lo, hi] = groundRange(p); y0 = lo - 0.6; top = hi + h; }
      const tower = kind === 1 || kind === 7;
      B.stone.setColor(tower ? '#e8e2d4' : ['#d9d3c4', '#cfd6c0', '#e0d8c8'][Math.floor(r() * 3)]);
      walls(B.stone, p, y0, top, 3, 3);
      B.stone.setColor('#c9c2b2');
      flatTop(B.stone, p, top, 3);
      const len = Math.max(Math.hypot(p[2] - p[0], p[3] - p[1]), Math.hypot(p[4] - p[2], p[5] - p[3]));
      const castleWall = kind === 6 && top - y0 > 9;
      if (tower || castleWall) { B.stone.setColor('#ddd6c6'); crenels(p, top); }
      const c2 = col.add(new PolyCollider(p, y0, top, { tag: 'house' }));
      if (tower) {
        world.spots.tower.push(new THREE.Vector3((p[0] + p[4]) / 2, top, (p[1] + p[5]) / 2));
        // Wimpel
        const fx = (p[0] + p[4]) / 2, fz = (p[1] + p[5]) / 2;
        B.wood.setColor('#5a4030'); B.wood.box(fx - 0.08, top, fz - 0.08, fx + 0.08, top + 5, fz + 0.08, { faces: 'nsew' });
        B.roof.setColor(ROOFS[Math.floor(r() * ROOFS.length)]);
        B.roof.tri([fx, top + 5, fz], [fx, top + 3.8, fz], [fx + 2.4, top + 4.4, fz], [0, 0], [0, 1], [1, 0.5]);
      } else if (castleWall && len > 8) {
        const ip = insidePoint(p, c2);
        if (ip) world.spots.roof.push(new THREE.Vector3(ip[0], top, ip[1]));
      }
    }
  }

  // ---------- Brücken (Stein, mit Brüstung) ----------
  for (const [w0, , , pts] of bridges) {
    const w = Math.max(w0, 6);
    const ax = pts[0], az = pts[1], bx = pts[2], bz = pts[3];
    const dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz) || 1;
    const nx = (-dz / L) * w / 2, nz = (dx / L) * w / 2, ex = (dx / L) * 3, ez = (dz / L) * 3;
    const top = Math.max(H(ax, az), H(bx, bz), 0) + 0.15, bot = top - 1.4;
    const q = [ax - ex + nx, az - ez + nz, ax - ex - nx, az - ez - nz, bx + ex - nx, bz + ez - nz, bx + ex + nx, bz + ez + nz];
    const quad = area(q) < 0 ? [q[6], q[7], q[4], q[5], q[2], q[3], q[0], q[1]] : q;
    B.stone.setColor('#d8d0bf');
    flatTop(B.stone, quad, top, 3);
    walls(B.stone, quad, bot, top, 3, 3);
    col.add(new PolyCollider(quad, bot, top, { tag: 'bridge' }));
    for (const s of [1, -1]) {
      const rx = ax - ex + nx * s, rz = az - ez + nz * s, qx = bx + ex + nx * s, qz = bz + ez + nz * s;
      const ix = -nx * s / (w / 2) * 0.5, iz = -nz * s / (w / 2) * 0.5;
      const rail = area([rx, rz, qx, qz, qx + ix, qz + iz, rx + ix, rz + iz]) < 0 ? [rx + ix, rz + iz, qx + ix, qz + iz, qx, qz, rx, rz] : [rx, rz, qx, qz, qx + ix, qz + iz, rx + ix, rz + iz];
      B.stone.setColor('#cbc3b2');
      walls(B.stone, rail, top, top + 1.1, 3, 3);
      flatTop(B.stone, rail, top + 1.1, 3);
      col.add(new PolyCollider(rail, top, top + 1.1, { tag: 'house' }));
    }
    // Bogenpfeiler
    for (const t of [0.33, 0.66]) {
      const px = ax + dx * t, pz = az + dz * t;
      B.stone.setColor('#bdb5a4');
      B.stone.box(px - 2, -10, pz - 2, px + 2, bot, pz + 2, { su: 3, faces: 'nsew' });
    }
    for (let t = 0.2; t < 1; t += 0.3) world.spots.bridge.push(new THREE.Vector3(ax + dx * t, top, az + dz * t));
  }

  // ---------- Zweite Welt: Selenitturm ----------
  if (data.selenit) world.selenit = buildSelenit(world, data.selenit);
  const nearSel = (x, z) => data.selenit && Math.hypot(x - data.selenit.x, z - data.selenit.z) < 40;

  // ---------- Spielpunkte auf Wegen ----------
  const free = (x, z) => {
    if (map.isWater(x, z)) return false;
    const list = col.query(x, z, 1.5, []);
    for (const c of list) if (c.tag !== 'bridge' && c.containsXZ(x, z, 1.2)) return false;
    return true;
  };
  for (const [w, br, , pts, name] of data.roads) {
    if (br || w < 3) continue;
    for (let i = 0; i + 3 < pts.length; i += 2) {
      const ax = pts[i], az = pts[i + 1], bx = pts[i + 2], bz = pts[i + 3];
      const L = Math.hypot(bx - ax, bz - az);
      for (let s = 2; s < L; s += 11) {
        const x = ax + (bx - ax) * s / L, z = az + (bz - az) * s / L;
        if (!free(x, z)) continue;
        const v = new THREE.Vector3(x, H(x, z), z);
        if (/platz|hof/i.test(name || '')) world.spots.square.push(v);
        world.spots.street.push(v);
      }
    }
  }
  for (const v of world.spots.street) for (const [dx, dz] of [[18, 0], [-18, 0], [0, 18], [0, -18]]) if (map.isWater(v.x + dx, v.z + dz)) { world.spots.bank.push(v); break; }
  world.spots.arcade = world.spots.street.filter((v, i) => i % 3 === 0);

  // ---------- Brunnen ----------
  for (const [fx, fz] of data.fountains) {
    const g = H(fx, fz);
    B.stone.setColor('#d6cfbf');
    B.stone.box(fx - 1.8, g - 0.3, fz - 1.8, fx + 1.8, g + 0.8, fz + 1.8, { su: 3, faces: 'nsewt' });
    B.stone.box(fx - 0.3, g + 0.8, fz - 0.3, fx + 0.3, g + 2.6, fz + 0.3, { su: 3, faces: 'nsewt' });
    col.add(new Collider(fx - 1.8, g - 0.3, fz - 1.8, fx + 1.8, g + 0.8, fz + 1.8, { tag: 'fountain' }));
    const wtr = new THREE.Mesh(new THREE.CircleGeometry(1.5, 20), toonMat({ color: '#6fd3ea' }));
    wtr.rotation.x = -Math.PI / 2; wtr.position.set(fx, g + 0.82, fz);
    scene.add(wtr);
  }

  for (const k of Object.keys(B)) {
    const m = new THREE.Mesh(B[k].build(), mats[k]);
    m.castShadow = m.receiveShadow = true;
    scene.add(m);
  }

  // ---------- Sprungpilze (Trampoline) ----------
  const capGeo = new THREE.SphereGeometry(1.7, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2); capGeo.scale(1, 0.55, 1);
  const stemGeo = new THREE.CylinderGeometry(0.55, 0.75, 0.9, 12); stemGeo.translate(0, -0.1, 0);
  const dotGeo = new THREE.SphereGeometry(0.22, 8, 6);
  const stemMat = toonMat({ color: '#f4ecd8' }), dotMat = toonMat({ color: '#ffffff' });
  const CAPS = ['#e8443a', '#ff8a3d', '#c04cd8', '#3f8fe8', '#ffcf3a'];
  const mush = (x, z) => {
    const g0 = H(x, z);
    const grp = new THREE.Group();
    const cap = new THREE.Mesh(capGeo, toonMat({ color: CAPS[world.trampolines.length % CAPS.length] }));
    cap.position.y = 0.55;
    for (let k = 0; k < 6; k++) { const a = k * 1.05 + r(), d = 0.6 + r() * 0.7; const dm = new THREE.Mesh(dotGeo, dotMat); dm.position.set(Math.cos(a) * d, 0.9 * Math.sqrt(Math.max(0, 1 - (d / 1.7) ** 2)) - 0.1, Math.sin(a) * d); dm.scale.y = 0.4; cap.add(dm); }
    const stem = new THREE.Mesh(stemGeo, stemMat);
    grp.add(stem, cap);
    grp.position.set(x, g0, z);
    grp.traverse((o) => { o.castShadow = true; });
    scene.add(grp);
    const c = col.add(new Collider(x - 1.5, g0, z - 1.5, x + 1.5, g0 + 0.6, z + 1.5, { tag: 'trampoline', data: { mesh: cap } }));
    world.trampolines.push(c);
  };
  const used = [];
  const okSpot = (v) => used.every((q) => q.distanceTo(v) > 35);
  for (const v of world.spots.street) {
    if (world.trampolines.length >= 70) break;
    if (!okSpot(v)) continue;
    const nearRoof = roofs.some((rv) => Math.hypot(rv.x - v.x, rv.z - v.z) < 18) || world.spots.tower.some((t) => Math.hypot(t.x - v.x, t.z - v.z) < 16);
    if (!nearRoof) continue;
    // neben den Weg setzen
    const a = r() * 6.28, x = v.x + Math.cos(a) * 3.5, z = v.z + Math.sin(a) * 3.5;
    if (!free(x, z)) continue;
    mush(x, z); used.push(v);
  }
  for (let k = 0; k < 400 && world.trampolines.length < 110; k++) {
    const x = (r() - 0.5) * 760, z = (r() - 0.5) * 520;
    const v = new THREE.Vector3(x, H(x, z), z);
    if (!okSpot(v) || !free(x, z) || map.isVillage(x, z)) continue;
    mush(x, z); used.push(v);
  }

  // ---------- Bäume, Tannen, Felsen ----------
  const trees = [], pines = [], rocks = [];
  // Wegmaske (2-m-Raster) für Bäume und Gras
  const roadMask = new Uint8Array(map.nx * map.nz);
  for (const [w, , , pts] of data.roads) {
    const rad = w / 2 + 1.5;
    for (let i = 0; i + 3 < pts.length; i += 2) {
      const ax = pts[i], az = pts[i + 1], bx = pts[i + 2], bz = pts[i + 3];
      const L = Math.hypot(bx - ax, bz - az), n = Math.ceil(L / 1.5);
      for (let k = 0; k <= n; k++) {
        const x = ax + (bx - ax) * k / n, z = az + (bz - az) * k / n;
        for (let dz = -rad; dz <= rad; dz += CELL) for (let dx = -rad; dx <= rad; dx += CELL) { const c = map.cell(x + dx, z + dz); if (c >= 0) roadMask[c] = 1; }
      }
    }
  }
  const nearRoad = (x, z) => { const c = map.cell(x, z); return c >= 0 && roadMask[c] === 1; };
  for (let k = 0; k < 30000 && trees.length + pines.length < 2600; k++) {
    const x = map.x0 + r() * map.nx * CELL, z = map.z0 + r() * map.nz * CELL;
    const inForest = map.isGreen(x, z);
    if (!inForest && r() > 0.05) continue;
    if (map.isVillage(x, z) || H(x, z) < -0.3 || !free(x, z) || nearRoad(x, z) || nearSel(x, z)) continue;
    const s = 0.8 + r() * 0.8;
    (H(x, z) > 10 || r() < 0.35 ? pines : trees).push([x, z, s]);
  }
  for (let k = 0; k < 4000 && rocks.length < 260; k++) {
    const x = (r() - 0.5) * 800, z = (r() - 0.5) * 560;
    if (map.isVillage(x, z) || H(x, z) < -0.3 || !free(x, z) || nearRoad(x, z) || nearSel(x, z)) continue;
    rocks.push([x, z, 0.6 + r() * 2.2]);
  }
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
  const inst = (geo, mat, list, place, colorFn) => {
    const im = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach((it, i) => { place(it); M.compose(P, Q, S); im.setMatrixAt(i, M); if (colorFn) im.setColorAt(i, tmpC.set(colorFn(i))); });
    im.castShadow = true; im.receiveShadow = true;
    scene.add(im);
  };
  // Laubbaum: Stamm + drei weiche Kronenballen
  const trunkGeo = new THREE.CylinderGeometry(0.28, 0.45, 3.4, 7); trunkGeo.translate(0, 1.7, 0);
  const crown = new THREE.IcosahedronGeometry(2.4, 1); const c1 = crown.clone(); c1.translate(0, 4.6, 0);
  const c2 = crown.clone(); c2.scale(0.75, 0.75, 0.75); c2.translate(1.5, 3.9, 0.6);
  const c3 = crown.clone(); c3.scale(0.7, 0.7, 0.7); c3.translate(-1.3, 4.1, -0.8);
  const crownGeo = mergeGeos([c1, c2, c3]);
  const leaf = ['#5fb444', '#73c74b', '#4ea83c', '#8ccf4f', '#69b84a'];
  const placeT = ([x, z, s]) => { P.set(x, H(x, z) - 0.2, z); S.set(s, s, s); Q.setFromAxisAngle(Y, r() * 6.28); };
  inst(trunkGeo, toonMat({ color: '#7a5434' }), trees, placeT);
  inst(crownGeo, toonMat({ color: '#ffffff' }), trees, placeT, (i) => leaf[i % leaf.length]);
  // Tanne
  const pTrunk = new THREE.CylinderGeometry(0.22, 0.35, 2, 6); pTrunk.translate(0, 1, 0);
  const pc1 = new THREE.ConeGeometry(2.4, 3.6, 8); pc1.translate(0, 3.2, 0);
  const pc2 = new THREE.ConeGeometry(1.9, 3.0, 8); pc2.translate(0, 5.0, 0);
  const pc3 = new THREE.ConeGeometry(1.3, 2.6, 8); pc3.translate(0, 6.6, 0);
  const pineGeo = mergeGeos([pc1, pc2, pc3]);
  const placeP = ([x, z, s]) => { P.set(x, H(x, z) - 0.2, z); S.set(s, s * (1 + r() * 0.3), s); Q.setFromAxisAngle(Y, r() * 6.28); };
  inst(pTrunk, toonMat({ color: '#6a4a30' }), pines, placeP);
  inst(pineGeo, toonMat({ color: '#ffffff' }), pines, placeP, (i) => ['#2f7d4a', '#3a8a50', '#2a6f45'][i % 3]);
  for (const [x, z, s] of [...trees, ...pines]) col.add(new Collider(x - 0.4 * s, H(x, z) - 1, z - 0.4 * s, x + 0.4 * s, H(x, z) + 3 * s, z + 0.4 * s));
  // Felsen
  const rockGeo = new THREE.DodecahedronGeometry(1, 0);
  inst(rockGeo, toonMat({ color: '#ffffff' }), rocks, ([x, z, s]) => { P.set(x, H(x, z) - s * 0.25, z); S.set(s * (1 + r() * 0.5), s * (0.6 + r() * 0.4), s); Q.setFromEuler(new THREE.Euler(r(), r() * 6, r())); }, (i) => ['#b9b4a8', '#a8a397', '#c4c0b4'][i % 3]);
  for (const [x, z, s] of rocks) if (s > 1.2) col.add(new Collider(x - s * 0.8, H(x, z) - 1, z - s * 0.8, x + s * 0.8, H(x, z) + s * 0.55, z + s * 0.8, { tag: 'rock' }));

  world.grassField = makeGrass(scene, map, (x, z) => !nearRoad(x, z));
}

function mergeGeos(list) {
  const P = [], N = [], I = [];
  for (const g0 of list) {
    const g = g0.index ? g0.toNonIndexed() : g0;
    const o = P.length / 3;
    P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array);
    for (let i = 0; i < g.attributes.position.count; i++) I.push(o + i);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setIndex(I);
  return g;
}

// Grashalme rund um den Spieler (wandern mit, damit es überall dicht aussieht)
function makeGrass(scene, map, okFn) {
  const N = 7000, R = 34, SIZE = R * 2;
  const blade = new THREE.ConeGeometry(0.09, 0.75, 3); blade.translate(0, 0.37, 0);
  const mat = toonMat({ color: '#ffffff' });
  const im = new THREE.InstancedMesh(blade, mat, N);
  im.frustumCulled = false;
  const r = rng(99);
  const base = [];
  const col = new THREE.Color();
  for (let i = 0; i < N; i++) {
    base.push([r() * SIZE, r() * SIZE, 0.35 + r() * 0.5, r() * 6.28, (r() - 0.5) * 0.5]);
    im.setColorAt(i, col.set(['#8fd45a', '#a6dc62', '#76c24c', '#b9e070'][i % 4]));
  }
  scene.add(im);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), E = new THREE.Euler();
  let lx = Infinity, lz = Infinity;
  return {
    update(focus, time) {
      if (Math.hypot(focus.x - lx, focus.z - lz) < 1.5 && Math.floor(time * 4) === this._t) return;
      this._t = Math.floor(time * 4);
      lx = focus.x; lz = focus.z;
      for (let i = 0; i < N; i++) {
        const [bx, bz, s, rot, tilt] = base[i];
        const x = focus.x + ((((bx - focus.x) % SIZE) + SIZE * 1.5) % SIZE) - SIZE / 2;
        const z = focus.z + ((((bz - focus.z) % SIZE) + SIZE * 1.5) % SIZE) - SIZE / 2;
        const h = map.height(x, z);
        let sc = s;
        if (h < -0.3 || map.isVillage(x, z) || !okFn(x, z)) sc = 0.001;
        const sway = Math.sin(time * 1.8 + x * 0.3 + z * 0.2) * 0.12;
        E.set(tilt + sway, rot, sway * 0.6);
        Q.setFromEuler(E);
        P.set(x, h - 0.05, z); S.set(sc, sc, sc);
        M.compose(P, Q, S);
        im.setMatrixAt(i, M);
      }
      im.instanceMatrix.needsUpdate = true;
    },
  };
}
