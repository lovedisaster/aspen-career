import type { Metadata } from "next";
import { Noto_Sans_SC, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { getDictionary, htmlLang, type Locale } from "@/i18n";
import { I18nProvider } from "@/i18n/I18nProvider";
import StyledComponentsRegistry from "@/lib/registry";
import GoogleAdsMeasurement from "@/components/GoogleAdsMeasurement";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

// Chinese glyphs; Google serves it split by unicode-range, so browsers only
// download the slices a page actually uses.
const notoSC = Noto_Sans_SC({
  weight: ["400", "500", "600", "700"],
  variable: "--font-cjk",
  display: "swap",
  preload: false,
});

export function localeMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale);
  return {
    title: { default: t.meta.title, template: `%s — ${t.meta.siteName}` },
    description: t.meta.description,
    openGraph: {
      type: "website",
      siteName: t.meta.siteName,
      locale: locale === "zh" ? "zh_CN" : "en_AU",
    },
  };
}

/** Shared <html> shell for both root layouts (English at /, Chinese at /zh). */
export function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  const fonts = locale === "zh" ? `${jakarta.variable} ${notoSC.variable}` : jakarta.variable;
  return (
    <html lang={htmlLang[locale]} className={fonts}>
      <body>
        <I18nProvider locale={locale}>
          <StyledComponentsRegistry>{children}<GoogleAdsMeasurement locale={locale} /></StyledComponentsRegistry>
        </I18nProvider>
      </body>
    </html>
  );
}
