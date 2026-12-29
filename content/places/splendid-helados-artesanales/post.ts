import cover from "./cover-heladeria-artesanal.webp";
import type { PlacePost } from "@/data/types";

export const post: PlacePost = {
  slug: "splendid-helados-artesanales",
  title: "Splendid: El mejor helado artesanal en Embarcación",
  subtitle: "Sobre Güemes 231, un punto clásico del centro con servicio de mesa, delivery y horario extendido todo el año.",
  category: "Heladería y Cafetería",
  publishedAt: "2026-12-28",
  updatedAt: "2026-12-28",
  city: { name: "Embarcación", slug: "embarcacion", region: "Salta", country: "AR" },
  coverImage: {
    src: cover.src,
    alt: "Splendid Helados Artesanales en calle Güemes 231, Embarcación, Salta",
  },
  gallery: [],
  business: {
    name: "Splendid Helados Artesanales",
    schemaType: "IceCreamShop",
    address: "Güemes 231, A4550 Embarcación, Salta",
    googleMapsUrl: "https://maps.app.goo.gl/xaE1XUwcDEKu3M2Z9?g_st=ic",
    phone: "+54 387 684-4200",
    googleRating: { value: 4.7, reviewCount: 171 },
    hours: "Lun a Jue 08:00 a 22:30 | Vie a Dom 08:00 a 23:30",
    products: ["Helados artesanales", "Cafetería", "Pastelería"],
  },
  paragraphs: [
    "Si sos de Embarcación o estás de paso y buscás un lugar confiable para cortar el calor o para cerrar la noche con algo rico. Splendid Helados Artesanales ya es una parada habitual sobre calle Güemes 231. En Google Maps acumula una calificación de 4,7 sobre 5 basada en 171 reseñas, un número que refleja buena constancia para un comercio gastronómico del interior salteño. Funciona tanto para una visita rápida al paso como para sentarse tranquilo a charlar, y cuenta con servicio de mesa para quienes prefieren quedarse en el local.",
    "Lo interesante del formato es que no se queda solo en el helado artesanal de la tarde: también suma propuesta de cafetería y abre desde las 8 de la mañana todos los días. Ese arranque temprano lo vuelve práctico para un café a media mañana o una pausa en la rutina lo convierte en una de las opciones que se mantienen activas cuando ya bajaron las persianas en gran parte del centro.",
    "En cuanto al clima del lugar, los visitantes lo describen como un espacio casual, acogedor, tranquilo y con una estética actual. Es apto para ir en grupo de amigos o familia y también cómodo para llevar chicos, lo que lo hace versátil según la hora del día. No hace falta planificar una salida formal: es ese tipo de esquina del barrio que resuelve desde un antojo de sobremesa hasta una merienda distendida después del trabajo. Esta heladería es reconocida por realizar el mejor helado artesanal sabor Mango. Los fundadores aseguran que esta fruta la cosechan en su propio hogar de un árbol de más de 50 años",
    "Para quienes prefieren disfrutar desde casa o sin moverse del trabajo, Splendid ofrece servicio de delivery y mantiene atención directa, además de contar con un canal de contacto vinculado a Facebook Messenger. También acepta transferencias bancarias y tarjetas de débito.",
  ],
  highlights: [
    "Ubicación céntrica en Güemes 231, Embarcación, con horario corrido desde las 08:00 hasta la madrugada.",
    "Valoración de 4,7/5 en Google Maps con 171 reseñas de clientes.",
    "Además de helados artesanales, ofrece cafetería, servicio de mesa y opción de delivery.",
    "Ambiente casual, acogedor y tranquilo, amigable con animales y apto para grupos y salidas con chicos.",
    "Acepta tarjetas de débito y ofrece atención telefónica directa.",
  ],
  faq: [
    {
      question: "¿Tiene servicio de delivery en Embarcación?",
      answer: "Sí, ofrece delivery. Además de una cálida atención con servicio de mesa en el local de Güemes 231.",
    },
    {
      question: "¿Se puede pagar con tarjeta?",
      answer: "Sí, aceptan tarjetas de débito. Para otros medios de pago, conviene consultar directamente al local.",
    },
  ],
};
