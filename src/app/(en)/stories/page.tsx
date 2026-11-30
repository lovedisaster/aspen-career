import type { Metadata } from "next";
import { StoriesPage } from "@/components/pages/StoriesPage";
import { getDictionary } from "@/i18n";

export const metadata: Metadata = { title: getDictionary("en").stories.metaTitle };

export default function Page() {
  return <StoriesPage />;
}
