import { createRouter, createWebHistory } from 'vue-router'

const TITLE = 'Norm Warehouse — Creative studios and communal workshop'
const DESCRIPTION =
  'Norm Warehouse is a non-profit, volunteer-run community workshop and studios in Coburg North, Melbourne, giving emerging makers access to wood and metal machinery.'

const router = createRouter({
  history: createWebHistory('/mono/'),
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 72 }
    return { top: 0 }
  },
  routes: [
    { path: '/', name: 'home', component: () => import('../views/HomeView.vue') },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
      meta: { title: 'About' },
    },
    {
      path: '/join',
      name: 'join',
      component: () => import('../views/JoinView.vue'),
      meta: { title: 'Join' },
    },
    {
      path: '/history',
      name: 'history',
      component: () => import('../views/HistoryView.vue'),
      meta: { title: 'History' },
    },
    {
      path: '/members',
      name: 'members',
      component: () => import('../views/MembersView.vue'),
      meta: { title: 'Our members' },
    },
    {
      path: '/get-something-made',
      name: 'made',
      component: () => import('../views/MadeView.vue'),
      meta: { title: 'Get something made' },
    },

    // Older addresses.
    { path: '/workshop', redirect: '/about' },
    { path: '/studios', redirect: '/join' },
    { path: '/contact', redirect: { path: '/', hash: '#contact' } },
    { path: '/donate', redirect: '/' },
    { path: '/get-involved', redirect: '/' },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} — Norm Warehouse` : TITLE
  const description = document.querySelector('meta[name="description"]')
  if (description) description.setAttribute('content', DESCRIPTION)
})

export default router
