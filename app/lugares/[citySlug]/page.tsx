import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlaceCard } from "@/components/PlaceCard";
import { getAllCities, getCityBySlug, getPostsByCitySlug } from "@/data/cities";
import { SITE_URL } from "@/lib/site";

type CityPageProps = { params: Promise<{ citySlug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCities().map((city) => ({ citySlug: city.slug }));
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const { citySlug } = await params;
  const city = getCityBySlug(citySlug);
  if (!city) return {};

  const title = `Lugares recomendados en ${city.name}, ${city.region}`;
  const description = `Descubrí ${city.placeCount} lugares, comercios y experiencias recomendadas en ${city.name}, ${city.region}.`;
  const canonical = `${SITE_URL}/lugares/${city.slug}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { type: "website", locale: "es_AR", url: canonical, title, description },
  };
}

export default async function CityPage({ params }: CityPageProps) {
  const { citySlug } = await params;
  const city = getCityBySlug(citySlug);
  if (!city) notFound();

  const posts = getPostsByCitySlug(city.slug);
  const countryName = new Intl.DisplayNames(["es-AR"], { type: "region" }).of(city.country) ?? city.country;

  return (
    <main className="home-main city-main">
      <section className="home-intro" aria-labelledby="city-title">
        <div>
          <span className="hero-kicker">GUÍA LOCAL · {city.region.toUpperCase()}, {countryName.toUpperCase()}</span>
          <h1 id="city-title">Guía local de lugares recomendados en {city.name}</h1>
        </div>
        <p>Comercios, sabores y experiencias para descubrir en {city.name}, {city.region}.</p>
      </section>

      <section id="lugares" aria-labelledby="places-title">
        <div className="section-heading">
          <h2 id="places-title">LUGARES DE {city.name.toUpperCase()}</h2>
          <span className="section-count">{String(posts.length).padStart(2, "0")} LUGARES</span>
        </div>
        <div className="place-grid">
          {posts.map((post, index) => <PlaceCard key={post.slug} post={post} index={index + 1} />)}
        </div>
      </section>
    </main>
  );
}
