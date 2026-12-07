import * as THREE from 'three';

// Third-Person-Kamera über der Schulter, mit Zielmodus, Sniper-Zoom und Ballonmodus.
export class FollowCamera {
  constructor(camera, collision) {
    this.cam = camera;
    this.col = collision;
    this.yaw = 0;
    this.pitch = -0.15;
    this.forward = new THREE.Vector3(0, 0, -1);
    this.dist = 6;
    this.shoulder = 0.9;
    this.fov = 65;
    this.pivot = new THREE.Vector3();
    this.shake = 0;
  }

  // mode: 'normal' | 'aim' | 'scope' | 'balloon'
  update(dt, target, input, mode, sens = 1) {
    const rate = (mode === 'scope' ? 0.55 : mode === 'aim' ? 1.5 : 2.8) * sens;
    this.yaw -= input.lookX * rate * dt;
    this.pitch -= input.lookY * rate * 0.75 * dt;
    const mouseRate = mode === 'scope' ? 0.25 : mode === 'aim' ? 0.6 : 1;
    this.yaw -= input.mouseLookX * mouseRate;
    this.pitch -= input.mouseLookY * mouseRate;
    this.pitch = Math.max(-1.25, Math.min(1.1, this.pitch));

    let dist = 6.2, shoulder = 0.75, height = 1.75, fov = 65;
    if (mode === 'aim') { dist = 3.2; shoulder = 1.0; fov = 55; }
    if (mode === 'scope') { dist = 0.4; shoulder = 0.25; fov = 16; height = 1.8; }
    if (mode === 'balloon') { dist = 17; shoulder = 0; height = 4; fov = 68; }
    const fp = this.firstPerson && mode !== 'balloon';
    if (fp) { dist = 0; shoulder = 0; height = this.prone ? 0.5 : 1.82; if (mode !== 'scope') fov = mode === 'aim' ? 55 : 75; }
    else if (this.prone && mode !== 'balloon') { height = mode === 'scope' ? 0.55 : 0.85; if (mode !== 'scope') dist = Math.min(dist, 4.5); }
    this.heightS = (this.heightS ?? height) + (height - (this.heightS ?? height)) * Math.min(1, dt * 8);
    height = this.heightS;
    const k = Math.min(1, dt * 9);
    this.dist += (dist - this.dist) * k;
    this.shoulder += (shoulder - this.shoulder) * k;
    this.fov += (fov - this.fov) * Math.min(1, dt * 12);
    this.pivot.set(target.x, target.y + height, target.z);

    const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    const fwd = new THREE.Vector3(-Math.sin(this.yaw) * cp, sp, -Math.cos(this.yaw) * cp);
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    const base = this.pivot.clone().addScaledVector(right, this.shoulder);
    // Kollision: Kamera nicht in Wände
    const want = base.clone().addScaledVector(fwd, -this.dist);
    const free = this.col.segmentFree(base.x, base.y, base.z, want.x, want.y, want.z, 14);
    const d = fp ? 0 : Math.max(0.3, this.dist * free - 0.25);
    const pos = fp ? base.clone().addScaledVector(fwd, 0.15) : base.clone().addScaledVector(fwd, -d);
    const gh = this.col.terrain(pos.x, pos.z);
    if (pos.y < gh + 0.4) pos.y = gh + 0.4;
    if (this.shake > 0) {
      this.shake = Math.max(0, this.shake - dt * 2);
      pos.x += (Math.random() - 0.5) * this.shake * 0.4;
      pos.y += (Math.random() - 0.5) * this.shake * 0.4;
    }
    this.cam.position.copy(pos);
    this.cam.lookAt(pos.clone().add(fwd));
    if (Math.abs(this.cam.fov - this.fov) > 0.01) { this.cam.fov = this.fov; this.cam.updateProjectionMatrix(); }
    this.forward = fwd;
  }
}
