
import { categories } from "@/data/categories";

export default function CategoriesSection() {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-6xl">

        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-white">
            Explorez les catégories
          </h2>

          <p className="mt-4 text-slate-400">
            Découvrez les trois grandes familles de Design Patterns.
          </p>
        </div>

        <div className="flex flex-col gap-6 md:flex-row">
          {categories.map((category) => (
            <article key={category.id} className="flex-1 rounded-xl border border-slate-700 bg-slate-800 p-6 shadow-sm transition hover:-translate-y-1 hover:border-sky-500 hover:shadow-lg">
              <h3 className="mb-3 text-xl font-semibold text-white">
                {category.title}
              </h3>

              <p className="mb-4 leading-relaxed text-slate-300">
                {category.description}
              </p>

              <ul className="flex flex-wrap gap-2">
                {category.examples.map((example) => (
                  <li key={example} className="rounded-full bg-slate-700 px-3 py-1 text-sm text-sky-300">
                    {example}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
