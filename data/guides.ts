import { guide as ejemploRutaEmbarcacion } from "@/content/guides/ejemplo-ruta-embarcacion/guide";
import { guide as rutaTardeEmbarcacion } from "@/content/guides/ruta-tarde-embarcacion/guide";
import { getPostBySlug } from "@/data/posts";
import type { GuidePost } from "@/data/types";

export type { GuidePost, GuideSection } from "@/data/types";

const guides: GuidePost[] = [ejemploRutaEmbarcacion, rutaTardeEmbarcacion];

export function getAllGuides(): GuidePost[] {
  return [...guides].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getGuideBySlug(slug: string): GuidePost | undefined {
  return guides.find((guide) => guide.slug === slug);
}

export function getRelatedPlaces(slugs: string[]) {
  return [...new Set(slugs)].flatMap((slug) => {
    const post = getPostBySlug(slug);
    return post ? [post] : [];
  });
}

export function getGuideRelatedPlaces(guide: GuidePost) {
  const slugs = guide.sections.flatMap((section) => section.relatedSlugs ?? []);
  return getRelatedPlaces([...new Set(slugs)]);
}
