import { createRouter, createWebHashHistory } from 'vue-router'
import Hub from '../views/Hub.vue'
import Home from '../views/Home.vue'
import Privacy from '../views/Privacy.vue'
import Terms from '../views/Terms.vue'
import Contact from '../views/Contact.vue'

const routes = [
  { path: '/', component: Hub, meta: { layout: 'hub' } },
  { path: '/lucent', component: Home, meta: { layout: 'lucent' } },
  { path: '/lucent/privacy', component: Privacy, meta: { layout: 'lucent' } },
  { path: '/lucent/terms', component: Terms, meta: { layout: 'lucent' } },
  { path: '/lucent/contact', component: Contact, meta: { layout: 'lucent' } },
  // Preserve legacy LuCent URLs used in existing app builds and store listings
  { path: '/privacy', component: Privacy, meta: { layout: 'lucent' } },
  { path: '/terms', component: Terms, meta: { layout: 'lucent' } },
  { path: '/contact', component: Contact, meta: { layout: 'lucent' } }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      }
    }
    return { top: 0 }
  }
})

export default router