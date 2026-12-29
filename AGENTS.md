<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

<!-- BEGIN:project-rules -->

## Proyecto: El Mejor Lugar (Guía de Embarcación, Salta)

Blog estático en Next.js App Router + TypeScript + Tailwind CSS para una guía curada de lugares y comercios de Embarcación, Salta, Argentina.

### 1. Contrato de contenido (`content/places/[slug]/post.ts`)

Cada lugar vive en `content/places/[slug]/post.ts` con su imagen de portada importada estáticamente (`import cover from "./cover.webp"`), exportando `export const post: PlacePost = { ... }`.

- **Campos obligatorios:** `slug`, `title` (editorial con intención local, máx. 60 caracteres), `subtitle` (máx. 110 caracteres), `category`, `publishedAt`, `updatedAt`, `coverImage` (`{ src, alt }`), `gallery` (`[]` si no hay fotos extra), `paragraphs`, `highlights`, y dentro de `business`: `name` (nombre comercial exacto de Google Maps), `schemaType`, `address`, `googleMapsUrl`.
- **`PlaceSchemaType` permitidos:**
  `'Restaurant' | 'CafeOrCoffeeShop' | 'BarOrPub' | 'Bakery' | 'FastFoodRestaurant' | 'IceCreamShop' | 'SportsActivityLocation' | 'ExerciseGym' | 'LodgingBusiness' | 'Hotel' | 'Store' | 'ClothingStore' | 'HardwareStore' | 'GroceryStore' | 'AutoRepair' | 'BeautySalon' | 'HairSalon' | 'Pharmacy' | 'MedicalClinic' | 'Dentist' | 'Park' | 'TouristAttraction' | 'LocalBusiness'`
  (usar `'LocalBusiness'` solo si ninguno específico aplica).
- **Campos opcionales de `business` para la ficha técnica:**
  - `googleRating`: `{ value: number, reviewCount?: number }`
  - `priceRange`: `string`
  - `hours`: `string`
  - `products`: `string[]` (2 a 4 destacados breves)
  - `services`: `string[]`
- **Campos opcionales de `business` para botones de acción y JSON-LD:** `phone`, `websiteUrl`, `instagramUrl`, `geo` (`{ lat, lng }`).
- **Regla estricta sobre `paymentMethods`:** no usar ni renderizar `paymentMethods` dentro de `business` ni en `<dl className="business-data">`. Si hay medios de pago confirmados, van en `paragraphs` o `faq`.
- **Regla de omisión:** si un dato opcional no está verificado, omitir la clave por completo (nunca usar `""`, `[]` ni valores inventados).
- **FAQ opcional:** `faq?: { question: string; answer: string }[]` solo con respuestas confirmadas.

### 2. Estructura protegida de `page.tsx`

No modificar ni romper la arquitectura base de la página de detalle sin pedido explícito del usuario:

- Mantener generación estática (`dynamicParams = false`, `generateStaticParams`), `generateMetadata` (canonical, OpenGraph, Twitter) y el bloque `<JsonLd>` con `@graph` (`Article`, `businessSchema` usando `hasMap`/`sameAs`/`openingHours`/`geo` condicionales, y `FAQPage` condicional).
- Mantener la navegación superior (`detail-subbar` con enlace `← TODOS LOS LUGARES` y `{post.category} · EMBARCACIÓN`).
- Mantener los componentes Art Déco (`ArtDecoFrame`, `ArtDecoButton`, `ArtDecoDivider`, `ArtDecoMark`) y el layout de dos columnas en `.detail-grid` (`.detail-facts-frame` + `.cover-column`).
- En `<dl className="business-data">`, renderizar siempre `NOMBRE DEL LUGAR` y de forma estrictamente condicional cada campo opcional (`googleRating`, `priceRange`, `hours`, `products`, `services`), sin imprimir ni el `<dt>` cuando el dato no exista.
- Mantener en `.detail-content` las secciones: `.review-section` (`RESEÑA LOCAL`), `.highlights-section` (`DESTACADOS`), `.faq-section` condicional (`PREGUNTAS FRECUENTES`) y `.detail-gallery` condicional.

### 3. Regla de cambio y verificación

- No renombrar claves de `PlacePost` ni romper compatibilidad con los archivos generados por la skill `blogger-embarcacion`.
- Mantener diseño responsivo sin overflow horizontal (especialmente en `h1` largos).
- Antes de cerrar cualquier cambio de código, ejecutar `npm run typecheck` y `npm run build`.

<!-- END:project-rules -->