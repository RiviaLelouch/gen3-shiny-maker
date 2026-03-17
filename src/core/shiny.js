export function getShinyValue(tid, sid, pid) {
  const pidHigh = (pid >>> 16) & 0xFFFF
  const pidLow = pid & 0xFFFF
  return tid ^ sid ^ pidHigh ^ pidLow
}

export function isShiny(tid, sid, pid) {
  return getShinyValue(tid, sid, pid) < 8
}

export function getNatureIndex(pid) {
  return (pid >>> 0) % 25
}

export function getSubstructOrder(pid) {
  return (pid >>> 0) % 24
}

export function getAbilitySlot(pid) {
  return pid & 1
}

export function getGenderByte(pid) {
  return pid & 0xFF
}

export function getGender(pid, genderThreshold) {
  if (genderThreshold === 255) return 'genderless'
  if (genderThreshold === 254) return 'female'
  if (genderThreshold === 0) return 'male'
  return (pid & 0xFF) >= genderThreshold ? 'male' : 'female'
}

export function statsToPid(atk, def, spa, spd) {
  return ((atk & 0xFF) << 24) | ((def & 0xFF) << 16) | ((spa & 0xFF) << 8) | (spd & 0xFF)
}

export function pidToHex(pid) {
  return '0x' + (pid >>> 0).toString(16).toUpperCase().padStart(8, '0')
}
