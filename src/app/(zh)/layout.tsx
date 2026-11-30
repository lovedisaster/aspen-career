import type { ReactNode } from "react";
import { localeMetadata, RootDocument } from "@/app/RootDocument";

export const metadata = localeMetadata("zh");

export default function Layout({ children }: { children: ReactNode }) {
  return <RootDocument locale="zh">{children}</RootDocument>;
}
