import test from 'node:test'
import assert from 'node:assert/strict'
import {webTheory,archivedTheory,examReferenceLabel} from '../src/data/webTheory.js'
import {currentTechExam,newExamDetails} from '../src/data/examUpdate.js'
import {theoryForTopic} from '../src/data/theoryTopics.js'
import {loadWebProgress,saveWebProgress,updateWebProgress,sanitizeProgress} from '../src/utils/webProgress.js'
import {resolveTheme} from '../src/store/preferences.js'
import {currentRelease} from '../src/data/releases.js'
test('new numbering preserves original topic identities and all 31 active questions',() => {
  assert.equal(webTheory.filter(t => t.trackId==='tech').length,20)
  assert.equal(webTheory.filter(t => t.trackId==='ux').length,11)
  assert.equal(webTheory.find(t => t.id==='tech-2').number,1)
  assert.equal(webTheory.find(t => t.id==='tech-4').number,9)
  assert.equal(archivedTheory.length,5)
  assert.equal(examReferenceLabel('tech-5'),'Технология №10')
  assert.ok(examReferenceLabel('tech-1').startsWith('Доп. тема:'))
  assert.equal(new Set(webTheory.map(t => t.id)).size,31)
  for(const [id] of currentTechExam) assert.ok(webTheory.some(t => t.id===id))
  for(const [id,d] of Object.entries(newExamDetails)) {
    assert.ok(d.answerOutline.length>=4 && d.pitfalls.length && d.sources.length)
    assert.ok(theoryForTopic(d.theme).lessons.some(t => t.id===id))
  }
})
test('two tabs change different records without overwriting newer progress or undoing deletions',() => {
  let raw=null
  const storage={getItem:() => raw,setItem:(key,value) => {raw=value}}
  const staleTab=sanitizeProgress(null)
  updateWebProgress(storage,staleTab,d => {d.marks.a='known'})
  updateWebProgress(storage,staleTab,d => {d.coursework.one=true})
  updateWebProgress(storage,staleTab,d => {d.learnedTopics.push('css.type')})
  updateWebProgress(storage,staleTab,d => {delete d.marks.a})
  updateWebProgress(storage,staleTab,d => {d.marks.b='unknown'})
  const data=loadWebProgress(storage).data
  assert.deepEqual(data.marks,{b:'unknown'})
  assert.deepEqual(data.coursework,{one:true})
  assert.deepEqual(data.learnedTopics,['css.type'])
})
test('corrupt persisted data is not overwritten by a new action',() => {
  let writes=0
  const result=updateWebProgress({getItem:()=>'{broken',setItem:()=>writes++},sanitizeProgress({marks:{old:'known'}}),d => {d.marks.new='known'})
  assert.ok(result.error)
  assert.equal(writes,0)
  assert.equal(result.data.marks.old,'known')
})
test('release acknowledgements are per release and preserve old scores and marks',() => {
  let raw=null
  const storage={getItem:() => raw,setItem:(key,value) => {raw=value}}
  saveWebProgress(storage,{marks:{'css-grid':'known'},attempts:[{id:'old',at:1,score:4,topics:['tech-2']}],seenReleases:[currentRelease.id]})
  const data=loadWebProgress(storage).data
  assert.ok(data.seenReleases.includes(currentRelease.id))
  assert.ok(!data.seenReleases.includes('next-release'))
  assert.equal(data.attempts[0].topics[0],'tech-2')
  assert.equal(data.marks['css-grid'],'known')
})
test('system theme follows OS but manual preference wins',() => {
  assert.equal(resolveTheme('system',true),'dark')
  assert.equal(resolveTheme('system',false),'light')
  assert.equal(resolveTheme('light',true),'light')
  assert.equal(resolveTheme('dark',false),'dark')
})
