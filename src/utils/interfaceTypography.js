import { formatStudyText } from './typography.js'

// Apply to interface text as well as RichText. Never touch code, editable values,
// SVG teaching labels or the ligature names used by Material Symbols.
const excluded = 'pre,code,kbd,samp,script,style,textarea,input,svg,[contenteditable]:not([contenteditable="false"]),.material-symbols-rounded,[data-no-typography]'
export function installInterfaceTypography(root) {
  function update(node) {
    if (!node.parentElement || node.parentElement.closest(excluded) || !/[А-Яа-яЁё]/.test(node.data)) return
    // An inline child may follow a preposition in another text node.
    const suffix = /[ \t]$/.test(node.data) && node.nextSibling ? '\uE100' : ''
    const formatted = formatStudyText(node.data + suffix).replace(/\uE100$/, '')
    if (formatted !== node.data) node.data = formatted
  }
  function walk(node) {
    if (node.nodeType === Node.TEXT_NODE) return update(node)
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) update(walker.currentNode)
  }
  walk(root)
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'characterData') update(record.target)
      else for (const node of record.addedNodes) walk(node)
    }
  })
  observer.observe(root, { subtree:true, childList:true, characterData:true })
  return () => observer.disconnect()
}
