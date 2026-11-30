import test from 'node:test'
import assert from 'node:assert/strict'
import {bugReportUrl} from '../src/utils/bugReport.js'
import {formatStudyText} from '../src/utils/typography.js'

test('bug report drafts target the author and omit query parameters', () => {
  const url = new URL(bugReportUrl({origin:'https://example.com',pathname:'/web/',hash:'#/theory?private=value',release:'test',theme:'dark',width:390,height:844,userAgent:'Test Browser'}))
  assert.equal(url.hostname,'t.me')
  assert.equal(url.pathname,'/mohonovproduction')
  const text = url.searchParams.get('text')
  assert.ok(text.includes('https://example.com/web/#/theory'))
  assert.ok(text.includes('390 × 844'))
  assert.ok(text.includes('Test Browser'))
  assert.ok(!text.includes('private'))
})

test('short words and longer prepositions stay with the next word', () => {
  const result = formatStudyText('В и на сайте для дизайнера, через пример и перед экзаменом.')
  for (const phrase of ['В\u00a0и\u00a0на\u00a0сайте', 'для\u00a0дизайнера','через\u00a0пример','перед\u00a0экзаменом']) assert.ok(result.includes(phrase),result)
  assert.ok(!formatStudyText('Это\nновая строка').includes('\u00a0новая'))
})
