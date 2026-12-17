import { createRouter, createWebHistory } from 'vue-router'

const SITE = 'Norm Warehouse'
const TITLE = 'Norm Warehouse — Creative studios and communal workshop'
const DESCRIPTION =
  'Norm Warehouse is a non-profit, volunteer-run community workshop and studios in Coburg North, Melbourne, giving emerging makers access to wood and metal machinery.'

const router = createRouter({
  history: createWebHistory('/sams/'),
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) {
      // Wait for the page to render before looking for the anchor.
      return new Promise((resolve) => {
        const started = Date.now()
        const look = () => {
          if (document.querySelector(to.hash) || Date.now() - started > 2000) {
            resolve({ el: to.hash, top: 72, behavior: 'smooth' })
          } else {
            requestAnimationFrame(look)
          }
        }
        look()
      })
    }
    return { top: 0 }
  },
  routes: [
    { path: '/', name: 'home', component: () => import('../views/HomeView.vue') },
    {
      path: '/workshop',
      name: 'workshop',
      component: () => import('../views/WorkshopView.vue'),
      meta: { title: 'The workshop' },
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

    {
      path: '/photo-wall',
      name: 'photo-wall',
      component: () => import('../views/PhotoWallView.vue'),
      meta: { title: 'Photo wall' },
    },

    // Older URLs.
    { path: '/about', redirect: '/workshop' },
    { path: '/join', redirect: { path: '/', hash: '#join' } },
    { path: '/studios', redirect: { path: '/', hash: '#join' } },
    { path: '/contact', redirect: '/' },
    { path: '/donate', redirect: '/' },
    { path: '/get-involved', redirect: '/' },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} — ${SITE}` : TITLE
  const description = document.querySelector('meta[name="description"]')
  if (description) description.setAttribute('content', DESCRIPTION)
})

export default router
