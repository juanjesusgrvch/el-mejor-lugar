import Link from "next/link";
import { ArtDecoButton } from "@/components/ArtDecoButton";
import { ArtDecoFrame } from "@/components/ArtDecoFrame";
import type { PlacePost } from "@/data/posts";

export function RelatedPlaceCard({ post }: { post: PlacePost }) {
  return (
    <article className="related-place-card">
      <ArtDecoFrame className="related-place-frame">
        <div className="related-place-copy">
          <span className="eyebrow">{post.category}</span>
          <h3><Link href={`/${post.slug}`}>{post.business.name}</Link></h3>
          <p>{post.business.address}</p>
          {post.business.googleRating && (
            <p className="related-place-rating">Calificación: {post.business.googleRating.value.toFixed(1)} ★{post.business.googleRating.reviewCount ? ` (${post.business.googleRating.reviewCount} reseñas)` : ""}</p>
          )}
          <ArtDecoButton href={`/${post.slug}`}>VER FICHA ↗</ArtDecoButton>
        </div>
      </ArtDecoFrame>
    </article>
  );
}
