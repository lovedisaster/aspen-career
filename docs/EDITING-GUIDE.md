# Updating the Aspen Career website

You can change anything on the website — text, prices, coaches, success stories,
photos — just by describing it. An AI assistant makes the change in **both English
and 中文**, and sends it for review. Once it's approved, the website updates by itself
within a few minutes.

You never edit code, and nothing goes live without a review.

---

## Option 1 — on GitHub (easiest, nothing to install)

1. Go to the website's repository on GitHub and open the **Issues** tab.
2. Click **New issue** → **✏️ Content change (AI)**.
3. Pick the page and describe the change in your own words (English or 中文).
   Attach photos by dragging them into the box.
4. Click **Create**.

Claude replies on the issue within a few minutes, makes the change and opens a
**pull request** (a proposed change). You'll see a link to it in Claude's reply.

**Want something adjusted?** Comment on the pull request starting with `@claude`, e.g.

> @claude make the Chinese wording for Wendy's bio a bit more formal

**Good requests are specific:**

| Instead of… | Try… |
| --- | --- |
| "Update the prices" | "Change the Advanced Coaching program price from $1,500 to $1,800" |
| "Add a new coach" | "Add a coach called Amy, Career Coach · Data & Analytics, currently at NAB. Bio: … Photo attached." |
| "Add a success story" | "Add this screenshot as a new Education case study: Research Officer at Monash University, confirmed offer." |

## Option 2 — with your own AI assistant

If you use an AI coding assistant on your computer (Claude Code, Cursor, Copilot,
ChatGPT…) and have the website folder open:

1. Ask it for the change in plain words.
2. When it's done, ask it to **"propose the change"**. It runs
   `npm run propose -- "…"`, which checks everything and opens the pull request.

The assistant finds the rules for this website in `AGENTS.md` automatically.

## What happens next

1. Automatic checks run on the pull request (✓ green = all good).
2. The site owner reviews it and clicks **Merge**.
3. The website updates automatically, usually within 2–3 minutes.

## Good to know

- **Both languages are always updated together.** If you only write English, the AI
  writes the Chinese too (and vice versa) — please read it over.
- **Photos:** portraits look best square-ish with the face near the top. Offer
  screenshots: hide names, salaries and email addresses before uploading.
- Text in `[square brackets]` on the site is placeholder text waiting for real content.
