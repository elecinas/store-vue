import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './styles/main.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import App from './App.vue'
import router from './router/index'
import { useAuthStore } from './stores/auth'
import { setUnauthorizedHandler } from './services/api'

const pinia = createPinia()

createApp(App)
  .use(router)
  .use(pinia)
  .mount('#app')

// si el token ya no es válido: cierra la sesión y lleva al login,
// recordando dónde estaba la usuaria para volver allí después
setUnauthorizedHandler(() => {
  const authStore = useAuthStore()
  authStore.logout()
  router.push({
    path: '/login',
    query: { redirect: router.currentRoute.value.fullPath, expired: '1' },
  })
})
