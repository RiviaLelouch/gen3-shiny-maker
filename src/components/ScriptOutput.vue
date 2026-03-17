<template>
  <div id="script-output" class="card" v-if="selectedPid !== null">
    <h2>Step-by-Step Guide</h2>

    <ol class="step-list">
      <li>
        <strong>Place your Pokemon in Box 10 Slot 2.</strong>
      </li>

      <li>
        Copy <strong>Script A</strong> into the
        <a :href="codeGenUrl" target="_blank">e-sh4rk Code Generator</a>.
        Select your language/version and platform, then click "Generate".
        Note the Box 10 name.

        <div class="script-box">
          <button class="copy-btn" @click="copyWithFeedback('a', scriptA)">{{ copyState.a || 'Copy' }}</button>
          <pre class="script-pre">{{ scriptA }}</pre>
        </div>
      </li>

      <li>
        Copy <strong>Script B</strong> into the Code Generator the same way.
        Note the Box 10 name.

        <div class="script-box">
          <button class="copy-btn" @click="copyWithFeedback('b', scriptB)">{{ copyState.b || 'Copy' }}</button>
          <pre class="script-pre">{{ scriptB }}</pre>
        </div>
      </li>

      <li>
        <strong>If Box 10 names differ:</strong> Add <code>0xFF00</code> on the left side of both scripts.
        Insert it roughly at line <em>(total box names − 9)</em> from the bottom.
        For example, with 11 box names, insert <code>0xFF00</code> before the last 2 lines.
        If done correctly, both scripts should show the same Box 10 name (e.g. <code>AAA&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</code>).
      </li>

      <li>
        Once Box 10 names match, enter the box names from <strong>Script A</strong> into your game.
      </li>

      <li>
        <strong>Save your game.</strong>
      </li>

      <li>
        <strong>Execute Script A</strong> (ACE).
        <span class="warning-text">Do NOT view Box 10 until all 3 scripts are done. Do not save until verified.</span>
      </li>

      <li>
        Enter the box names from <strong>Script B</strong>
        (switch from Box 14 to Box 1 and back to avoid viewing Box 10), then execute.
      </li>

      <li>
        Enter <strong>Script A</strong> box names again (without viewing Box 10) and execute.
      </li>

      <li>
        Check Box 10 for your Pokemon.
        <ul class="result-list">
          <li><strong>Bad Egg →</strong> Reset. You likely made a typo.</li>
          <li><strong>Not shiny →</strong> Reset. You likely made a typo.</li>
          <li><strong>Shiny →</strong> Verify it matches what you wanted, then save!</li>
        </ul>
      </li>
    </ol>
  </div>
</template>

<script setup>
import { computed, reactive } from 'vue'
import { pidToHex } from '../core/shiny.js'
import { generateScriptA, generateScriptB, getCodeGeneratorUrl } from '../core/script-gen.js'
import { getOffsets } from '../data/offsets.js'

const props = defineProps({
  selectedPid: { type: Number, default: null },
  game: { type: String, required: true },
  language: { type: String, required: true }
})

const offsets = computed(() => getOffsets(props.game, props.language))
const codeGenUrl = computed(() => getCodeGeneratorUrl(props.game))

const scriptA = computed(() => {
  if (!offsets.value) return 'Offsets not available for this game/language combination.'
  return generateScriptA(offsets.value)
})

const scriptB = computed(() => {
  if (!offsets.value || props.selectedPid === null) return ''
  return generateScriptB(props.selectedPid, offsets.value)
})

const copyState = reactive({})

function copyWithFeedback(key, text) {
  navigator.clipboard.writeText(text).catch(() => {
    const ta = document.createElement('textarea')
    ta.value = text
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    document.body.removeChild(ta)
  })
  copyState[key] = 'Copied!'
  setTimeout(() => { copyState[key] = '' }, 1500)
}
</script>
