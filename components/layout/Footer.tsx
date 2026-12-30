
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3">

        <div>
          <Link href="/" className="text-2xl font-bold text-white">
            Code<span className="text-sky-400">Blueprint</span>
          </Link>

          <p className="mt-4 max-w-sm leading-relaxed text-slate-400">
            Apprenez les Design Patterns et améliorez votre manière de concevoir
            des applications avec TypeScript.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-white">
            Navigation
          </h3>

          <ul className="space-y-3">
            <li>
              <Link href="/" className="text-slate-400 transition hover:text-sky-400">
                Accueil
              </Link>
            </li>

            <li>
              <Link href="/catalogue" className="text-slate-400 transition hover:text-sky-400">
                Catalogue
              </Link>
            </li>

            <li>
              <Link href="/about" className="text-slate-400 transition hover:text-sky-400">
                À propos
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-white">
            Catégories
          </h3>

          <ul className="space-y-3">
            <li className="text-slate-400">Créationnels</li>
            <li className="text-slate-400">Structurels</li>
            <li className="text-slate-400">Comportementaux</li>
          </ul>
        </div>

      </div>

      <div className="border-t border-slate-800 px-6 py-5 text-center">
        <p className="text-sm text-slate-500">
          © 2026 CodeBlueprint. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
