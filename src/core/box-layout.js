const BOX_SLOT_SIZE = 9

function ror32(val, amount) {
  if (amount === 0) return val >>> 0
  return (((val >>> amount) | (val << (32 - amount))) >>> 0)
}

const ROTIMM_SET = new Set()
const ROTIMM_LIST = []

for (let imm8 = 0; imm8 < 256; imm8++) {
  for (let rot = 0; rot < 16; rot++) {
    const val = ror32(imm8, rot * 2)
    if (!ROTIMM_SET.has(val)) {
      ROTIMM_SET.add(val)
      ROTIMM_LIST.push(val)
    }
  }
}

export function tweakerInstructionCount(value) {
  value = value >>> 0
  if (value === 0) return 1

  if (ROTIMM_SET.has(value)) return 1
  if (ROTIMM_SET.has((~value) >>> 0)) return 1

  for (const a of ROTIMM_LIST) {
    if (ROTIMM_SET.has((value - a) >>> 0)) return 2
    if (ROTIMM_SET.has((value + a + 1) >>> 0)) return 2
    if (ROTIMM_SET.has((a - value - 1) >>> 0)) return 2
  }

  let nz = 0
  for (let i = 0; i < 4; i++) {
    if (((value >>> (i * 8)) & 0xFF) !== 0) nz++
  }
  return Math.max(nz, 3)
}

export function simulateBoxCount(instructionCount) {
  let pos = 0
  for (let i = 0; i < instructionCount; i++) {
    if (crossesTerminator(pos)) {
      pos += 4
    }
    pos += 4
  }
  return Math.ceil(pos / BOX_SLOT_SIZE)
}

function crossesTerminator(pos) {
  for (let i = 0; i < 4; i++) {
    if ((pos + i) % BOX_SLOT_SIZE === BOX_SLOT_SIZE - 1) return true
  }
  return false
}

export function estimateBoxCount(fixedInstructions, tweakerCount, exitLength = 6) {
  return simulateBoxCount(fixedInstructions + tweakerCount + exitLength)
}
