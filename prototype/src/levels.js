// 10000 Levels, erzeugt aus 8 Schauplätzen. Jede Runde (8 Levels) wird schwieriger.
export const LEVEL_COUNT = 10000;

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

// Schauplätze der Zufallswelt. Die Koordinaten kommen aus dem Weltgenerator (setAnchors),
// beim Levelstart auf den nächsten Weg gesetzt.
const THEMES = [
  { name: 'Dorfplatz', boss: 'Dorfvogt Ruedi', intro: 'Die Soldaten haben das grösste Dorf besetzt. Lass ihre Gummi-Rüstungen platzen!', spots: ['street', 'street', 'square'] },
  { name: 'Alte Brücke', boss: 'Brückenwart Bänz', intro: 'Auf der alten Steinbrücke wird es eng. Fällst du in den Fluss – schwimmen geht!', spots: ['bridge', 'bank', 'street'], bridge: true },
  { name: 'Über den Dächern', boss: 'Dachdecker Dario', intro: 'Späher auf den Dächern! Spring auf die Sprungpilze, um nach oben zu kommen.', spots: ['roof', 'roof', 'street'], forceSpaeher: 3 },
  { name: 'Wachturm', boss: 'Turmwächter Toni', intro: 'Rund um den alten Wachturm hat sich eine Soldaten-Armee verschanzt.', spots: ['street', 'roof', 'street'] },
  { name: 'Flussufer', boss: 'Kapitänin Käthi', intro: 'Am Flussufer wimmelt es von Soldaten. Schnapp dir den Ballon mit Bordgeschütz!', spots: ['bank', 'street', 'bridge'], balloon: true },
  { name: 'Ruinenfeld', boss: 'Steinriese Max', intro: 'Zwischen den alten Ruinen lauert der Steinriese mit seinen Soldaten.', spots: ['street', 'street', 'roof'] },
  { name: 'Waldlichtung', boss: 'Pilzkönigin Fritzi', intro: 'Tief im Wald tanzen die Soldaten um die Sprungpilze. Der Ballon hilft!', spots: ['street', 'street', 'roof'], balloon: true },
  { name: 'Festung', boss: 'Gummikönig Kuno', intro: 'Das grosse Finale in der Festung auf dem Hügel. Der König ruft ständig Verstärkung!', spots: ['street', 'square', 'roof'], minions: true, bonusChambers: 1 },
];

let ANCHORS = null;
export function setAnchors(a) { ANCHORS = a; }

// Wie stark die Gegner im Level L sind.
export function scaling(L0) {
  // bis Level 50 linear, danach nur noch langsam (logarithmisch) schwerer
  const L = L0 <= 50 ? L0 : 50 + 10 * Math.log2(L0 / 50);
  return {
    enemyHearts: 1 + (L - 1) / 3,                 // L1: 1 Herz, L50: 17 Herzen
    enemyDamage: Math.min(3, 0.5 * (1 + Math.floor((L - 1) / 5))), // L1: ½ Herz, L50: 5 Herzen
    accuracy: Math.max(0.6, 1.6 - L * 0.024),     // kleiner = genauer
    fireRate: 1.25 + L * 0.01,
    speedMul: Math.min(1.6, 1 + L * 0.008),
    rangeMul: 1 + L * 0.004,
  };
}

export function levelDef(L) {
  const ti = (L - 1) % THEMES.length;
  const round = Math.floor((L - 1) / THEMES.length) + 1;
  const th = THEMES[ti];
  const count = Math.min(40, 10 + Math.floor(L * 0.5));
  const types = ['wichtel', 'gitarrist'];
  if (L >= 3) types.push('flitzer');
  if (L >= 4) types.push('spaeher');
  if (L >= 6) types.push('dicker');
  const chambers = Math.min(6, 3 + Math.floor(Math.min(round - 1, 10) / 2) + (th.bonusChambers || 0) + (ti === 3 || ti === 5 ? 1 : 0));
  const balloon = !!th.balloon || L % 3 === 0;
  return {
    L, theme: ti, round,
    name: `${th.name}${round > 1 ? ' ' + (round < ROMAN.length ? ROMAN[round] : round) : ''}`,
    // Jeder Boss gibt 500 Final Stars; jedes 10. Level: Mega-Boss General Goliath (doppelte Herzen)
    mega: L % 10 === 0,
    bossName: L % 10 === 0 ? 'General Goliath 💀' : th.boss + (round > 1 ? ` (${round}. Runde)` : ''),
    intro: th.intro,
    start: ANCHORS ? ANCHORS[ti].start : [0, 0],
    region: ANCHORS ? ANCHORS[ti].region : { c: [0, 0], r: 300 },
    spots: th.spots,
    count,
    small: Math.min(25, 6 + Math.floor(L * 0.4)),
    types,
    forceSpaeher: th.forceSpaeher || 0,
    boss: { near: ANCHORS ? ANCHORS[ti].boss : [0, 0], bridge: !!th.bridge, minions: !!th.minions || L % 10 === 0, chambers: L % 10 === 0 ? 6 : chambers, mega: L % 10 === 0 },
    balloon,
    hearts: Math.min(8, 2 + Math.floor(L / 10)),
    seed: L * 7919,
  };
}

// ---------------- Speicherstand + Shop ----------------
const KEY = 'finalnight-save-v1';

export function loadSave() {
  const def = { unlocked: 1, stars: 0, sniper: false, ar: false, blitz: false, pistols: false, scythe: false, ear: false, allies: 0, giga: false, fart: false, hsniper: false, rpg: false, minigun: false, hmini: false, bsniper: false, revolver: false, revAmmo: 0, netgun: false, mp: false, fp: false, grpg: false, nunchaku: false, spistol: false, rar: false, potions: 0, chest: [], ammo: 0, stones: { eis: 0, klebe: 0, magnet: 0 }, extraHearts: 0, stonePower: 0, sniperPower: 0, best: {}, music: true, world: 'fantasy', totalStars: 0 };
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || '{}');
    return { ...def, ...s, stones: { ...def.stones, ...(s.stones || {}) } };
  } catch (e) { return def; }
}

export function storeSave(s) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* ignorieren */ }
}

import { GITEMS, GBYID } from './items.js';
export const SHOP = [
  {
    id: 'sniper', name: 'Sniper-Schleuder', icon: '🎯',
    desc: 'Zielfernrohr, flache Flugbahn. Kopf = 1 Schuss, Bauch = 2, Bein = 5. Inkl. 100 Schuss. D-Pad ↑ / Taste 3.',
    cost: () => 1000, owned: (s) => s.sniper, can: (s) => !s.sniper, buy: (s) => { s.sniper = true; s.ammo += 100; },
  },
  {
    id: 'ar', name: 'AR – Schnellfeuer-Schleuder', icon: '⚡',
    desc: 'Automatisch, 8 Schuss/s: 1 Sekunde draufhalten lässt die Rüstung jedes Soldaten platzen. Inkl. 100 Schuss. D-Pad ↑ / Taste 4.',
    cost: () => 1000, owned: (s) => s.ar, can: (s) => !s.ar, buy: (s) => { s.ar = true; s.ammo += 100; },
  },
  {
    id: 'blitz', name: 'Blitzkanone', icon: '🌩️',
    desc: 'Energiegewehr: 2 Treffer pro Soldat (Boss 10). Blitze prallen von Wänden ab und blenden Gegner 3 s. Braucht keine Munition. Taste 5.',
    cost: () => 4000, owned: (s) => s.blitz, can: (s) => !s.blitz, buy: (s) => { s.blitz = true; },
  },
  {
    id: 'pistols', name: 'Energie-Pistolen', icon: '💠',
    desc: 'Zwei Pistolen, 100 Schuss pro Sekunde: 2 Treffer pro Soldat (Boss 10). Schüsse fliegen durch Wände und blenden, Zielfernrohr mit Rechtsklick/LT. Braucht keine Munition. Taste 6.',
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
    desc: 'Friert getroffene Soldaten 2 s ein (Bosse 1 s): keine Bewegung, kein Wurf.',
    cost: () => 40, level: (s) => `Vorrat ${s.stones.eis}`, can: () => true, buy: (s) => { s.stones.eis += 20; },
  },
  {
    id: 'klebe', name: 'Klebesteine ×20', icon: '🍯',
    desc: 'Harz klebt: Soldaten laufen und werfen 6 s lang nur halb so schnell.',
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
    cost: (s) => 15 * (s.extraHearts + 1), level: (s) => `${150 + 10 * s.extraHearts}/290`, can: (s) => s.extraHearts < 14, buy: (s) => { s.extraHearts++; },
  },
  {
    id: 'stone', name: 'Level-2-Steine', icon: '🪨',
    desc: 'Soldaten platzen nach 1 statt 2 Schüssen, Bosse nach 5 statt 10 (gilt auch für Eis-, Klebe-, Magnetsteine).',
    cost: () => 100, owned: (s) => s.stonePower > 0, can: (s) => s.stonePower === 0, buy: (s) => { s.stonePower = 1; },
  },
  {
    id: 'fart', name: 'Furzkanone', icon: '💨',
    desc: 'Wie die Steinschleuder (2 Schuss pro Soldat, Boss 10, Zielfernrohr, Dauerfeuer), aber sie schiesst grüne Furzwolken – mit Sound. Taste 0.',
    cost: () => 500, owned: (s) => s.fart, can: (s) => !s.fart, buy: (s) => { s.fart = true; },
  },
  {
    id: 'hsniper', name: 'Hyper-Sniper', icon: '🔭',
    desc: 'Sniper im Hyper-Skin: jeder Treffer = 1 Schuss pro Soldat (Boss 3). Riesiges Zielfernrohr, extrem schnelle Kugel, keine Munition. Taste − oder Z.',
    cost: () => 100000, owned: (s) => s.hsniper, can: (s) => !s.hsniper, buy: (s) => { s.hsniper = true; },
  },
  {
    id: 'rpg', name: 'Hyper-RPG', icon: '🧨',
    desc: 'Raketenwerfer im Hyper-Skin: die Rakete explodiert und lässt alle Soldaten im Umkreis von 7 m platzen. Boss: 4 Raketen. Keine Munition. Taste = oder X.',
    cost: () => 100000, owned: (s) => s.rpg, can: (s) => !s.rpg, buy: (s) => { s.rpg = true; },
  },
  {
    id: 'minigun', name: 'Minigun', icon: '🌀',
    desc: 'Sechs drehende Läufe, 30 Schuss pro Sekunde, schnurgerade. Soldat: 3 Treffer, Boss: 40 Treffer. Keine Munition. Taste B.',
    cost: () => 3000, owned: (s) => s.minigun, can: (s) => !s.minigun, buy: (s) => { s.minigun = true; },
  },
  {
    id: 'ear', name: 'Energie-AR „Hypersniper“', icon: '✴️',
    desc: 'Das stärkste Gewehr: Energie-Dauerfeuer (12/s), jeder Treffer schaltet einen Soldaten aus (1 Schuss), Bosse 5 Schüsse. Zielfernrohr mit Rechtsklick/LT. Braucht keine Munition. Taste 8.',
    cost: () => 100000, owned: (s) => s.ear, can: (s) => !s.ear, buy: (s) => { s.ear = true; },
  },
  {
    id: 'revolver', name: 'Revolver', icon: '🔫',
    desc: '6 Schuss in der Trommel, schnurgerade. Soldat: 1 Schuss, Boss: 10. Nachladen mit Taste 1 oder R (Controller: D-Pad ←, iPad: 🔄). Braucht Revolver-Munition – 6 Schuss gratis dabei. Taste U.',
    cost: () => 2, owned: (s) => s.revolver, can: (s) => !s.revolver, buy: (s) => { s.revolver = true; s.revAmmo += 6; },
  },
  {
    id: 'rar', name: 'Echte AR', icon: '🎖️',
    desc: 'Sturmgewehr mit 30er-Magazin, Dauerfeuer (12/s) mit Revolver-Munition. Gegner nach ¼ Sekunde Dauerfeuer weg (3 Treffer), Boss 30 Treffer, Duell 5 Herzen pro Schuss. Nachladen mit R / 1 (Controller: D-Pad ←, iPad: 🔄) – mit Magazinwechsel-Animation. Taste Ä.',
    cost: () => 5000, owned: (s) => s.rar, can: (s) => !s.rar, buy: (s) => { s.rar = true; s.revAmmo += 300; },
  },
  {
    id: 'revAmmo', name: 'Revolver-Munition ×1 000 000', icon: '🧷',
    desc: 'Eine Million Patronen für den Revolver.',
    cost: () => 5, level: (s) => `Vorrat ${s.revAmmo.toLocaleString('de-CH')}`, can: (s) => s.revolver || s.rar, buy: (s) => { s.revAmmo += 1000000; },
  },
  {
    id: 'netgun', name: 'Netzkanone', icon: '🕸️',
    desc: 'Schiesst ein Netz: alle Soldaten im Umkreis von 4 m hängen 10 Sekunden fest (Boss 4 s) – dann in Ruhe draufhauen. Keine Munition. Taste I.',
    cost: () => 2500, owned: (s) => s.netgun, can: (s) => !s.netgun, buy: (s) => { s.netgun = true; },
  },
  {
    id: 'grpg', name: 'Lenk-RPG', icon: '🛰️',
    desc: 'Rakete, die du steuerst: sie fliegt immer dorthin, wo dein Fadenkreuz hinzeigt. Explodiert wie die RPG (7 m). Taste Ö.',
    cost: () => 25000, owned: (s) => s.grpg, can: (s) => !s.grpg, buy: (s) => { s.grpg = true; },
  },
  {
    id: 'spistol', name: 'Sterne-Pistole', icon: '🌟',
    desc: 'Goldene Pistole: jeder Kill bringt 10 000 Final Stars (auch Bosse). Taste , (Komma).',
    cost: () => 1, owned: (s) => s.spistol, can: (s) => !s.spistol, buy: (s) => { s.spistol = true; },
  },
  {
    id: 'potion', name: 'Unsichtbarkeitstrank', icon: '🧪',
    desc: 'Linksklick = trinken: 8 Minuten unsichtbar. Gegner sehen dich nicht, dein Bruder im Duell auch nicht. Taste Ü.',
    cost: () => 5, level: (s) => `Vorrat ${s.potions || 0}`, can: () => true, buy: (s) => { s.potions = (s.potions || 0) + 1; },
  },
  {
    id: 'nunchaku', name: 'Nunchaku', icon: '🥢',
    desc: 'Feuer gedrückt halten: wirbelt, schlägt zu und schleudert Gegnerschüsse zurück. Taste Y.',
    cost: () => 1500, owned: (s) => s.nunchaku, can: (s) => !s.nunchaku, buy: (s) => { s.nunchaku = true; },
  },
  {
    id: 'bsniper', name: 'Raketen-Sniper', icon: '💥',
    desc: 'Sniper mit Serienfeuer (5 Schuss/s), jeder Schuss explodiert wie eine RPG-Rakete: alle Soldaten im Umkreis von 7 m platzen. Boss: 4 Treffer. Zielfernrohr, keine Munition. Taste L.',
    cost: () => 20000, owned: (s) => s.bsniper, can: (s) => !s.bsniper, buy: (s) => { s.bsniper = true; },
  },
  {
    id: 'hmini', name: 'Hyper-Minigun', icon: '💫',
    desc: 'Die Minigun im Hyper-Skin: 30 Schuss pro Sekunde, jeder Treffer schaltet einen Soldaten aus (1 Schuss). Boss: 5 Treffer. Keine Munition. Taste H.',
    cost: () => 100000, owned: (s) => s.hmini, can: (s) => !s.hmini, buy: (s) => { s.hmini = true; },
  },
  {
    id: 'giga', name: 'Giga-Pistole', icon: '🔱',
    desc: 'Unendlich viele Schuss pro Sekunde: ein Dauerstrahl, der alles im Fadenkreuz sofort trifft. Jeder Soldat: 1 Schuss. Boss: 2 Sekunden draufhalten. Taste 9.',
    cost: () => 40000, owned: (s) => s.giga, can: (s) => !s.giga, buy: (s) => { s.giga = true; },
  },
  ...GITEMS.map((g) => g.type === 'use'
    ? { id: 'g_' + g.id, name: g.name, icon: g.icon, desc: `${g.desc} Taste ${GBYID[g.id].key}.`, cost: () => g.cost, level: (s) => `Vorrat ${s['g_' + g.id] || 0}`, can: () => true, buy: (s) => { s['g_' + g.id] = (s['g_' + g.id] || 0) + 1; } }
    : { id: 'g_' + g.id, name: g.name, icon: g.icon, desc: `${g.desc} Taste ${GBYID[g.id].key}.`, cost: () => g.cost, owned: (s) => !!s['g_' + g.id], can: (s) => !s['g_' + g.id], buy: (s) => { s['g_' + g.id] = true; } }),
];

export function stoneDamage(s) { return 1 + 0.5 * s.stonePower; }
export function sniperDamage(s) { return 3 + s.sniperPower; }
export function arDamage(s) { return 0.5 + 0.25 * s.stonePower; }
export const LEVEL_CLEAR_STARS = 50;
