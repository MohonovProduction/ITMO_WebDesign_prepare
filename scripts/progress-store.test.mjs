import test from 'node:test'
import assert from 'node:assert/strict'
import {createPinia} from 'pinia'
import {useWebProgressStore} from '../src/store/webProgress.js'
test('store replaces maps so removed marks stay removed locally and in another tab',() => {
  const values=new Map()
  globalThis.window={localStorage:{getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value)}}
  try{
    const first=useWebProgressStore(createPinia()), second=useWebProgressStore(createPinia())
    first.setCourseworkItem('one',true)
    second.setCourseworkItem('two',true)
    first.syncFromStorage()
    assert.deepEqual({...first.coursework},{one:true,two:true})
    first.setCourseworkItem('one',false)
    assert.equal(first.coursework.one,undefined)
    second.syncFromStorage()
    assert.equal(second.coursework.one,undefined)
    assert.equal(second.coursework.two,true)
    second.resetCoursework()
    assert.deepEqual({...second.coursework},{})
    first.markCard('css-grid','known');first.resetCards(['css-grid'])
    assert.equal(first.marks['css-grid'],undefined)
    const restarted=useWebProgressStore(createPinia())
    assert.deepEqual({...restarted.coursework},{})
    assert.deepEqual({...restarted.marks},{})
  }finally{delete globalThis.window}
})
