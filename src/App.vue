<template>
  <div class="app-header">
    <h1>Gen 3 Shiny Maker</h1>
    <p>Make any Pokemon shiny via ACE — preserving your Original Trainer</p>
  </div>

  <div class="app-container">
    <div class="card">
      <h2>About</h2>
      <p>
        This tool helps you make any Pokemon shiny without changing the OT.
        It requires the execution of 3 scripts without looking at Box 10.
        You can also use it to change the nature or gender of a Pokemon.
      </p>
      <p style="margin-top: 0.6rem;">
        Inspired by
        <a href="https://www.youtube.com/@PapaJefeYT" target="_blank">Papa Jef&eacute;</a>
        and his videos on ACE for Pokemon FireRed and LeafGreen on Switch.
        To follow this guide, I recommend having watched and set up ACE as shown by him:
      </p>
      <ul style="margin: 0.4rem 0 0.6rem 1.2rem; line-height: 1.8;">
        <li><a href="https://youtu.be/2gzzreka6UA" target="_blank">youtu.be/2gzzreka6UA</a></li>
        <li><a href="https://youtu.be/fK4jxsuvAsk" target="_blank">youtu.be/fK4jxsuvAsk</a></li>
      </ul>
      <p>
        You will also need the
        <a href="https://e-sh4rk.github.io/CodeGenerator/index_frlg.html" target="_blank">e-sh4rk Code Generator</a>
        to convert the ARM code into box names, as this tool only generates the ARM code.
      </p>
    </div>

    <ConfigPanel v-model="config" />

    <TrainerInput v-model="trainer" />

    <PokemonInput
      v-model="pokemon"
      :language="config.language"
      @clear="clearPokemon"
    />

    <PokemonInfo
      v-if="pokemon.pid !== null"
      :pid="pokemon.pid"
      :tid="trainer.tid"
      :sid="trainer.sid"
      :gender-threshold="pokemon.genderThreshold"
      :language="config.language"
    />

    <SearchFilters
      v-model="filters"
      :can-search="canSearch"
      :language="config.language"
      :gender-threshold="pokemon.genderThreshold"
      @search="runSearch"
    />

    <SearchResults
      :results="searchResults"
      :selected-pid="selectedPid"
      :searched="hasSearched"
      :language="config.language"
      @select="selectedPid = $event"
    />

    <ScriptOutput
      v-if="selectedPid !== null"
      :selected-pid="selectedPid"
      :game="config.game"
      :language="config.language"
    />

  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import ConfigPanel from './components/ConfigPanel.vue'
import TrainerInput from './components/TrainerInput.vue'
import PokemonInput from './components/PokemonInput.vue'
import PokemonInfo from './components/PokemonInfo.vue'
import SearchFilters from './components/SearchFilters.vue'
import SearchResults from './components/SearchResults.vue'
import ScriptOutput from './components/ScriptOutput.vue'
import { searchShinyPids } from './core/pid-search.js'

const config = ref({
  game: 'firered',
  language: 'de'
})

const savedTrainer = JSON.parse(localStorage.getItem('ace-shiny-trainer') || 'null')
const trainer = ref(savedTrainer || { tid: 0, sid: 0 })

watch(trainer, (val) => {
  localStorage.setItem('ace-shiny-trainer', JSON.stringify(val))
}, { deep: true })

const savedPokemon = JSON.parse(localStorage.getItem('ace-shiny-pokemon') || 'null')
const pokemon = ref(savedPokemon || { speciesId: null, genderThreshold: 127, pid: null })

watch(pokemon, (val) => {
  localStorage.setItem('ace-shiny-pokemon', JSON.stringify(val))
}, { deep: true })

const filters = ref({
  nature: null,
  gender: null,
  ability: null,
  shinyOnly: true
})

const searchResults = ref([])
const selectedPid = ref(null)
const hasSearched = ref(false)

const canSearch = computed(() => {
  return trainer.value.tid >= 0 &&
         trainer.value.sid >= 0 &&
         pokemon.value.pid !== null
})


function clearPokemon() {
  localStorage.removeItem('ace-shiny-pokemon')
  localStorage.removeItem('ace-shiny-pid-input')
  pokemon.value = { speciesId: null, genderThreshold: 127, pid: null }
  searchResults.value = []
  selectedPid.value = null
  hasSearched.value = false
}

function runSearch() {
  if (!canSearch.value) return

  selectedPid.value = null
  hasSearched.value = true

  searchResults.value = searchShinyPids({
    tid: trainer.value.tid,
    sid: trainer.value.sid,
    currentPid: pokemon.value.pid,
    genderThreshold: pokemon.value.genderThreshold,
    filters: {
      nature: filters.value.nature,
      gender: filters.value.gender,
      ability: filters.value.ability,
      shinyOnly: filters.value.shinyOnly
    }
  })
}
</script>
