<script setup>
import { useCurrencyStore } from '../stores/currency.js'
import { DEFAULT_CURRENCIES } from '../config/api.js'

const store = useCurrencyStore()

const handleAmountChange = (event) => {
  store.setAmount(event.target.value)
}
</script>

<template>
  <div class="currency-header">
    <div class="form-grid">
      <div class="form-group">
        <label class="form-label">Amount</label>
        <input
          :value="store.amount"
          @input="handleAmountChange"
          type="number"
          min="0"
          step="0.01"
          class="form-input"
        />
      </div>

      <div class="form-group">
        <label class="form-label">Base Currency</label>
        <select
          :value="store.baseCurrency"
          @change="store.setBaseCurrency($event.target.value)"
          class="form-select"
        >
          <option v-for="currency in DEFAULT_CURRENCIES" :key="currency" :value="currency">
            {{ currency }}
          </option>
        </select>
      </div>
    </div>

    <div v-if="store.error" class="error-message">
      <p>{{ store.error }}</p>
    </div>
  </div>
</template>
