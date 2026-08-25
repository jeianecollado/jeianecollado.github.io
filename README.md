# Jeiane Collado — Portfolio

A React + TypeScript rebuild of [jeianecollado.github.io](https://github.com/jeianecollado/jeianecollado.github.io),
turned from a six-page Bootstrap template into a single animated scroll experience.

The original template is kept untouched in [`../source/`](../source) for reference.

---

## Stack

| | |
|---|---|
| Framework | React 18 + TypeScript (strict) |
| Build | Vite 5 |
| Animation | Framer Motion 11 |
| Styling | Hand-written CSS with design tokens — no UI framework |
| Icons | Inline SVG set (`src/components/Icon.tsx`) — no icon font |

No Bootstrap, no jQuery, no AOS, no Swiper, no GLightbox. The whole page is
~97 kB gzipped and makes one external request (Google Fonts).

---

## Running it

Node 18+ is required.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve dist/ locally
```

> On this machine Node is not on the agent shell's PATH. Prefix it:
> `$env:PATH = "$env:ProgramFiles\nodejs;$env:PATH"` (PowerShell) before running npm.

---

## Editing the content

**Every piece of copy lives in [`src/data/content.ts`](src/data/content.ts).**
Change the name, bio, skills, education, certificates, project captions or
contact details there and the whole page updates — no component edits needed.

Images live in `public/img/` and are referenced with relative `./img/…` paths so
the build works from any directory on a static host.

---

## What changed from the original

**Structure**
- Six separate HTML pages → one page with seven anchored sections and a
  scroll-spy nav that highlights the current one.
- Lorem-ipsum "Features" placeholders replaced with real interests.
- The 12 raw portfolio screenshots (one was a duplicate) became a titled,
  captioned, filterable case study for the *Pet Care* app.

**Motion**
- Branded preloader with a real progress bar.
- Hero: masked word reveal, typewriter role cycle, pointer-driven portrait
  tilt, orbiting dashed ring, floating credential chips.
- Scroll-linked: top progress bar, parallaxing grid, a timeline spine that
  draws itself, skill bars that fill on view, counters that count up on view.
- A three-layer custom cursor (dot, lagging ring, ambient glow) on fine
  pointers only.
- Layout-animated nav pill and filter pill (Framer Motion `layoutId`).
- Gallery re-flows with `AnimatePresence` + `layout` when filters change.

**Interaction**
- Keyboard-navigable lightbox for both screenshots and certificates
  (`←` `→` to step, `Esc` to close, click-outside to dismiss, body scroll locked).
- Full-screen mobile drawer with staggered links.

**Craft**
- Portraits are feathered with a radial `mask-image` so they melt into the
  section instead of sitting in a hard rectangular crop, and are zoomed onto
  the subject (both sources are wide environmental shots).
- Honest `prefers-reduced-motion` support — every animation collapses to a
  short fade, the typewriter shows static text, and the blobs stop drifting.
- Real focus rings, `aria-current` on the active nav item, labelled
  progressbars, `role="dialog"` on the lightbox, alt text everywhere.
- A print stylesheet that strips the chrome.

---

## Deploying to GitHub Pages

The site is a static bundle. `vite.config.ts` sets `base: './'`, so `dist/`
works whether it is served from a repo root or a subpath.

**Option A — GitHub Actions (recommended).** Copy
`.github/workflows/deploy.yml` from this folder into the
`jeianecollado.github.io` repo, push to `main`, then set
*Settings → Pages → Source* to **GitHub Actions**.

**Option B — manual.** Run `npm run build` and commit the contents of `dist/`
to the root of the `jeianecollado.github.io` repo.

---

## Project layout

```
src/
  App.tsx                 section order + lightbox state
  index.css               design tokens, layout, every component style
  data/content.ts         ← all copy and image paths
  hooks/
    useTypewriter.ts      types and deletes a rotating list of roles
    useScrollSpy.ts       which section is currently in view
  components/
    Preloader  Backdrop  Cursor  Nav  Hero  Marquee
    About  Counter  Skills  Education  Certificates
    Work  Lightbox  Contact  Footer  ToTop
    Reveal                scroll-reveal wrapper used across sections
    Icon                  inline SVG icon set
public/img/               portraits, certificates, app screenshots
```
