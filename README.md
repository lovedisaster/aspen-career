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
| Services | `/services/` | `/zh/services/` |
| Career Opportunity Analysis & Roadmap | `/services/career-opportunity-analysis/` | `/zh/services/career-opportunity-analysis/` |
| About | `/about/` | `/zh/about/` |
| Contact and enquiries | `/book/` | `/zh/book/` |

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

## Editing content with AI

The site owner can change content by chatting with an AI. Every change arrives as
a pull request; merging it deploys. The client-facing how-to is
[`docs/EDITING-GUIDE.md`](docs/EDITING-GUIDE.md).

```
request ──► AI edits en.json + zh.json ──► PR ──► checks ──► you review & merge ──► deploy
```

**Two ways in:**

1. **On GitHub (no install):** open an issue with the *Content change* form, or comment
   `@claude …` on any issue/PR. [`.github/workflows/claude.yml`](.github/workflows/claude.yml)
   runs Claude, which edits, runs `npm run check` and opens a PR.
2. **Any AI on a computer** (Claude Code, Cursor, Copilot, ChatGPT…): the assistant reads
   [`AGENTS.md`](AGENTS.md) for the rules, edits, then runs
   `npm run propose -- "what changed"` to open the PR.

### Using ChatGPT (Codex)

Plain ChatGPT chat can't change the repo — use **Codex**, OpenAI's coding agent in
ChatGPT. It reads [`AGENTS.md`](AGENTS.md) automatically, so it follows the same rules.

**Codex in ChatGPT (web) — recommended, no clone needed.** Codex works on its own copy
of the repo in the cloud.

1. Needs a ChatGPT plan that includes Codex, and the client's GitHub account added to
   this repo with **Write** access.
2. One-time: in ChatGPT open **Codex** → connect GitHub → choose `lovedisaster/aspen-career`.
   In the environment settings set the **setup script** to `npm ci`.
3. Each change: describe it in plain words (e.g. *"Update Wendy's bio to …, in both
   languages"*). Codex edits, runs `npm run check`, then click **Create PR**.

**Codex on a computer (Codex app / CLI) — needs a local clone.**

```bash
# one-time (needs Node.js 22, Git, GitHub CLI and Codex installed)
git clone https://github.com/lovedisaster/aspen-career.git
cd aspen-career
npm ci
gh auth login

# each time
git pull                      # get the latest version first
# … ask Codex for the change; optionally preview with: npm run dev
npm run propose -- "Update Wendy's bio"   # or ask Codex to "propose the change"
```

Either way the change arrives as a pull request: checks run, you review and merge, and
the site deploys.

**Guard rails:** [`AGENTS.md`](AGENTS.md) tells the AI to edit both languages and stay in
content; `npm run check` fails if `en.json`/`zh.json` drift apart or an image path is
missing; [`pr-check.yml`](.github/workflows/pr-check.yml) runs the checks and a full build
on every PR and flags any change outside `src/content/` and `public/images/`.

### One-time setup (repo owner)

1. **Claude GitHub App + API key** — in Claude Code run `/install-github-app`, or
   install <https://github.com/apps/claude> on this repo and add an `ANTHROPIC_API_KEY`
   secret (*Settings → Secrets and variables → Actions*).
2. **Label** — create a label named `claude` (the issue form adds it):
   `gh label create claude --color 482524 --description "Ask Claude to make this change"`
3. **Protect `main`** — *Settings → Branches → Add rule* for `main`: require a pull request,
   require review from Code Owners ([`.github/CODEOWNERS`](.github/CODEOWNERS)), and require
   the *Check pull request* status check.
4. **Invite the client** as a collaborator with **Write** access (needed to trigger Claude;
   branch protection still stops them merging without your review).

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

### Enquiry form

The bilingual form preselects an offer from allowlisted product identifiers in the URL. It
collects answers for the selected service and uses English field identifiers and stable option
codes in its structured email.

GitHub Pages serves static files. Without an approved endpoint, the form prepares a copyable email
for the visitor to send manually. Email links carry only the business email address. No uploaded
documents or customer answers are stored on the site or included in its links.

Configure the public endpoint and attachment settings only after the business owner approves
the handling workflow. The deployment already reads the `FORM_ENDPOINT` Actions variable.
For future attachment activation, pass the `ENQUIRY_*` settings below to the build as
`NEXT_PUBLIC_ENQUIRY_*` environment variables:

| Variable | Use |
| --- | --- |
| `FORM_ENDPOINT` | Approved HTTPS multipart form endpoint configured to notify `hello@aspencareer.com`. |
| `ENQUIRY_PRIVACY_URL` | Published policy URL or existing site path. |
| `ENQUIRY_UPLOADS` | Set to `1` after verifying the endpoint accepts multiple private attachments. |
| `ENQUIRY_MAX_FILE_BYTES` | Provider-approved maximum size per file. |
| `ENQUIRY_MAX_TOTAL_BYTES` | Provider-approved maximum combined attachment size. |

The endpoint must return a successful JSON response with `ok: true` or `success: true`, or
HTTP 204 after acceptance. Configure the notification subject from `subject`, Reply-To from
`email` or `_replyto`, and body from `message`. The request includes `inquiry_id` for
deduplication, as well as each field by name. Verify how the provider handles repeated fields,
document categories, delivery and private storage before enabling uploads.

The receiving endpoint is responsible for server-side schema and conditional validation, file
type and size validation, spam and rate controls, private access, retention and logging.
Client-side validation gives immediate feedback. Keep private provider credentials on the
receiving service.

### Career Opportunity Analysis & Roadmap

The product currently directs visitors to the enquiry form. Once the approved
AUD $395 GST-inclusive checkout is ready, set `roadmapPayment.checkoutUrl` in
`src/content/site.ts`. Confirm the post-payment handoff to the career assessment
questionnaire, resume submission and 30-minute follow-up session before release.

Place the approved, anonymised sample PDF in
`public/samples/career-opportunity-analysis-sample.pdf` and its cover in
`public/images/career-opportunity-analysis-cover.webp`. The static build exposes
the sample links and cover once both files are present and their formats are recognised.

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
