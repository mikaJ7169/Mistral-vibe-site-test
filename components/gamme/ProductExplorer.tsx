"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import type { KeyboardEvent } from "react";
import { getProduct, isProductId, products, type ProductId } from "@/lib/products";
import { getNextTabIndex } from "@/lib/tabs";
import { RobotIllustration } from "@/components/ui/RobotIllustration";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

const comparisonRows = [
  {
    label: "Missions distinctes",
    values: ["Colis légers et assistance", "Chariots et livraisons", "Inspection et inventaire"],
  },
  {
    label: "Terrain privilégié",
    values: ["Postes et allées partagées", "Circulations internes régulières", "Hauteurs et périmètres étendus"],
  },
  {
    label: "Capacité fictive",
    values: ["8 kg de manutention", "120 kg tractés ou portés", "Capteur visuel embarqué"],
  },
  {
    label: "Mode de supervision",
    values: ["Validation des manipulations", "Trajectoires et zones piétonnes", "Plan de vol et revue des images"],
  },
  {
    label: "Apport à la flotte",
    values: ["Geste et assistance", "Régularité des flux", "Vision en hauteur"],
  },
];

export function ProductExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const reduceMotion = usePrefersReducedMotion();
  const requestedProduct = searchParams.get("produit");
  const activeId: ProductId = isProductId(requestedProduct) ? requestedProduct : "h1";
  const product = getProduct(activeId);

  const selectProduct = (id: ProductId) => {
    router.replace(`/?produit=${id}#gamme`, { scroll: false });
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = products.findIndex((item) => item.id === activeId);
    const nextIndex = getNextTabIndex(event.key, currentIndex, products.length);
    if (nextIndex === currentIndex) return;
    event.preventDefault();
    const nextId = products[nextIndex].id;
    selectProduct(nextId);
    document.getElementById(`product-tab-${nextId}`)?.focus();
  };

  return (
    <section id="gamme" className="bg-paper py-20 text-ink sm:py-28" aria-labelledby="gamme-title">
      <div className="container-shell">
        <SectionHeading
          index="02"
          eyebrow="La gamme"
          titleId="gamme-title"
          title="Trois morphologies. Des rôles irréductibles."
          description="Choisissez un robot pour examiner son positionnement, ses missions et ses caractéristiques imaginaires. Ensemble, ils couvrent des besoins qu’aucun ne traite seul."
        />

        <div className="mb-6 flex overflow-x-auto border-b border-ink/25" role="tablist" aria-label="Modèles de robots" onKeyDown={onTabKeyDown}>
          {products.map((item) => (
            <button
              key={item.id}
              id={`product-tab-${item.id}`}
              type="button"
              role="tab"
              aria-label={item.name}
              aria-selected={activeId === item.id}
              aria-controls={`product-panel-${item.id}`}
              tabIndex={activeId === item.id ? 0 : -1}
              className={`relative min-h-16 flex-1 whitespace-nowrap border-r border-ink/20 px-4 text-left font-mono text-xs uppercase tracking-[0.1em] transition-colors last:border-r-0 focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink sm:px-6 sm:text-sm ${
                activeId === item.id ? "bg-ink text-paper" : "bg-transparent text-neutral-600 hover:bg-ink/5 hover:text-ink"
              }`}
              onClick={() => selectProduct(item.id)}
            >
              <span className={`mr-3 text-[9px] ${activeId === item.id ? "text-signal" : "text-neutral-700"}`}>{item.index}</span>
              {item.name.replace("Robostral ", "")}
              {activeId === item.id ? <motion.span layoutId="active-product" className="absolute inset-x-0 bottom-0 h-1 bg-signal" /> : null}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={product.id}
            id={`product-panel-${product.id}`}
            role="tabpanel"
            aria-labelledby={`product-tab-${product.id}`}
            tabIndex={0}
            className="grid border border-ink bg-ink text-paper outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal lg:grid-cols-2"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <div className="grid-paper-inverse relative flex min-h-[420px] flex-col justify-between overflow-hidden border-b border-paper/20 p-6 sm:min-h-[540px] sm:p-10 lg:border-b-0 lg:border-r">
              <div className="relative z-10 flex items-start justify-between font-mono text-[10px] uppercase tracking-[0.13em] text-neutral-400">
                <span>{product.family}</span>
                <span className="text-signal">RGB / {product.index}</span>
              </div>
              <motion.div
                className="absolute inset-x-0 bottom-14 top-14 flex items-center justify-center"
                initial={reduceMotion ? false : { scale: 0.92, rotate: -2 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <RobotIllustration variant={product.id} className="h-full max-h-[430px] w-full" />
              </motion.div>
              <div className="relative z-10 grid grid-cols-3 gap-2 font-mono text-[9px] uppercase tracking-[0.1em] text-neutral-400">
                <span>Concept / {product.index}</span>
                <span className="text-center">Caméra RGB</span>
                <span className="text-right text-signal">Supervisé</span>
              </div>
            </div>

            <div className="flex flex-col p-6 sm:p-10 lg:p-12">
              <p className="eyebrow text-signal">{product.name} / Fiche concept</p>
              <h3 className="mt-5 text-4xl font-medium leading-[1.02] tracking-[-0.05em] sm:text-5xl">{product.tagline}</h3>
              <p className="mt-6 text-base leading-relaxed text-neutral-300">{product.description}</p>

              <div className="mt-8 grid gap-7 sm:grid-cols-2">
                <div>
                  <h4 className="eyebrow mb-4 text-neutral-400">Missions</h4>
                  <ul className="space-y-2 text-sm text-neutral-200">
                    {product.missions.map((mission) => <li key={mission} className="flex gap-3"><span className="text-signal">↳</span>{mission}</li>)}
                  </ul>
                </div>
                <div>
                  <h4 className="eyebrow mb-4 text-neutral-400">Environnements</h4>
                  <ul className="space-y-2 text-sm text-neutral-200">
                    {product.environments.map((environment) => <li key={environment} className="flex gap-3"><span className="text-signal">↳</span>{environment}</li>)}
                  </ul>
                </div>
              </div>

              <dl className="mt-8 grid grid-cols-2 border-l border-t border-paper/20">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="border-b border-r border-paper/20 p-4">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.1em] text-neutral-400">{spec.label}</dt>
                    <dd className="mt-2 text-xl font-medium">{spec.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-neutral-400">Valeurs fictives — aucune disponibilité commerciale annoncée.</p>

              <div className="mt-8 border-l-2 border-signal pl-4 text-sm leading-relaxed text-neutral-300">
                <span className="eyebrow mb-2 block text-signal">Supervision</span>
                {product.supervision}
              </div>
              <Link
                href={`/?produit=${product.id}#flotte`}
                className="button-primary mt-8 w-full sm:w-fit"
                onClick={() => window.dispatchEvent(new CustomEvent<ProductId>("robostral:configure", { detail: product.id }))}
              >
                Configurer {product.name.replace("Robostral ", "")}<ArrowIcon />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-20 sm:mt-28">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-neutral-600">Complémentarité / 03 produits</p>
              <h3 className="mt-3 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">Comparer les différences, pas les fiches.</h3>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-neutral-600">Les trois machines partagent une interface de mission, jamais le même rôle opérationnel.</p>
          </div>
          <div className="overflow-x-auto border border-ink/20" tabIndex={0} role="region" aria-label="Comparateur des robots, défilement horizontal possible sur petit écran">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <caption className="sr-only">Comparaison des missions, environnements, capacités et supervisions de H1, R1 et Air</caption>
              <thead>
                <tr className="bg-ink text-paper">
                  <th scope="col" className="w-1/5 p-5 font-mono text-[10px] font-normal uppercase tracking-[0.12em] text-neutral-400">Critère</th>
                  {products.map((item) => <th key={item.id} scope="col" className="p-5 text-lg font-medium">{item.name}</th>)}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label} className="border-t border-ink/20 align-top transition-colors hover:bg-signal/10">
                    <th scope="row" className="p-5 font-mono text-[10px] font-medium uppercase leading-relaxed tracking-[0.1em] text-neutral-600">{row.label}</th>
                    {row.values.map((value, index) => <td key={products[index].id} className="border-l border-ink/15 p-5 text-sm leading-relaxed">{value}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
