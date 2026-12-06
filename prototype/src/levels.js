// 50 Levels, erzeugt aus 8 Schauplätzen. Jede Runde (8 Levels) wird schwieriger.
export const LEVEL_COUNT = 50;

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

// Schauplätze in Basel. Koordinaten in Metern ab Mittlerer Brücke (x = Osten, z = Süden),
// beim Levelstart auf die nächste echte Strasse gesetzt.
const THEMES = [
  {
    name: 'Marktplatz', boss: 'Rathaus-Ruedi',
    intro: 'Die Wichtel haben den Marktplatz vor dem roten Rathaus besetzt. Lass ihre Gummi-Rüstungen platzen!',
    start: [-20, 120], region: { c: [-40, 250], r: 230 }, spots: ['street', 'street', 'square'],
    bossAt: { near: [-38, 254] },
  },
  {
    name: 'Mittlere Brücke', boss: 'Brückenwart Bänz',
    intro: 'Auf der Mittleren Brücke wird es eng. Fällst du in den Rhein – schwimmen geht!',
    start: [-60, 160], region: { c: [0, 0], r: 260 }, spots: ['bridge', 'bank', 'street'],
    bossAt: { near: [0, 0], bridge: true },
  },
  {
    name: 'Über den Dächern der Altstadt', boss: 'Dachdecker Dario',
    intro: 'Späher auf den Dächern! Spring über die Trampoline nach oben.',
    start: [-60, 200], region: { c: [-150, 260], r: 260 }, spots: ['roof', 'roof', 'street'],
    bossAt: { near: [-200, 300] }, forceSpaeher: 3,
  },
  {
    name: 'Münsterhügel', boss: 'Münster-Mönch Max',
    intro: 'Auf dem Münsterplatz hoch über dem Rhein wartet der Boss vor dem roten Münster.',
    start: [120, 330], region: { c: [300, 430], r: 230 }, spots: ['street', 'square', 'roof'],
    bossAt: { near: [260, 460] },
  },
  {
    name: 'Rheinufer Kleinbasel', boss: 'Kapitänin Käthi',
    intro: 'Am Kleinbasler Rheinufer wimmelt es von Wichteln. Schnapp dir den Ballon mit Bordgeschütz!',
    start: [-40, -60], region: { c: [60, -130], r: 320 }, spots: ['bank', 'street', 'bridge'],
    bossAt: { near: [200, -120] }, balloon: true,
  },
  {
    name: 'Spalentor', boss: 'Torwächter Toni',
    intro: 'Beim Spalentor, dem alten Stadttor, hat sich eine ganze Wichtel-Armee verschanzt.',
    start: [-330, 160], region: { c: [-480, 190], r: 250 }, spots: ['street', 'roof', 'street'],
    bossAt: { near: [-530, 200] },
  },
  {
    name: 'Barfi & Tinguely', boss: 'Fasnachts-Fritz',
    intro: 'Rund um den Barfüsserplatz und den Tinguely-Brunnen tobt die Wichtel-Fasnacht.',
    start: [20, 480], region: { c: [80, 640], r: 230 }, spots: ['square', 'street', 'roof'],
    bossAt: { near: [100, 680] }, balloon: true,
  },
  {
    name: 'Messe-Finale', boss: 'Gummikönig Kuno',
    intro: 'Das grosse Finale in Kleinbasel bis zur Messe. Der König ruft ständig Verstärkung!',
    start: [380, -120], region: { c: [650, -240], r: 320 }, spots: ['street', 'square', 'roof'],
    bossAt: { near: [860, -320], minions: true }, bonusChambers: 1,
  },
];


// Wie stark die Gegner im Level L sind.
export function scaling(L) {
  return {
    enemyHearts: 1 + (L - 1) / 3,                 // L1: 1 Herz, L50: 17 Herzen
    enemyDamage: 0.5 * (1 + Math.floor((L - 1) / 5)), // L1: ½ Herz, L50: 5 Herzen
    accuracy: Math.max(0.7, 2.0 - L * 0.026),     // kleiner = genauer
    fireRate: 1 + L * 0.008,
    speedMul: 1 + L * 0.006,
    rangeMul: 1 + L * 0.004,
  };
}

export function levelDef(L) {
  const ti = (L - 1) % THEMES.length;
  const round = Math.floor((L - 1) / THEMES.length) + 1;
  const th = THEMES[ti];
  const count = Math.min(22, 4 + Math.floor(L * 0.35));
  const types = ['wichtel'];
  if (L >= 3) types.push('flitzer');
  if (L >= 4) types.push('spaeher');
  if (L >= 6) types.push('dicker');
  const chambers = Math.min(6, 3 + Math.floor((round - 1) / 2) + (th.bonusChambers || 0) + (ti === 2 || ti === 3 ? 1 : 0));
  const balloon = !!th.balloon || L % 3 === 0;
  return {
    L, theme: ti, round,
    name: `${th.name}${round > 1 ? ' ' + ROMAN[Math.min(round, 7)] : ''}`,
    bossName: th.boss + (round > 1 ? ` (${round}. Runde)` : ''),
    intro: th.intro,
    start: th.start,
    region: th.region,
    spots: th.spots,
    count,
    small: Math.min(18, 3 + Math.floor(L * 0.3)),
    types,
    forceSpaeher: th.forceSpaeher || 0,
    boss: { ...th.bossAt, chambers },
    balloon,
    hearts: 2 + Math.floor(L / 10),
    seed: L * 7919,
  };
}

// ---------------- Speicherstand + Shop ----------------
const KEY = 'finalnight-save-v1';

export function loadSave() {
  const def = { unlocked: 1, stars: 0, sniper: false, ar: false, blitz: false, pistols: false, scythe: false, ammo: 0, stones: { eis: 0, klebe: 0, magnet: 0 }, extraHearts: 0, stonePower: 0, sniperPower: 0, best: {}, music: true, totalStars: 0 };
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || '{}');
    return { ...def, ...s, stones: { ...def.stones, ...(s.stones || {}) } };
  } catch (e) { return def; }
}

export function storeSave(s) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* ignorieren */ }
}

export const SHOP = [
  {
    id: 'sniper', name: 'Sniper-Schleuder', icon: '🎯',
    desc: 'Zielfernrohr, flache Flugbahn. Kopf = 1 Schuss, Bauch = 2, Bein = 5. Inkl. 100 Schuss. D-Pad ↑ / Taste 3.',
    cost: () => 1000, owned: (s) => s.sniper, can: (s) => !s.sniper, buy: (s) => { s.sniper = true; s.ammo += 100; },
  },
  {
    id: 'ar', name: 'AR – Schnellfeuer-Schleuder', icon: '⚡',
    desc: 'Automatisch, 8 Schuss/s: 1 Sekunde draufhalten lässt jeden Wichtel platzen. Inkl. 100 Schuss. D-Pad ↑ / Taste 4.',
    cost: () => 1000, owned: (s) => s.ar, can: (s) => !s.ar, buy: (s) => { s.ar = true; s.ammo += 100; },
  },
  {
    id: 'blitz', name: 'Blitzkanone', icon: '🌩️',
    desc: 'Energiegewehr: 2 Treffer pro Wichtel (Boss 10). Blitze prallen von Wänden ab und blenden Gegner 3 s. Braucht keine Munition. Taste 5.',
    cost: () => 4000, owned: (s) => s.blitz, can: (s) => !s.blitz, buy: (s) => { s.blitz = true; },
  },
  {
    id: 'pistols', name: 'Energie-Pistolen', icon: '💠',
    desc: 'Zwei Pistolen, 100 Schuss pro Sekunde: 2 Treffer pro Wichtel (Boss 10). Schüsse prallen ab und blenden. Braucht keine Munition. Taste 6.',
    cost: () => 7000, owned: (s) => s.pistols, can: (s) => !s.pistols, buy: (s) => { s.pistols = true; },
  },
  {
    id: 'scythe', name: 'Boost-Sense', icon: '🌙',
    desc: 'Nahkampf wie das Schwert (5 Hiebe, Boss 10), etwas mehr Reichweite. Zielen-Taste = Boost: schleudert dich in Blickrichtung (nach oben schauen = höher), trifft Gegner im Vorbeiflug. Taste 7.',
    cost: () => 3000, owned: (s) => s.scythe, can: (s) => !s.scythe, buy: (s) => { s.scythe = true; },
  },
  {
    id: 'ammo', name: 'Munition ×1000', icon: '📦',
    desc: '1000 Schuss für Sniper und AR (gemeinsamer Vorrat). Die Steinschleuder braucht keine Munition.',
    cost: () => 200, level: (s) => `Vorrat ${s.ammo}`, can: (s) => s.sniper || s.ar, buy: (s) => { s.ammo += 1000; },
  },
  {
    id: 'eis', name: 'Eissteine ×20', icon: '🧊',
    desc: 'Friert getroffene Wichtel 2 s ein (Bosse 1 s): keine Bewegung, kein Wurf.',
    cost: () => 40, level: (s) => `Vorrat ${s.stones.eis}`, can: () => true, buy: (s) => { s.stones.eis += 20; },
  },
  {
    id: 'klebe', name: 'Klebesteine ×20', icon: '🍯',
    desc: 'Harz klebt: Wichtel laufen und werfen 6 s lang nur halb so schnell.',
    cost: () => 30, level: (s) => `Vorrat ${s.stones.klebe}`, can: () => true, buy: (s) => { s.stones.klebe += 20; },
  },
  {
    id: 'magnet', name: 'Magnetsteine ×20', icon: '🧲',
    desc: 'Lenken im Flug ins nächste Ziel ein – praktisch gegen Flitzer.',
    cost: () => 50, level: (s) => `Vorrat ${s.stones.magnet}`, can: () => true, buy: (s) => { s.stones.magnet += 20; },
  },
  {
    id: 'heart', name: 'Herzcontainer', icon: '❤️',
    desc: '+1 maximales Herz (max. 20 Herzen).',
    cost: (s) => 15 * (s.extraHearts + 1), level: (s) => `${6 + s.extraHearts}/20`, can: (s) => s.extraHearts < 14, buy: (s) => { s.extraHearts++; },
  },
  {
    id: 'stone', name: 'Level-2-Steine', icon: '🪨',
    desc: 'Wichtel platzen nach 1 statt 2 Schüssen, Bosse nach 5 statt 10 (gilt auch für Eis-, Klebe-, Magnetsteine).',
    cost: () => 100, owned: (s) => s.stonePower > 0, can: (s) => s.stonePower === 0, buy: (s) => { s.stonePower = 1; },
  },
];

export function stoneDamage(s) { return 1 + 0.5 * s.stonePower; }
export function sniperDamage(s) { return 3 + s.sniperPower; }
export function arDamage(s) { return 0.5 + 0.25 * s.stonePower; }
export const LEVEL_CLEAR_STARS = 50;
