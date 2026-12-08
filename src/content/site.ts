// Language-independent site settings. All translatable copy lives in
// en.json / zh.json next to this file.

export const contact = {
  email: "hello@aspencareer.com",
  wechat: "DreamBig_Chloe",
  wechatQr: "",
};

/** Paths without a locale prefix; see `localePath` in src/i18n. */
export const routes = {
  home: "/",
  services: "/services/",
  stories: "/stories/",
  team: "/team/",
  about: "/about/",
  book: "/book/",
};

export const serviceSlugs = ["resume-coaching", "interview-coaching", "essential-track", "progressive-coaching", "elite-breakthrough"] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

export function isServiceSlug(slug: string): slug is ServiceSlug {
  return serviceSlugs.some((service) => service === slug);
}

export function servicePath(slug: ServiceSlug) {
  return `${routes.services}${slug}/`;
}
