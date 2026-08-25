# Jeiane Collado — Portfolio

A React + TypeScript rebuild of [jeianecollado.github.io](https://github.com/jeianecollado/jeianecollado.github.io),
turned from a six-page Bootstrap template into a single animated scroll experience.

The design follows the [saas-developer.aura.build](https://saas-developer.aura.build/)
reference: true black, monochrome, Geist, hairline-bordered cards, monospace
micro-labels, and product-surface mockups (a code editor and a terminal) instead
of stock imagery. All the content is Jeiane's own.

The original template is kept untouched in [`../source/`](../source) for reference.

---

## Stack

| | |
|---|---|
| Framework | React 18 + TypeScript (strict) |
| Build | Vite 5 |
| Animation | Framer Motion 11 |
| Styling | Hand-written CSS with design tokens — no UI framework |
| Type | Geist + Geist Mono (Google Fonts) |
| Icons | Inline SVG set (`src/components/Icon.tsx`) — no icon font |

No Bootstrap, no jQuery, no AOS, no Swiper, no GLightbox. ~98 kB gzipped, one
external request (Google Fonts).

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
That includes the hero headline, the fake `profile.ts` shown in the editor mock,
the terminal lines, skills, education records, case-study steps and contact
details. Change it there and the whole page updates — no component edits needed.

Images live in `public/img/` and are referenced with relative `./img/…` paths so
the build works from any directory on a static host.

---

## Page structure

| Section | What it holds |
|---|---|
| Hero | Two-tone headline with a vertical white→grey fill, live badge, two CTAs, and a code-editor mock whose `profile.ts` is really about him |
| What I do | Three bento cards (Interface Design, Front-End Build, Information Systems) with animated footer widgets, then a wide certificates card + an academic-record stat card |
| Toolkit | A terminal window that prints his skills as aligned output, with two cards floating over the corners |
| Academic record | Four `ID: EDU_####` cards — the same treatment the reference uses for testimonials, holding his real school history |
| Work | Pet Care case study: a fanned three-phone panel, numbered 01/02/03 flow breakdown, then the filterable screen gallery with a lightbox |
| About | Feathered portrait, three paragraphs, a quick-facts table, and a "works with" row |
| Contact | Giant closing headline, an email field that hands off to the visitor's mail client, and the three channels |

---

## Notes on the build

- **Portraits** are feathered with a radial `mask-image` so they melt into the
  black instead of sitting in a hard rectangular crop, and are zoomed onto the
  subject — both source photos are wide environmental shots.
- **No fabricated content.** The reference has a testimonials section; he has no
  testimonials, so that slot holds his education records instead of invented
  quotes. The "Integrates with everything" logo wall became a plain wordmark row
  of tools he actually uses.
- **The contact form has no backend.** It composes a `mailto:` with the
  visitor's address quoted in the body, so nothing is silently dropped.
- **Reduced motion** is honoured throughout — every animation collapses to a
  short fade, the typewriter shows static text, and the floating cards hold still.
- Real focus rings, `aria-current` on the active nav item, labelled progressbars,
  `role="dialog"` on the lightbox, alt text everywhere, and a print stylesheet.

---

## Deploying to GitHub Pages

The site is a static bundle. `vite.config.ts` sets `base: './'`, so `dist/`
works whether it is served from a repo root or a subpath.

**Option A — GitHub Actions (recommended).** Copy
`.github/workflows/deploy.yml` into the `jeianecollado.github.io` repo root,
push to `main`, then set *Settings → Pages → Source* to **GitHub Actions**.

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
    Nav  Hero  CodeEditor       nav + hero + editor mock
    Capabilities  Counter       bento cards, certificate stack, stat card
    Skills                      terminal skill readout
    Records                     education as ID-tagged cards
    Work  Lightbox              case study, gallery, image viewer
    About  Contact  Footer
    Preloader  ToTop  Reveal  Icon
public/img/               portraits, certificates, app screenshots
```
