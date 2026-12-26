import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="container-shell py-12 sm:py-16">
        <div className="grid gap-10 border-b border-paper/20 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo inverse />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-neutral-400">
              Trois robots. Une seule intelligence. Un concept de flotte coordonnée pour les opérations physiques.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-5 md:col-start-7">
            <div>
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-signal">Explorer</p>
              <ul className="space-y-3 text-sm text-neutral-300">
                <li><Link className="hover:text-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal" href="/#gamme">La gamme</Link></li>
                <li><Link className="hover:text-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal" href="/#missions">Simulateur</Link></li>
                <li><Link className="hover:text-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal" href="/#technologie">Technologie</Link></li>
                <li><Link className="hover:text-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal" href="/#securite">Sécurité</Link></li>
              </ul>
            </div>
            <div>
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-signal">Concept</p>
              <ul className="space-y-3 text-sm text-neutral-300">
                <li><Link className="hover:text-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal" href="/#flotte">Configurer une flotte</Link></li>
                <li><Link className="hover:text-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal" href="/mentions">Mentions du prototype</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <p className="max-w-5xl py-8 text-xs leading-relaxed text-neutral-400">
          Concept fictif créé pour une démonstration. H1, R1, Air, leurs caractéristiques, leurs prix et leurs disponibilités sont imaginaires. Robostral Navigate est un modèle Mistral réel. Ce site n’est pas une offre commerciale officielle.
        </p>
        <div className="flex flex-col gap-3 border-t border-paper/20 pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400 sm:flex-row sm:items-center sm:justify-between">
          <span>Robostral / Prototype 01</span>
          <span>Conçu pour la démonstration — aucun envoi de données</span>
        </div>
      </div>
    </footer>
  );
}
