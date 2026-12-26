# NORM website: design options

Vue and Vite site for NORM community workshop and studios. This branch holds **seven complete designs** plus a landing page, so a client can compare them from one link.

| URL | Design | Shape | Source branch it came from |
| --- | --- | --- | --- |
| `/` | Landing page listing the options | static HTML | new |
| `/editorial/` | Editorial: grotesk type, coral band, full-bleed hero | one page | `main` |
| `/mono/` | Mono: monospace, hairlines, greyscale photos | one page | `alt` |
| `/classic/` | Classic: blog look, a page per menu item, image viewer | several pages | `feature/some-90s-shit` |
| `/sams/` | Sam's: built from a client screenshot, one long home page plus a photo wall | several pages | new |
| `/bold/` | Bold: rebuilt from a member's Canva design, blue and black, stacked side navigation | several pages | new |
| `/sams-v2/` | Sam's V2: copy of Bold, to be changed separately | several pages | new |
| `/sams-v3/` | Sam's V3: rebuilt from a member's Squarespace design | several pages | new |

## Layout

```
index.html, landing/        landing page (plain HTML + CSS)
editorial/ mono/ classic/ sams/ bold/ sams-v2/ sams-v3/   one folder per design: index.html, src/, DESIGN.md
shared/                     members.js (member directory) and PreviewBar.vue
public/                     images, logo, floor plan: shared by every design
public/previews/            thumbnails shown on the landing page
scripts/                    build helpers
```

Each design is its own Vite entry with its own router, `main.css` and fonts, so styles never leak between designs. The member directory (`shared/members.js`) is shared: edit it once and all three update.

## Development

```sh
npm install
npm run dev
```

Open `http://localhost:5173/` for the landing page, or go straight to `/editorial/`, `/mono/`, `/classic/`, `/sams/`, `/bold/`, `/sams-v2/` or `/sams-v3/`.

## Build and hosting

```sh
npm run build:static
```

The finished site is written to `dist/`. After the Vite build, `scripts/variant-fallbacks.mjs` copies each design's `index.html` to every one of its routes (for example `dist/classic/workshop/index.html` and `dist/classic/workshop.html`), so direct visits and refreshes work on a plain static host. It reads the routes from each design's `src/router/index.js`.

`npm run build` does the same and also writes `dist/server/index.js`, a small worker that falls back to the right design's `index.html` by URL prefix.

### DigitalOcean App Platform

Create a **Static Site** component:

| Setting | Value |
| --- | --- |
| Build command | `npm run build:static` |
| Output directory | `dist` |
| Index document | `index.html` |
| Catch-all document | `index.html` |

The catch-all is the landing page. Each design's own routes are served from the copies above, so a refresh on `/classic/workshop` stays inside Classic. Check one deep link after the first deploy.

## Preview-only pieces

When the client picks a design, remove these:

- The `<PreviewBar />` tag in each design's `src/App.vue` (and `shared/PreviewBar.vue`).
- `public/robots.txt` and the `noindex` meta tag in each `index.html`. Both currently ask search engines to stay away.
- The other two design folders and, if you want the chosen design at the site root, move its `index.html`, `src/` and router base (`createWebHistory('/<name>/')`) up to `/`.

## Adding a route to a design

Add it to that design's `src/router/index.js` as usual. The build picks up `path: '/something'` entries automatically for the fallback copies.

bump