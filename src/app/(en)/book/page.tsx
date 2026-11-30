import type { Metadata } from "next";
import { BookPage } from "@/components/pages/BookPage";
import { getDictionary } from "@/i18n";

export const metadata: Metadata = { title: getDictionary("en").book.metaTitle };

export default function Page() {
  return <BookPage />;
}
