<script setup>
import { onMounted, ref, watch } from 'vue'
import { useWebProgressStore } from '@/store/webProgress'
import { localDay } from '@/utils/webProgress'
import { semanticsExercises, formsExercises } from '@/data/htmlExercises'
import { teamExercises } from '@/data/teamLanguage'
import { chooseWarmup } from '@/utils/warmupSelection'
import SheetDialog from './SheetDialog.vue'
import QuestionQuiz from './QuestionQuiz.vue'
const store = useWebProgressStore()
const props=defineProps({enabled:{type:Boolean,default:true}})
const open = ref(false)
const answered = ref(false)
const questions = [...semanticsExercises, ...formsExercises, ...teamExercises]
const day = localDay()
const question = chooseWarmup(questions, store.marks)
function maybeOpen(){if(props.enabled && store.warmupDay!==day){store.dismissWarmup(day);open.value=true}}
onMounted(maybeOpen)
watch(() => props.enabled,maybeOpen)
</script>
<template>
  <SheetDialog v-model="open" title="Докажите, что вы не робот" v-slot="{close}"><p class="mb-4 text-sm text-slate-600">Учебная разминка дня. Один вопрос — и можно продолжать. Её можно пропустить.</p><QuestionQuiz :questions="[question]" quiz-id="daily" title="Вопрос дня" daily @answered="answered = true" @open-theory="open = false" /><button class="btn-primary mt-4" @click="close">{{ answered ? 'Продолжить обучение' : 'Пропустить' }}</button></SheetDialog>
</template>
