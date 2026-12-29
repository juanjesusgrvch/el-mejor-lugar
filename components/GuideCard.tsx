import Link from "next/link";
import { ArtDecoFrame } from "@/components/ArtDecoFrame";
import type { GuidePost } from "@/data/guides";

export function GuideCard({ guide, relatedCount }: { guide: GuidePost; relatedCount: number }) {
  return (
    <article className="guide-card">
      <Link href={`/guia-local/${guide.slug}`} className="guide-card-link">
        <ArtDecoFrame className="guide-card-frame">
          <div className="guide-card-copy">
            <div className="guide-card-meta"><span>{guide.category}</span><span>{guide.locality}</span></div>
            <h2>{guide.title}</h2>
            <p>{guide.subtitle}</p>
            <span className="guide-card-related">{relatedCount} {relatedCount === 1 ? "LUGAR VINCULADO" : "LUGARES VINCULADOS"}</span>
            <span className="guide-card-cta">LEER GUÍA <span aria-hidden="true">↗</span></span>
          </div>
        </ArtDecoFrame>
      </Link>
    </article>
  );
}
