import Link from "next/link";
import { getAllCities } from "@/data/cities";

export function CitySelector() {
  const cities = getAllCities();

  return (
    <details className="places-menu">
      <summary className="header-link">
        VER LUGARES <span aria-hidden="true">▾</span>
      </summary>
      <nav className="places-menu-panel" aria-label="Elegir localidad">
        <Link href="/">TODAS LAS LOCALIDADES</Link>
        {cities.map((city) => (
          <Link href={`/lugares/${city.slug}`} key={city.slug}>
            <span>{city.name} · {city.region}</span>
            <small>{city.placeCount} {city.placeCount === 1 ? "lugar" : "lugares"}</small>
          </Link>
        ))}
      </nav>
    </details>
  );
}
