
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-lg font-semibold text-sky-400">
        CodeBlueprint
      </p>

      <h1 className="mt-4 text-8xl font-bold text-white">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-bold text-white">
        Page introuvable
      </h2>

      <p className="mt-4 max-w-md text-slate-400">
        Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
      </p>

      <Link href="/" className="mt-8 rounded-lg bg-sky-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-sky-400">
        Retour à l'accueil
      </Link>
    </main>
  );
}
