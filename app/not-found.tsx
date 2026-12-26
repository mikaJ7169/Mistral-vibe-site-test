import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";

export default function NotFound() {
  return (
    <main id="contenu" className="grid-paper-inverse flex min-h-[70vh] items-center bg-ink py-20 text-paper">
      <div className="container-shell">
        <p className="eyebrow text-signal">Erreur 404 / Hors trajectoire</p>
        <h1 className="display-title mt-6 text-6xl sm:text-8xl">Cette page n’est<br />pas dans le plan.</h1>
        <p className="mt-6 max-w-lg text-neutral-300">Le contenu demandé n’existe pas. Revenez à la gamme ou composez une mission dans le simulateur.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="button-primary">Retour à l’accueil<ArrowIcon /></Link>
          <Link href="/#missions" className="button-secondary-inverse">Voir une mission<ArrowIcon /></Link>
        </div>
      </div>
    </main>
  );
}
