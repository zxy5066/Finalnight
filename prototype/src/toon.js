// Cel-Shading: harte Licht-/Schattenstufen und dunkle Umrisse um Figuren.
import * as THREE from 'three';

export const GRADIENT = (() => {
  const d = new Uint8Array([105, 105, 105, 255, 185, 185, 185, 255, 255, 255, 255, 255]);
  const t = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat);
  t.minFilter = t.magFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  t.needsUpdate = true;
  return t;
})();

export function toonMat(o = {}) { return new THREE.MeshToonMaterial({ gradientMap: GRADIENT, ...o }); }

const cache = new WeakMap();
function convert(m) {
  if (!m || m.isMeshToonMaterial || m.userData.noToon) return m;
  if (!(m.isMeshLambertMaterial || m.isMeshStandardMaterial || m.isMeshPhongMaterial)) return m;
  let t = cache.get(m);
  if (t) return t;
  t = toonMat({
    color: m.color, map: m.map || null, vertexColors: m.vertexColors, side: m.side,
    transparent: m.transparent, opacity: m.opacity, depthWrite: m.depthWrite,
    emissive: m.emissive || new THREE.Color(0), emissiveIntensity: m.emissiveIntensity ?? 1,
    polygonOffset: m.polygonOffset, polygonOffsetFactor: m.polygonOffsetFactor, polygonOffsetUnits: m.polygonOffsetUnits,
  });
  // Farbe soll weiterhin über das Original steuerbar bleiben (Blinken, Einfärben)
  t.color = m.color;
  if (m.emissive) t.emissive = m.emissive;
  cache.set(m, t);
  return t;
}

// Alle Materialien eines Teilbaums auf Toon umstellen (idempotent)
export function toonify(root) {
  root.traverse((o) => {
    if (!o.isMesh || o.userData.outline) return;
    if (Array.isArray(o.material)) o.material = o.material.map(convert);
    else o.material = convert(o.material);
  });
}

// Umriss: Rückseiten, entlang der Normalen aufgeblasen
const outlineMat = new THREE.MeshBasicMaterial({ color: '#1d1a2b', side: THREE.BackSide });
outlineMat.userData.noToon = true;
outlineMat.onBeforeCompile = (sh) => {
  sh.vertexShader = sh.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position + normal * 0.028;');
};

export function addOutlines(root) {
  if (root.userData.outlined) return;
  root.userData.outlined = true;
  const list = [];
  root.traverse((o) => { if (o.isMesh && !o.userData.outline && !o.isInstancedMesh && o.geometry.attributes.normal && !(o.material && o.material.transparent)) list.push(o); });
  for (const o of list) {
    const m = new THREE.Mesh(o.geometry, outlineMat);
    m.userData.outline = true;
    m.castShadow = false;
    m.raycast = () => {};
    o.add(m);
  }
}
