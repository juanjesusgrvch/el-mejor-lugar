import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtDecoButton } from "@/components/ArtDecoButton";
import { ArtDecoDivider } from "@/components/ArtDecoDivider";
import { ArtDecoFrame } from "@/components/ArtDecoFrame";
import { JsonLd } from "@/components/JsonLd";
import { RelatedPlaceCard } from "@/components/RelatedPlaceCard";
import { getAllGuides, getGuideBySlug, getRelatedPlaces } from "@/data/guides";
import { SITE_URL } from "@/lib/site";

type GuidePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllGuides().map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  const canonical = `${SITE_URL}/guia-local/${guide.slug}`;
  const images = guide.coverImage ? [guide.coverImage.src] : undefined;
  return {
    title: guide.title,
    description: guide.subtitle,
    alternates: { canonical },
    openGraph: {
      type: "article",
      locale: "es_AR",
      url: canonical,
      title: guide.title,
      description: guide.subtitle,
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
      images,
    },
    twitter: {
      card: guide.coverImage ? "summary_large_image" : "summary",
      title: guide.title,
      description: guide.subtitle,
      images,
    },
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const canonical = `${SITE_URL}/guia-local/${guide.slug}`;
  const relatedPlaces = getRelatedPlaces(guide.sections.flatMap((section) => section.relatedSlugs ?? []));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${canonical}#article`,
        headline: guide.title,
        description: guide.subtitle,
        datePublished: guide.publishedAt,
        dateModified: guide.updatedAt,
        inLanguage: "es-AR",
        mainEntityOfPage: canonical,
        ...(guide.coverImage ? { image: [new URL(guide.coverImage.src, SITE_URL).toString()] } : {}),
        publisher: {
          "@type": "Organization",
          name: "El Mejor Lugar",
          url: SITE_URL,
        },
      },
      {
        "@type": "ItemList",
        "@id": `${canonical}#lugares`,
        name: `Lugares mencionados en ${guide.title}`,
        numberOfItems: relatedPlaces.length,
        itemListElement: relatedPlaces.map((place, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "LocalBusiness",
            name: place.business.name,
            url: `${SITE_URL}/${place.slug}`,
          },
        })),
      },
      ...(guide.faq?.length ? [{
        "@type": "FAQPage",
        "@id": `${canonical}#preguntas-frecuentes`,
        mainEntity: guide.faq.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      }] : []),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <nav className="detail-subbar" aria-label="Navegación de Guía Local">
        <div className="detail-subbar-inner">
          <Link href="/guia-local">← TODAS LAS GUÍAS</Link>
          <span>{guide.category} · {guide.locality}</span>
        </div>
      </nav>
      <main className="guide-detail-main">
        <article>
          <header className="guide-article-header">
            <span className="hero-kicker">{guide.category.toUpperCase()} · {guide.locality.toUpperCase()}</span>
            <h1>{guide.title}</h1>
            <p className="guide-article-subtitle">{guide.subtitle}</p>
            <div className="guide-article-dates">
              <time dateTime={guide.publishedAt}>PUBLICADO {guide.publishedAt}</time>
              {guide.updatedAt !== guide.publishedAt && <time dateTime={guide.updatedAt}>ACTUALIZADO {guide.updatedAt}</time>}
            </div>
          </header>

          {guide.coverImage && (
            <ArtDecoFrame className="guide-cover-frame">
              <div className="guide-cover-image">
                <Image src={guide.coverImage.src} alt={guide.coverImage.alt} fill priority sizes="(max-width: 760px) 100vw, 1000px" />
              </div>
            </ArtDecoFrame>
          )}

          <div className="guide-editorial">
            {guide.intro.map((paragraph, index) => <p className="guide-intro-paragraph" key={`intro-${index}`}>{paragraph}</p>)}
            <ArtDecoDivider />
            {guide.sections.map((section, index) => {
              const places = getRelatedPlaces(section.relatedSlugs ?? []);
              return (
                <section className="guide-section" key={`${section.heading}-${index}`}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
                  {places.length > 0 && (
                    <div className="related-place-grid" aria-label={`Lugares de ${section.heading}`}>
                      {places.map((place) => <RelatedPlaceCard key={place.slug} post={place} />)}
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          {guide.faq && guide.faq.length > 0 && (
            <section className="faq-section guide-faq" aria-labelledby="guide-faq-title">
              <h2 id="guide-faq-title">PREGUNTAS FRECUENTES</h2>
              {guide.faq.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}<span aria-hidden="true">+</span></summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </section>
          )}

          <div className="guide-back-link"><ArtDecoButton href="/guia-local">VOLVER A GUÍA LOCAL ↗</ArtDecoButton></div>
        </article>
      </main>
    </>
  );
}
