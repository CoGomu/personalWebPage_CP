import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import ServicesView from '../views/ServicesView.vue'
import ContactView from '../views/ContactView.vue'
import ImpressumView from '../views/ImpressumView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomeView },
    { path: '/about', component: AboutView },
    { path: '/services', component: ServicesView },
    { path: '/contact', component: ContactView },
    { path: '/impressum', component: ImpressumView },
    // {path: '/:pathMatch(.*)*', name: 'NotFound',component: () => import('@/views/NotFound.vue')}
    {path: '/:pathMatch(.*)*', name: 'NotFound',component: HomeView}, //temporary, later "not found page"
  ],
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (_to.hash) {
      return { el: _to.hash, behavior: 'smooth' }
    }
    return { top: 0 }
  },
})

export default router
