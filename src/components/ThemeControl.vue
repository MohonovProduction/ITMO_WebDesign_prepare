<script setup>
import {ref,onMounted,onBeforeUnmount} from 'vue'
import ChoiceChips from './ChoiceChips.vue'
import {theme,setTheme,themeError} from '@/store/preferences'
const menu=ref(null)
function outside(event){if(!menu.value?.contains(event.target))menu.value?.removeAttribute('open')}
onMounted(()=>document.addEventListener('pointerdown',outside))
onBeforeUnmount(()=>document.removeEventListener('pointerdown',outside))
</script>
<template><details ref="menu" class="theme-control" @keydown.esc="menu.removeAttribute('open')"><summary class="btn-secondary btn-icon cursor-pointer list-none" aria-label="Настроить цветовую тему"><span class="material-symbols-rounded" aria-hidden="true">{{theme==='dark'?'dark_mode':theme==='light'?'light_mode':'contrast'}}</span><span class="sr-only">Цветовая тема</span></summary><div class="theme-panel"><p class="mb-3 text-sm font-bold">Цветовая тема</p><ChoiceChips :model-value="theme" :options="[{id:'system',label:'Системная'},{id:'light',label:'Светлая'},{id:'dark',label:'Тёмная'}]" label="Цветовая тема" @update:model-value="setTheme"/><p v-if="themeError" role="status" class="mt-3 text-xs">{{themeError}}</p></div></details></template>
<style scoped>
.theme-control{position:relative}.theme-panel{position:absolute;right:0;top:calc(100% + 12px);width:min(320px,calc(100vw - 32px));background:var(--color-surface);color:var(--color-text);border:1px solid var(--color-border);border-radius:var(--radius-panel);padding:var(--space-panel);box-shadow:var(--shadow-overlay);z-index:25}
</style>
