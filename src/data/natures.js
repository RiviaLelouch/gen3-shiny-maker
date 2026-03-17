/**
 * Pokemon Nature data for Generation 3.
 * Nature = PID % 25
 * Each nature may boost one stat by +10% and reduce another by -10%.
 * Neutral natures have no stat modifications.
 */

export const NATURES = [
  {
    id: 0,
    name: { en: 'Hardy', de: 'Robust', fr: 'Hardi', it: 'Ardita', es: 'Fuerte', ja: 'がんばりや' },
    plus: null,
    minus: null
  },
  {
    id: 1,
    name: { en: 'Lonely', de: 'Solo', fr: 'Solo', it: 'Schiva', es: 'Huraña', ja: 'さみしがり' },
    plus: 'atk',
    minus: 'def'
  },
  {
    id: 2,
    name: { en: 'Brave', de: 'Mutig', fr: 'Brave', it: 'Audace', es: 'Osada', ja: 'ゆうかん' },
    plus: 'atk',
    minus: 'spe'
  },
  {
    id: 3,
    name: { en: 'Adamant', de: 'Hart', fr: 'Rigide', it: 'Decisa', es: 'Firme', ja: 'いじっぱり' },
    plus: 'atk',
    minus: 'spa'
  },
  {
    id: 4,
    name: { en: 'Naughty', de: 'Frech', fr: 'Mauvais', it: 'Birbona', es: 'Pícara', ja: 'やんちゃ' },
    plus: 'atk',
    minus: 'spd'
  },
  {
    id: 5,
    name: { en: 'Bold', de: 'Kühn', fr: 'Assuré', it: 'Sicura', es: 'Osada', ja: 'ずぶとい' },
    plus: 'def',
    minus: 'atk'
  },
  {
    id: 6,
    name: { en: 'Docile', de: 'Sanft', fr: 'Docile', it: 'Docile', es: 'Dócil', ja: 'すなお' },
    plus: null,
    minus: null
  },
  {
    id: 7,
    name: { en: 'Relaxed', de: 'Locker', fr: 'Relax', it: 'Placida', es: 'Plácida', ja: 'のんき' },
    plus: 'def',
    minus: 'spe'
  },
  {
    id: 8,
    name: { en: 'Impish', de: 'Pfiffig', fr: 'Malin', it: 'Scaltra', es: 'Agitada', ja: 'わんぱく' },
    plus: 'def',
    minus: 'spa'
  },
  {
    id: 9,
    name: { en: 'Lax', de: 'Lasch', fr: 'Lâche', it: 'Fiacca', es: 'Floja', ja: 'のうてんき' },
    plus: 'def',
    minus: 'spd'
  },
  {
    id: 10,
    name: { en: 'Timid', de: 'Scheu', fr: 'Timide', it: 'Timida', es: 'Miedosa', ja: 'おくびょう' },
    plus: 'spe',
    minus: 'atk'
  },
  {
    id: 11,
    name: { en: 'Hasty', de: 'Hastig', fr: 'Pressé', it: 'Frettolosa', es: 'Activa', ja: 'せっかち' },
    plus: 'spe',
    minus: 'def'
  },
  {
    id: 12,
    name: { en: 'Serious', de: 'Ernst', fr: 'Sérieux', it: 'Seria', es: 'Seria', ja: 'まじめ' },
    plus: null,
    minus: null
  },
  {
    id: 13,
    name: { en: 'Jolly', de: 'Froh', fr: 'Jovial', it: 'Allegra', es: 'Alegre', ja: 'ようき' },
    plus: 'spe',
    minus: 'spa'
  },
  {
    id: 14,
    name: { en: 'Naive', de: 'Naiv', fr: 'Naïf', it: 'Ingénua', es: 'Ingenua', ja: 'むじゃき' },
    plus: 'spe',
    minus: 'spd'
  },
  {
    id: 15,
    name: { en: 'Modest', de: 'Mäßig', fr: 'Modeste', it: 'Modesta', es: 'Modesta', ja: 'ひかえめ' },
    plus: 'spa',
    minus: 'atk'
  },
  {
    id: 16,
    name: { en: 'Mild', de: 'Mild', fr: 'Doux', it: 'Mite', es: 'Afable', ja: 'おっとり' },
    plus: 'spa',
    minus: 'def'
  },
  {
    id: 17,
    name: { en: 'Quiet', de: 'Ruhig', fr: 'Discret', it: 'Quieta', es: 'Mansa', ja: 'れいせい' },
    plus: 'spa',
    minus: 'spe'
  },
  {
    id: 18,
    name: { en: 'Bashful', de: 'Zaghaft', fr: 'Pudique', it: 'Ritrosa', es: 'Tímida', ja: 'てれや' },
    plus: null,
    minus: null
  },
  {
    id: 19,
    name: { en: 'Rash', de: 'Hitzig', fr: 'Foufou', it: 'Ardente', es: 'Alocada', ja: 'うっかりや' },
    plus: 'spa',
    minus: 'spd'
  },
  {
    id: 20,
    name: { en: 'Calm', de: 'Still', fr: 'Calme', it: 'Calma', es: 'Serena', ja: 'おだやか' },
    plus: 'spd',
    minus: 'atk'
  },
  {
    id: 21,
    name: { en: 'Gentle', de: 'Zart', fr: 'Gentil', it: 'Gentile', es: 'Amable', ja: 'おとなしい' },
    plus: 'spd',
    minus: 'def'
  },
  {
    id: 22,
    name: { en: 'Sassy', de: 'Forsch', fr: 'Malpoli', it: 'Vivace', es: 'Grosera', ja: 'なまいき' },
    plus: 'spd',
    minus: 'spe'
  },
  {
    id: 23,
    name: { en: 'Careful', de: 'Sacht', fr: 'Prudent', it: 'Cauta', es: 'Cauta', ja: 'しんちょう' },
    plus: 'spd',
    minus: 'spa'
  },
  {
    id: 24,
    name: { en: 'Quirky', de: 'Kauzig', fr: 'Bizarre', it: 'Furba', es: 'Rara', ja: 'きまぐれ' },
    plus: null,
    minus: null
  }
];

/**
 * Get the nature for a given PID.
 * Nature is determined by PID % 25.
 * @param {number} pid - The Pokemon's Personality Value
 * @returns {object} The nature object
 */
export function getNatureFromPid(pid) {
  return NATURES[(pid >>> 0) % 25];
}
