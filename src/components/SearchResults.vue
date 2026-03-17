<template>
  <div class="card" v-if="results.length > 0">
    <h2>PID Candidates</h2>
    <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 0.5rem;">
      Top {{ results.length }} results.
      <span class="tag tag-success">preserved</span> = same as current
    </p>
    <div style="overflow-x: auto;">
      <table class="results-table">
        <thead>
          <tr>
            <th></th>
            <th>PID</th>
            <th>Nature</th>
            <th>Gender</th>
            <th>Ability</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(c, i) in results"
            :key="c.pid"
            :class="{ selected: selectedPid === c.pid }"
            @click="selectCandidate(c.pid)"
            style="cursor: pointer;"
          >
            <td>{{ i + 1 }}</td>
            <td class="mono">{{ formatPid(c.pid) }}</td>
            <td>
              {{ natureName(c.nature) }}
              <span v-if="c.naturePreserved" class="tag tag-success">preserved</span>
            </td>
            <td>
              {{ genderLabel(c.gender) }}
              <span v-if="c.genderPreserved" class="tag tag-success">preserved</span>
            </td>
            <td>
              {{ c.ability }}
              <span v-if="c.abilityPreserved" class="tag tag-success">preserved</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
  <div class="card" v-else-if="searched">
    <h2>Search Results</h2>
    <p style="color: var(--warning);">
      No PID candidates found matching your filters.
      Try relaxing the nature or gender filters.
    </p>
  </div>
</template>

<script setup>
import { nextTick } from 'vue'
import { pidToHex } from '../core/shiny.js'
import { NATURES } from '../data/natures.js'

const props = defineProps({
  results: { type: Array, default: () => [] },
  selectedPid: { type: Number, default: null },
  searched: { type: Boolean, default: false },
  language: { type: String, default: 'en' }
})

const emit = defineEmits(['select'])

function selectCandidate(pid) {
  emit('select', pid)
  nextTick(() => {
    const scripts = document.querySelector('#script-output')
    if (scripts) scripts.scrollIntoView({ behavior: 'smooth' })
  })
}

function formatPid(pid) {
  return pidToHex(pid)
}

function natureName(idx) {
  const n = NATURES[idx]
  return n ? (n.name[props.language] || n.name.en) : `#${idx}`
}

function genderLabel(g) {
  return { male: 'Male', female: 'Female', genderless: '-' }[g] || g
}
</script>
