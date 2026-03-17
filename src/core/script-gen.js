import { pidToHex } from './shiny.js'

const SCRIPT_HEADER = `@@ exit = null
@@ fill = false
@@ filler1 = 0xBBBBBBFF
@@ filler2 = 0xBBBBFFFF
@@ filler3 = 0xBBFFFFFF
@@ filler4 = 0xFFFFFFFF
@@`

export function generateScriptA(offsets) {
  const hexOffset = '0x' + offsets.encryptBoxMon.toString(16).toUpperCase()
  const hexBase = '0x' + offsets.box10Slot2Base.toString(16).toUpperCase()
  const hexSlotOffset = '0x' + offsets.box10Slot2Offset.toString(16).toUpperCase()

  return [
    SCRIPT_HEADER,
    `SBCS r10, pc, ${hexBase}`,
    `ADC  r0, r10, ${hexSlotOffset}`,
    `MOV  r12, 0x03FC00`,
    `SBCS r12, r12, 0xF8000002`,
    `ADC  r12, r12, {${hexOffset}} ?`,
    `MOV  r11, 0x03FC`,
    `0xE2BFE100`,
    `BIC  pc, r11, 0x0290`,
    `SBCS r12, r0, 0x00`,
    `LDR  lr, [sp, lr, ASR 0x1D]!`,
    `ADCS sp, sp, 0x03`,
    `BIC  r0, r0, r0`,
    `MOV  r12, 0x0354`,
    `BIC  pc, r12, 0x00`,
  ].join('\n')
}

export function generateScriptB(newPid, offsets) {
  const hexPid = pidToHex(newPid)
  const hexBase = '0x' + offsets.box10Slot2Base.toString(16).toUpperCase()
  const hexSlotOffset = '0x' + offsets.box10Slot2Offset.toString(16).toUpperCase()

  return [
    SCRIPT_HEADER,
    `SBCS r10, pc, ${hexBase}`,
    `ADC  r0, r10, ${hexSlotOffset}`,
    `SBCS r12, r0, 0xBB000000`,
    `MOV  r11, {${hexPid}} ?`,
    `0xE500B000`,
    `SBCS r12, r0, 0x00`,
    `LDR  lr, [sp, lr, ASR 0x1D]!`,
    `ADCS sp, sp, 0x03`,
    `BIC  r0, r0, r0`,
    `MOV  r12, 0x0354`,
    `BIC  pc, r12, 0x00`,
  ].join('\n')
}

export function getCodeGeneratorUrl(game) {
  const isRse = game === 'ruby' || game === 'sapphire' || game === 'emerald'
  return isRse
    ? 'https://e-sh4rk.github.io/CodeGenerator/index_rs.html'
    : 'https://e-sh4rk.github.io/CodeGenerator/index_frlg.html'
}
