# jeianecollado.github.io

The personal site and portfolio of **Jeiane Collado** — Digital Operations &
Marketing Specialist (GoHighLevel, automation, design, video, social and email),
BS Information Systems, Caraga State University, Butuan City.

Live at <https://jeianecollado.github.io> (GitHub Pages) and
<https://jeiane-collado.vercel.app> (Vercel).

Vercel builds from source: its project `jeiane-collado` has the root directory
set to `app/`, so every push to `main` runs `npm run build` there and deploys
`app/dist`. GitHub Pages serves the committed build at the repo root instead.

---

## How this repo is laid out

GitHub Pages serves this repository's root directly, so the **built site lives
at the root** and the **source lives in [`app/`](app)**.

```
.
├── index.html          ← built site, this is what Pages serves
├── assets/             ← built JS + CSS (content-hashed)
├── img/                ← portraits, certificates, app screenshots
├── work/               ← portfolio media: WebP images + thumbnails, 720p MP4s + posters
├── files/              ← downloads: CV, spreadsheets, Voice AI prompt
├── .nojekyll           ← stops Jekyll from touching the build output
└── app/                ← React + TypeScript source
    ├── src/
    │   ├── data/content.ts    ← bio, skills, experience, contact
    │   ├── data/portfolio.ts  ← portfolio collections, titles and captions
    │   ├── data/media.ts      ← generated list of files in public/work
    │   ├── components/
    │   └── index.css
    ├── public/img/ work/ files/
    └── package.json
```

## Making a change

Copy edits mean editing **`app/src/data/content.ts`** (headline, bio, skills,
experience, contact) or **`app/src/data/portfolio.ts`** (the portfolio: one
entry per client or project, with titles and captions for every piece).

The portfolio media was exported from the Google Drive portfolio folder:
images converted to WebP (max 1600 px, plus a thumbnail), PDFs rendered to
images, videos re-encoded to 720p H.264 so none comes near GitHub's 100 MB file
limit. To add a piece, put the file in `app/public/work/<folder>/`, add it to
`media.ts` (same shape as its neighbours), and give it a title in
`portfolio.ts`.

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

~113 kB of JS gzipped, one external request (Google Fonts). Portfolio media is
lazy-loaded thumbnails; full images and videos load only when opened. No
Bootstrap, jQuery, AOS, Swiper or GLightbox.

The previous BootstrapMade "Personal" template that this replaced is still in
the git history, and the full design notes are in [`app/README.md`](app/README.md).

## Page structure

The look is "teal glass": a near-black teal background, frosted glass panels
with thin cyan borders, and a single glowing cyan accent (Inter throughout).
Colours and fonts are tokens at the top of `app/src/index.css`; the current
theme rules are the last block in that file ("THEME v2 — teal glass").

| Section | What it holds |
|---|---|
| Hero | One glass panel: availability badge, "Hi, I'm Jeiane Collado", role, intro, View my work / Download CV, scroll cue; portrait (`app/public/img/jeiane-barong.jpg`) with a stat card (years, pieces, projects, countries) and square social buttons. A code-editor mock of a GoHighLevel workflow follows |
| About | Graduation photo (`jeiane-graduation.jpg`) in a glowing frame, beside the "About me" heading, CV view/download and bio |
| Services | CRM & automation, design & video, and social & email cards with animated widgets |
| Toolkit | "Skills & tools": four-across skill tiles with icon, level word (Expert/Advanced), percentage and bar |
| Experience | Work-experience card with CV bullets, and the Caraga State University card |
| Portfolio | 22 client/project collections filterable by discipline (tabs switch on hover): images, videos, email designs, workflow screenshots, spreadsheet previews and downloads, all opening in a lightbox; then the Piedmont featured case study |
| More about me | Big Five results, remote setup, "works with" row |
| Contact | "Let's build something amazing together" glass banner with an email field that hands off to the visitor's mail client; footer with a Back to top link |

Reduced motion, keyboard navigation and a print stylesheet are all supported.
