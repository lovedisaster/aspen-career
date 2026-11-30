import type { ReactNode } from "react";
import { localeMetadata, RootDocument } from "@/app/RootDocument";

export const metadata = localeMetadata("en");

export default function Layout({ children }: { children: ReactNode }) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
