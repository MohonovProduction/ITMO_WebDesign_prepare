import { ref } from 'vue'
export const THEME_KEY='webdesign_theme_v1'
export function resolveTheme(choice, prefersDark) { return choice==='dark'||(choice==='system'&&prefersDark) ? 'dark':'light' }
export const theme = ref('system')
export const effectiveTheme = ref('light')
export const themeError = ref('')
export function applyTheme() {
  document.documentElement.dataset.theme=resolveTheme(theme.value,window.matchMedia('(prefers-color-scheme: dark)').matches)
  effectiveTheme.value=document.documentElement.dataset.theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',document.documentElement.dataset.theme==='dark'?'#101721':'#ededf8')
}
export function setTheme(value) {
  if(!['system','light','dark'].includes(value))return
  theme.value=value;applyTheme()
  try{localStorage.setItem(THEME_KEY,value);themeError.value=''}catch{themeError.value='Выбор темы действует до закрытия страницы.'}
}
export function initTheme() {
  try{const value=localStorage.getItem(THEME_KEY);if(['system','light','dark'].includes(value))theme.value=value}catch{}
  applyTheme()
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',applyTheme)
  window.addEventListener('storage',event => {if(event.key===THEME_KEY){theme.value=['light','dark'].includes(event.newValue)?event.newValue:'system';applyTheme()}})
}
