"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState, type KeyboardEvent } from "react";
import { getNextTabIndex } from "@/lib/tabs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

const flowSteps = [
  { title: "Consigne", label: "Entrée humaine", mode: "Concept" },
  { title: "Compréhension", label: "Interprétation fictive", mode: "Concept" },
  { title: "Navigation", label: "Caméra RGB", mode: "Navigate / réel" },
  { title: "Planification de flotte", label: "Allocation fictive", mode: "Concept" },
  { title: "Exécution", label: "Missions simulées", mode: "Concept" },
  { title: "Supervision", label: "Contrôle humain", mode: "Concept" },
  { title: "Rapport", label: "Validation requise", mode: "Concept" },
] as const;

const layers = [
  {
    id: "perception",
    label: "Perception",
    index: "01",
    title: "Une entrée visuelle, des interprétations clairement séparées.",
    description: "La caméra RGB constitue l’entrée documentée de Robostral Navigate. Les obstacles, zones et événements dessinés dans ce site appartiennent à la mise en scène fictive des missions.",
    facts: ["Entrée réelle documentée : caméra RGB", "Cartographie détaillée du site : concept fictif", "Aucune performance de perception chiffrée revendiquée"],
    steps: [1, 2],
    status: "Réel + concept",
  },
  {
    id: "navigation",
    label: "Navigation",
    index: "02",
    title: "Robostral Navigate, socle de navigation de la gamme.",
    description: "Robostral Navigate est un vrai modèle Mistral dédié à la navigation de robots à partir d’une caméra RGB. Dans ce concept, il fournit le socle de navigation des trois robots.",
    facts: ["Modèle Mistral réel", "Capacité présentée : navigation depuis une caméra RGB", "Manipulation et orchestration de flotte non attribuées au modèle"],
    steps: [2],
    status: "Modèle réel",
  },
  {
    id: "flotte",
    label: "Flotte",
    index: "03",
    title: "La coordination est une couche du concept, pas de Navigate.",
    description: "L’allocation des rôles, la planification des trajectoires et la coordination entre H1, R1 et Air sont des fonctions imaginées pour démontrer une flotte. Elles ne sont pas présentées comme des capacités de Robostral Navigate.",
    facts: ["Planification de flotte : concept fictif", "Attribution H1 / R1 / Air : concept fictif", "Aucune disponibilité commerciale annoncée"],
    steps: [3, 4],
    status: "Concept fictif",
  },
  {
    id: "supervision",
    label: "Supervision",
    index: "04",
    title: "L’humain conserve la décision et la clôture.",
    description: "La console, les alertes, l’arrêt d’urgence et la validation des rapports sont des éléments d’interface fictifs. Ils rendent visibles les garde-fous imaginés pour le prototype.",
    facts: ["Arrêt d’urgence : concept fictif", "Validation humaine avant clôture", "Aucune certification de sécurité revendiquée"],
    steps: [5, 6],
    status: "Concept fictif",
  },
] as const;

type LayerId = (typeof layers)[number]["id"];

export function TechnologyFlow() {
  const reduceMotion = usePrefersReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [activeLayer, setActiveLayer] = useState<LayerId>("navigation");
  const layer = layers.find((item) => item.id === activeLayer) ?? layers[1];
  const lastStep = flowSteps.length - 1;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      const nextStep = activeStep + 1;
      if (nextStep > lastStep) {
        setPlaying(false);
        return;
      }
      setActiveStep(nextStep);
      if (nextStep === lastStep) setPlaying(false);
    }, reduceMotion ? 0 : 1700);
    return () => window.clearTimeout(timer);
  }, [activeStep, lastStep, playing, reduceMotion]);

  const play = () => {
    if (playing) return;
    if (reduceMotion) {
      setActiveStep(lastStep);
      setPlaying(false);
      return;
    }
    if (activeStep === lastStep) setActiveStep(0);
    setPlaying(true);
  };

  const replay = () => {
    setActiveStep(0);
    if (reduceMotion) {
      setActiveStep(lastStep);
      setPlaying(false);
    } else {
      setPlaying(true);
    }
  };

  const onLayerKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = layers.findIndex((item) => item.id === activeLayer);
    const nextIndex = getNextTabIndex(event.key, currentIndex, layers.length);
    if (nextIndex === currentIndex) return;
    event.preventDefault();
    const nextId = layers[nextIndex].id;
    setActiveLayer(nextId);
    document.getElementById(`layer-tab-${nextId}`)?.focus();
  };

  return (
    <section id="technologie" className="bg-ink py-20 text-paper sm:py-28" aria-labelledby="technologie-title">
      <div className="container-shell">
        <SectionHeading
          index="04"
          eyebrow="Technologie / de la consigne au rapport"
          titleId="technologie-title"
          title="L’intelligence se lit dans la chaîne, pas dans une boîte noire."
          description="Lisez automatiquement le parcours d’une mission ou explorez chaque couche. Le modèle réel et les fonctions imaginées sont explicitement distingués."
          inverse
        />

        <div className="border border-paper/20 bg-paper/[0.03] p-4 sm:p-6 lg:p-8">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="eyebrow text-signal">Schéma de bout en bout / 07 étapes</p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-neutral-400" role="status">
                {playing ? `Lecture automatique / étape ${activeStep + 1}` : activeStep === lastStep ? "Lecture terminée / rapport" : `Étape sélectionnée / ${activeStep + 1} sur 7`}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={play} disabled={playing} className="button-primary !min-h-10 !px-4 !py-2 disabled:opacity-50" aria-label={playing ? "Lecture automatique en cours" : activeStep === lastStep ? "Relire la lecture automatique" : "Lancer la lecture automatique"}>
                {playing ? "Lecture en cours" : activeStep === lastStep ? "Relire" : "Lecture"}
              </button>
              <button type="button" onClick={() => setPlaying(false)} disabled={!playing} className="button-secondary-inverse !min-h-10 !px-4 !py-2 disabled:opacity-40">Pause</button>
              <button type="button" onClick={replay} className="button-secondary-inverse !min-h-10 !px-4 !py-2">Rejouer</button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute left-0 right-0 top-7 hidden h-px bg-paper/20 lg:block" aria-hidden="true">
              <motion.div className="h-full origin-left bg-signal" initial={false} animate={{ scaleX: activeStep / lastStep }} transition={{ duration: reduceMotion ? 0 : 0.5 }} />
              <motion.div
                className="absolute -top-1 h-3 w-3 bg-signal"
                initial={false}
                animate={{ left: `${(activeStep / lastStep) * 100}%` }}
                transition={{ duration: reduceMotion ? 0 : 0.5 }}
                aria-hidden="true"
              />
            </div>
            <ol className="relative grid gap-2 sm:grid-cols-2 lg:grid-cols-7">
              {flowSteps.map((step, index) => {
                const active = activeStep === index;
                const done = index < activeStep;
                return (
                  <li key={step.title} aria-current={active ? "step" : undefined} className="lg:px-2">
                    <button
                      type="button"
                      onClick={() => { setActiveStep(index); setPlaying(false); }}
                      className={`flex h-full w-full items-center gap-4 border p-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal lg:min-h-52 lg:flex-col lg:items-start lg:justify-between lg:border-0 lg:p-0 ${
                        active ? "border-signal bg-signal text-ink" : done ? "border-signal/60 bg-transparent text-paper" : "border-paper/20 bg-transparent text-neutral-400 hover:border-paper/50"
                      }`}
                      aria-label={`Sélectionner l’étape ${index + 1} : ${step.title}`}
                    >
                      <span className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center border font-mono text-xs lg:h-14 lg:w-14 lg:rounded-full ${active ? "border-ink bg-ink text-signal" : done ? "border-signal bg-ink text-signal" : "border-paper/30 bg-ink"}`}>
                        0{index + 1}
                      </span>
                      <span className="lg:mt-6">
                        <span className="block text-sm font-medium leading-tight">{step.title}</span>
                        <span className={`mt-2 block font-mono text-[8px] uppercase leading-relaxed tracking-[0.08em] ${active ? "text-ink/70" : "text-neutral-400"}`}>{step.label}</span>
                        <span className={`mt-3 inline-block border px-2 py-1 font-mono text-[8px] uppercase tracking-[0.08em] ${active ? "border-ink/40 text-ink" : step.mode.includes("réel") ? "border-signal text-signal" : "border-paper/20 text-neutral-400"}`}>{step.mode}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
          <p className="mt-5 font-mono text-[9px] uppercase leading-relaxed tracking-[0.09em] text-neutral-400">Les étapes sont sélectionnables pour inspection ; elles ne constituent pas des onglets de contenu.</p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-5 text-neutral-400">Explorer les couches techniques</p>
            <div className="grid grid-cols-2 border-l border-t border-paper/20" role="tablist" aria-label="Couches techniques" onKeyDown={onLayerKeyDown}>
              {layers.map((item) => (
                <button
                  key={item.id}
                  id={`layer-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-label={item.label}
                  aria-selected={activeLayer === item.id}
                  aria-controls={`layer-panel-${item.id}`}
                  tabIndex={activeLayer === item.id ? 0 : -1}
                  onClick={() => setActiveLayer(item.id)}
                  className={`min-h-20 border-b border-r border-paper/20 p-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-signal ${
                    activeLayer === item.id ? "bg-signal text-ink" : "text-neutral-400 hover:bg-paper/5 hover:text-paper"
                  }`}
                >
                  <span className={`mr-2 font-mono text-[9px] ${activeLayer === item.id ? "text-ink" : "text-signal"}`}>{item.index}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em]">{item.label}</span>
                </button>
              ))}
            </div>
            <div className="mt-6 border-l-2 border-signal pl-5">
              <p className="eyebrow text-signal">Robostral Navigate / réel</p>
              <p className="mt-3 text-sm leading-relaxed text-neutral-300">Un modèle Mistral dédié à la navigation de robots à partir d’une caméra RGB. Pas un modèle de manipulation ou d’orchestration annoncé ici.</p>
              <Link href="/mentions#navigate" className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-signal underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal">Lire la notice du prototype<ArrowIcon /></Link>
            </div>
          </div>

          <div
            key={layer.id}
            id={`layer-panel-${layer.id}`}
            role="tabpanel"
            aria-labelledby={`layer-tab-${layer.id}`}
            tabIndex={0}
            className="border border-paper/20 p-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal sm:p-8 lg:col-span-8 lg:p-10"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="eyebrow text-neutral-400">Couche {layer.index} / {layer.label}</p>
              <span className={`border px-3 py-1 font-mono text-[9px] uppercase tracking-[0.1em] ${layer.status === "Modèle réel" ? "border-signal text-signal" : "border-paper/30 text-neutral-400"}`}>{layer.status}</span>
            </div>
            <h3 className="mt-6 max-w-2xl text-3xl font-medium leading-[1.05] tracking-[-0.045em] sm:text-4xl">{layer.title}</h3>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-neutral-300">{layer.description}</p>
            <ul className="mt-7 grid gap-3 border-t border-paper/20 pt-6 sm:grid-cols-3">
              {layer.facts.map((fact) => <li key={fact} className="flex gap-3 text-xs leading-relaxed text-neutral-400"><span className="text-signal">↳</span>{fact}</li>)}
            </ul>
            <button type="button" onClick={() => { setActiveStep(layer.steps[0]); setPlaying(false); }} className="button-secondary-inverse mt-8">
              Sélectionner dans le schéma<ArrowIcon />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
