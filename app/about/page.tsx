
import Link from "next/link";

export const metadata = {
  title: "À propos | CodeBlueprint",
  description:
    "Découvrez CodeBlueprint, une plateforme pédagogique dédiée à l'apprentissage des Design Patterns avec TypeScript.",
};

const objectives = [
  {
    title: "Comprendre les concepts",
    description:
      "Découvrir les principes fondamentaux des Design Patterns et comprendre les problèmes qu'ils permettent de résoudre.",
  },
  {
    title: "Apprendre par la pratique",
    description:
      "Étudier des exemples concrets en TypeScript pour mieux comprendre l'application de chaque pattern.",
  },
  {
    title: "Faire les bons choix",
    description:
      "Identifier les avantages, les limites et les situations dans lesquelles utiliser chaque modèle de conception.",
  },
];

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Motion",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-900 px-6 py-16">

      <section className="mx-auto max-w-4xl text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-sky-400">
          À propos du projet
        </span>

        <h1 className="mt-5 text-4xl font-bold text-white md:text-5xl">
          Bienvenue sur CodeBlueprint
        </h1>

        <p className="mt-6 text-lg leading-8 text-slate-300">
          CodeBlueprint est une plateforme pédagogique dédiée
          à la découverte et à l'apprentissage des Design Patterns.
          Elle permet aux développeurs de comprendre les modèles
          de conception logicielle et de découvrir comment les
          appliquer à travers des exemples pratiques en TypeScript.
        </p>
      </section>

      <section className="mx-auto mt-24 max-w-6xl">
        <h2 className="text-3xl font-bold text-white">
          Nos objectifs pédagogiques
        </h2>

        <p className="mt-4 text-slate-400">
          Une approche progressive pour apprendre les modèles
          de conception et améliorer ses pratiques de développement.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {objectives.map((objective) => (
            <article key={objective.title} className="rounded-2xl border border-slate-700 bg-slate-800 p-6">
              <h3 className="text-xl font-bold text-white">
                {objective.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-400">
                {objective.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-6xl">
        <h2 className="text-3xl font-bold text-white">
          Technologies utilisées
        </h2>

        <p className="mt-4 text-slate-400">
          CodeBlueprint est développé avec des technologies
          modernes dédiées à la création d'interfaces web.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          {technologies.map((technology) => (
            <span key={technology} className="rounded-xl border border-slate-700 bg-slate-800 px-5 py-3 font-medium text-sky-400">
              {technology}
            </span>
          ))}
        </div>
      </section>

      
      <section className="mx-auto mt-24 max-w-4xl rounded-2xl border border-slate-700 bg-slate-800 p-8 text-center md:p-12">
        <h2 className="text-3xl font-bold text-white">
          Prêt à découvrir les Design Patterns ?
        </h2>

        <p className="mt-5 leading-7 text-slate-400">
          Explorez notre catalogue et commencez à apprendre
          les modèles de conception à travers des exemples
          concrets en TypeScript.
        </p>

        <Link href="/catalogue" className="mt-8 inline-block rounded-lg bg-sky-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-sky-400">
          Explorer le catalogue
        </Link>
      </section>

    </main>
  );
}
