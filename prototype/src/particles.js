import * as THREE from 'three';

const CONFETTI = ['#ff5964', '#ffe74c', '#35a7ff', '#6bf178', '#ff9f1c', '#c77dff', '#ff70a6', '#ffffff'];

// Instanzierte Partikel: Konfetti (flache Plättchen) und Wölkchen (Kugeln, schrumpfen).
export class Particles {
  constructor(scene) {
    this.max = 2500;
    const geo = new THREE.PlaneGeometry(0.22, 0.14);
    this.mesh = new THREE.InstancedMesh(geo, new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), this.max);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    scene.add(this.mesh);
    this.p = [];
    const col = new THREE.Color();
    for (let i = 0; i < this.max; i++) {
      this.p.push({ alive: false, pos: new THREE.Vector3(), vel: new THREE.Vector3(), rot: new THREE.Euler(), spin: new THREE.Vector3(), life: 0, kind: 0, scale: 1, grow: 0 });
      this.mesh.setColorAt(i, col.set(CONFETTI[i % CONFETTI.length]));
    }
    this.next = 0;

    this.puffMax = 400;
    this.puffMesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.5, 1),
      new THREE.MeshLambertMaterial({ color: '#ffffff', transparent: true, opacity: 0.75, depthWrite: false }), this.puffMax);
    this.puffMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.puffMesh.frustumCulled = false;
    scene.add(this.puffMesh);
    this.puffs = [];
    for (let i = 0; i < this.puffMax; i++) {
      this.puffs.push({ alive: false, pos: new THREE.Vector3(), vel: new THREE.Vector3(), life: 0, max: 1, size: 1, grav: 0 });
      this.puffMesh.setColorAt(i, col.set('#ffffff'));
    }
    this.nextPuff = 0;
    this._m = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._s = new THREE.Vector3();
    this._zero = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let i = 0; i < this.max; i++) this.mesh.setMatrixAt(i, this._zero);
    for (let i = 0; i < this.puffMax; i++) this.puffMesh.setMatrixAt(i, this._zero);
  }

  confetti(pos, n = 80, speed = 9, colors = null) {
    const col = new THREE.Color();
    for (let k = 0; k < n; k++) {
      const i = this.next; this.next = (this.next + 1) % this.max;
      const p = this.p[i];
      p.alive = true;
      p.pos.copy(pos);
      const a = Math.random() * Math.PI * 2, u = Math.random() * 0.9 + 0.1;
      p.vel.set(Math.cos(a) * speed * u, speed * (0.5 + Math.random() * 0.9), Math.sin(a) * speed * u);
      p.rot.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      p.spin.set((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14);
      p.life = 3 + Math.random() * 2;
      p.scale = 1 + Math.random() * 0.8;
      if (colors) this.mesh.setColorAt(i, col.set(colors[k % colors.length]));
      else this.mesh.setColorAt(i, col.set(CONFETTI[(Math.random() * CONFETTI.length) | 0]));
    }
    this.mesh.instanceColor.needsUpdate = true;
  }

  puff(pos, vel, size = 1, life = 0.6, color = '#ffffff', grav = 0) {
    const i = this.nextPuff; this.nextPuff = (this.nextPuff + 1) % this.puffMax;
    const p = this.puffs[i];
    p.alive = true; p.pos.copy(pos); p.vel.copy(vel); p.life = life; p.max = life; p.size = size; p.grav = grav;
    this.puffMesh.setColorAt(i, new THREE.Color(color));
    this.puffMesh.instanceColor.needsUpdate = true;
  }

  dust(pos, n = 6, color = '#e8e0cc') {
    for (let i = 0; i < n; i++) {
      this.puff(pos, new THREE.Vector3((Math.random() - 0.5) * 3, Math.random() * 2, (Math.random() - 0.5) * 3), 0.4 + Math.random() * 0.4, 0.5, color);
    }
  }

  splash(pos) {
    for (let i = 0; i < 14; i++) {
      this.puff(pos, new THREE.Vector3((Math.random() - 0.5) * 4, 4 + Math.random() * 5, (Math.random() - 0.5) * 4), 0.25 + Math.random() * 0.3, 0.9, '#bff3ff', 14);
    }
  }

  update(dt, groundFn) {
    const m = this._m, q = this._q, s = this._s;
    for (let i = 0; i < this.max; i++) {
      const p = this.p[i];
      if (!p.alive) continue;
      p.life -= dt;
      if (p.life <= 0) { p.alive = false; this.mesh.setMatrixAt(i, this._zero); continue; }
      // Konfetti: flattern, Luftwiderstand
      p.vel.y -= 9 * dt;
      p.vel.multiplyScalar(1 - 2.2 * dt);
      p.vel.x += Math.sin(p.life * 7 + i) * 3 * dt;
      p.pos.addScaledVector(p.vel, dt);
      const g = groundFn(p.pos.x, p.pos.z, p.pos.y);
      if (p.pos.y < g + 0.02) { p.pos.y = g + 0.02; p.vel.set(0, 0, 0); p.spin.multiplyScalar(0.8); }
      p.rot.x += p.spin.x * dt; p.rot.y += p.spin.y * dt; p.rot.z += p.spin.z * dt;
      q.setFromEuler(p.rot);
      const sc = p.scale * Math.min(1, p.life * 2);
      s.set(sc, sc, sc);
      m.compose(p.pos, q, s);
      this.mesh.setMatrixAt(i, m);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
    q.identity();
    for (let i = 0; i < this.puffMax; i++) {
      const p = this.puffs[i];
      if (!p.alive) continue;
      p.life -= dt;
      if (p.life <= 0) { p.alive = false; this.puffMesh.setMatrixAt(i, this._zero); continue; }
      p.vel.y -= p.grav * dt;
      p.vel.multiplyScalar(1 - 1.5 * dt);
      p.pos.addScaledVector(p.vel, dt);
      const t = p.life / p.max;
      const sc = p.size * (0.4 + (1 - t) * 1.2) * Math.min(1, t * 3);
      s.set(sc, sc, sc);
      m.compose(p.pos, q, s);
      this.puffMesh.setMatrixAt(i, m);
    }
    this.puffMesh.instanceMatrix.needsUpdate = true;
  }
}
