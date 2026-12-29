import type { Metadata } from "next";
import { GuideFilters } from "@/components/GuideFilters";
import { getAllGuides, getGuideRelatedPlaces } from "@/data/guides";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Guía Local: rutas, recomendaciones y lugares",
  description: "Notas locales, rutas y selecciones de lugares para descubrir Embarcación y otras localidades.",
  alternates: { canonical: `${SITE_URL}/guia-local` },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: `${SITE_URL}/guia-local`,
    title: "Guía Local | El Mejor Lugar",
    description: "Notas locales, rutas y selecciones de lugares para descubrir.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Guía Local | El Mejor Lugar",
    description: "Notas locales, rutas y selecciones de lugares para descubrir.",
  },
};

export default function GuideIndexPage() {
  const guides = getAllGuides().map((guide) => ({
    guide,
    relatedCount: getGuideRelatedPlaces(guide).length,
  }));

  return (
    <main className="home-main guide-index-main">
      <section className="guide-index-intro" aria-labelledby="guide-index-title">
        <span className="hero-kicker">EL MEJOR LUGAR · EMBARCACIÓN, SALTA</span>
        <h1 id="guide-index-title">GUÍA LOCAL</h1>
        <p>Rutas, recomendaciones y selecciones para descubrir lugares de la zona.</p>
      </section>
      <GuideFilters guides={guides} />
    </main>
  );
}
