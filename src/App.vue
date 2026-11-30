<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import AppHeader from '@/components/AppHeader.vue'
import DailyWarmup from '@/components/DailyWarmup.vue'
import ProgressToast from '@/components/ProgressToast.vue'
import { useWebProgressStore } from '@/store/webProgress'
import {PROGRESS_KEY} from '@/utils/webProgress'
import {currentRelease} from '@/data/releases'
import WhatsNew from '@/components/WhatsNew.vue'
import StorageStatus from '@/components/StorageStatus.vue'

const store = useWebProgressStore()
const newsOpen=ref(!store.seenReleases.includes(currentRelease.id))
function sync(event){if(event.type==='focus'||event.key===PROGRESS_KEY||event.key===null)store.syncFromStorage()}

onMounted(() => {
  store.recordPrepDay()
  store.persist()
  if(newsOpen.value)store.markReleaseSeen(currentRelease.id)
  window.addEventListener('storage',sync)
  window.addEventListener('focus',sync)
})
onBeforeUnmount(() => {window.removeEventListener('storage',sync);window.removeEventListener('focus',sync)})
</script>

<template>
  <AppHeader />
  <WhatsNew v-model="newsOpen" />
  <DailyWarmup :enabled="!newsOpen" />
  <ProgressToast />
  <p v-if="store.storageError" role="status" class="mx-auto mt-4 w-full max-w-5xl rounded-xl bg-amber-50 p-4 text-sm text-amber-900">{{ store.storageError }}</p>

  <main id="main-content" tabindex="-1" class="mx-auto w-full max-w-5xl flex-1 px-4 pb-24 pt-28 sm:px-6 sm:pt-32">
    <RouterView v-slot="{ Component }">
      <Transition name="fade" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
  </main>

  <footer class="app-footer">
    <div class="mx-auto flex w-full max-w-5xl flex-col items-center gap-3 px-4 py-6 text-center sm:px-6">
      <p class="text-sm font-medium text-slate-600">Разработано с любовью к дизайну <span class="material-symbols-rounded text-gradient" style="font-size: 1.6rem">favorite</span></p>
      <p class="text-xs text-slate-400">Университет ИТМО, Санкт-Петербург, 2026</p>
      <nav aria-label="Контакты и исходный код" class="flex flex-wrap justify-center gap-3">
        <a href="https://github.com/MohonovProduction/ITMO_WebDesign_prepare" target="_blank" rel="noopener noreferrer" class="btn-secondary"><span class="material-symbols-rounded" aria-hidden="true">code</span>GitHub проекта</a>
        <a href="https://t.me/mohonovschannel" target="_blank" rel="noopener noreferrer" class="btn-secondary"><span class="material-symbols-rounded" aria-hidden="true">send</span>Мой Telegram</a>
      </nav>
      <StorageStatus/>
      <button class="btn-secondary" @click="newsOpen = true">Что нового?</button>
    </div>
  </footer>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}
.fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}
.fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
