import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { siteUrl } from "@/lib/site";

const mentionsUrl = `${siteUrl}mentions/`;
const openGraphImage = `${siteUrl}opengraph-image.png`;

export const metadata: Metadata = {
  title: "Mentions du prototype",
  description: "Notice du concept fictif Robostral : distinction entre le modèle Mistral réel Robostral Navigate et les produits, performances, prix et fonctions imaginés.",
  alternates: { canonical: mentionsUrl },
  openGraph: {
    title: "Mentions du prototype Robostral",
    description: "Ce qui est réel, ce qui est fictif et les limites du concept Robostral.",
    url: mentionsUrl,
    images: [{ url: openGraphImage, width: 1200, height: 630, alt: "Robostral — Mentions du prototype" }],
  },
};

const fictionalItems = [
  "Les robots Robostral H1, R1 et Air, leur design, leurs caractéristiques et leurs disponibilités.",
  "Les performances chiffrées, les tarifs, les options et toutes les estimations du configurateur.",
  "La compréhension de consignes, la manipulation, la planification et l’orchestration d’une flotte.",
  "Les trajectoires, journaux, rapports, alertes et validations présentés dans les simulations.",
  "La console de supervision, l’arrêt d’urgence et les protocoles de reprise après incident.",
];

export default function MentionsPage() {
  return (
    <main id="contenu" tabIndex={-1} className="bg-paper text-ink">
      <section className="grid-paper-inverse bg-ink py-20 text-paper sm:py-28" aria-labelledby="mentions-title">
        <div className="container-shell">
          <p className="eyebrow text-signal">Notice légale et fonctionnelle / Prototype</p>
          <h1 id="mentions-title" className="display-title mt-6 max-w-5xl text-6xl sm:text-7xl lg:text-8xl">Mentions du<br /><span className="text-signal">prototype.</span></h1>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-neutral-300 sm:text-xl">Robostral est une démonstration de site produit. Cette page précise ce qui est réel, ce qui est imaginé et ce que le visiteur peut réellement faire.</p>
        </div>
      </section>

      <div className="container-shell py-16 sm:py-24">
        <div className="border-2 border-ink bg-signal p-6 sm:p-8">
          <p className="eyebrow mb-4">Mention essentielle</p>
          <p className="max-w-5xl text-lg font-medium leading-relaxed sm:text-xl">Concept fictif créé pour une démonstration. H1, R1, Air, leurs caractéristiques, leurs prix et leurs disponibilités sont imaginaires. Robostral Navigate est un modèle Mistral réel. Ce site n’est pas une offre commerciale officielle.</p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav className="border-t border-ink/25 pt-4 lg:sticky lg:top-28" aria-label="Sommaire des mentions">
              <p className="eyebrow mb-4 text-neutral-600">Sommaire</p>
              <ul className="space-y-3 font-mono text-[10px] uppercase tracking-[0.09em]">
                <li><a className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink" href="#navigate">01 / Robostral Navigate</a></li>
                <li><a className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink" href="#fictif">02 / Éléments fictifs</a></li>
                <li><a className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink" href="#securite">03 / Sécurité</a></li>
                <li><a className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink" href="#donnees">04 / Données et exports</a></li>
                <li><a className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink" href="#accessibilite">05 / Accessibilité</a></li>
              </ul>
            </nav>
          </aside>

          <div className="space-y-16 lg:col-span-9">
            <section id="navigate" className="scroll-mt-28 border-t border-ink/25 pt-6" aria-labelledby="navigate-title">
              <p className="eyebrow text-neutral-600">01 / Élément réel</p>
              <h2 id="navigate-title" className="mt-4 text-4xl font-medium tracking-[-0.045em]">Robostral Navigate</h2>
              <p className="mt-6 text-lg leading-relaxed text-neutral-700">Robostral Navigate est un vrai modèle Mistral dédié à la navigation de robots à partir d’une caméra RGB. Il est présenté comme le socle de navigation de cette gamme fictive.</p>
              <div className="mt-6 border-l-2 border-signal bg-ink p-5 text-paper">
                <p className="text-sm leading-relaxed text-neutral-300">Le site ne lui attribue pas de capacités de manipulation, de compréhension de consignes complexes ou d’orchestration de flotte. Ces fonctions supplémentaires appartiennent exclusivement au concept fictif.</p>
              </div>
            </section>

            <section id="fictif" className="scroll-mt-28 border-t border-ink/25 pt-6" aria-labelledby="fictif-title">
              <p className="eyebrow text-neutral-600">02 / Éléments imaginaires</p>
              <h2 id="fictif-title" className="mt-4 text-4xl font-medium tracking-[-0.045em]">Le concept, sans ambiguïté.</h2>
              <ul className="mt-6 space-y-4">
                {fictionalItems.map((item) => <li key={item} className="flex gap-4 border-b border-ink/15 pb-4 text-base leading-relaxed text-neutral-700"><span className="bg-ink px-1 font-mono text-signal">■</span>{item}</li>)}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-neutral-600">Aucun témoignage client, logo client, résultat opérationnel, certificat ou partenariat commercial n’a été inventé pour étayer ce concept.</p>
            </section>

            <section id="securite" className="scroll-mt-28 border-t border-ink/25 pt-6" aria-labelledby="security-title">
              <p className="eyebrow text-neutral-600">03 / Sécurité</p>
              <h2 id="security-title" className="mt-4 text-4xl font-medium tracking-[-0.045em]">Des principes dessinés, pas des systèmes certifiés.</h2>
              <p className="mt-6 text-base leading-relaxed text-neutral-700">La supervision humaine, l’arrêt d’urgence, les zones restreintes, la validation des missions critiques et la reprise après incident sont des principes de conception fictifs. Aucun essai, audit, label ou certification de sécurité n’est revendiqué.</p>
              <p className="mt-4 text-base leading-relaxed text-neutral-700">Les boutons de validation de la simulation modifient uniquement l’état local de la démonstration. Ils ne commandent aucun équipement.</p>
            </section>

            <section id="donnees" className="scroll-mt-28 border-t border-ink/25 pt-6" aria-labelledby="data-title">
              <p className="eyebrow text-neutral-600">04 / Données et exports</p>
              <h2 id="data-title" className="mt-4 text-4xl font-medium tracking-[-0.045em]">Votre récapitulatif reste entre vos mains.</h2>
              <p className="mt-6 text-base leading-relaxed text-neutral-700">Le formulaire n’est connecté à aucun backend. Il ne simule pas un envoi réussi et ne transmet pas vos champs à un service de devis. La validation autorise seulement deux actions locales : copier le texte ou télécharger un fichier `.txt`.</p>
              <p className="mt-4 text-base leading-relaxed text-neutral-700">Les prix sont centralisés dans `lib/pricing.ts`. Le simulateur et le configurateur fonctionnent dans le navigateur, sans compte et sans mesure d’audience intégrée au prototype.</p>
            </section>

            <section id="accessibilite" className="scroll-mt-28 border-t border-ink/25 pt-6" aria-labelledby="accessibility-title">
              <p className="eyebrow text-neutral-600">05 / Accessibilité et mouvement</p>
              <h2 id="accessibility-title" className="mt-4 text-4xl font-medium tracking-[-0.045em]">Le contenu avant l’animation.</h2>
              <p className="mt-6 text-base leading-relaxed text-neutral-700">Les onglets prennent en charge les flèches, Origine et Fin. Les contrôles sont utilisables au clavier, les focus sont visibles et les simulations disposent de lecture, pause et replay. Avec `prefers-reduced-motion: reduce`, les animations d’entrée sont supprimées et les lectures automatiques affichent directement leur état final.</p>
            </section>

            <div className="flex flex-col gap-3 border-t border-ink/25 pt-8 sm:flex-row">
              <Link href="/#flotte" className="button-primary border-ink bg-ink text-paper hover:bg-signal hover:text-ink">Configurer une flotte fictive<ArrowIcon /></Link>
              <Link href="/" className="button-secondary">Retour à l’accueil<ArrowIcon /></Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
