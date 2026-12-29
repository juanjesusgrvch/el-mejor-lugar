import type { MetadataRoute } from "next";
import { getAllCities } from "@/data/cities";
import { getAllGuides } from "@/data/guides";
import { getAllPosts } from "@/data/posts";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const cities = getAllCities();
  const guides = getAllGuides();
  const latestUpdate = posts.reduce((latest, post) => post.updatedAt > latest ? post.updatedAt : latest, "1970-01-01");

  return [
    { url: SITE_URL, lastModified: latestUpdate, changeFrequency: "weekly", priority: 1 },
    ...cities.map((city) => ({
      url: `${SITE_URL}/lugares/${city.slug}`,
      lastModified: city.lastUpdated,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    { url: `${SITE_URL}/guia-local`, lastModified: latestUpdate, changeFrequency: "weekly", priority: 0.9 },
    ...guides.map((guide) => ({
      url: `${SITE_URL}/guia-local/${guide.slug}`,
      lastModified: guide.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...posts.map((post) => ({
      url: `${SITE_URL}/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
