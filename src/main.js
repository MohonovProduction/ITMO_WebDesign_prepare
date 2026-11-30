import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './style.css'
import './design/tokens.css'
import {initTheme} from './store/preferences'
import {installInterfaceTypography} from './utils/interfaceTypography'
initTheme()

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

app.mount('#app')
const stopTypography = installInterfaceTypography(document.querySelector('#app'))
if (import.meta.hot) import.meta.hot.dispose(stopTypography)
