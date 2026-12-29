import cover from "./cover-parrilla-portsaki.png"; 
import type { PlacePost } from "@/data/types";

export const post: PlacePost = {
  slug: "parrilla-portzaki",
  title: "Parrillada Portzaki: lomitos y milanesas en Embarcación",
  subtitle: "Platos abundantes, mesas adentro y afuera y buenos precios sobre Hipólito Yrigoyen 44.",
  category: "Parrilla y Restaurante",
  publishedAt: "2026-12-28",
  updatedAt: "2026-12-28",
  city: { name: "Embarcación", slug: "embarcacion", region: "Salta", country: "AR" },
  coverImage: {
    src: cover.src,
    alt: "Parrillada Portzaki en calle Hipólito Yrigoyen 44, Embarcación, Salta",
  },
  gallery: [],
  business: {
    name: "Parrilla Portzaki",
    schemaType: "Restaurant",
    address: "Hipólito Yrigoyen 44, Embarcación, Salta",
    googleMapsUrl: "https://maps.app.goo.gl/63Q2vYZ5AmbSv5DD7",
    googleRating: { value: 5.0 },
    products: ["Lomitos gigantes", "Milanesas gigantes", "Parrillada"],
    services: ["Salón interior", "Mesas afuera"],
    phone: "+54 3878 40-5442",
  },
  paragraphs: [
    "Sobre Hipólito Yrigoyen 44, Parrillada Portzaki resuelve la salida cuando buscás comer bien en familia en Embarcación sin complicarte. El espacio permite elegir entre sentarse adentro o aprovechar las mesas afuera, lo que lo acomoda bien tanto a una comida tranquila como a una noche templada de charla.",
    "La diferencia pasa por el tamaño de las porciones y la relación entre cantidad y precio. Los platos salen abundantes y el fuerte de la mesa está en los lomitos y las milanesas gigantes, ideales para compartir o llegar con buen apetito, manteniendo valores accesibles para el bolsillo local.",
    "Para organizar la visita con margen o hacer consultas previas sobre disponibilidad, el teléfono de contacto es el 03878 15-40-5442. Conviene llegar con tiempo si vas en grupo familiar durante el fin de semana.",
  ],
  highlights: [
    "Ubicación en Hipólito Yrigoyen 44, Embarcación, Salta.",
    "Ambiente familiar con mesas disponibles en el salón interior y afuera.",
    "Platos abundantes con foco en lomitos y milanesas gigantes a buenos precios.",
    "Calificación de 5/5",
  ],
};