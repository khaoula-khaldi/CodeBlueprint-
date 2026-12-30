
"use client";

type CatalogueFiltersProps = {
  search: string;
  category: string;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
};

export default function CatalogueFilters({
  search,
  category,
  onSearchChange,
  onCategoryChange,
}: CatalogueFiltersProps) {
  return (
    <div className="mb-10 flex flex-col gap-4 md:flex-row">
      <input type="text" placeholder="Rechercher un Design Pattern..." value={search} onChange={(event) => onSearchChange(event.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-800 px-5 py-3 text-white outline-none placeholder:text-slate-500 focus:border-sky-500"/>

      <select value={category} onChange={(event) => onCategoryChange(event.target.value)} className="rounded-xl border border-slate-700 bg-slate-800 px-5 py-3 text-white outline-none focus:border-sky-500">
        <option value="all">Toutes les catégories</option>
        <option value="creational">Créationnels</option>
        <option value="structural">Structurels</option>
        <option value="behavioral">Comportementaux</option>
      </select>
    </div>
  );
}
