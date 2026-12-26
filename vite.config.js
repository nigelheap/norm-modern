import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// The site is a landing page plus three complete designs, each its own Vite
// entry so their CSS and routers never mix. See README.md.
const here = (path) => fileURLToPath(new URL(path, import.meta.url))
const designs = ['editorial', 'mono', 'classic', 'sams', 'bold', 'sams-v2', 'sams-v3']

// Dev only: each design is a Vue Router app with real URLs (history mode), so a
// refresh on /classic/workshop must serve that design's index.html.
function designFallback() {
  return {
    name: 'design-history-fallback',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const path = (req.url ?? '').split('?')[0]
        const design = designs.find((name) => path === `/${name}` || path.startsWith(`/${name}/`))
        const wantsHtml = (req.headers.accept ?? '').includes('text/html')
        if (design && wantsHtml && req.method === 'GET' && !path.split('/').pop().includes('.')) {
          req.url = `/${design}/index.html`
        }
        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  appType: 'mpa',
  plugins: [
    vue(),
    vueDevTools(),
    designFallback(),
  ],
  resolve: {
    alias: {
      '@shared': here('./shared'),
    },
  },
  build: {
    rollupOptions: {
      input: {
        landing: here('./index.html'),
        ...Object.fromEntries(designs.map((name) => [name, here(`./${name}/index.html`)])),
      },
    },
  },
})
