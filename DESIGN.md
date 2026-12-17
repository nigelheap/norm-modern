# Norm Warehouse — redesign: design and plan

Status: **built.** Section 2 describes the current look (v3). Sections 1, 3 and 4 are from the original plan.

## 1. What we take from each reference

| Source | Steal | Leave |
| --- | --- | --- |
| **maker.dk** | Light, airy page. Small label in a left column, big text in a right column (editorial rows). Hairline rules. Pill CTA in the nav. One loud full-bleed accent band. Tight grotesk type. Accordion/list rows. | Danish multi-tier mega-nav (we have 5 sections, not 7 menus). Corporate "Ventures" tone. |
| **worco.org.au** | Co-op voice: members are the point. Dark inverted section for members. Photo grid of people at work. Plain "apply here" CTA. Vacancy notice as a banner. | Centre-aligned serif-ish text blocks, popup modal on load, low-contrast grey on black. |

**Result:** a one-page, light editorial site with a dark "people" chapter and one coral accent band. Warehouse / signage feel, not startup feel.

## 2. Design language (v3: classic blog reference)

Overhaul based on a reference screenshot of the old Norm site: cream page, wide colour banner photo, heavy condensed title, italic serif tagline, plain blue underlined links, long readable text with a column of photos down the right.

**Palette:** `--paper #f5f2ea`, `--ink #222220`, `--link #2a4d9b`, `--muted #5f5c54`, `--rule #d9d5c8`. Coral `--accent #e0716b` is used for the buttons, the active-nav underline, link hover underline and text selection.

**Type:** Anton (headings, uppercase), Libre Baskerville italic (tagline, dates, disciplines), Lato 400/700 (body, 17px/1.95). Self-hosted in `src/assets/fonts/`.

**Layout**
- One page per menu item (`/`, `/workshop`, `/history`, `/members`, `/get-something-made`), views in `src/views/`. Join content sits on the home page (`/#join`); `/join` redirects there. Every image is a `ZoomImg` that opens a modal (`LightboxModal`, native `<dialog>`) with prev/next, Esc and backdrop close.
- Single 73rem `.wrap`. Colour banner photo, then title, tagline and a small facts line, then a 2px rule, then the nav (sticky on desktop, plain wrapping links on mobile).
- Each section is a `.layout`: text column on the left, a 20rem column of stacked photos on the right. Stacks below 860px.
- "In the workshop" is a full-width 4-column photo grid. Members are a 3-column grid with text-link filters.
- Prices are two ruled rows with the figure in Anton on the right.
- Photos in colour, no filters, sharp corners.

**Components:** `.btn` (coral, 2px ink border, square) for the email calls to action. Footer is three small columns under a 2px rule.

## 3. Page structure (single page, anchor nav)

Nav: **About · Join · History · Members · Get something made** + pill **Enquire** (mailto).

| # | Section | Surface | Layout | Content |
| --- | --- | --- | --- | --- |
| 0 | **Hero** | photo, dark overlay | Full-bleed image, H1 "Norm Warehouse", subline "Creative studios and communal workshop", stat strip at bottom | `home-hero.webp` |
| 1 | **About** | paper | Editorial row. Right col: the 4 intro paragraphs, key phrases (gender inclusive, queer friendly, non-profit) bolded. Below: front half / back half split — two photos + floorplan | `DSCF0702` (lounge/kitchen, front half), `DSCF0691` (machinery, back half), `norm-floorplan.webp` |
| 1b | **Tool strip** | paper-2 | Scroll-snap row, 8 captioned machines | `DSCF0664` bandsaw, `0666` jointer, `0675` thicknesser, `0679` router table, `0681` belt sander, `0683` drill press, `0688` welding bay, `0686` hand tools |
| 2 | **Join the community** | **accent band** (the maker.dk "Work with us" moment) | Left: H2 + co-op paragraph. Right: two big price tiles side by side — **Studio $370/mo, ~6 sqm, shared by 2–3** and **Workshop membership $220/mo, 5 places, no studio**. Inclusions as hairline list. "Who we cater for / don't" as two short columns. CTA: `Email us` + prompt "Tell us a bit about yourself and what you want to do at Norm" (mailto with that subject, no form). Footnote: "Prices as of Jan 2027". | `hero-studios.webp` (maker drilling), `DSCF0659` (booth) |
| 3 | **History** | paper | Vertical timeline with year markers: **2012** founders + Breese St Brunswick, **2015** Coburg North move + working bees, **Pandemic / Merri-Bek Council**, **Today**. Pull quote: "…instead of buying a shitty drill for one job." (maybe soften — your call). Flyer slot for "creative advertising (see flyer)". | `DSCF0657` (NORM entrance sign), `DSCF0658` (courtyard). **Missing:** the flyer, Brunswick photo |
| 4 | **Our members** | **ink (dark)**, the Worco chapter | Filterable grid (All / Wood / Metal / Design / Art). Card: still image, name, discipline tags, one-line bio, link. 3-up desktop, 1-up mobile. Scaffolded with 6 placeholder entries driven by `src/data/members.js` | **Placeholder stills** from existing workshop shots, marked `placeholder: true` |
| 5 | **Get something made** | paper-2 | Big H2, 2 cols: copy left, photo right, `Tell us what you need` mailto CTA. | `hero-contact.webp` (person at bench) |
| — | **Footer** | ink | Logo (inverted), address 14 Lewis St Coburg North, email, Instagram, Facebook, Acknowledgement if you have one, "Non-profit. Volunteer run." | `norm-logo.png` |

Optional (off by default): vacancy banner above the header, copied from Worco. Dismissible, one line, not a modal. Turn on when a studio is free.

## 4. Image map (existing assets only)

All paths in `public/`. Nothing new needed except where flagged.

- Hero: `home-hero.webp`
- About split: `workshop-images/DSCF0702.jpeg` (front half), `DSCF0691.jpeg` (back half), `norm-floorplan.webp`
- Tool strip: `DSCF0664`, `0666`, `0675`, `0679`, `0681`, `0683`, `0688`, `0686`
- Join: `hero-studios.webp`, `DSCF0659.jpeg`
- History: `DSCF0657.jpeg`, `DSCF0658.jpeg`
- Members placeholders: `hero-workshop.webp`, `hero-contact.webp`, `DSCF0692`, `0696`, `0698`, `0700`
- Get something made: `hero-contact.webp` (+ `DSCF0693` vise as detail)
- Safety detail (optional, About): `DSCF0662.jpeg` PPE wall
- Logo: `norm-logo.png`
- Duplicates: `home-hero` = `hero-about`; `DSCF0693.jpg` (root) = `workshop-images/DSCF0693`. Safe to delete one of each.

Images **not available** and still needed: member portraits/work stills, the old flyer, any Brunswick (Breese St) photo, board/workshop-manager photo.

## 5. Build plan

Stack stays **Vue 3 + Vite + vue-router**; static deploy unchanged (`npm run build:static`).

1. **Tokens and base** — rewrite `src/assets/main.css`: palette, type scale, grid, row/label pattern, pill button, reveal animation, reduced-motion.
2. **Shell** — `App.vue`: sticky header with anchor links and Enquire pill, mobile menu, dark footer. Keep Instagram/Facebook icons.
3. **Home sections as components** — `src/components/sections/`: `HeroSection`, `AboutSection`, `ToolStrip`, `JoinSection`, `HistorySection`, `MembersSection`, `MadeSection`. `HomeView.vue` composes them. Copy lives in the components, verbatim from your content.
4. **Members scaffold** — `src/data/members.js` + `MemberCard.vue`, discipline filter.
5. **Routing** — single page. Old routes `/history /workshop /studios /members /join /get-something-made /contact` redirect to `/#section` so existing links work. Delete the now-unused views.
6. **Images** — convert `DSCF*.jpeg` to webp at 1600px and 800px widths, `srcset` + `loading="lazy"`, explicit width/height to stop layout shift.
7. **Polish and verify** — mobile (375), tablet, desktop; keyboard nav; contrast check on coral and dark sections; Lighthouse; `npm run build:static`; screenshot each section.

Rough size: 1 session, ~10 files touched, no new dependencies except a self-hosted font.

## 6. Open decisions

1. **One page vs keep multi-page?** Recommend one page: the content is five short sections. Existing `/workshop` has 280 lines (equipment lists, classes, inductions) that this content does not cover. Drop or fold into a "Workshop" section later?
2. **Accent:** coral `#e0716b` (chosen).
3. **Contact email** — not in your content. Plan reuses `info@normwarehouse.com.au` from the current site.
4. **Pull quote** with "shitty drill": keep as is or soften for the site?
5. **Members:** go with placeholder stills now, or hide the section until real members supply photos?
