// Einfache, schnelle Kollision: achsenparallele Quader (optional mit Satteldach-Oberseite)
// in einem Raster-Hash + analytisches Gelände.

const CELL = 16;

export class Collider {
  constructor(minX, minY, minZ, maxX, maxY, maxZ, opts = {}) {
    this.minX = minX; this.minY = minY; this.minZ = minZ;
    this.maxX = maxX; this.maxY = maxY; this.maxZ = maxZ;
    // roof: { axis: 'x'|'z', center, half, eave, slope } -> Oberseite ist ein Satteldach
    this.roof = opts.roof || null;
    this.tag = opts.tag || null;
    this.data = opts.data || null;
  }

  topAt(x, z) {
    if (!this.roof) return this.maxY;
    const r = this.roof;
    const d = r.axis === 'z' ? Math.abs(z - r.center) : Math.abs(x - r.center);
    return Math.min(this.maxY, r.eave + Math.max(0, r.half - d) * r.slope);
  }

  containsXZ(x, z, m = 0) {
    return x >= this.minX - m && x <= this.maxX + m && z >= this.minZ - m && z <= this.maxZ + m;
  }
}

// Beliebiger Grundriss (z. B. echte Basler Häuser): flaches Dach auf Höhe maxY.
// pts = [x0, z0, x1, z1, ...]
export class PolyCollider extends Collider {
  constructor(pts, minY, maxY, opts = {}) {
    let x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
    for (let i = 0; i < pts.length; i += 2) {
      x0 = Math.min(x0, pts[i]); x1 = Math.max(x1, pts[i]);
      z0 = Math.min(z0, pts[i + 1]); z1 = Math.max(z1, pts[i + 1]);
    }
    super(x0, minY, z0, x1, maxY, z1, opts);
    this.poly = pts;
  }

  containsXZ(x, z, m = 0) {
    if (x < this.minX - m || x > this.maxX + m || z < this.minZ - m || z > this.maxZ + m) return false;
    const p = this.poly, n = p.length;
    let inside = false;
    for (let i = 0, j = n - 2; i < n; j = i, i += 2) {
      const xi = p[i], zi = p[i + 1], xj = p[j], zj = p[j + 1];
      if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
    }
    return inside;
  }

  // Nächster Punkt auf dem Rand -> [x, z]
  closest(x, z) {
    const p = this.poly, n = p.length;
    let bx = p[0], bz = p[1], bd = Infinity;
    for (let i = 0, j = n - 2; i < n; j = i, i += 2) {
      const ax = p[j], az = p[j + 1], cx = p[i], cz = p[i + 1];
      const dx = cx - ax, dz = cz - az;
      const L = dx * dx + dz * dz || 1e-9;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L));
      const qx = ax + dx * t, qz = az + dz * t;
      const d = (x - qx) * (x - qx) + (z - qz) * (z - qz);
      if (d < bd) { bd = d; bx = qx; bz = qz; }
    }
    return [bx, bz];
  }
}

export class Collision {
  constructor(terrainFn) {
    this.terrain = terrainFn;
    this.colliders = [];
    this.grid = new Map();
    this._stamp = 0;
  }

  add(c) {
    this.colliders.push(c);
    c._stamp = 0;
    const x0 = Math.floor(c.minX / CELL), x1 = Math.floor(c.maxX / CELL);
    const z0 = Math.floor(c.minZ / CELL), z1 = Math.floor(c.maxZ / CELL);
    for (let i = x0; i <= x1; i++) {
      for (let j = z0; j <= z1; j++) {
        const k = i * 100003 + j;
        let a = this.grid.get(k);
        if (!a) { a = []; this.grid.set(k, a); }
        a.push(c);
      }
    }
    return c;
  }

  remove(c) {
    const i = this.colliders.indexOf(c);
    if (i >= 0) this.colliders.splice(i, 1);
    for (const a of this.grid.values()) {
      const j = a.indexOf(c);
      if (j >= 0) a.splice(j, 1);
    }
  }

  query(x, z, r, out = []) {
    out.length = 0;
    const stamp = ++this._stamp;
    const x0 = Math.floor((x - r) / CELL), x1 = Math.floor((x + r) / CELL);
    const z0 = Math.floor((z - r) / CELL), z1 = Math.floor((z + r) / CELL);
    for (let i = x0; i <= x1; i++) {
      for (let j = z0; j <= z1; j++) {
        const a = this.grid.get(i * 100003 + j);
        if (!a) continue;
        for (const c of a) {
          if (c._stamp === stamp) continue;
          c._stamp = stamp;
          out.push(c);
        }
      }
    }
    return out;
  }

  // Höchster begehbarer Boden unter (x,z), der nicht mehr als stepUp über y liegt.
  groundAt(x, z, y, stepUp = 0.5) {
    let h = this.terrain(x, z);
    let hit = null;
    const list = this.query(x, z, 0, this._q1 || (this._q1 = []));
    for (const c of list) {
      if (!c.containsXZ(x, z)) continue;
      const top = c.topAt(x, z);
      if (top <= y + stepUp && top > h) { h = top; hit = c; }
    }
    return { h, collider: hit };
  }

  // Zylinder (Füsse bei pos.y) aus Quadern herausschieben. Gibt true bei Kopfstoss zurück.
  resolveCylinder(pos, radius, height, vel, stepUp = 0.5) {
    let headBump = false;
    const list = this.query(pos.x, pos.z, radius + 1, this._q2 || (this._q2 = []));
    for (let iter = 0; iter < 2; iter++) {
      for (const c of list) {
        if (c.tag === 'nocollide') continue;
        if (c.poly) { if (this.resolvePoly(c, pos, radius, height, vel, stepUp)) headBump = true; continue; }
        const cx = Math.max(c.minX, Math.min(pos.x, c.maxX));
        const cz = Math.max(c.minZ, Math.min(pos.z, c.maxZ));
        let dx = pos.x - cx, dz = pos.z - cz;
        const d2 = dx * dx + dz * dz;
        if (d2 >= radius * radius) continue;
        const inside = d2 < 1e-9;
        const top = c.topAt(inside ? pos.x : cx, inside ? pos.z : cz);
        const feet = pos.y, head = pos.y + height;
        if (feet >= top - stepUp) continue; // drauf stehen/steigen
        if (head <= c.minY) continue; // drunter durch
        // Kopfstoss von unten
        if (vel && vel.y > 0 && c.minY > feet + 0.2 && head - c.minY < 0.6 && inside) {
          pos.y = c.minY - height;
          vel.y = 0;
          headBump = true;
          continue;
        }
        if (inside) {
          const pushL = pos.x - c.minX + radius, pushR = c.maxX - pos.x + radius;
          const pushB = pos.z - c.minZ + radius, pushF = c.maxZ - pos.z + radius;
          const m = Math.min(pushL, pushR, pushB, pushF);
          if (m === pushL) pos.x -= pushL; else if (m === pushR) pos.x += pushR;
          else if (m === pushB) pos.z -= pushB; else pos.z += pushF;
        } else {
          const d = Math.sqrt(d2);
          const push = radius - d;
          dx /= d; dz /= d;
          pos.x += dx * push;
          pos.z += dz * push;
          if (vel) {
            const vn = vel.x * dx + vel.z * dz;
            if (vn < 0) { vel.x -= vn * dx; vel.z -= vn * dz; }
          }
        }
      }
    }
    return headBump;
  }

  resolvePoly(c, pos, radius, height, vel, stepUp) {
    if (pos.x < c.minX - radius || pos.x > c.maxX + radius || pos.z < c.minZ - radius || pos.z > c.maxZ + radius) return false;
    const feet = pos.y, head = pos.y + height;
    if (feet >= c.maxY - stepUp || head <= c.minY) return false;
    const inside = c.containsXZ(pos.x, pos.z);
    const [qx, qz] = c.closest(pos.x, pos.z);
    let dx = pos.x - qx, dz = pos.z - qz;
    const d = Math.hypot(dx, dz);
    if (!inside && d >= radius) return false;
    if (vel && vel.y > 0 && inside && c.minY > feet + 0.2 && head - c.minY < 0.6) { pos.y = c.minY - height; vel.y = 0; return true; }
    if (d < 1e-6) return false;
    dx /= d; dz /= d;
    if (inside) { dx = -dx; dz = -dz; }
    const push = inside ? d + radius : radius - d;
    pos.x += dx * push; pos.z += dz * push;
    if (vel) { const vn = vel.x * dx + vel.z * dz; if (vn < 0) { vel.x -= vn * dx; vel.z -= vn * dz; } }
    return false;
  }

  pointBlocked(x, y, z) {
    if (y < this.terrain(x, z)) return 'terrain';
    const list = this.query(x, z, 0, this._q3 || (this._q3 = []));
    for (const c of list) {
      if (c.tag === 'nocollide') continue;
      if (c.containsXZ(x, z) && y >= c.minY && y <= c.topAt(x, z)) return c;
    }
    return null;
  }

  // Sichtlinie / Kamerakollision: Anteil (0..1) des Segments, der frei ist.
  segmentFree(ax, ay, az, bx, by, bz, steps = 16) {
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      if (this.pointBlocked(ax + (bx - ax) * t, ay + (by - ay) * t, az + (bz - az) * t)) return (i - 1) / steps;
    }
    return 1;
  }
}
