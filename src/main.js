import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './styles/main.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import App from './App.vue'
import router from './router/index'

const pinia = createPinia()

createApp(App)
  .use(router)
  .use(pinia)
  .mount('#app')