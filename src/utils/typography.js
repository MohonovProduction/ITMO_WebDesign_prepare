import tipograph from '../vendor/tipograph.js'
const tp = tipograph({
  language: 'russian', format: 'html', options: { dash: 'em' },
  // Mathematical/code examples must not acquire replacement symbols.
  presets: ['quotes', 'hyphens', 'spaces', () => [
    [/(?<![А-Яа-яЁё])([А-Яа-яЁё]{1,2}|без|для|над|под|при|про|через|перед|между|после)[ \t]+(?=\S)/giu, '$1\u00a0'],
    [/ +— /g, '\u00a0— '],
  ]],
})
const cache = new Map()
export function formatStudyText(text = '') {
  if (cache.has(text)) return cache.get(text)
  const protectedParts = []
  const safe = text.replace(/```[\s\S]*?```|`[^`\n]+`|\b[\w-]+=(?:"[^"]*"|'[^']*')|https?:\/\/[^\s<>]+/g, value => {
    protectedParts.push(value)
    return `\uE000${protectedParts.length - 1}\uE001`
  })
  const result = tp(safe).replace(/\uE000(\d+)\uE001/g, (_, index) => protectedParts[Number(index)])
  if (cache.size >= 512) cache.clear()
  cache.set(text,result)
  return result
}
export function studyTextBlocks(text = '') {
  const formatted = formatStudyText(text)
  const result = []
  const inlineParts = value => value.split(/(`[^`]+`)/g).filter(Boolean).map(part => ({ type:part.startsWith('`') && part.endsWith('`') ? 'code' : 'text', value:part.startsWith('`') && part.endsWith('`') ? part.slice(1,-1) : part }))
  const pattern = /```(?:[\w+-]+)?\n?([\s\S]*?)```/g
  let lastIndex = 0
  let match
  while ((match = pattern.exec(formatted)) !== null) {
    if (match.index > lastIndex) result.push({type:'text',parts:inlineParts(formatted.slice(lastIndex,match.index))})
    result.push({type:'block',value:match[1].trim()})
    lastIndex = pattern.lastIndex
  }
  if (lastIndex < formatted.length) result.push({type:'text',parts:inlineParts(formatted.slice(lastIndex))})
  return result
}
