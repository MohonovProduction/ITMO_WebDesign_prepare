<script setup>
defineProps({ modelValue: { type: String, required: true }, options: { type: Array, required: true }, label: { type: String, required: true } })
const emit = defineEmits(['update:modelValue'])
</script>
<template>
  <div role="group" :aria-label="label" class="flex flex-wrap gap-2">
    <button v-for="option in options" :key="option.id" type="button" :aria-pressed="modelValue === option.id" class="choice-chip min-h-11 rounded-full px-4 py-2 text-sm font-semibold" @click="emit('update:modelValue', option.id)">{{ option.label }}</button>
  </div>
</template>
