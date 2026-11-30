<script setup>
import {useWebProgressStore} from '@/store/webProgress'
const store=useWebProgressStore()
</script>
<template><p class="text-xs text-slate-500" role="status">{{store.storageError?'Не удалось сохранить прогресс — смотрите сообщение выше.':'Прогресс сохраняется в этом браузере на этом устройстве.'}} <span v-if="!store.storageError">Используйте ту же ссылку и обычный режим браузера.</span></p></template>
