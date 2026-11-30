<script setup>
import SheetDialog from './SheetDialog.vue'
import {currentRelease} from '@/data/releases'
defineProps({modelValue:Boolean})
defineEmits(['update:modelValue'])
</script>
<template><SheetDialog :model-value="modelValue" title="Что нового?" @update:model-value="$emit('update:modelValue',$event)" v-slot="{close}"><p class="text-xs text-slate-500">{{currentRelease.date}}</p><h3 class="mt-2 text-lg font-bold">{{currentRelease.title}}</h3><ul class="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed"><li v-for="change in currentRelease.changes" :key="change">{{change}}</li></ul><p class="mt-4 text-xs text-slate-500">Это окно показывается один раз для каждой версии обновления на этом устройстве. Его можно открыть снова внизу сайта.</p><button class="btn-primary mt-5" @click="close">Понятно, продолжить</button></SheetDialog></template>
