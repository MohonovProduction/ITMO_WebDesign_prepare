import test from 'node:test'
import assert from 'node:assert/strict'
import {bugReportUrl,browserFromUserAgent} from '../src/utils/bugReport.js'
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

test('browser version uses the branded token rather than the shared engine', () => {
  const common = 'Mozilla/5.0 AppleWebKit/537.36 Chrome/142.0.0.0 Safari/537.36'
  for (const [ua, expected] of [
    [common, 'Chrome 142.0.0.0'],
    [common + ' Edg/142.0.3595.53', 'Edge 142.0.3595.53'],
    [common + ' OPR/124.0.5705.15', 'Opera 124.0.5705.15'],
    [common + ' SamsungBrowser/29.0', 'Samsung Internet 29.0'],
    [common + ' YaBrowser/25.10.0.0', 'Яндекс Браузер 25.10.0.0'],
    ['Mozilla/5.0 Version/18.6 Mobile/15E148 Safari/604.1', 'Safari 18.6'],
    ['Mozilla/5.0 CriOS/142.0.7444.53 Mobile/15E148 Safari/604.1', 'Chrome 142.0.7444.53'],
    ['Mozilla/5.0 FxiOS/145.0 Mobile/15E148 Safari/605.1.15', 'Firefox 145.0'],
    ['Mozilla/5.0 Firefox/145.0', 'Firefox 145.0'],
    ['Unknown', 'Не удалось определить'],
  ]) assert.equal(browserFromUserAgent(ua),expected)
})

test('report includes readable browser version and original UA for diagnosis', () => {
  const userAgent = 'Mozilla/5.0 Chrome/142.0.0.0 Safari/537.36'
  const text = new URL(bugReportUrl({userAgent})).searchParams.get('text')
  assert.ok(text.includes('Браузер: Chrome 142.0.0.0'))
  assert.ok(text.includes(`User-Agent: ${userAgent}`))
})
