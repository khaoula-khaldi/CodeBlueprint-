
import { homeContent } from "@/data/home";

export default function FeaturesSection() {
  const { features } = homeContent;

  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-white">
            Pourquoi apprendre les Design Patterns ?
          </h2>

          <p className="mt-4 text-slate-400">
            Développez vos compétences et améliorez votre manière de concevoir
            des applications.
          </p>
        </div>

        <div className="flex flex-col gap-6 md:flex-row">
          {features.map((feature) => (
            <article key={feature.id} className="flex-1 rounded-xl border border-slate-700 bg-slate-800 p-6 shadow-sm transition hover:-translate-y-1 hover:border-sky-500 hover:shadow-lg">
              <h3 className="mb-3 text-xl font-semibold text-white">
                {feature.title}
              </h3>

              <p className="leading-relaxed text-slate-300">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
