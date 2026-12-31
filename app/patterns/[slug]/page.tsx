
import Link from "next/link";
import { notFound } from "next/navigation";

import { patterns } from "@/data/patterns";

type PatternPageProps = {
  params: Promise<{ slug: string }>;
};
interface categoryType {
   creational: string,
  structural: string,
  behavioral: string,
}

const categoryLabels:categoryType = {
  creational: "Créationnel",
  structural: "Structurel",
  behavioral: "Comportemental",
} as const;

type Category = keyof typeof categoryLabels;

function isCategory(category: string): category is Category {
  return Object.prototype.hasOwnProperty.call(
    categoryLabels,
    category
  );
}

function getCategoryLabel(category: string): string {
  if (isCategory(category)) {
    return categoryLabels[category];
  }

  return category;
}

export function generateStaticParams() {
  return patterns.map((pattern) => ({
    slug: pattern.slug,
  }));
}

export async function generateMetadata({ params }: PatternPageProps) {
  const { slug } = await params;

  const pattern = patterns.find((item) => item.slug === slug);

  if (!pattern) {
    return {
      title: "Pattern introuvable | CodeBlueprint",
    };
  }

  return {
    title: `${pattern.title} | CodeBlueprint`,
    description: pattern.description,
  };
}

export default async function PatternPage({
  params,
}: PatternPageProps) {
  const { slug } = await params;

  const pattern = patterns.find((item) => item.slug === slug);

  if (!pattern) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-900 px-6 py-16">
      <article className="mx-auto max-w-4xl">

        <Link
          href="/catalogue"
          className="text-sm font-medium text-sky-400 hover:text-sky-300"
        >
          ← Retour au catalogue
        </Link>

        <header className="mt-10 border-b border-slate-700 pb-10">
          <span className="rounded-full bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-400">
            {getCategoryLabel(pattern.category)}
          </span>

          <h1 className="mt-6 text-4xl font-bold text-white md:text-5xl">
            {pattern.title}
          </h1>

          <p className="mt-5 text-lg leading-8 text-slate-300">
            {pattern.description}
          </p>
        </header>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-white">
            Le problème
          </h2>
          <p className="mt-4 leading-8 text-slate-300">
            {pattern.problem}
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-white">
            Le principe
          </h2>
          <p className="mt-4 leading-8 text-slate-300">
            {pattern.principle}
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-white">
            Exemple en TypeScript
          </h2>
          <pre className="mt-5 overflow-x-auto rounded-xl border border-slate-700 bg-slate-950 p-6 text-sm leading-7 text-sky-300">
            <code>{pattern.codeExample}</code>
          </pre>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-white">
            Avantages
          </h2>
          <ul className="mt-5 space-y-3">
            {pattern.advantages.map((advantage, index) => (
              <li
                key={index}
                className="rounded-lg border border-slate-700 bg-slate-800 p-4 text-slate-300"
              >
                {advantage}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-white">
            Inconvénients
          </h2>
          <ul className="mt-5 space-y-3">
            {pattern.disadvantages.map((disadvantage, index) => (
              <li
                key={index}
                className="rounded-lg border border-slate-700 bg-slate-800 p-4 text-slate-300"
              >
                {disadvantage}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-white">
            Cas d&apos;utilisation
          </h2>
          <ul className="mt-5 space-y-3">
            {pattern.useCases.map((useCase, index) => (
              <li
                key={index}
                className="rounded-lg border border-slate-700 bg-slate-800 p-4 text-slate-300"
              >
                {useCase}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-16 border-t border-slate-700 pt-8">
          <Link
            href="/catalogue"
            className="inline-block rounded-lg bg-sky-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            Explorer les autres patterns
          </Link>
        </div>

      </article>
    </main>
  );
}
