import type { GuidePost } from "@/data/types";

export const guide: GuidePost = {
  slug: "ejemplo-ruta-embarcacion",
  title: "Una ruta local para descubrir Embarcación",
  subtitle: "Una selección inicial de lugares para conocer sabores y comercios del centro.",
  category: "Rutas",
  locality: "Embarcación, Salta",
  publishedAt: "2026-12-28",
  updatedAt: "2026-12-28",
  intro: [
    "Para empezar a recorrer Embarcación, esta guía reúne lugares locales que ayudan a resolver una salida, una comida o una compra cotidiana. La selección se ampliará con nuevas fichas a medida que se publiquen.",
  ],
  sections: [
    {
      heading: "Una parada para comer algo rico",
      paragraphs: [
        "Splendid ofrece helados artesanales y cafetería sobre calle Güemes, una opción céntrica para una pausa durante el día o después de cenar.",
      ],
      relatedSlugs: ["splendid-helados-artesanales"],
    },
    {
      heading: "Lugares para seguir explorando",
      paragraphs: [
        "La guía local combina gastronomía y comercios de distintos rubros. Consultá cada ficha para encontrar dirección, servicios y datos de contacto disponibles.",
      ],
      relatedSlugs: ["ejemplo-cafe-central", "ejemplo-parrilla-norte", "al-servicio-del-agro-brima"],
    },
  ],
  faq: [
    {
      question: "¿Dónde encuentro la dirección y el teléfono de cada lugar?",
      answer: "Cada tarjeta abre la ficha individual del lugar, donde se muestran los datos que están disponibles.",
    },
  ],
};
