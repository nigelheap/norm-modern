import { createRouter, createWebHistory } from 'vue-router'

const SITE = 'Norm Warehouse'

const router = createRouter({
  history: createWebHistory('/sams-v2/'),
  scrollBehavior(to, from, saved) {
    return saved ?? { top: 0 }
  },
  routes: [
    { path: '/', name: 'home', component: () => import('../views/HomeView.vue') },
    {
      path: '/studios-memberships',
      component: () => import('../views/StudiosView.vue'),
      meta: { title: 'Studios / Memberships' },
    },
    {
      path: '/the-workshop',
      component: () => import('../views/WorkshopView.vue'),
      meta: { title: 'The workshop' },
    },
    { path: '/history', component: () => import('../views/HistoryView.vue'), meta: { title: 'History' } },
    {
      path: '/our-members',
      component: () => import('../views/MembersView.vue'),
      meta: { title: 'Our members' },
    },
    {
      path: '/get-something-made',
      component: () => import('../views/MadeView.vue'),
      meta: { title: 'Get something made' },
    },
    {
      path: '/photo-wall',
      component: () => import('../views/PhotoWallView.vue'),
      meta: { title: 'Photo wall' },
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} — ${SITE}` : SITE
})

export default router
