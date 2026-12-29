import Image from "next/image";
import Link from "next/link";
import { ArtDecoFrame } from "@/components/ArtDecoFrame";
import type { PlacePost } from "@/data/posts";

export function PlaceCard({ post, index }: { post: PlacePost; index: number }) {
  return (
    <article className="place-card group">
      <Link href={`/${post.slug}`} className="place-card-link" aria-label={`Ver ${post.title}`}>
        <ArtDecoFrame className="card-frame">
          <div className="place-card-inner">
            <div className="place-card-image">
              <Image
                src={post.coverImage.src}
                alt={post.coverImage.alt}
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                priority={post.slug === "ejemplo-cafe-central"}
              />
              <span className="image-index">{String(index).padStart(2, "0")}</span>
            </div>
            <div className="place-card-copy">
              <span className="eyebrow">{post.category}{post.slug.startsWith("ejemplo-") && " · Ejemplo"}</span>
              <h2>{post.title}</h2>
              <p className="line-clamp-2">{post.subtitle}</p>
              <span className="card-read">Explorar lugar <span aria-hidden="true">↗</span></span>
            </div>
          </div>
        </ArtDecoFrame>
      </Link>
    </article>
  );
}
