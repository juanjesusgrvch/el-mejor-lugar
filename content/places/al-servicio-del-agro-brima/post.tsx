import cover from "./cover-brima-repuestos-agro.png";
import type { PlacePost } from "@/data/types";

export const post: PlacePost = {
  slug: "al-servicio-del-agro-brima",
  title: "Al Servicio Del Agro Brima: repuestos y posventa",
  subtitle: "Maquinaria agrícola, bulonería e insumos para el campo en Av. España.",
  category: "Agro y Maquinaria",
  publishedAt: "2026-12-28",
  updatedAt: "2026-12-28",
  city: { name: "Embarcación", slug: "embarcacion", region: "Salta", country: "AR" },
  coverImage: {
    src: cover.src,
    alt: "Frente de Al Servicio Del Agro Brima sobre Av. España en Embarcación, Salta",
  },
  gallery: [],
  business: {
    name: "Al Servicio Del Agro Brima",
    schemaType: "Store",
    address: "Av. España 55, A4550 Embarcacion, Salta",
    googleMapsUrl: "https://maps.app.goo.gl/ReoC1h3mrufMSLYL8",
    googleRating: { value: 4.7 },
    products: [
      "Implementos",
      "Cosechadoras",
      "Repuestos mecánicos",
      "Bulonería",
    ],
    services: [
      "Venta de repuestos de maquinaria agrícola",
      "Insumos para el agro",
      "Servicio de postventa",
    ],
  },
  paragraphs: [
    "Ubicado sobre Av. España en Embarcación, Al Servicio Del Agro Brima funciona como un punto de abastecimiento técnico pensado para productores y contratistas de la zona. Resuelve tanto la compra diaria de insumos para el agro como la reposición de repuestos para maquinaria agrícola sin necesidad de salir de la ciudad.",
    "Lo que distingue al local es la combinación de mostrador con servicio de postventa, algo clave en plena campaña cuando cada hora de máquina parada cuesta. Su stock se enfoca en piezas de recambio frecuentes y equipamiento pesado, abarcando implementos, cosechadoras, repuestos mecánicos y bulonería.",
    "Si estás organizando mantenimiento preventivo o necesitás una pieza específica para seguir trabajando en el lote, conviene acercarse directamente al local sobre Av. España para verificar disponibilidad de stock y coordinar el soporte de postventa.",
  ],
  highlights: [
    "Ubicación directa sobre Av. España en Embarcación",
    "Stock de repuestos mecánicos, bulonería, implementos y cosechadoras",
    "Servicio de postventa para maquinaria agrícola e insumos rurales",
  ],
};
