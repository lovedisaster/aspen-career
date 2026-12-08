import { readFileSync } from "node:fs";

const locale = process.argv[2] ?? "en";
if (locale !== "en" && locale !== "zh") {
  console.error("Usage: node scripts/preview-booking-email.mjs [en|zh]");
  process.exit(1);
}

const { book } = JSON.parse(readFileSync(new URL(`../src/content/${locale}.json`, import.meta.url), "utf8"));
const copy = book.preparation;

process.stdout.write([
  `Subject: ${copy.emailSubject}`,
  "",
  copy.emailIntro,
  "",
  locale === "en" ? "What happens next?" : "接下来需要做什么？",
  copy.intro,
  ...copy.items.map((item) => `- ${item}`),
  "",
  copy.submission,
  "",
  copy.emailClose,
  "",
  copy.signature,
  "",
].join("\n"));
