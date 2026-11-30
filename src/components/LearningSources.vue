<script setup>
defineProps({sources:{type:Array,default:() => []}})
</script>
<template><aside v-if="sources.length" class="mt-4 text-xs text-slate-500"><p>Дополнительное пояснение по официальным источникам, не конспект преподавателя.</p><ul class="mt-2 flex flex-wrap gap-3"><li v-for="source in sources" :key="source.url"><a :href="source.url" target="_blank" rel="noreferrer" class="text-brand-700 underline">{{ source.label }} ↗</a></li></ul></aside></template>
