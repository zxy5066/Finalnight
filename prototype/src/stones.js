// Steinsorten für die Steinschleuder
export const STONES = {
  kiesel: { name: 'Kiesel', icon: '🪨', color: '#b5b5b5', trail: null, desc: 'unbegrenzt' },
  eis: { name: 'Eisstein', icon: '🧊', color: '#9be7ff', trail: '#d8f6ff', desc: 'friert 2 s ein' },
  klebe: { name: 'Klebestein', icon: '🍯', color: '#f2a33a', trail: '#ffd08a', desc: 'halb so schnell' },
  magnet: { name: 'Magnetstein', icon: '🧲', color: '#e63946', trail: '#ff9aa2', desc: 'zielsuchend' },
};
export const STONE_ORDER = ['kiesel', 'eis', 'klebe', 'magnet'];
export const FREEZE_T = 2, FREEZE_BOSS_T = 1, STICKY_T = 6;
export const MAGNET_RANGE = 28, MAGNET_TURN = 5; // m, rad/s
