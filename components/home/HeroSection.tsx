
import Image from "next/image";
import { homeContent } from "@/data/home";

export default function HeroSection() {
  const { hero } = homeContent;

  return (
    <section className="px-6 py-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 md:flex-row">

        <div className="flex-1">
          <span className="inline-block rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-400">
            {hero.badge}
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight text-white md:text-5xl">
            {hero.title}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            {hero.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="/about" className="rounded-lg bg-sky-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-sky-400"> 
              {hero.primaryButton}
            </a>

            <a href="/catalogue" className="rounded-lg border border-slate-600 px-6 py-3 font-semibold text-white transition hover:border-sky-400 hover:text-sky-400">
              {hero.secondaryButton}
            </a>
          </div>
        </div>

        <div className="relative flex-1">
          <div className="absolute -inset-4 rounded-3xl bg-sky-500/10 blur-2xl" />

          <div className="relative overflow-hidden rounded-3xl border border-slate-700 shadow-2xl">
            <Image src={hero.image} alt={hero.imageAlt} width={1200} height={800} priority className="h-auto w-full object-cover"/>
          </div>
        </div>

      </div>
    </section>
  );
}
