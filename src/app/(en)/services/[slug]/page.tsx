import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPage } from "@/components/pages/ServicesPage";
import { careerRoadmapSlug, isServiceSlug, serviceSlugs } from "@/content/site";
import { getDictionary } from "@/i18n";
import { hasRoadmapSample } from "@/lib/roadmapSample";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isServiceSlug(slug)) notFound();
  const detail = getDictionary("en").services.details[slug];
  return { title: detail.title, description: detail.lead };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!isServiceSlug(slug)) notFound();
  return <ServiceDetailPage slug={slug} showRoadmapSample={slug === careerRoadmapSlug && hasRoadmapSample()} />;
}
