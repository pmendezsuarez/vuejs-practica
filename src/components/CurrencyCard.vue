<script setup>
import { formatCurrency } from '../utils/currency.js'

const props = defineProps({
  code: {
    type: String,
    required: true,
  },
  convertedAmount: {
    type: Number,
    required: true,
  },
  isFavorite: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['toggle-favorite'])

const formattedValue = formatCurrency(props.convertedAmount)
</script>

<template>
  <div class="currency-card" :class="{ 'currency-card--favorite': isFavorite }">
    <div class="currency-info">
      <p class="currency-code">{{ code }}</p>
      <p class="currency-value">{{ formattedValue }}</p>
    </div>

    <button
      @click="emit('toggle-favorite')"
      class="favorite-button"
      :title="isFavorite ? 'Remove from favorites' : 'Add to favorites'"
    >
      {{ isFavorite ? '⭐' : '☆' }}
    </button>
  </div>
</template>
