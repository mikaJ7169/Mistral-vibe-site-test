import Link from "next/link";
import { products } from "@/lib/products";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Reveal } from "@/components/ui/Reveal";

export function FleetOverview() {
  return (
    <section className="bg-paper py-20 text-ink sm:py-28" aria-labelledby="fleet-intro-title">
      <div className="container-shell">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12">
            <p className="eyebrow text-neutral-600 lg:col-span-3">01 / Une flotte, pas trois machines</p>
            <div className="lg:col-span-9">
              <h2 id="fleet-intro-title" className="max-w-5xl text-4xl font-medium leading-[1.02] tracking-[-0.05em] sm:text-5xl lg:text-7xl">
                Chaque robot a un rôle.<br />
                <span className="text-neutral-400">La mission les relie.</span>
              </h2>
              <p className="mt-7 max-w-2xl text-base leading-relaxed text-neutral-700 sm:text-lg">
                De la réception de la consigne au rapport final, le concept Robostral fait circuler une mission commune entre le sol, les postes de travail et les hauteurs.
              </p>
            </div>
          </div>
        </Reveal>
        <div className="mt-14 grid border-l border-t border-ink/20 md:grid-cols-3">
          {products.map((product) => (
            <Reveal key={product.id} className="h-full">
              <Link
                href={`/?produit=${product.id}#gamme`}
                className="group flex h-full min-h-64 flex-col justify-between border-b border-r border-ink/20 p-6 transition-colors hover:bg-signal focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink sm:p-8"
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-neutral-600">{product.index} / {product.family}</span>
                  <ArrowIcon />
                </div>
                <div className="mt-12">
                  <h3 className="text-3xl font-medium tracking-[-0.04em]">{product.name}</h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-neutral-700">{product.tagline}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
