import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import './styles/reset.css'
import './styles/design-tokens.css'
import './styles/global.css'

import '@fontsource/space-grotesk/700.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'

const app = createApp(App)

app.use(router)

app.mount('#app')
