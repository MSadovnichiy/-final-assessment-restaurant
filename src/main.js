import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './styles.css'
import { __init_auth_store } from './stores/auth'

const pinia = createPinia()

const app = createApp(App)
app.use(pinia)
app.use(router)

__init_auth_store()

app.mount('#app')