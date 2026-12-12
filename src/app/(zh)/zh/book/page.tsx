import type { Metadata } from "next";
import { BookPage } from "@/components/pages/BookPage";
import { getDictionary } from "@/i18n";

const { metaTitle, description } = getDictionary("zh").book;

export const metadata: Metadata = { title: metaTitle, description };

export default function Page() {
  return <BookPage />;
}
