import { getAllPosts } from "@/data/posts";
import type { PlaceCity } from "@/data/types";

export type CitySummary = PlaceCity & {
  placeCount: number;
  lastUpdated: string;
};

export function getAllCities(): CitySummary[] {
  const cities = new Map<string, CitySummary>();

  for (const post of getAllPosts()) {
    const current = cities.get(post.city.slug);
    if (current) {
      current.placeCount += 1;
      if (post.updatedAt > current.lastUpdated) current.lastUpdated = post.updatedAt;
    } else {
      cities.set(post.city.slug, {
        ...post.city,
        placeCount: 1,
        lastUpdated: post.updatedAt,
      });
    }
  }

  return [...cities.values()].sort((a, b) => a.name.localeCompare(b.name, "es"));
}

export function getCityBySlug(citySlug: string): CitySummary | undefined {
  return getAllCities().find((city) => city.slug === citySlug);
}

export function getPostsByCitySlug(citySlug: string) {
  return getAllPosts().filter((post) => post.city.slug === citySlug);
}
