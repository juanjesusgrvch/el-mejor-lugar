import cover from "./cover-central-norte.png";
import type { PlacePost } from "@/data/types";

export const post: PlacePost = {
  slug: "club-atletico-central-norte",
  title: "Central Norte: cancha de fútbol 7 y torneos en Embarcación",
  subtitle: "Cancha de fútbol 7 en alquiler, campeonatos todo el año, clases de taekwondo y reuniones dominicales.",
  category: "Deportes y Clubes",
  publishedAt: "2026-12-28",
  updatedAt: "2026-12-28",
  city: {
    name: "Embarcación",
    slug: "embarcacion",
    region: "Salta",
    country: "AR",
  },
  coverImage: {
    src: cover.src,
    alt: "Cancha de fútbol 7 del Club Atlético Central Norte en Embarcación, Salta",
  },
  gallery: [],
  business: {
    name: "Club Atlético Central Norte",
    schemaType: "SportsActivityLocation",
    address: "Embarcación, Salta",
    googleMapsUrl: "https://maps.app.goo.gl/CaYodX5HQ98cdCu89",
    phone: "+54 3878 64-3264",
    googleRating: { value: 4.3 },

    
    services: [
      "Alquiler de cancha de fútbol 7",
      "Campeonatos de fútbol todo el año",
      "Clases de taekwondo",
      "Entrenamiento de Futbol Juvenil",
    ],
  },
  paragraphs: [
    "La cancha del Club Atlético Central Norte es el punto de referencia en Embarcación para jugar fútbol 7 y seguir la agenda deportiva local. Funciona tanto para armar un partido entre semana con amigos mediante alquiler de turnos como para reunirse en los distintos eventos que organiza el club.",
    "Lo que la distingue en el pueblo es su movimiento constante durante todo el año. Además del alquiler de la cancha, el predio es sede de campeonatos de fútbol en los que participa buena parte de la comunidad, convirtiendo cada fecha en un espacio de encuentro vecinal.",
    "El club también abre lugar a otras actividades más allá del fútbol: en sus instalaciones se dictan clases de taekwondo y los domingos se realizan reuniones bíblicas del ministerio León de Judá. Conviene consultar directamente los días y horarios vigentes de cada actividad o disponibilidad de turnos antes de acercarse.",
  ],
  highlights: [
    "Cancha de fútbol 7 disponible para alquiler en Embarcación.",
    "Sede de campeonatos de fútbol durante todo el año con participación local.",
    "Clases de taekwondo en el mismo predio.",
    "Reuniones bíblicas los domingos del ministerio León de Judá.",
  ],
};