import { post as splendidHelados} from "@/content/places/splendid-helados-artesanales/post";
import { post as brima } from "@/content/places/al-servicio-del-agro-brima/post";
import { post as parrilladaPortzaki } from "@/content/places/parrilla-portzaki/post";
import { post as clubAtleticoCentralNorte } from "@/content/places/club-atletico-central-norte/post";
import type { PlacePost } from "@/data/types";

export type { PlaceCity, PlacePost, PlaceSchemaType } from "@/data/types";

// Agregá aquí cada ficha para incluirla en la home, el sitemap y las rutas SSG.
export const posts: PlacePost[] = [clubAtleticoCentralNorte, splendidHelados, brima, parrilladaPortzaki];

export function getAllPosts(): PlacePost[] {
  return posts;
}

export function getPostBySlug(slug: string): PlacePost | undefined {
  return posts.find((post) => post.slug === slug);
}
