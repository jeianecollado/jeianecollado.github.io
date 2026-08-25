# jeianecollado.github.io

The personal site of **Jeiane Collado** — Information Systems student at Caraga
State University, Butuan City.

Live at <https://jeianecollado.github.io>

---

## How this repo is laid out

GitHub Pages serves this repository's root directly, so the **built site lives
at the root** and the **source lives in [`app/`](app)**.

```
.
├── index.html          ← built site, this is what Pages serves
├── assets/             ← built JS + CSS (content-hashed)
├── img/                ← portraits, certificates, app screenshots
├── .nojekyll           ← stops Jekyll from touching the build output
└── app/                ← React + TypeScript source
    ├── src/
    │   ├── data/content.ts   ← all copy lives here
    │   ├── components/
    │   └── index.css
    ├── public/img/
    └── package.json
```

## Making a change

Content edits almost always mean editing one file: **`app/src/data/content.ts`**.
It holds the headline, bio, skills, education records, project captions and
contact details.

```bash
cd app
npm install
npm run dev        # http://localhost:5173 — live preview while you edit
npm run build      # type-check + build into app/dist
```

Then publish by copying the build output to the root and committing:

```bash
cd ..
cp -r app/dist/. .
git add -A
git commit -m "Update content"
git push
```

The site updates within a minute or so of the push.

> Prefer not to commit build output? Set *Settings → Pages → Source* to
> **GitHub Actions** and change the trigger in
> [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) from
> `workflow_dispatch` to `push`. The workflow already builds `app/` and deploys
> `app/dist` — after that you can delete `index.html`, `assets/` and `img/`
> from the root.

---

## About the build

| | |
|---|---|
| Framework | React 18 + TypeScript (strict) |
| Build | Vite 5 |
| Animation | Framer Motion 11 |
| Styling | Hand-written CSS with design tokens — no UI framework |
| Type | Geist + Geist Mono |
| Icons | Inline SVG set — no icon font |

~98 kB gzipped, one external request (Google Fonts). No Bootstrap, jQuery, AOS,
Swiper or GLightbox.

The previous BootstrapMade "Personal" template that this replaced is still in
the git history, and the full design notes are in [`app/README.md`](app/README.md).

## Page structure

| Section | What it holds |
|---|---|
| Hero | Two-tone headline, live badge, two CTAs, and a code-editor mock whose `profile.ts` is really about him |
| What I do | Three cards with animated footer widgets, a certificates card and an academic-record stat card |
| Toolkit | A terminal window that prints his skills as aligned output |
| Academic record | Four `ID: EDU_####` cards covering elementary through university |
| Work | Pet Care case study — fanned phone panel, numbered flow, filterable gallery with a lightbox |
| About | Portrait, bio, quick facts, and a "works with" row |
| Contact | Closing headline and an email field that hands off to the visitor's mail client |

Reduced motion, keyboard navigation and a print stylesheet are all supported.
