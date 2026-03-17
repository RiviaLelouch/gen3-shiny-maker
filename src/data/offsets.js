export const GAME_OFFSETS = {
  firered: {
    en: { encryptBoxMon: 0x34A3, box10Slot2Base: 0x2F40, box10Slot2Offset: 0xA6, exitAddr: 0x0354 },
    de: { encryptBoxMon: 0x341F, box10Slot2Base: 0x2F40, box10Slot2Offset: 0xA6, exitAddr: 0x0354 },
    fr: { encryptBoxMon: 0x341B, box10Slot2Base: 0x2F40, box10Slot2Offset: 0xA6, exitAddr: 0x0354 },
    it: { encryptBoxMon: 0x340B, box10Slot2Base: 0x2F40, box10Slot2Offset: 0xA6, exitAddr: 0x0354 },
    es: { encryptBoxMon: 0x340B, box10Slot2Base: 0x2F40, box10Slot2Offset: 0xA6, exitAddr: 0x0354 },
  },
  leafgreen: {
    en: { encryptBoxMon: 0x34A3, box10Slot2Base: 0x2F40, box10Slot2Offset: 0xA6, exitAddr: 0x0354 },
    de: { encryptBoxMon: 0x341F, box10Slot2Base: 0x2F40, box10Slot2Offset: 0xA6, exitAddr: 0x0354 },
    fr: { encryptBoxMon: 0x341B, box10Slot2Base: 0x2F40, box10Slot2Offset: 0xA6, exitAddr: 0x0354 },
    it: { encryptBoxMon: 0x340B, box10Slot2Base: 0x2F40, box10Slot2Offset: 0xA6, exitAddr: 0x0354 },
    es: { encryptBoxMon: 0x340B, box10Slot2Base: 0x2F40, box10Slot2Offset: 0xA6, exitAddr: 0x0354 },
  },
}

export const SUPPORTED_GAMES = [
  { id: 'firered', name: 'FireRed' },
  { id: 'leafgreen', name: 'LeafGreen' },
]

export const SUPPORTED_LANGUAGES = [
  { id: 'en', name: 'English' },
  { id: 'de', name: 'Deutsch' },
  { id: 'fr', name: 'Français' },
  { id: 'it', name: 'Italiano' },
  { id: 'es', name: 'Español' },
]

export function getOffsets(game, language) {
  const gameData = GAME_OFFSETS[game]
  if (!gameData) return null
  return gameData[language] || null
}

export function isSupported(game, language) {
  const offsets = getOffsets(game, language)
  return offsets !== null && offsets.encryptBoxMon !== null
}
