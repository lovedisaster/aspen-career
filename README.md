# aspen-career

Aspen Career Coaching website — a bilingual (English / 简体中文) static site built with
Next.js (App Router), React, styled-components and TypeScript, published to GitHub Pages.

The design is the **Oxblood & Parchment** direction from the Claude Design canvas
"Aspen Career Coaching — Homepage Redesign Options".

## Pages

| Page            | English       | 中文              |
| --------------- | ------------- | ----------------- |
| Home            | `/`           | `/zh/`            |
| Success stories | `/stories/`   | `/zh/stories/`    |
| Our team        | `/team/`      | `/zh/team/`       |
| Book a call     | `/book/`      | `/zh/book/`       |

The header has a 中文 / EN switch that jumps to the same page in the other language.

## Editing content

All copy lives in two JSON files with identical structure:

- [`src/content/en.json`](src/content/en.json) — English
- [`src/content/zh.json`](src/content/zh.json) — Chinese

Change the text, prices, coaches, case studies etc. there; no component changes needed.
If you add or rename a key, do it in **both** files — `npm run typecheck` fails when they
don't match. Contact details shared by both languages (email, WeChat ID) are in
[`src/content/site.ts`](src/content/site.ts).

Text in `[square brackets]` is placeholder content from the design that still needs
real copy, photos or logos before launch.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000 and http://localhost:3000/zh/
npm run typecheck
npm run preview    # static build into out/ and serve it locally
```

## Publish to GitHub Pages

**One-time setup:** on GitHub open *Settings → Pages* and set **Source** to
**GitHub Actions**.

After that, every push to `main` builds and deploys automatically
([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)). The site is served at
`https://<user>.github.io/aspen-career/`.

To deploy on demand from your machine (needs the [GitHub CLI](https://cli.github.com)):

```bash
npm run deploy
```

This checks that `main` is pushed and builds cleanly, then runs the workflow and waits for it to finish.

### Custom domain

Add the domain under *Settings → Pages* and put a `public/CNAME` file containing it.
The workflow picks up the new base path (`/`) automatically.

### Booking form

GitHub Pages can't run server code, so the "Book a free call" form either:

- posts to a form service (Formspree, Getform, Basin, …) — set a repository variable
  `FORM_ENDPOINT` (*Settings → Secrets and variables → Actions → Variables*) to the
  endpoint URL, or
- if `FORM_ENDPOINT` isn't set, opens the visitor's email app with the details
  pre-filled to the address in `site.ts`.

## Project layout

```
src/
  app/(en)/…            English routes (root layout, lang="en")
  app/(zh)/zh/…         Chinese routes (root layout, lang="zh-CN", Noto Sans SC)
  app/RootDocument.tsx  shared <html> shell, fonts, metadata
  components/pages/     one view per page, shared by both languages
  components/           header, footer, sections, UI primitives
  content/              en.json, zh.json, site.ts
  i18n/                 dictionary loading, locale paths, useI18n()
  lib/registry.tsx      styled-components SSR → styles inlined in static HTML
  styles/               theme tokens and global styles
```
