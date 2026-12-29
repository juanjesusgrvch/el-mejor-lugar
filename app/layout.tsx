import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { CitySelector } from "@/components/CitySelector";
import { ArtDecoMark } from "@/components/ArtDecoMark";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const display = localFont({
  src: "../public/fonts/cinzel-latin.woff2",
  variable: "--font-display",
  weight: "500 700",
});

const sans = localFont({
  src: "../public/fonts/inter-latin.woff2",
  variable: "--font-sans",
  weight: "400 600",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "El Mejor Lugar | Guía Local", template: "%s | Guía Local" },
  description: "Guías locales de lugares, comercios y experiencias recomendadas en distintas ciudades de Argentina.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-AR" data-scroll-behavior="smooth" className={`${display.variable} ${sans.variable}`}>
      <body>
        <header className="site-header">
          <div className="header-inner">
            <Link className="brand" href="/" aria-label="El Mejor Lugar, inicio">
              <ArtDecoMark className="brand-mark" />
              <span>EL MEJOR LUGAR</span>
            </Link>
            <Link className="header-edition" href="/guia-local">GUÍA LOCAL</Link>
            <div className="header-actions">
              <span className="header-region">ARGENTINA</span>
              <CitySelector />
            </div>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="footer-inner">
            <span>Los mejores lugares.</span>
            <span>Argentina <span aria-hidden="true">·</span> Guía local</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
