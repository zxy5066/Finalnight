import * as THREE from 'three';
import { makeBalloon } from './models.js';
import { WATER_Y } from './world.js';

const PALETTES = [
  ['#ff5964', '#ffe74c', '#35a7ff', '#6bf178'],
  ['#ff9f1c', '#ffffff', '#c77dff', '#2ec4b6'],
  ['#e63946', '#ffd166', '#ffffff', '#06d6a0'],
];

// Heissluftballon mit Laubbläser-Antrieb (Bonus-Fahrzeug).
export class Balloon {
  constructor(game, x, z, idx = 0) {
    this.game = game;
    this.model = makeBalloon(PALETTES[idx % PALETTES.length]);
    game.scene.add(this.model);
    const y = game.world.collision.groundAt(x, z, 200, 300).h;
    this.pos = new THREE.Vector3(x, y, z);
    this.vel = new THREE.Vector3();
    this.yaw = 0;
    this.battery = 1;
    this.occupied = false;
    this.t = Math.random() * 10;
    this.burnT = 0;
    // Leuchtring als Hinweis
    this.ring = new THREE.Mesh(new THREE.RingGeometry(2.4, 2.9, 40), new THREE.MeshBasicMaterial({ color: '#ffe74c', transparent: true, opacity: 0.8, side: THREE.DoubleSide }));
    this.ring.rotation.x = -Math.PI / 2;
    game.scene.add(this.ring);
  }

  // Geschütz zur Blickrichtung drehen
  aimCannon(fwd) {
    const u = this.model.userData;
    const wy = Math.atan2(fwd.x, fwd.z);
    u.cannon.rotation.y = wy - this.model.rotation.y;
    u.cannonPitch.rotation.x = -Math.asin(Math.max(-0.95, Math.min(0.95, fwd.y)));
  }

  muzzleWorld() {
    const u = this.model.userData;
    u.cannonPitch.updateWorldMatrix(true, false);
    return u.muzzleLocal.clone().applyMatrix4(u.cannonPitch.matrixWorld);
  }

  update(dt, input, camYaw) {
    const g = this.game;
    const col = g.world.collision;
    this.t += dt;
    const u = this.model.userData;
    let thrusting = false, ascending = false;
    if (this.occupied) {
      const fx = -Math.sin(camYaw), fz = -Math.cos(camYaw);
      const rx = Math.cos(camYaw), rz = -Math.sin(camYaw);
      let mx = rx * input.moveX + fx * input.moveY, mz = rz * input.moveX + fz * input.moveY;
      const ml = Math.hypot(mx, mz);
      if (ml > 1) { mx /= ml; mz /= ml; }
      if (ml > 0.1 && this.battery > 0) {
        thrusting = true;
        this.vel.x += mx * 13 * dt;
        this.vel.z += mz * 13 * dt;
        // Ballon dreht sich so, dass der Bläser nach hinten pustet
        const target = Math.atan2(mx, mz);
        let d = target - this.yaw;
        d = Math.atan2(Math.sin(d), Math.cos(d));
        this.yaw += d * Math.min(1, dt * 3);
        this.battery = Math.max(0, this.battery - dt / 90 * ml);
      }
      if (input.ascend && this.battery > 0) {
        ascending = true;
        this.vel.y = Math.min(7, this.vel.y + 10 * dt);
        this.battery = Math.max(0, this.battery - dt / 160);
      } else if (input.descend) {
        this.vel.y = Math.max(-7, this.vel.y - 10 * dt);
      } else {
        this.vel.y += ((this.battery > 0 ? -0.4 : -1.8) - this.vel.y) * Math.min(1, dt * 1.5);
      }
    } else {
      this.vel.x *= 1 - dt * 1.5;
      this.vel.z *= 1 - dt * 1.5;
      this.vel.y += (-2 - this.vel.y) * Math.min(1, dt * 2);
    }
    // Luftwiderstand, max. Tempo
    const drag = 1 - dt * 0.6;
    this.vel.x *= drag; this.vel.z *= drag;
    const hv = Math.hypot(this.vel.x, this.vel.z);
    if (hv > 15) { this.vel.x *= 15 / hv; this.vel.z *= 15 / hv; }
    this.pos.addScaledVector(this.vel, dt);
    if (this.pos.y > 130) { this.pos.y = 130; this.vel.y = Math.min(0, this.vel.y); }
    this.pos.x = Math.max(-400, Math.min(400, this.pos.x));
    this.pos.z = Math.max(-280, Math.min(280, this.pos.z));

    // Hülle gegen Gebäude (grober Zylinder), Korb gegen alles
    const env = new THREE.Vector3(this.pos.x, this.pos.y + 6, this.pos.z);
    col.resolveCylinder(env, 5.5, 14, this.vel, 0);
    this.pos.x = env.x; this.pos.z = env.z;
    col.resolveCylinder(this.pos, 1.5, 1.3, this.vel, 0.6);
    const gr = col.groundAt(this.pos.x, this.pos.z, this.pos.y + 0.5, 0.6);
    let floor = gr.h;
    if (g.world.isInWater(this.pos.x, WATER_Y - 0.5, this.pos.z)) floor = Math.max(floor, WATER_Y);
    this.grounded = false;
    if (this.pos.y <= floor) {
      this.pos.y = floor;
      if (this.vel.y < 0) this.vel.y = 0;
      this.vel.x *= 1 - dt * 3; this.vel.z *= 1 - dt * 3;
      this.grounded = true;
    }

    // Darstellung
    this.model.position.copy(this.pos);
    this.model.rotation.y = this.yaw;
    const sway = this.grounded ? 0 : Math.sin(this.t * 0.9) * 0.03;
    this.model.rotation.z = sway - (thrusting ? 0.04 : 0);
    u.env.rotation.y += dt * 0.05;
    u.flame.visible = ascending && Math.random() < 0.9;
    u.flame.scale.setScalar(0.8 + Math.random() * 0.5);
    u.fan.rotation.x += dt * (thrusting ? 60 : 2);
    this.burnT -= dt;
    if (ascending && this.burnT <= 0) { g.audio.burner(); this.burnT = 0.35; }
    if (this.occupied) g.audio.blowerSound(thrusting, 1);
    if (thrusting && Math.random() < 0.7) {
      const nz = u.nozzleLocal.clone().applyMatrix4(this.model.matrixWorld);
      const back = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)).multiplyScalar(10);
      g.particles.puff(nz, back.add(new THREE.Vector3((Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, 0)), 0.35, 0.5, '#f1faee');
      // ein paar Blätter!
      if (Math.random() < 0.15) g.particles.confetti(nz, 1, 4, ['#7cb518', '#f6aa1c', '#bc3908']);
    }
    this.ring.visible = !this.occupied;
    this.ring.position.set(this.pos.x, this.pos.y + 0.05, this.pos.z);
    this.ring.material.opacity = 0.5 + Math.sin(this.t * 4) * 0.3;
    this.model.updateMatrixWorld(true);
  }

  seat(out) {
    return out.set(this.pos.x, this.pos.y + 0.25, this.pos.z);
  }

  remove() {
    this.game.scene.remove(this.model);
    this.game.scene.remove(this.ring);
  }
}
