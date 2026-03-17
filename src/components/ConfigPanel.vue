<template>
  <div class="card">
    <h2>Game Configuration</h2>
    <p style="color: var(--warning); font-size: 0.85rem; margin-bottom: 0.5rem;">
      Only tested with the German version. Other languages should work but are unverified.
    </p>
    <div class="form-row">
      <div class="form-group">
        <label>Game Version</label>
        <select :value="modelValue.game" @change="update('game', $event.target.value)">
          <option v-for="g in games" :key="g.id" :value="g.id">{{ g.name }}</option>
        </select>
      </div>
      <div class="form-group">
        <label>Language</label>
        <select :value="modelValue.language" @change="update('language', $event.target.value)">
          <option v-for="l in languages" :key="l.id" :value="l.id">{{ l.name }}</option>
        </select>
      </div>
    </div>
    <div v-if="!supported" class="warning-box" style="margin-top: 0.8rem;">
      This game/language combination is not yet supported. The required memory offsets have not been researched yet.
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { SUPPORTED_GAMES, SUPPORTED_LANGUAGES, isSupported } from '../data/offsets.js'

const props = defineProps({
  modelValue: { type: Object, required: true }
})

const emit = defineEmits(['update:modelValue'])

const games = SUPPORTED_GAMES
const languages = SUPPORTED_LANGUAGES

const supported = computed(() => isSupported(props.modelValue.game, props.modelValue.language))

function update(key, value) {
  emit('update:modelValue', { ...props.modelValue, [key]: value })
}
</script>
