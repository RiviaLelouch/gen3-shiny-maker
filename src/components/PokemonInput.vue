<template>
  <div class="card">
    <div style="display: flex; justify-content: space-between; align-items: center;">
      <h2 style="margin-bottom: 0;">Pokemon Data</h2>
      <button class="btn-small btn-secondary" @click="$emit('clear')">Clear</button>
    </div>

    <div class="form-row">
      <div class="form-group" style="flex: 2;" ref="searchWrapper">
        <label>Species</label>
        <input
          type="text"
          v-model="speciesSearch"
          placeholder="Search Pokemon..."
          @focus="showDropdown = true"
          @input="showDropdown = true"
        >
        <div v-if="showDropdown && filteredSpecies.length > 0" class="species-dropdown">
          <div
            v-for="s in filteredSpecies"
            :key="s.id"
            class="species-option"
            @mousedown.prevent="selectSpecies(s)"
          >
            #{{ s.id }} {{ getSpeciesName(s) }}
            <span class="species-gender">{{ genderLabel(s.genderThreshold) }}</span>
          </div>
        </div>
      </div>
      <div v-if="modelValue.speciesId" style="align-self: center; color: var(--text-muted); font-size: 0.9rem; padding-top: 1.2rem;">
        {{ genderLabel(modelValue.genderThreshold) }}
      </div>
    </div>

    <div style="margin-top: 1rem;">
      <div class="form-row" style="margin-top: 0;">
        <div class="form-group" style="flex: 0 0 auto; min-width: auto;">
          <label>PID Input Method</label>
          <select v-model="pidMode">
            <option value="stats">Stat Readout (ATK/DEF/SPA/SPD)</option>
            <option value="hex">Direct Hex Input</option>
          </select>
        </div>
      </div>
    </div>

    <div v-if="pidMode === 'stats'">
      <div class="info-box">
        To read your Pokemon's PID, use the
        <a href="https://e-sh4rk.github.io/CodeGenerator/index_frlg.html" target="_blank">Code Generator</a>
        with the <strong>"Read Pokemon PID"</strong> task. It will display the PID encoded
        in the ATK, DEF, SPA, and SPD stats. Enter those values below.
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>ATK value</label>
          <input type="number" min="0" max="255" v-model.number="statAtk" placeholder="0-255">
        </div>
        <div class="form-group">
          <label>DEF value</label>
          <input type="number" min="0" max="255" v-model.number="statDef" placeholder="0-255">
        </div>
        <div class="form-group">
          <label>SPA value</label>
          <input type="number" min="0" max="255" v-model.number="statSpa" placeholder="0-255">
        </div>
        <div class="form-group">
          <label>SPD value</label>
          <input type="number" min="0" max="255" v-model.number="statSpd" placeholder="0-255">
        </div>
      </div>
    </div>

    <div v-else>
      <div class="form-row">
        <div class="form-group">
          <label>PID (Hex)</label>
          <input
            type="text"
            v-model="hexInput"
            placeholder="e.g. 495A9152"
            style="font-family: Consolas, Monaco, monospace;"
          >
        </div>
      </div>
    </div>

    <div v-if="computedPid !== null" style="margin-top: 0.8rem;">
      <span style="color: var(--text-muted); font-size: 0.85rem;">Computed PID: </span>
      <span class="pid-display">{{ pidHex }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { SPECIES, getSpeciesById } from '../data/species.js'
import { statsToPid, pidToHex } from '../core/shiny.js'

const props = defineProps({
  modelValue: { type: Object, required: true },
  language: { type: String, default: 'en' }
})

const emit = defineEmits(['update:modelValue', 'clear'])

const savedPidInput = JSON.parse(localStorage.getItem('ace-shiny-pid-input') || 'null')
const pidMode = ref(savedPidInput?.mode || 'stats')
const statAtk = ref(savedPidInput?.atk ?? null)
const statDef = ref(savedPidInput?.def ?? null)
const statSpa = ref(savedPidInput?.spa ?? null)
const statSpd = ref(savedPidInput?.spd ?? null)
const hexInput = ref(savedPidInput?.hex || '')
const initSpecies = props.modelValue.speciesId ? getSpeciesById(props.modelValue.speciesId) : null
const speciesSearch = ref(initSpecies ? `#${initSpecies.id} ${initSpecies.name[props.language] || initSpecies.name.en}` : '')
const showDropdown = ref(false)
const searchWrapper = ref(null)

function getSpeciesName(s) {
  return s.name[props.language] || s.name.en
}

const filteredSpecies = computed(() => {
  const raw = speciesSearch.value.replace(/^#/, '').trim()
  if (!raw) return SPECIES.filter(Boolean).slice(0, 30)
  const isNumeric = /^\d+$/.test(raw)
  if (isNumeric) {
    const num = parseInt(raw)
    return SPECIES.filter(s => s && String(s.id).startsWith(raw)).slice(0, 30)
  }
  const q = raw.toLowerCase()
  const lang = props.language
  return SPECIES.filter(s => {
    if (!s) return false
    return (s.name[lang] || s.name.en || '').toLowerCase().includes(q)
  }).slice(0, 30)
})

function selectSpecies(s) {
  speciesSearch.value = `#${s.id} ${getSpeciesName(s)}`
  showDropdown.value = false
  emit('update:modelValue', { ...props.modelValue, speciesId: s.id, genderThreshold: s.genderThreshold })
}

function genderLabel(t) {
  const labels = { 0: '100% ♂', 31: '87.5% ♂', 63: '75% ♂', 127: '50/50', 191: '75% ♀', 254: '100% ♀', 255: 'Genderless' }
  return labels[t] || '50/50'
}

const computedPid = computed(() => {
  if (pidMode.value === 'stats') {
    if (statAtk.value == null || statDef.value == null || statSpa.value == null || statSpd.value == null) return null
    return statsToPid(statAtk.value, statDef.value, statSpa.value, statSpd.value)
  } else {
    const cleaned = hexInput.value.replace(/^0x/i, '').trim()
    if (!/^[0-9a-fA-F]{1,8}$/.test(cleaned)) return null
    return parseInt(cleaned, 16) >>> 0
  }
})

const pidHex = computed(() => computedPid.value !== null ? pidToHex(computedPid.value) : '')

watch(computedPid, (val) => {
  if (val !== null) update('pid', val)
})

function savePidInput() {
  localStorage.setItem('ace-shiny-pid-input', JSON.stringify({
    mode: pidMode.value,
    atk: statAtk.value,
    def: statDef.value,
    spa: statSpa.value,
    spd: statSpd.value,
    hex: hexInput.value
  }))
}

watch([pidMode, statAtk, statDef, statSpa, statSpd, hexInput], savePidInput)

function update(key, value) {
  emit('update:modelValue', { ...props.modelValue, [key]: value })
}

watch(() => props.modelValue, (val) => {
  if (val.speciesId === null) {
    speciesSearch.value = ''
  }
  if (val.pid === null) {
    hexInput.value = ''
    statAtk.value = null
    statDef.value = null
    statSpa.value = null
    statSpd.value = null
    pidMode.value = 'stats'
    localStorage.removeItem('ace-shiny-pid-input')
  }
}, { deep: true })

function onClickOutside(e) {
  if (searchWrapper.value && !searchWrapper.value.contains(e.target)) {
    showDropdown.value = false
  }
}

onMounted(() => document.addEventListener('click', onClickOutside))
onUnmounted(() => document.removeEventListener('click', onClickOutside))
</script>

<style scoped>
.species-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 10;
  background: var(--bg-input);
  border: 1px solid var(--border);
  border-radius: 0 0 4px 4px;
  max-height: 200px;
  overflow-y: auto;
  width: 100%;
}

.species-option {
  padding: 0.4rem 0.7rem;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
}

.species-option:hover {
  background: rgba(255,255,255,0.1);
}

.species-gender {
  color: var(--text-muted);
  font-size: 0.8rem;
}

.form-group {
  position: relative;
}
</style>
