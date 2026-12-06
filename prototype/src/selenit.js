// Zweite Welt: grosser Selenit-Kristallturm in der Mitte (gestufte, gestreifte Säule mit
// rauen weissen Absätzen), Wendeltreppe aussen herum und oben eine Villa mit Balkon, Pool und Palmen.
import * as THREE from 'three';
import { PolyCollider, Collider } from './collision.js';
import { toonMat } from './toon.js';

function seleniteTexture() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = '#e8eef7'; g.fillRect(0, 0, 256, 512);
  // feine senkrechte Fasern
  for (let i = 0; i < 900; i++) {
    const x = Math.random() * 256, y = Math.random() * 512, h = 40 + Math.random() * 300;
    g.fillStyle = Math.random() < 0.5 ? `rgba(255,255,255,${0.15 + Math.random() * 0.35})` : `rgba(150,170,200,${0.05 + Math.random() * 0.15})`;
    g.fillRect(x, y - h / 2, 0.6 + Math.random() * 1.6, h);
  }
  // kleine weisse Abplatzer
  for (let i = 0; i < 60; i++) { g.fillStyle = 'rgba(255,255,255,0.9)'; g.fillRect(Math.random() * 256, Math.random() * 512, 2 + Math.random() * 6, 1 + Math.random() * 3); }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function chalkTexture() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#f2efe9'; g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 1400; i++) { const v = 200 + Math.random() * 55; g.fillStyle = `rgb(${v},${v - 4},${v - 10})`; g.fillRect(Math.random() * 128, Math.random() * 128, 1 + Math.random() * 2, 1 + Math.random() * 2); }
  for (let i = 0; i < 25; i++) { g.strokeStyle = 'rgba(120,110,100,0.35)'; g.beginPath(); let x = Math.random() * 128, y = Math.random() * 128; g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (Math.random() - 0.5) * 30; y += (Math.random() - 0.5) * 30; g.lineTo(x, y); } g.stroke(); }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const ring = (cx, cz, R, n, rot = 0) => { const p = []; for (let i = 0; i < n; i++) { const a = rot + (i / n) * Math.PI * 2; p.push(cx + Math.cos(a) * R, cz + Math.sin(a) * R); } return p; };

export function buildSelenit(world, S) {
  const scene = world.scene, col = world.collision;
  const cx = S.x, cz = S.z, g0 = S.h;
  const tex = seleniteTexture(), chalk = chalkTexture();
  const crystal = new THREE.MeshStandardMaterial({ color: '#f4f8ff', map: tex, emissive: '#c9dcff', emissiveIntensity: 0.35, roughness: 0.35 });
  const chalkMat = new THREE.MeshStandardMaterial({ color: '#ffffff', map: chalk, roughness: 0.95 });
  const grp = new THREE.Group();
  scene.add(grp);
  const add = (m) => { m.castShadow = true; m.receiveShadow = true; grp.add(m); return m; };

  // ---------- Turm: 4 Stufen, jeweils achteckig ----------
  const TIERS = [[13, 16], [11, 14], [9.5, 14], [8, 12]];
  let y = g0;
  TIERS.forEach(([R, h], i) => {
    const m = add(new THREE.Mesh(new THREE.CylinderGeometry(R * 0.97, R, h, 8, 1), crystal.clone()));
    m.material.map = tex.clone(); m.material.map.needsUpdate = true; m.material.map.repeat.set(3, h / 14);
    m.position.set(cx, y + h / 2, cz); m.rotation.y = i * 0.2;
    col.add(new PolyCollider(ring(cx, cz, R * 0.93, 8, -i * 0.2 + Math.PI / 8), y - 1, y + h, { tag: 'selenit' }));
    y += h;
    // rauer weisser Absatz (wie abgebrochene Kanten)
    const L = add(new THREE.Mesh(new THREE.CylinderGeometry(R * 0.9, R * 1.02, 1.1, 8, 1), chalkMat));
    L.position.set(cx, y - 0.4, cz); L.rotation.y = i * 0.2 + 0.1;
    if (i < TIERS.length - 1) world.spots.tower.push(new THREE.Vector3(cx + R * 0.75, y, cz));
  });
  const TOP = y + 1.2; // Oberkante Plattform
  const PR = 18;
  const plat = add(new THREE.Mesh(new THREE.CylinderGeometry(PR, PR * 0.8, 2.2, 24, 1), chalkMat));
  plat.position.set(cx, TOP - 1.1, cz);
  const platTop = add(new THREE.Mesh(new THREE.CylinderGeometry(PR - 0.4, PR - 0.4, 0.12, 24), new THREE.MeshStandardMaterial({ color: '#e9e2d6', roughness: 0.8 })));
  platTop.position.set(cx, TOP + 0.02, cz);
  col.add(new PolyCollider(ring(cx, cz, PR, 24), TOP - 2.2, TOP, { tag: 'selenit' }));

  // ---------- Wendeltreppe aussen herum ----------
  const RIN = 19.6, ROUT = 22.6, RISE = 0.4;
  const steps = Math.ceil((TOP - g0) / RISE);
  const dTh = 1.15 / ((RIN + ROUT) / 2);
  const thEnd = Math.PI / 2; // oben endet die Treppe auf der +z-Seite... Startwinkel daraus
  const th0 = thEnd - steps * dTh;
  const stepGeo = new THREE.BoxGeometry(ROUT - RIN, 0.35, 1.25);
  const stepMat = new THREE.MeshStandardMaterial({ color: '#f1f5fb', map: tex, emissive: '#c9dcff', emissiveIntensity: 0.25, roughness: 0.4 });
  const stepsIM = new THREE.InstancedMesh(stepGeo, stepMat, steps);
  const postGeo = new THREE.CylinderGeometry(0.06, 0.06, 1.1, 6);
  const postMat = new THREE.MeshStandardMaterial({ color: '#d4af37', metalness: 0.7, roughness: 0.3 });
  const postsIM = new THREE.InstancedMesh(postGeo, postMat, steps * 2);
  const pillarGeo = new THREE.CylinderGeometry(0.35, 0.45, 1, 8);
  const pillars = [];
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), SC = new THREE.Vector3(1, 1, 1), UP = new THREE.Vector3(0, 1, 0);
  const rail = (x, z, top) => col.add(new Collider(x - 0.18, top, z - 0.18, x + 0.18, top + 1.1, z + 0.18, { tag: 'rail' }));
  for (let k = 0; k < steps; k++) {
    const th = th0 + (k + 0.5) * dTh;
    const top = g0 + (k + 1) * RISE;
    const rm = (RIN + ROUT) / 2;
    V.set(cx + Math.cos(th) * rm, top - 0.175, cz + Math.sin(th) * rm);
    Q.setFromAxisAngle(UP, -th);
    M.compose(V, Q, SC); stepsIM.setMatrixAt(k, M);
    for (const rr of [RIN + 0.5, rm, ROUT - 0.5]) {
      const x = cx + Math.cos(th) * rr, z = cz + Math.sin(th) * rr;
      col.add(new Collider(x - 0.62, top - 0.5, z - 0.62, x + 0.62, top, z + 0.62, { tag: 'stair' }));
    }
    // Geländer innen und aussen
    [RIN - 0.05, ROUT + 0.05].forEach((rr, s) => {
      const x = cx + Math.cos(th) * rr, z = cz + Math.sin(th) * rr;
      V.set(x, top + 0.55, z); M.compose(V, new THREE.Quaternion(), SC); postsIM.setMatrixAt(k * 2 + s, M);
      if (k % 2 === 0 && k < steps - 2) rail(x, z, top);
    });
    if (k % 12 === 6) pillars.push([cx + Math.cos(th) * rm, cz + Math.sin(th) * rm, top - 0.35]);
  }
  stepsIM.castShadow = stepsIM.receiveShadow = true; postsIM.castShadow = true;
  grp.add(stepsIM, postsIM);
  for (const [x, z, t] of pillars) {
    const p = add(new THREE.Mesh(pillarGeo, crystal));
    p.scale.y = t - g0; p.position.set(x, g0 + (t - g0) / 2, z);
    col.add(new Collider(x - 0.35, g0 - 1, z - 0.35, x + 0.35, t - 0.5, z + 0.35));
  }
  // Steg von der letzten Stufe auf die Plattform
  const lx = cx + Math.cos(thEnd) * 19.5, lz = cz + Math.sin(thEnd) * 19.5;
  const landing = add(new THREE.Mesh(new THREE.BoxGeometry(4, 0.4, 6.5), stepMat));
  landing.position.set(lx, TOP - 0.2, lz);
  col.add(new Collider(lx - 2, TOP - 0.5, lz - 3.25, lx + 2, TOP, lz + 3.25, { tag: 'stair' }));
  // Startplatz unten mit Schild
  world.spots.street.push(new THREE.Vector3(cx + Math.cos(th0) * 26, g0, cz + Math.sin(th0) * 26));

  // ---------- Plattform-Geländer (Lücke beim Treppensteg) ----------
  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * Math.PI * 2;
    let d = a - thEnd; d = Math.atan2(Math.sin(d), Math.cos(d));
    if (Math.abs(d) < 0.12) continue;
    const x = cx + Math.cos(a) * (PR - 0.3), z = cz + Math.sin(a) * (PR - 0.3);
    const p = add(new THREE.Mesh(postGeo, postMat)); p.position.set(x, TOP + 0.55, z);
    if (i % 2 === 0) rail(x, z, TOP);
  }
  const railRing = add(new THREE.Mesh(new THREE.TorusGeometry(PR - 0.3, 0.05, 6, 80, Math.PI * 2 - 0.3), postMat));
  railRing.rotation.x = -Math.PI / 2; railRing.rotation.z = -(thEnd + 0.15); railRing.position.set(cx, TOP + 1.1, cz);

  // ---------- Villa ----------
  const VX = cx - 2, VZ = cz - 3, VW = 15, VD = 10, H1 = 4.2, H2 = 3.6; // Villa auf der -z-Hälfte
  const white = new THREE.MeshStandardMaterial({ color: '#fbfaf7', roughness: 0.6 });
  const wood = new THREE.MeshStandardMaterial({ color: '#8a5a36', roughness: 0.7 });
  const glass = new THREE.MeshStandardMaterial({ color: '#8fd0ff', emissive: '#2a6fa8', emissiveIntensity: 0.25, roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.55 });
  glass.userData.noToon = true;
  const box = (x0, y0, z0, x1, y1, z1, mat, collide = true) => {
    const m = add(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat));
    m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    if (collide) col.add(new Collider(x0, y0, z0, x1, y1, z1, { tag: 'villa' }));
    return m;
  };
  const x0 = VX - VW / 2, x1 = VX + VW / 2, z0 = VZ - VD / 2, z1 = VZ + VD / 2, T = 0.35, Y0 = TOP;
  // Erdgeschoss: Vorderwand (+z) mit Tür in der Mitte und grossen Fenstern
  box(x0, Y0, z0, x1, Y0 + H1, z0 + T, white);                     // hinten
  box(x0, Y0, z0, x0 + T, Y0 + H1, z1, white);                     // links
  box(x1 - T, Y0, z0, x1, Y0 + H1, z1, white);                     // rechts
  box(x0, Y0, z1 - T, VX - 1.4, Y0 + 1, z1, white);                 // Brüstung links
  box(VX + 1.4, Y0, z1 - T, x1, Y0 + 1, z1, white);                 // Brüstung rechts
  box(x0, Y0 + 3, z1 - T, x1, Y0 + H1, z1, white);                  // Sturz
  box(x0, Y0 + 1, z1 - T * 0.6, VX - 1.4, Y0 + 3, z1 - T * 0.4, glass, true);
  box(VX + 1.4, Y0 + 1, z1 - T * 0.6, x1, Y0 + 3, z1 - T * 0.4, glass, true);
  // Decke / Boden OG
  box(x0, Y0 + H1, z0, x1, Y0 + H1 + 0.3, z1, white);
  // Obergeschoss etwas kleiner
  const u0 = x0 + 1.5, u1 = x1 - 1.5, Y1 = Y0 + H1 + 0.3;
  box(u0, Y1, z0, u1, Y1 + H2, z0 + T, white);
  box(u0, Y1, z0, u0 + T, Y1 + H2, z1 - 1, white);
  box(u1 - T, Y1, z0, u1, Y1 + H2, z1 - 1, white);
  box(u0, Y1, z1 - 1 - T, VX - 1.2, Y1 + H2, z1 - 1, white);
  box(VX + 1.2, Y1, z1 - 1 - T, u1, Y1 + H2, z1 - 1, white);
  box(VX - 1.2, Y1 + 2.6, z1 - 1 - T, VX + 1.2, Y1 + H2, z1 - 1, white);
  // Flachdach mit Holzkante
  box(u0 - 0.6, Y1 + H2, z0 - 0.6, u1 + 0.6, Y1 + H2 + 0.35, z1 - 0.4, white);
  box(u0 - 0.6, Y1 + H2 + 0.35, z1 - 0.6, u1 + 0.6, Y1 + H2 + 0.55, z1 - 0.4, wood, false);
  world.spots.roof.push(new THREE.Vector3(VX, Y1 + H2 + 0.35, VZ - 1));
  // Balkon vorne am Obergeschoss (über der Tür), mit Glasgeländer
  const bz1 = z1 + 2.4;
  box(VX - 4, Y1 - 0.3, z1 - 1, VX + 4, Y1, bz1, wood);
  box(VX - 4, Y1, bz1 - 0.1, VX + 4, Y1 + 1.05, bz1, glass);
  box(VX - 4, Y1, z1, VX - 3.9, Y1 + 1.05, bz1, glass);
  box(VX + 3.9, Y1, z1, VX + 4, Y1 + 1.05, bz1, glass);
  world.spots.roof.push(new THREE.Vector3(VX, Y1, z1 + 1));
  // Möbel innen
  box(x0 + 1, Y0, z0 + 1, x0 + 4.5, Y0 + 0.8, z0 + 2.2, new THREE.MeshStandardMaterial({ color: '#5b7bd5' }), false); // Sofa
  box(VX - 1, Y0, VZ - 0.6, VX + 1, Y0 + 0.75, VZ + 0.6, wood, false); // Tisch
  box(x1 - 4.5, Y0, z0 + 1, x1 - 1, Y0 + 0.6, z0 + 3.2, new THREE.MeshStandardMaterial({ color: '#f2b5c8' }), false); // Bett
  // Sprungpilz neben der Villa: hoch auf den Balkon und aufs Dach
  const mush = add(new THREE.Mesh(new THREE.SphereGeometry(1.5, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), toonMat({ color: '#c04cd8' })));
  mush.scale.y = 0.55; mush.position.set(x1 + 2.5, TOP + 0.4, z1 + 1);
  const mc = col.add(new Collider(x1 + 1, TOP, z1 - 0.5, x1 + 4, TOP + 0.6, z1 + 2.5, { tag: 'trampoline', data: { mesh: mush } }));
  world.trampolines.push(mc);

  // ---------- Pool und Palmen ----------
  const px = cx + 9, pz = cz + 8;
  box(px - 3.5, TOP, pz - 2.2, px + 3.5, TOP + 0.35, pz + 2.2, white, true);
  const water = add(new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.05, 3.8), new THREE.MeshStandardMaterial({ color: '#3fc3e8', emissive: '#1a8ab0', emissiveIntensity: 0.35, roughness: 0.1 })));
  water.position.set(px, TOP + 0.37, pz);
  const palm = (x, z) => {
    const trunk = add(new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 5, 8), wood)); trunk.position.set(x, TOP + 2.5, z); trunk.rotation.z = 0.12;
    for (let i = 0; i < 7; i++) {
      const leaf = add(new THREE.Mesh(new THREE.ConeGeometry(0.45, 3.2, 4), new THREE.MeshStandardMaterial({ color: '#3f9a3a' })));
      const a = (i / 7) * Math.PI * 2;
      leaf.position.set(x + 0.3 + Math.cos(a) * 1.2, TOP + 5, z + Math.sin(a) * 1.2);
      leaf.rotation.set(Math.sin(a) * 1.2, 0, -Math.cos(a) * 1.2);
    }
    const pot = add(new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.5, 0.9, 10), new THREE.MeshStandardMaterial({ color: '#c76b3c' }))); pot.position.set(x, TOP + 0.45, z);
    col.add(new Collider(x - 0.6, TOP, z - 0.6, x + 0.6, TOP + 4.5, z + 0.6));
  };
  palm(cx + 14, cz + 1); palm(cx + 3, cz + 14); palm(cx - 13, cz + 6);
  // Liegestühle
  for (const dx of [-1.5, 1.5]) box(px + dx - 0.5, TOP, pz + 3, px + dx + 0.5, TOP + 0.45, pz + 5, new THREE.MeshStandardMaterial({ color: '#ffd166' }), false);
  world.spots.square.push(new THREE.Vector3(cx + 6, TOP, cz + 12));

  // ---------- Leuchtende Selenit-Kristalle am Fuss ----------
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2 + 0.3, d = 28 + (i % 3) * 5;
    const h = 2.5 + (i * 7 % 5);
    const c = add(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.9, h, 6), crystal));
    const x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
    c.position.set(x, g0 + h / 2 - 0.3, z); c.rotation.set(Math.sin(i) * 0.25, i, Math.cos(i) * 0.25);
    col.add(new Collider(x - 0.7, g0 - 1, z - 0.7, x + 0.7, g0 + h - 0.4, z + 0.7));
  }
  // Licht im Kristall
  const glow = new THREE.PointLight('#dce8ff', 2.5, 90, 1.5);
  glow.position.set(cx, g0 + 30, cz);
  grp.add(glow);
  return { top: TOP, stairStart: [cx + Math.cos(th0) * 21, cz + Math.sin(th0) * 21] };
}
