<template>
  <div class="card" v-if="pid !== null">
    <h2>Current Pokemon Properties</h2>
    <div class="pokemon-info">
      <div class="pokemon-info-item">
        <div class="label">PID</div>
        <div class="value pid-display">{{ pidHex }}</div>
      </div>
      <div class="pokemon-info-item">
        <div class="label">Nature</div>
        <div class="value">{{ natureName }}</div>
      </div>
      <div class="pokemon-info-item">
        <div class="label">Gender</div>
        <div class="value">{{ genderDisplay }}</div>
      </div>
      <div class="pokemon-info-item">
        <div class="label">Ability Slot</div>
        <div class="value">{{ ability === 0 ? 'First (0)' : 'Second (1)' }}</div>
      </div>
      <div class="pokemon-info-item">
        <div class="label">Shiny?</div>
        <div class="value">
          <span v-if="shiny" style="color: var(--accent2);">Yes (SV={{ shinyValue }})</span>
          <span v-else style="color: var(--text-muted);">No (SV={{ shinyValue }})</span>
        </div>
      </div>
      <div class="pokemon-info-item">
        <div class="label">Substruct Order</div>
        <div class="value mono">{{ substructOrder }} ({{ substructLabel }})</div>
      </div>
    </div>
    <div v-if="shiny" class="info-box" style="margin-top: 0.8rem;">
      This Pokemon is already shiny! You don't need to modify it.
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { pidToHex, getShinyValue, isShiny, getNatureIndex, getAbilitySlot, getGender, getSubstructOrder } from '../core/shiny.js'
import { NATURES } from '../data/natures.js'

const SUBSTRUCT_ORDERS = [
  'GAEM','GAME','GEAM','GEMA','GMAE','GMEA',
  'AGEM','AGME','AEGM','AEMG','AMGE','AMEG',
  'EGAM','EGMA','EAGM','EAMG','EMGA','EMAG',
  'MGAE','MGEA','MAGE','MAEG','MEGA','MEAG'
]

const props = defineProps({
  pid: { type: Number, default: null },
  tid: { type: Number, default: 0 },
  sid: { type: Number, default: 0 },
  genderThreshold: { type: Number, default: 127 },
  language: { type: String, default: 'en' }
})

const pidHex = computed(() => pidToHex(props.pid))
const shinyValue = computed(() => getShinyValue(props.tid, props.sid, props.pid))
const shiny = computed(() => isShiny(props.tid, props.sid, props.pid))
const natureIndex = computed(() => getNatureIndex(props.pid))
const ability = computed(() => getAbilitySlot(props.pid))
const gender = computed(() => getGender(props.pid, props.genderThreshold))
const substructOrder = computed(() => getSubstructOrder(props.pid))
const substructLabel = computed(() => SUBSTRUCT_ORDERS[substructOrder.value])

const natureName = computed(() => {
  const n = NATURES[natureIndex.value]
  return n ? (n.name[props.language] || n.name.en) : `#${natureIndex.value}`
})

const genderDisplay = computed(() => {
  const map = { male: 'Male', female: 'Female', genderless: 'Genderless' }
  return map[gender.value] || gender.value
})
</script>
