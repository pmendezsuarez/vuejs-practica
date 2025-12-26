<script setup>
defineProps({
  message: {
    type: String,
    default: 'Loading exchange rates...',
  },
})
</script>

<template>
  <div class="loading-container">
    <div class="loading-spinner">⌛</div>
    <p class="loading-text">{{ message }}</p>
  </div>
</template>
