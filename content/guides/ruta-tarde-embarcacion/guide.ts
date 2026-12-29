import type { GuidePost } from "@/data/types";

export const guide: GuidePost = {
  slug: "ruta-tarde-embarcacion",
  title: "Ruta de una tarde en Embarcación",
  subtitle: "Helado en el centro, fútbol 7 con amigos y un super lomito para cerrar el plan.",
  category: "Rutas",
  locality: "Embarcación",
  publishedAt: "2026-12-29",
  updatedAt: "2026-12-29",
  intro: [
    "Para pasar una tarde completa en Embarcación, empezá con helado artesanal en Splendid, seguí con un partido de fútbol 7 en Club Atlético Central Norte y terminá compartiendo un super lomito en Parrilla Portzaki.",
    "El recorrido va de una merienda tranquila a un plan activo y cierra con una comida abundante. Consultá con anticipación la disponibilidad de la cancha para elegir el horario del partido y ordenar el resto de la tarde alrededor de ese turno.",
  ],
  sections: [
    {
      heading: "Primera parada: helado y café en Splendid",
      paragraphs: [
        "Arrancá por Güemes 231 con algo dulce antes del partido. Splendid suma helados artesanales, cafetería y pastelería; también tiene servicio de mesa si preferís sentarte un rato y salir sin apuro.",
      ],
      relatedSlugs: ["splendid-helados-artesanales"],
    },
    {
      heading: "Después, fútbol 7 en Central Norte",
      paragraphs: [
        "Con la merienda hecha, cambiá la sobremesa por un partido entre amigos. Club Atlético Central Norte alquila su cancha de fútbol 7 y organiza campeonatos durante todo el año. Como los turnos y horarios pueden variar, consultá la disponibilidad directamente antes de acercarte.",
      ],
      relatedSlugs: ["club-atletico-central-norte"],
    },
    {
      heading: "El cierre: super lomito en Parrilla Portzaki",
      paragraphs: [
        "Después de jugar, el plan pide una mesa y algo contundente. Parrilla Portzaki, en Hipólito Yrigoyen 44, tiene lomitos gigantes y mesas en el salón o afuera. Si van en grupo, llamá antes para consultar disponibilidad: +54 3878 40-5442.",
      ],
      relatedSlugs: ["parrilla-portzaki"],
    },
  ],
};
