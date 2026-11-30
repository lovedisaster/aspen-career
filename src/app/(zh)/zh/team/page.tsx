import type { Metadata } from "next";
import { TeamPage } from "@/components/pages/TeamPage";
import { getDictionary } from "@/i18n";

export const metadata: Metadata = { title: getDictionary("zh").team.metaTitle };

export default function Page() {
  return <TeamPage />;
}
