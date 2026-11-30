import { defineStore } from 'pinia'
import { loadWebProgress, updateWebProgress, localDay } from '../utils/webProgress.js'
const storage = {getItem:key => window.localStorage.getItem(key),setItem:(key,value) => window.localStorage.setItem(key,value)}
const addDay = data => { const day=localDay(); if (!data.prepDays.includes(day)) data.prepDays.push(day) }
export const useWebProgressStore = defineStore('webdesign-progress', {
  state:() => {const loaded=loadWebProgress(storage);return {...loaded.data,storageError:loaded.error,readBlocked:!!loaded.error,lastSavedAt:null}},
  actions:{
    commit(change) {
      const memoryOnly = !!this.storageError || this.readBlocked
      const result = updateWebProgress(storage,this.$state,change,memoryOnly)
      const previousError = this.storageError
      this.$patch(state => {for(const [key,value] of Object.entries(result.data))state[key]=value})
      this.readBlocked ||= result.readBlocked
      this.storageError = result.error || (memoryOnly ? previousError : '')
      if (!this.storageError) this.lastSavedAt = Date.now()
    },
    syncFromStorage() {
      if (this.storageError) return
      const loaded=loadWebProgress(storage)
      if (loaded.error) {this.storageError=loaded.error;this.readBlocked=true;return}
      this.$patch(state => {for(const [key,value] of Object.entries(loaded.data))state[key]=value})
    },
    persist(){ this.commit(data => { data.prepDays=[...new Set([...data.prepDays,...this.prepDays])] }) },
    recordPrepDay(){ addDay(this) },
    markCard(id,status){this.commit(data => {data.marks[id]=status;addDay(data)})},
    resetCards(ids){this.commit(data => ids.forEach(id => delete data.marks[id]))},
    saveCardSession(session){this.commit(data => {data.cardSession=session})},
    setCourseworkItem(id,checked){this.commit(data => {if(checked)data.coursework[id]=true;else delete data.coursework[id]})},
    resetCoursework(){this.commit(data => {data.coursework={}})},
    setLearned(ids,learned){this.commit(data => {data.learnedTopics=learned ? [...new Set([...data.learnedTopics,...ids])] : data.learnedTopics.filter(id => !ids.includes(id));addDay(data)})},
    recordExercise(id,correct){this.commit(data => {const old=data.exercises[id]||{attempts:0,correctAttempts:0};data.exercises[id]={attempts:old.attempts+1,correctAttempts:old.correctAttempts+Number(correct),at:Date.now()};addDay(data)})},
    rememberActivity(path,label){this.commit(data => {data.lastActivity={path,label,at:Date.now()}})},
    dismissWarmup(day=localDay()){this.commit(data => {data.warmupDay=day})},
    markReleaseSeen(id){this.commit(data => {data.seenReleases=[...new Set([...data.seenReleases,id])]})},
    saveAttempt(item){let saved=false;this.commit(data => {if(data.attempts.some(a => a.id===item.id))return;data.attempts.push(item);addDay(data);saved=true});return saved},
  },
})
