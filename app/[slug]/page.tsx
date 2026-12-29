import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtDecoButton } from "@/components/ArtDecoButton";
import { ArtDecoDivider } from "@/components/ArtDecoDivider";
import { ArtDecoFrame } from "@/components/ArtDecoFrame";
import { ArtDecoMark } from "@/components/ArtDecoMark";
import { JsonLd } from "@/components/JsonLd";
import { getAllPosts, getPostBySlug } from "@/data/posts";
import { SITE_URL } from "@/lib/site";

type PlacePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PlacePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const canonical = `${SITE_URL}/${post.slug}`;
  return {
    title: post.title,
    description: post.subtitle,
    alternates: { canonical },
    openGraph: {
      type: "article",
      locale: "es_AR",
      url: canonical,
      title: post.title,
      description: post.subtitle,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: [{ url: post.coverImage.src, alt: post.coverImage.alt }],
    },
    twitter: { card: "summary_large_image", images: [{ url: post.coverImage.src, alt: post.coverImage.alt }] },
  };
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("es-AR", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export default async function PlacePage({ params }: PlacePageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const canonical = `${SITE_URL}/${post.slug}`;
  const { business } = post;
  const isPlaceholder = post.slug.startsWith("ejemplo-");
  const businessSchema = {
    "@type": business.schemaType,
    name: business.name,
    image: post.coverImage.src,
    url: business.websiteUrl || canonical,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(business.priceRange ? { priceRange: business.priceRange } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address,
      addressLocality: post.city.name,
      addressRegion: post.city.region,
      addressCountry: post.city.country,
    },
    hasMap: business.googleMapsUrl,
    sameAs: [business.googleMapsUrl, business.websiteUrl, business.instagramUrl].filter(
      (value): value is string => Boolean(value),
    ),
    ...(business.hours ? { openingHours: business.hours } : {}),
    ...(business.geo
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: business.geo.lat,
            longitude: business.geo.lng,
          },
        }
      : {}),
  };
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title,
        description: post.subtitle,
        image: [post.coverImage.src],
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        author: { "@type": "Organization", name: "El Mejor Lugar", url: SITE_URL },
        publisher: { "@type": "Organization", name: "El Mejor Lugar", url: SITE_URL },
        mainEntityOfPage: canonical,
      },
      businessSchema,
      ...(post.faq && post.faq.length > 0
        ? [{
            "@type": "FAQPage",
            mainEntity: post.faq.map(({ question, answer }) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: { "@type": "Answer", text: answer },
            })),
          }]
        : []),
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <nav className="detail-subbar" aria-label="Navegación de lugares">
        <div className="detail-subbar-inner">
          <Link href="/#lugares"><span aria-hidden="true">←</span> TODOS LOS LUGARES</Link>
          <span>{post.category} · {post.city.name.toUpperCase()}</span>
        </div>
      </nav>

      <main className="detail-main">
        <div className="detail-grid">
          <ArtDecoFrame className="detail-facts-frame">
            <div className="detail-facts">
              <p className="detail-eyebrow"><ArtDecoMark /> GUÍA LOCAL · {post.city.name.toUpperCase()}</p>
              <h1>{post.title}</h1>
              <p className="detail-category">{post.category} · {post.city.name}, {post.city.region}</p>

              <div className="address-frame">
                <span className="frame-corners" aria-hidden="true" />
                <p>{business.address}</p>
              </div>

              <div className="detail-actions">
                <ArtDecoButton href={business.googleMapsUrl} external> CÓMO LLEGAR <span aria-hidden="true">↗</span></ArtDecoButton>
                {business.phone && <ArtDecoButton href={`tel:${business.phone}`}>☎ {business.phone}</ArtDecoButton>}
                {business.websiteUrl && <ArtDecoButton href={business.websiteUrl} external>SITIO WEB ↗</ArtDecoButton>}
                {business.instagramUrl && <ArtDecoButton href={business.instagramUrl} external>INSTAGRAM ↗</ArtDecoButton>}
              </div>

              <dl className="business-data">
                <div><dt>NOMBRE DEL LUGAR:</dt><dd>{business.name}</dd></div>
                {business.googleRating && (
                  <div>
                    <dt>CALIFICACIÓN EN GOOGLE MAPS:</dt>
                    <dd>
                      {business.googleRating.value.toFixed(1)} <span className="rating-star">★</span>
                      {business.googleRating.reviewCount !== undefined && ` (${business.googleRating.reviewCount} reseñas)`}
                    </dd>
                  </div>
                )}
                {business.priceRange && <div><dt>PRECIO:</dt><dd>{business.priceRange}</dd></div>}
                {business.hours && <div><dt>HORARIOS:</dt><dd>{business.hours}</dd></div>}
                {business.products && business.products.length > 0 && <div><dt>PRODUCTOS DESTACADOS:</dt><dd>{business.products.join(" · ")}</dd></div>}
                {business.services && business.services.length > 0 && <div><dt>SERVICIOS:</dt><dd>{business.services.join(" · ")}</dd></div>}
                {business.paymentMethods && business.paymentMethods.length > 0 && <div><dt>MEDIOS DE PAGO:</dt><dd>{business.paymentMethods.join(" · ")}</dd></div>}
                {isPlaceholder && <div className="sample-data">FICHA DE EJEMPLO · INFORMACIÓN FICTICIA</div>}
              </dl>
              <ArtDecoDivider />
            </div>
          </ArtDecoFrame>

          <div className="cover-column">
            <ArtDecoFrame className="cover-frame">
              <figure className="cover-figure">
                <div className="cover-image">
                  <Image
                    src={post.coverImage.src}
                    alt={post.coverImage.alt}
                    fill
                    priority
                    sizes="(max-width: 800px) 100vw, 780px"
                    className="object-cover"
                  />
                </div>
                <figcaption>{post.coverImage.alt}</figcaption>
              </figure>
            </ArtDecoFrame>
          </div>
        </div>

        <section className="detail-content" aria-label="Reseña y detalles">
          <section className="review-section" aria-labelledby="review-title">
            <h2 id="review-title">RESEÑA LOCAL</h2>
            {post.paragraphs.map((paragraph, index) => (
              <p key={`${index}-${paragraph.slice(0, 16)}`}>{paragraph}</p>
            ))}
          </section>

          <section className="highlights-section" aria-labelledby="highlights-title">
            <h2 id="highlights-title">DESTACADOS</h2>
            <ul>{post.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
          </section>

          {post.faq && post.faq.length > 0 && (
            <section className="faq-section" aria-labelledby="faq-title">
              <h2 id="faq-title">PREGUNTAS FRECUENTES</h2>
              {post.faq.map(({ question, answer }) => (
                <details key={question}>
                  <summary>{question}<span aria-hidden="true">＋</span></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </section>
          )}

          {post.gallery.length > 0 && (
            <div className="detail-gallery" aria-label="Galería de fotos">
              {post.gallery.map((image) => (
                <ArtDecoFrame className="gallery-frame" key={image.src}>
                  <div className="gallery-image">
                    <Image src={image.src} alt={image.alt} fill sizes="(max-width: 640px) 48vw, 400px" className="object-cover" />
                  </div>
                </ArtDecoFrame>
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
}
