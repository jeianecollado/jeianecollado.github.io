# jeianecollado.github.io

The personal site and portfolio of **Jeiane Collado** — Digital Operations &
Marketing Specialist (GoHighLevel, automation, design, video, social and email),
BS Information Systems, Caraga State University, Butuan City.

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

| Section | What it holds |
|---|---|
| Hero | Two-tone headline, live badge, two CTAs, and a code-editor mock of a GoHighLevel workflow |
| Services | CRM & automation, design & video, social & email cards; certificates; Big Five work-ethic stat |
| Toolkit | A terminal window that prints skill levels, with typing-speed and internet float cards |
| Portfolio | Piedmont featured case study, then 22 client/project collections filterable by discipline: images, videos, email designs, workflow screenshots, spreadsheet previews and downloads, all opening in a lightbox |
| Experience | Work-experience card with CV bullets, then four `ID: EDU_####` cards |
| About | Portrait, bio, quick facts, CV view/download, Big Five results, remote setup, "works with" row |
| Contact | Closing headline and an email field that hands off to the visitor's mail client |

Reduced motion, keyboard navigation and a print stylesheet are all supported.
