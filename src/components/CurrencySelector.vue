<script setup>
import { SUPPORTED_CURRENCIES } from '../config/api.js'

defineProps({
  modelValue: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['update:modelValue'])
</script>

<template>
  <div class="flex flex-col">
    <label class="text-sm font-medium text-gray-500 mb-1">{{ label }}</label>
    <select
      :value="modelValue"
      :disabled="disabled"
      @change="$emit('update:modelValue', $event.target.value)"
      class="p-3 bg-white border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <option v-for="(name, code) in SUPPORTED_CURRENCIES" :key="code" :value="code">
        {{ code }} - {{ name }}
      </option>
    </select>
  </div>
</template>
