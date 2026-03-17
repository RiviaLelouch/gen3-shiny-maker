<template>
  <div class="card">
    <h2>Trainer Data</h2>
    <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 0.5rem;">
      Your Trainer ID is visible on your Trainer Card. The Secret ID can be obtained via a
      <a href="https://e-sh4rk.github.io/CodeGenerator/index_frlg.html" target="_blank">separate ACE script</a>.
    </p>
    <div class="form-row">
      <div class="form-group">
        <label>Trainer ID (TID)</label>
        <input
          type="number"
          min="0"
          max="65535"
          :value="modelValue.tid"
          @input="update('tid', clamp($event.target.value, 0, 65535))"
          placeholder="0-65535"
        >
      </div>
      <div class="form-group">
        <label>Secret ID (SID)</label>
        <input
          type="number"
          min="0"
          max="65535"
          :value="modelValue.sid"
          @input="update('sid', clamp($event.target.value, 0, 65535))"
          placeholder="0-65535"
        >
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: { type: Object, required: true }
})

const emit = defineEmits(['update:modelValue'])

function clamp(val, min, max) {
  const n = parseInt(val) || 0
  return Math.max(min, Math.min(max, n))
}

function update(key, value) {
  emit('update:modelValue', { ...props.modelValue, [key]: value })
}
</script>
