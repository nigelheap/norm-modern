import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const SITE = 'Norm Warehouse'

const router = createRouter({
  history: createWebHistory('/sams-v3/'),
  scrollBehavior(to, from, saved) {
    return saved ?? { top: 0 }
  },
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/about', component: () => import('../views/AboutView.vue'), meta: { title: 'About' } },
    {
      path: '/studios',
      component: () => import('../views/StudiosView.vue'),
      meta: { title: 'Studios / Memberships' },
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} — ${SITE}` : SITE
})

export default router
