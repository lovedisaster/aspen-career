import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/AboutPage";
import { getDictionary } from "@/i18n";

const { title, description } = getDictionary("zh").about;

export const metadata: Metadata = { title: { absolute: title }, description };

export default function Page() {
  return <AboutPage />;
}
