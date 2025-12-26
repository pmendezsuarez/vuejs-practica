<script setup>
import { APP_CONFIG } from '../config/app.js'
</script>

<template>
  <header class="app-header">
    <h1 class="app-title">
      {{ APP_CONFIG.name }}
    </h1>
    <p class="app-tagline">{{ APP_CONFIG.tagline }}</p>
  </header>
</template>
