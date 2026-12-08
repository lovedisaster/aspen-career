import type { Metadata } from "next";
import { ServicesPage } from "@/components/pages/ServicesPage";
import { getDictionary } from "@/i18n";

const { title, description } = getDictionary("zh").services;

export const metadata: Metadata = { title, description };

export default function Page() {
  return <ServicesPage />;
}
