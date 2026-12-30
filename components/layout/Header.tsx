
import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-950">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <Link href="/" className="text-2xl font-bold text-white">
          Code<span className="text-sky-400">Blueprint</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-slate-300 transition hover:text-sky-400">
            Accueil
          </Link>

          <Link href="/catalogue" className="text-slate-300 transition hover:text-sky-400">
            Catalogue
          </Link>

          <Link
            href="/about"
            className="text-slate-300 transition hover:text-sky-400"
          >
            À propos
          </Link>
        </div>

        <Link href="/catalogue" className="rounded-lg bg-sky-500 px-5 py-2.5 font-semibold text-slate-950 transition hover:bg-sky-400">
          Explorer
        </Link>

      </nav>
    </header>
  );
}
