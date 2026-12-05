import * as THREE from 'three';

// Sammelt Dreiecke mit Normalen, UVs und Vertexfarben und baut daraus eine BufferGeometry.
export class GeoBuilder {
  constructor() {
    this.p = []; this.n = []; this.uv = []; this.c = [];
    this.color = [1, 1, 1];
  }

  setColor(c) {
    if (c instanceof THREE.Color) this.color = [c.r, c.g, c.b];
    else if (Array.isArray(c)) this.color = c;
    else { const k = new THREE.Color(c); this.color = [k.r, k.g, k.b]; }
    return this;
  }

  tri(a, b, c, ua, ub, uc, flip = false) {
    if (flip) { [b, c] = [c, b]; [ub, uc] = [uc, ub]; }
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1;
    nx /= l; ny /= l; nz /= l;
    for (const [v, u] of [[a, ua], [b, ub], [c, uc]]) {
      this.p.push(v[0], v[1], v[2]);
      this.n.push(nx, ny, nz);
      this.uv.push(u[0], u[1]);
      this.c.push(this.color[0], this.color[1], this.color[2]);
    }
  }

  quad(a, b, c, d, ua = [0, 0], ub = [1, 0], uc = [1, 1], ud = [0, 1], flip = false) {
    this.tri(a, b, c, ua, ub, uc, flip);
    this.tri(a, c, d, ua, uc, ud, flip);
  }

  // Quader mit Welt-UVs. o: { su, sv, vOff, faces, ux0, uz0, suz }
  box(x0, y0, z0, x1, y1, z1, o = {}) {
    const su = o.su || 1, sv = o.sv || su, vOff = o.vOff || 0;
    const suz = o.suz || su;
    const ux0 = o.ux0 ?? 0, uz0 = o.uz0 ?? 0;
    const faces = o.faces || 'nsewtb';
    const v0 = (y0 - vOff) / sv, v1 = (y1 - vOff) / sv;
    const ua = (x0 - ux0) / su, ub = (x1 - ux0) / su;
    const za = (z0 - uz0) / suz, zb = (z1 - uz0) / suz;
    if (faces.includes('s')) // +z
      this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [ua, v0], [ub, v0], [ub, v1], [ua, v1]);
    if (faces.includes('n')) // -z
      this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [-ub, v0], [-ua, v0], [-ua, v1], [-ub, v1]);
    if (faces.includes('e')) // +x
      this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [-zb, v0], [-za, v0], [-za, v1], [-zb, v1]);
    if (faces.includes('w')) // -x
      this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [za, v0], [zb, v0], [zb, v1], [za, v1]);
    if (faces.includes('t'))
      this.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [ua, -zb], [ub, -zb], [ub, -za], [ua, -za]);
    if (faces.includes('b'))
      this.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [ua, za], [ub, za], [ub, zb], [ua, zb]);
  }

  // Satteldach. axis 'z': First parallel zur x-Achse (Gefälle Richtung z), axis 'x': umgekehrt.
  gableRoof(x0, z0, x1, z1, eave, slope, axis = 'z', over = 0.6, tileU = 2) {
    if (axis === 'z') {
      const zc = (z0 + z1) / 2, half = (z1 - z0) / 2, ridge = eave + half * slope;
      const yE = eave - over * slope;
      const L = Math.hypot(half + over, ridge - yE) / tileU;
      const xa = x0 - over, xb = x1 + over;
      this.quad([xa, yE, z1 + over], [xb, yE, z1 + over], [xb, ridge, zc], [xa, ridge, zc],
        [xa / tileU, 0], [xb / tileU, 0], [xb / tileU, L], [xa / tileU, L]);
      this.quad([xb, yE, z0 - over], [xa, yE, z0 - over], [xa, ridge, zc], [xb, ridge, zc],
        [-xb / tileU, 0], [-xa / tileU, 0], [-xa / tileU, L], [-xb / tileU, L]);
      // Unterseite des Dachüberstands (damit von unten nicht durchsichtig)
      this.quad([xa, yE, z1 + over], [xa, eave, z1], [xb, eave, z1], [xb, yE, z1 + over], [0, 0], [0, 0.2], [1, 0.2], [1, 0]);
      this.quad([xb, yE, z0 - over], [xb, eave, z0], [xa, eave, z0], [xa, yE, z0 - over], [0, 0], [0, 0.2], [1, 0.2], [1, 0]);
      return ridge;
    }
    const xc = (x0 + x1) / 2, half = (x1 - x0) / 2, ridge = eave + half * slope;
    const yE = eave - over * slope;
    const L = Math.hypot(half + over, ridge - yE) / tileU;
    const za = z0 - over, zb = z1 + over;
    this.quad([x1 + over, yE, zb], [x1 + over, yE, za], [xc, ridge, za], [xc, ridge, zb],
      [-zb / tileU, 0], [-za / tileU, 0], [-za / tileU, L], [-zb / tileU, L]);
    this.quad([x0 - over, yE, za], [x0 - over, yE, zb], [xc, ridge, zb], [xc, ridge, za],
      [za / tileU, 0], [zb / tileU, 0], [zb / tileU, L], [za / tileU, L]);
    this.quad([x1 + over, yE, za], [x1, eave, za], [x1, eave, zb], [x1 + over, yE, zb], [0, 0], [0, 0.2], [1, 0.2], [1, 0]);
    this.quad([x0 - over, yE, zb], [x0, eave, zb], [x0, eave, za], [x0 - over, yE, za], [0, 0], [0, 0.2], [1, 0.2], [1, 0]);
    return ridge;
  }

  // Giebeldreiecke (Wandmaterial)
  gableEnds(x0, z0, x1, z1, eave, slope, axis = 'z', su = 3.4, sv = 3.1, vOff = 0) {
    if (axis === 'z') {
      const zc = (z0 + z1) / 2, ridge = eave + ((z1 - z0) / 2) * slope;
      const v = (y) => (y - vOff) / sv;
      this.tri([x1, eave, z1], [x1, eave, z0], [x1, ridge, zc], [-z1 / su, v(eave)], [-z0 / su, v(eave)], [-zc / su, v(ridge)]);
      this.tri([x0, eave, z0], [x0, eave, z1], [x0, ridge, zc], [z0 / su, v(eave)], [z1 / su, v(eave)], [zc / su, v(ridge)]);
    } else {
      const xc = (x0 + x1) / 2, ridge = eave + ((x1 - x0) / 2) * slope;
      const v = (y) => (y - vOff) / sv;
      this.tri([x0, eave, z1], [x1, eave, z1], [xc, ridge, z1], [x0 / su, v(eave)], [x1 / su, v(eave)], [xc / su, v(ridge)]);
      this.tri([x1, eave, z0], [x0, eave, z0], [xc, ridge, z0], [-x1 / su, v(eave)], [-x0 / su, v(eave)], [-xc / su, v(ridge)]);
    }
  }

  // Bogenfüllung zwischen zwei Pfeilern (Laubenbogen). Ebene bei fixem z (axis 'x') oder fixem x (axis 'z').
  archFill(a0, a1, fixed, yBase, yTop, rise, thick, dir, axis = 'x', segs = 10) {
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      pts.push([a0 + (a1 - a0) * t, yBase + rise * Math.sin(Math.PI * t)]);
    }
    const P = (a, y, off) => (axis === 'x' ? [a, y, fixed + off] : [fixed + off, y, a]);
    const flip = axis === 'z';
    for (let i = 0; i < segs; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      // Vorderseite (zeigt nach -dir) und Rückseite
      this.quad(P(ax, ay, 0), P(bx, by, 0), P(bx, yTop, 0), P(ax, yTop, 0), [0, 0], [1, 0], [1, 1], [0, 1], dir > 0 ? !flip : flip);
      this.quad(P(ax, ay, dir * thick), P(bx, by, dir * thick), P(bx, yTop, dir * thick), P(ax, yTop, dir * thick), [0, 0], [1, 0], [1, 1], [0, 1], dir > 0 ? flip : !flip);
      // Leibung (Unterseite des Bogens)
      this.quad(P(ax, ay, 0), P(ax, ay, dir * thick), P(bx, by, dir * thick), P(bx, by, 0), [0, 0], [0, 1], [1, 1], [1, 0], dir > 0 ? flip : !flip);
    }
  }

  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.computeBoundingSphere();
    return g;
  }
}
