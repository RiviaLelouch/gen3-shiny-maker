import { getNatureIndex, getSubstructOrder, getAbilitySlot, getGender } from './shiny.js'
import { tweakerInstructionCount, estimateBoxCount } from './box-layout.js'

const SCRIPT_B_FIXED = 4
const MAX_RESULTS = 20

export function searchShinyPids({ tid, sid, currentPid, genderThreshold, filters = {} }) {
  const S = tid ^ sid
  const targetOrder = getSubstructOrder(currentPid)
  const currentNature = getNatureIndex(currentPid)
  const currentAbility = getAbilitySlot(currentPid)
  const currentGender = getGender(currentPid, genderThreshold)
  const shinyOnly = filters.shinyOnly !== false

  const candidates = []

  if (shinyOnly) {
    for (let pidHigh = 0; pidHigh < 0x10000; pidHigh++) {
      for (let sv = 0; sv < 8; sv++) {
        const pidLow = pidHigh ^ S ^ sv
        const newPid = ((pidHigh << 16) | pidLow) >>> 0
        const c = evaluateCandidate(newPid, targetOrder, currentNature, currentAbility, currentGender, genderThreshold, filters, sv)
        if (c) candidates.push(c)
      }
    }
  } else {
    for (let pid = targetOrder; pid < 0x100000000; pid += 24) {
      const pidU = pid >>> 0
      if (pidU === 0 || pidU === (currentPid >>> 0)) continue

      const newNature = getNatureIndex(pidU)
      if (filters.nature !== null && filters.nature !== undefined && newNature !== filters.nature) continue

      const newGender = getGender(pidU, genderThreshold)
      if (filters.gender && newGender !== filters.gender) continue

      const newAbility = getAbilitySlot(pidU)
      if (filters.ability !== null && filters.ability !== undefined && newAbility !== filters.ability) continue

      const pidHigh = pidU >>> 16
      const pidLow = pidU & 0xFFFF
      const sv = pidHigh ^ pidLow ^ S
      const isShiny = sv < 8

      let score = 1000
      if (newNature === currentNature) score += 100
      if (newGender === currentGender) score += 50
      if (newAbility === currentAbility) score += 30

      candidates.push({
        pid: pidU,
        shinyValue: isShiny ? sv : null,
        isShiny,
        nature: newNature,
        ability: newAbility,
        gender: newGender,
        naturePreserved: newNature === currentNature,
        genderPreserved: newGender === currentGender,
        abilityPreserved: newAbility === currentAbility,
        score
      })

      if (candidates.length >= MAX_RESULTS * 10) break
    }
  }

  candidates.sort((a, b) => b.score - a.score)
  const top = candidates.slice(0, MAX_RESULTS)

  for (const c of top) {
    const pidTweaker = tweakerInstructionCount(c.pid)
    c.instrCount = pidTweaker
    c.boxCount = estimateBoxCount(SCRIPT_B_FIXED, pidTweaker)
    c.score -= pidTweaker * 20
    c.score -= c.boxCount * 5
  }

  return top
}

function evaluateCandidate(newPid, targetOrder, currentNature, currentAbility, currentGender, genderThreshold, filters, sv) {
  if (newPid === 0) return null
  if (newPid % 24 !== targetOrder) return null

  const newNature = getNatureIndex(newPid)
  if (filters.nature !== null && filters.nature !== undefined && newNature !== filters.nature) return null

  const newGender = getGender(newPid, genderThreshold)
  if (filters.gender && newGender !== filters.gender) return null

  const newAbility = getAbilitySlot(newPid)
  if (filters.ability !== null && filters.ability !== undefined && newAbility !== filters.ability) return null

  let score = 1000
  if (newNature === currentNature) score += 100
  if (newGender === currentGender) score += 50
  if (newAbility === currentAbility) score += 30

  return {
    pid: newPid,
    shinyValue: sv,
    isShiny: true,
    nature: newNature,
    ability: newAbility,
    gender: newGender,
    naturePreserved: newNature === currentNature,
    genderPreserved: newGender === currentGender,
    abilityPreserved: newAbility === currentAbility,
    score
  }
}
