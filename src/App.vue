<script setup>
import { onMounted } from 'vue'
import { useCurrencyStore } from './stores/currency.js'
import AppHeader from './components/AppHeader.vue'
import CurrencyHeader from './components/CurrencyHeader.vue'
import CurrencyList from './components/CurrencyList.vue'
import LoadingSpinner from './components/LoadingSpinner.vue'

const store = useCurrencyStore()

onMounted(() => {
  store.fetchRates()
})

const handleToggleFavorite = (code) => {
  store.toggleFavorite(code)
}
</script>

<template>
  <div class="app-container">
    <div class="content-wrapper">
      <AppHeader />
      <CurrencyHeader />

      <LoadingSpinner v-if="store.loading" message="Fetching latest exchange rates..." />

      <CurrencyList
        v-else
        :currencies="store.sortedRates"
        @toggle-favorite="handleToggleFavorite"
      />
    </div>
  </div>
</template>
