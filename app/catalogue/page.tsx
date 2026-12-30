
"use client";

import { useState } from "react";

import { patterns } from "@/data/patterns";

import CatalogueHeader from "@/components/catalogue/CatalogueHeader";
import CatalogueFilters from "@/components/catalogue/CatalogueFilters";
import PatternCard from "@/components/catalogue/PatternCard";

export default function CataloguePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const filteredPatterns = patterns.filter((pattern) => {
    const matchesSearch =
      pattern.title.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "all" || pattern.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-slate-900 px-6 pb-20">
      <CatalogueHeader />

      <section className="mx-auto max-w-7xl">
        <CatalogueFilters
          search={search}
          category={category}
          onSearchChange={setSearch}
          onCategoryChange={setCategory}
        />

        <p className="mb-6 text-sm text-slate-400">
          {filteredPatterns.length} Design Patterns trouvés
        </p>

        {filteredPatterns.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPatterns.map((pattern) => (
              <PatternCard
                key={pattern.id}
                pattern={pattern}
              />
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-slate-400">
            Aucun Design Pattern trouvé.
          </p>
        )}
      </section>
    </main>
  );
}
