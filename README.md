# thanuka-cv

A designed, single-page **web CV** — dark mode, print-ready, with a one-click PDF download.

🔗 **Live:** https://thanukamax.github.io/cv/

Built with [Astro](https://astro.build). All content is data-driven from a single
file, so updating the CV never means touching markup.

## Stack

- **Astro** — static single page (`src/pages/index.astro`)
- **Content** — `src/data/cv.ts` (edit this to change the CV)
- **Styles** — `src/styles/global.css` (theme tokens + print stylesheet)
- **PDF** — `public/Thanuka_Sehasna_Perera_CV.pdf`, linked from the download button

## Develop

```bash
bun install
bun run dev        # local dev server
bun run build      # static build → dist/
bun run preview    # serve the production build locally
```

## Deploy

Built as a static site and published to GitHub Pages at `/cv/` (`base: '/cv'` in
`astro.config.mjs`). Rebuild with `bun run build` and publish `dist/`.

## Edit the CV

1. Update `src/data/cv.ts` (experience, projects, skills, contact).
2. Replace `public/Thanuka_Sehasna_Perera_CV.pdf` to keep the download in sync.
3. `bun run build` and redeploy.
