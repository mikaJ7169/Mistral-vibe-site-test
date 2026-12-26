import dynamic from "next/dynamic";
import { Suspense } from "react";
import { Hero } from "@/components/home/Hero";
import { FleetOverview } from "@/components/home/FleetOverview";
import { Security } from "@/components/home/Security";

const ProductExplorer = dynamic(() => import("@/components/gamme/ProductExplorer").then((module) => module.ProductExplorer), {
  loading: () => <SectionLoading label="Chargement de la gamme" />,
});
const MissionSimulator = dynamic(() => import("@/components/missions/MissionSimulator").then((module) => module.MissionSimulator), {
  loading: () => <SectionLoading label="Chargement du simulateur" />,
});
const TechnologyFlow = dynamic(() => import("@/components/technology/TechnologyFlow").then((module) => module.TechnologyFlow), {
  loading: () => <SectionLoading label="Chargement du schéma technologique" inverse />,
});
const FleetConfigurator = dynamic(() => import("@/components/fleet/FleetConfigurator").then((module) => module.FleetConfigurator), {
  loading: () => <SectionLoading label="Chargement du configurateur" />,
});

function SectionLoading({ label, inverse = false }: { label: string; inverse?: boolean }) {
  return (
    <div className={`flex min-h-96 items-center justify-center border-y border-current/20 p-8 ${inverse ? "bg-ink text-paper" : "bg-paper text-ink"}`} role="status">
      <p className="font-mono text-[10px] uppercase tracking-[0.14em]">{label}…</p>
    </div>
  );
}

export default function Home() {
  return (
    <main id="contenu" tabIndex={-1}>
      <Hero />
      <FleetOverview />
      <Suspense fallback={<SectionLoading label="Chargement de la gamme" />}><ProductExplorer /></Suspense>
      <Suspense fallback={<SectionLoading label="Chargement du simulateur" />}><MissionSimulator /></Suspense>
      <Suspense fallback={<SectionLoading label="Chargement du schéma technologique" inverse />}><TechnologyFlow /></Suspense>
      <Security />
      <Suspense fallback={<SectionLoading label="Chargement du configurateur" />}><FleetConfigurator /></Suspense>
    </main>
  );
}
