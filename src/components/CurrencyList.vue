<script setup>
import CurrencyCard from './CurrencyCard.vue'

defineProps({
  currencies: {
    type: Array,
    required: true,
  },
})

defineEmits(['toggle-favorite'])
</script>

<template>
  <div class="currency-list">
    <CurrencyCard
      v-for="currency in currencies"
      :key="currency.code"
      :code="currency.code"
      :converted-amount="currency.convertedAmount"
      :is-favorite="currency.isFavorite"
      @toggle-favorite="$emit('toggle-favorite', currency.code)"
    />
  </div>
</template>
