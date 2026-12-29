import cover from "./cover.svg";
import type { PlacePost } from "@/data/types";

export const post: PlacePost = {
  slug: "ejemplo-cafe-central",
  title: "Café Central: merienda y patio en el centro de Embarcación",
  subtitle: "Una ficha de ejemplo para mostrar una recomendación local.",
  category: "Cafetería",
  publishedAt: "2026-12-28",
  updatedAt: "2026-12-28",
  city: { name: "Embarcación", slug: "embarcacion", region: "Salta", country: "AR" },
  coverImage: {
    src: cover.src,
    alt: "Ilustración de muestra para una cafetería",
  },
  gallery: [],
  business: {
    name: "Café Central (nombre de ejemplo)",
    schemaType: "CafeOrCoffeeShop",
    address: "Dirección de ejemplo, Embarcación",
    googleMapsUrl: "https://maps.google.com/?q=Embarcacion+Salta",
    priceRange: "$$",
  },
  paragraphs: [
    "Esta ficha es una muestra y no describe un comercio real. Al preparar una recomendación, contá con tus palabras qué ofrece el lugar, cómo es el ambiente y qué conviene saber antes de ir.",
    "Verificá la dirección y los datos de contacto directamente con el comercio antes de publicar la nota.",
  ],
  highlights: ["Dato de ejemplo", "Información por confirmar", "Reemplazar antes de publicar"],
  faq: [
    {
      question: "¿Esta ficha corresponde a un comercio real?",
      answer: "No. Es una ficha ficticia para mostrar el formato del contenido.",
    },
  ],
};
