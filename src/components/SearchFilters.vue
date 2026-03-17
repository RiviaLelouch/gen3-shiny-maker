<template>
  <div class="card">
    <h2>Search Filters</h2>
    <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 0.5rem;">
      Filter PID candidates by desired properties.
    </p>
    <div class="form-row">
      <div class="form-group">
        <label>Nature</label>
        <select :value="modelValue.nature" @change="update('nature', $event.target.value === '' ? null : parseInt($event.target.value))">
          <option value="">Any Nature</option>
          <option v-for="n in natures" :key="n.id" :value="n.id">
            {{ n.name[language] || n.name.en }}
            {{ n.plus ? `(+${statLabel(n.plus)} -${statLabel(n.minus)})` : '(neutral)' }}
          </option>
        </select>
      </div>
      <div class="form-group">
        <label>Gender</label>
        <select :value="modelValue.gender" @change="update('gender', $event.target.value || null)" :disabled="genderFixed">
          <option value="">Any Gender</option>
          <option value="male" v-if="!genderFixed">Male</option>
          <option value="female" v-if="!genderFixed">Female</option>
        </select>
      </div>
      <div class="form-group">
        <label>Ability Slot</label>
        <select :value="modelValue.ability" @change="update('ability', $event.target.value === '' ? null : parseInt($event.target.value))">
          <option value="">Any</option>
          <option :value="0">First (0)</option>
          <option :value="1">Second (1)</option>
        </select>
      </div>
    </div>
    <div style="margin-top: 1rem; display: flex; align-items: center; gap: 1rem; flex-wrap: wrap;">
      <button @click="$emit('search')" :disabled="!canSearch">
        Search PIDs
      </button>
      <label style="display: flex; align-items: center; gap: 0.4rem; font-size: 0.9rem; cursor: pointer;">
        <input type="checkbox" :checked="modelValue.shinyOnly !== false" @change="update('shinyOnly', $event.target.checked)">
        Shiny only
      </label>
      <span v-if="!canSearch" style="color: var(--text-muted); font-size: 0.85rem;">
        Please enter TID, SID and PID first
      </span>
    </div>
  </div>
</template>

<script setup>
import { computed, watch } from 'vue'
import { NATURES } from '../data/natures.js'

const props = defineProps({
  modelValue: { type: Object, required: true },
  canSearch: { type: Boolean, default: false },
  language: { type: String, default: 'en' },
  genderThreshold: { type: Number, default: 127 }
})

const genderFixed = computed(() => [0, 254, 255].includes(props.genderThreshold))

const emit = defineEmits(['update:modelValue', 'search'])

const natures = NATURES

function statLabel(stat) {
  const map = { atk: 'ATK', def: 'DEF', spa: 'SPA', spd: 'SPD', spe: 'SPE' }
  return map[stat] || stat
}

function update(key, value) {
  emit('update:modelValue', { ...props.modelValue, [key]: value })
}

watch(genderFixed, (fixed) => {
  if (fixed && props.modelValue.gender !== null) {
    update('gender', null)
  }
})
</script>
