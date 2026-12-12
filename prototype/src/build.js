// Bauen mit Holzteilen: Wand, Boden, Treppe auf einem 3-m-Raster.
// Feuer = setzen, Zielen (Rechtsklick / LT) = Teil wechseln. Nach oben schauen = eine Etage höher.
import * as THREE from 'three';
import { Collider } from './collision.js';
import { makeChest } from './models.js';

const S = 3;          // Rastergrösse
const MAX = 120;      // höchstens so viele Teile (älteste verschwinden)
export const PIECES = [
  { id: 'wall', name: 'Wand', icon: '🧱' },
  { id: 'floor', name: 'Boden', icon: '🟫' },
  { id: 'stair', name: 'Treppe', icon: '🪜' },
  { id: 'chest', name: 'Truhe (Waffen hineinlegen)', icon: '🧰' },
];

function woodTexture() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#b07a43'; g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 4; i++) {
    const y = i * 32;
    g.fillStyle = i % 2 ? '#a5703c' : '#ba8550'; g.fillRect(0, y + 1, 128, 30);
    g.strokeStyle = 'rgba(80,45,20,0.35)'; g.lineWidth = 1;
    for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(0, y + 6 + k * 5 + Math.random() * 2); g.bezierCurveTo(40, y + 4 + k * 5, 80, y + 9 + k * 5, 128, y + 6 + k * 5); g.stroke(); }
    g.fillStyle = '#5a3a1e'; g.fillRect(0, y, 128, 2);
    g.beginPath(); g.arc(12, y + 16, 2.2, 0, 7); g.arc(116, y + 16, 2.2, 0, 7); g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

export class Builder {
  constructor(game) {
    this.game = game;
    this.kind = 0;
    this.pieces = [];
    const tex = woodTexture();
    this.mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 });
    this.ghostMat = new THREE.MeshBasicMaterial({ color: '#7fd4ff', transparent: true, opacity: 0.35, depthWrite: false });
    this.ghost = new THREE.Group();
    this.ghost.visible = false;
    game.scene.add(this.ghost);
    this.plan = null;
  }

  get piece() { return PIECES[this.kind]; }

  // Wo käme das Teil hin?
  computePlan() {
    const g = this.game, P = g.player, C = g.world.collision;
    const f = g.cam.forward;
    const h = Math.hypot(f.x, f.z) || 1;
    const fx = f.x / h, fz = f.z / h;
    // Hauptachse der Blickrichtung
    const alongX = Math.abs(fx) > Math.abs(fz);
    const dirX = alongX ? Math.sign(fx) : 0, dirZ = alongX ? 0 : Math.sign(fz);
    const up = g.cam.pitch > 0.35 ? 1 : 0;
    // Zelle vor dem Spieler
    const cx0 = Math.round(P.pos.x / S) * S, cz0 = Math.round(P.pos.z / S) * S;
    let cx = cx0 + dirX * S, cz = cz0 + dirZ * S;
    const id = this.piece.id;
    let base;
    if (id === 'floor') {
      // Boden auf Fusshöhe (bzw. eine Etage höher beim Hochschauen)
      base = Math.round((P.pos.y - 0.25) * 4) / 4 + up * S;
    } else {
      const gh = C.groundAt(cx, cz, P.pos.y + 1.5, 3).h;
      base = Math.max(gh, Math.round(P.pos.y * 4) / 4 - 0.05) + up * S;
    }
    if (id === 'wall') {
      // Wand an der Zellkante zwischen Spieler und Nachbarzelle
      cx = cx0 + dirX * S * 0.5; cz = cz0 + dirZ * S * 0.5;
      if (dirX === 0) cx = cx0; else cz = cz0;
    }
    return { id, cx, cz, base, alongX, dirX, dirZ };
  }

  // Geometrie eines Teils: Liste von Boxen [minX,minY,minZ,maxX,maxY,maxZ]
  boxes(pl) {
    const { id, cx, cz, base, alongX, dirX, dirZ } = pl, h = S / 2;
    if (id === 'wall') {
      return alongX ? [[cx - 0.15, base, cz - h, cx + 0.15, base + S, cz + h]] : [[cx - h, base, cz - 0.15, cx + h, base + S, cz + 0.15]];
    }
    if (id === 'floor') return [[cx - h, base, cz - h, cx + h, base + 0.25, cz + h]];
    if (id === 'chest') return alongX ? [[cx - 0.4, base, cz - 0.6, cx + 0.4, base + 0.9, cz + 0.6]] : [[cx - 0.6, base, cz - 0.4, cx + 0.6, base + 0.9, cz + 0.4]];
    // Treppe: 6 Stufen in Blickrichtung
    const out = [], n = 6, d = S / n;
    for (let i = 0; i < n; i++) {
      const top = base + (i + 1) * (S / n);
      const a = -h + i * d, b = a + d;
      if (alongX) {
        const x0 = cx + (dirX > 0 ? a : -b), x1 = cx + (dirX > 0 ? b : -a);
        out.push([x0, base, cz - h, x1, top, cz + h]);
      } else {
        const z0 = cz + (dirZ > 0 ? a : -b), z1 = cz + (dirZ > 0 ? b : -a);
        out.push([cx - h, base, z0, cx + h, top, z1]);
      }
    }
    return out;
  }

  meshFor(boxes, mat) {
    const grp = new THREE.Group();
    for (const [x0, y0, z0, x1, y1, z1] of boxes) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat);
      m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
      m.castShadow = m.receiveShadow = mat === this.mat;
      grp.add(m);
    }
    return grp;
  }

  // jedes Bild, solange das Bau-Werkzeug in der Hand ist
  update(active, inp, firePressed, aimPressed) {
    if (!active) { this.ghost.visible = false; return; }
    if (aimPressed) {
      this.kind = (this.kind + 1) % PIECES.length;
      this.game.ui.toast(`${this.piece.icon} ${this.piece.name}`, 1);
      this.game.audio.click();
    }
    const pl = this.computePlan();
    const key = `${pl.id}|${pl.cx}|${pl.cz}|${pl.base.toFixed(2)}|${pl.alongX}|${pl.dirX}|${pl.dirZ}`;
    if (key !== this._ghostKey) {
      this._ghostKey = key;
      this.game.scene.remove(this.ghost);
      this.ghost = this.meshFor(this.boxes(pl), this.ghostMat);
      this.game.scene.add(this.ghost);
    }
    this.ghost.visible = true;
    if (firePressed) this.place(pl);
  }

  place(pl) {
    const g = this.game, P = g.player, C = g.world.collision;
    const bx = this.boxes(pl);
    // nicht in den Spieler hinein bauen
    const pr = 0.45;
    for (const [x0, y0, z0, x1, y1, z1] of bx) {
      if (P.pos.x + pr > x0 && P.pos.x - pr < x1 && P.pos.z + pr > z0 && P.pos.z - pr < z1 && P.pos.y + 1.7 > y0 && P.pos.y < y1 - 0.05) {
        g.ui.toast('Da stehst du gerade!', 0.8); return;
      }
    }
    const key = `${pl.id}|${pl.cx}|${pl.cz}|${pl.base.toFixed(2)}|${pl.alongX}`;
    if (this.pieces.some((p) => p.key === key)) return;
    if (pl.id === 'chest') {
      this.addChest(pl.cx, pl.base, pl.cz, Math.atan2(-pl.dirX, -pl.dirZ), key);
      g.audio.click();
      g.ui.toast('🧰 Truhe gebaut – hingehen und F / Y drücken', 2);
      return;
    }
    const mesh = this.meshFor(bx, this.mat);
    g.scene.add(mesh);
    const cols = bx.map((b) => C.add(new Collider(b[0], b[1], b[2], b[3], b[4], b[5], { tag: 'build' })));
    this.pieces.push({ key, mesh, cols });
    if (this.pieces.length > MAX) this.removePiece(this.pieces[0]);
    g.audio.thud ? g.audio.thud(0) : g.audio.click();
    g.input.rumble(0.2, 0.2, 40);
  }

  // Truhe hinstellen (Vorderseite zeigt in Richtung yaw)
  addChest(x, y, z, yaw, key = `chest|${x}|${z}`) {
    const g = this.game, C = g.world.collision;
    const mesh = makeChest();
    mesh.position.set(x, y, z); mesh.rotation.y = yaw;
    g.scene.add(mesh);
    const ax = Math.abs(Math.sin(yaw)) > 0.7;
    const hx = ax ? 0.4 : 0.6, hz = ax ? 0.6 : 0.4;
    const cols = [C.add(new Collider(x - hx, y, z - hz, x + hx, y + 0.9, z + hz, { tag: 'build' }))];
    const p = { key, mesh, cols, chest: true, pos: new THREE.Vector3(x, y, z) };
    this.pieces.push(p);
    return p;
  }

  // nächste Truhe in Reichweite
  nearChest(pos, r = 3) {
    let best = null, bd = r;
    for (const p of this.pieces) {
      if (!p.chest) continue;
      const d = Math.hypot(p.pos.x - pos.x, p.pos.z - pos.z);
      if (d < bd && Math.abs(p.pos.y - pos.y) < 2.5) { bd = d; best = p; }
    }
    return best;
  }

  removePiece(p) {
    this.game.scene.remove(p.mesh);
    for (const c of p.cols) this.game.world.collision.remove(c);
    const i = this.pieces.indexOf(p);
    if (i >= 0) this.pieces.splice(i, 1);
  }

  clear() {
    while (this.pieces.length) this.removePiece(this.pieces[0]);
    this.ghost.visible = false;
  }
}
