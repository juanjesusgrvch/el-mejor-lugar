"use client";

import { useMemo, useState } from "react";
import { GuideCard } from "@/components/GuideCard";
import type { GuidePost } from "@/data/guides";

type GuideListItem = { guide: GuidePost; relatedCount: number };

export function GuideFilters({ guides }: { guides: GuideListItem[] }) {
  const categories = useMemo(() => [...new Set(guides.map(({ guide }) => guide.category))].sort(), [guides]);
  const localities = useMemo(() => [...new Set(guides.map(({ guide }) => guide.locality))].sort(), [guides]);
  const [category, setCategory] = useState("Todas");
  const [locality, setLocality] = useState("Todas");
  const filteredGuides = guides.filter(({ guide }) =>
    (category === "Todas" || guide.category === category) &&
    (locality === "Todas" || guide.locality === locality),
  );

  return (
    <>
      <div className="guide-filters" aria-label="Filtrar guías">
        <label>
          <span>CATEGORÍA</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option>Todas</option>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label>
          <span>LOCALIDAD</span>
          <select value={locality} onChange={(event) => setLocality(event.target.value)}>
            <option>Todas</option>
            {localities.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
      </div>
      {filteredGuides.length ? (
        <div className="guide-grid">
          {filteredGuides.map(({ guide, relatedCount }) => (
            <GuideCard key={guide.slug} guide={guide} relatedCount={relatedCount} />
          ))}
        </div>
      ) : (
        <p className="guide-empty">No hay guías para esos filtros.</p>
      )}
    </>
  );
}
