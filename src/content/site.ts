// Language-independent site settings. All translatable copy lives in
// en.json / zh.json next to this file.

export const contact = {
  email: "hello@aspencareer.com",
  wechat: "DreamBig_Chloe",
  wechatQr: "",
};

export const careerRoadmapSlug = "career-opportunity-analysis";
const servicesPath = "/services/";

export const roadmapSample = {
  pdf: "/samples/career-opportunity-analysis-sample.pdf",
  cover: "/images/career-opportunity-analysis-cover.webp",
};

export const interviewToolboxSample = {
  pdf: "/samples/aspen-interview-toolbox-sample.pdf",
  cover: "/images/interview-toolbox-cover.webp",
};

// Add the approved HTTPS checkout URL once the payment product is ready.
export const roadmapPayment = { checkoutUrl: "" };

/** Paths without a locale prefix; see `localePath` in src/i18n. */
export const routes = {
  home: "/",
  services: servicesPath,
  roadmap: `${servicesPath}${careerRoadmapSlug}/`,
  stories: "/stories/",
  team: "/team/",
  about: "/about/",
  book: "/book/",
};

export const serviceSlugs = [careerRoadmapSlug, "resume-coaching", "interview-coaching", "essential-track", "progressive-coaching", "elite-breakthrough"] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

export function isServiceSlug(slug: string): slug is ServiceSlug {
  return serviceSlugs.some((service) => service === slug);
}

export function servicePath(slug: ServiceSlug) {
  return `${routes.services}${slug}/`;
}

/** Carry only a known product identifier and source, never visitor data. */
export function enquiryPath(slug: ServiceSlug) {
  return `${routes.book}?service=${slug}&from=${slug}#book`;
}
