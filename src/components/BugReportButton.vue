<script setup>
import { bugReportUrl } from '@/utils/bugReport'
import { currentRelease } from '@/data/releases'
import { effectiveTheme } from '@/store/preferences'
import { ref } from 'vue'
defineProps({ showLabel: { type:Boolean, default:false } })
const href = ref('https://t.me/mohonovproduction')
function prepare(event) {
  href.value = bugReportUrl({
    origin:location.origin, pathname:location.pathname, hash:location.hash,
    release:currentRelease.id, theme:effectiveTheme.value,
    width:window.innerWidth, height:window.innerHeight, userAgent:navigator.userAgent,
  })
  event.currentTarget.href = href.value
}
</script>
<template>
  <a :href="href" class="btn-secondary" :class="{ 'btn-icon':!showLabel }" target="_blank" rel="noopener noreferrer" aria-label="Сообщить об ошибке в Telegram" title="Сообщить об ошибке — в Telegram откроется черновик с адресом страницы и данными браузера" @pointerdown="prepare" @focus="prepare" @click="prepare">
    <span class="material-symbols-rounded" aria-hidden="true">bug_report</span>
    <span v-if="showLabel">Сообщить об ошибке</span>
  </a>
</template>
