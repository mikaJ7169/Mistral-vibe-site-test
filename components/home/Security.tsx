import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowIcon } from "@/components/ui/ArrowIcon";

const principles = [
  {
    title: "Supervision humaine",
    description: "Un opérateur suit les missions, comprend leur contexte et conserve la décision de clôture.",
    tag: "HUMAIN DANS LA BOUCLE",
  },
  {
    title: "Arrêt d’urgence",
    description: "Le concept prévoit une commande visible et accessible pour interrompre une mission simulée.",
    tag: "INTERRUPTION EXPLICITE",
  },
  {
    title: "Zones restreintes",
    description: "Des périmètres d’exclusion et des zones de validation structurent les trajectoires fictives.",
    tag: "ESPACE DÉLIMITÉ",
  },
  {
    title: "Missions critiques",
    description: "Les manipulations et passages sensibles nécessitent une validation humaine préalable.",
    tag: "DOUBLE CONTRÔLE",
  },
  {
    title: "Reprise après incident",
    description: "Aucune reprise automatique n’est présumée : diagnostic, correction et autorisation sont requis.",
    tag: "REPRISE VALIDÉE",
  },
];

export function Security() {
  return (
    <section id="securite" className="bg-signal py-20 text-ink sm:py-28" aria-labelledby="securite-title">
      <div className="container-shell">
        <SectionHeading
          index="05"
          eyebrow="Sécurité / principes du concept"
          titleId="securite-title"
          title="Autonomie supervisée. Responsabilité humaine."
          description="Ces garde-fous décrivent le prototype fictif. Ils ne constituent ni un dispositif installé, ni une certification, ni une promesse de conformité."
        />

        <div className="grid border-l border-t border-ink/30 md:grid-cols-2 lg:grid-cols-5">
          {principles.map((principle, index) => (
            <Reveal key={principle.title} className="h-full">
              <article className="flex h-full min-h-72 flex-col justify-between border-b border-r border-ink/30 p-5 sm:p-6">
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.12em]">
                  <span>0{index + 1}</span>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    {index === 0 ? <path d="M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-4Z" stroke="currentColor" strokeWidth="1.5" /> : null}
                    {index === 1 ? <path d="M8 5h8v14H8zM12 2v3M5 12H2M22 12h-3" stroke="currentColor" strokeWidth="1.5" /> : null}
                    {index === 2 ? <path d="M4 4h16v16H4zM4 9h16M9 4v16" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" /> : null}
                    {index === 3 ? <path d="m5 12 4 4L19 6M12 3a9 9 0 1 0 9 9" stroke="currentColor" strokeWidth="1.5" /> : null}
                    {index === 4 ? <path d="M4 12a8 8 0 1 0 2-5.5M4 4v6h6" stroke="currentColor" strokeWidth="1.5" /> : null}
                  </svg>
                </div>
                <div className="mt-10">
                  <h3 className="text-2xl font-medium leading-tight tracking-[-0.04em]">{principle.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-ink/75">{principle.description}</p>
                  <p className="mt-6 font-mono text-[8px] font-medium uppercase tracking-[0.12em]">{principle.tag}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <div className="grid bg-ink text-paper lg:grid-cols-12">
            <div className="p-6 sm:p-8 lg:col-span-4 lg:p-10">
              <p className="eyebrow text-signal">Protocole fictif / après incident</p>
              <h3 className="mt-4 text-3xl font-medium leading-[1.05] tracking-[-0.045em]">On ne repart pas sans un humain.</h3>
              <p className="mt-4 text-sm leading-relaxed text-neutral-400">La reprise après incident est une séquence de décision, pas une simple continuation de trajectoire.</p>
              <Link href="/mentions#securite" className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-signal underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal">
                Voir les limites du concept<ArrowIcon />
              </Link>
            </div>
            <ol className="grid border-t border-paper/20 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4 lg:border-l lg:border-t-0">
              {["Détection et signalement", "Arrêt et sécurisation", "Diagnostic humain", "Reprise autorisée"].map((step, index) => (
                <li key={step} className="flex min-h-44 flex-col justify-between border-b border-paper/20 p-5 last:border-b-0 sm:border-r lg:border-b-0">
                  <span className="font-mono text-[10px] text-signal">0{index + 1}</span>
                  <div>
                    <p className="text-lg font-medium leading-tight">{step}</p>
                    <p className="mt-3 font-mono text-[8px] uppercase tracking-[0.1em] text-neutral-400">{index === 3 ? "Validation requise" : "Étape conceptuelle"}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
        <p className="mt-6 max-w-3xl font-mono text-[10px] uppercase leading-relaxed tracking-[0.09em] text-ink/70">Aucune certification, aucun label et aucun résultat de test de sécurité ne sont revendiqués pour ce concept fictif.</p>
      </div>
    </section>
  );
}
