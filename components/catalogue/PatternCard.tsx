
import Link from "next/link";

type PatternCardProps = {
  pattern: {
    slug: string;
    title: string;
    category: string;
    description: string;
  };
};

export default function PatternCard({ pattern }: PatternCardProps) {
  const categoryLabels: Record<string, string> = {
    creational: "Créationnel",
    structural: "Structurel",
    behavioral: "Comportemental",
  };

  return (
    <article className="group rounded-2xl border border-slate-700 bg-slate-800 p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-500 hover:shadow-xl hover:shadow-sky-500/5">
      <span className="inline-block rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-400">
        {categoryLabels[pattern.category] ?? pattern.category}
      </span>

      <h2 className="mt-5 text-xl font-bold text-white">
        {pattern.title}
      </h2>

      <p className="mt-3 min-h-20 text-sm leading-7 text-slate-400">
        {pattern.description}
      </p>

      <Link
        href={`/patterns/${pattern.slug}`}
        className="mt-6 inline-flex font-semibold text-sky-400 transition hover:text-sky-300"
      >
        Découvrir le pattern →
      </Link>
    </article>
  );
}
