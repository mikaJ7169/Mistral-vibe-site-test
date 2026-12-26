"use client";

import { motion } from "framer-motion";
import { useEffect, useState, type KeyboardEvent } from "react";
import {
  getMission,
  getMissionLog,
  getSector,
  missionSteps,
  missions,
  sectors,
  type MissionId,
  type SectorId,
} from "@/lib/missions";
import { getNextTabIndex } from "@/lib/tabs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type SimulationStatus = "idle" | "running" | "paused" | "complete";
type LogEntry = { step: number; message: string };

const statusLabels: Record<SimulationStatus, string> = {
  idle: "Prête à simuler",
  running: "Simulation en cours",
  paused: "Simulation en pause",
  complete: "Rapport prêt — validation requise",
};

export function MissionSimulator() {
  const reduceMotion = usePrefersReducedMotion();
  const [sectorId, setSectorId] = useState<SectorId>("entrepot");
  const [missionId, setMissionId] = useState<MissionId>("transport");
  const [status, setStatus] = useState<SimulationStatus>("idle");
  const [currentStep, setCurrentStep] = useState(0);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [validated, setValidated] = useState(false);
  const sector = getSector(sectorId);
  const mission = getMission(missionId);
  const lastStep = missionSteps.length - 1;
  const points = sector.points;
  const currentPoint = points[currentStep];
  const path = points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ");

  useEffect(() => {
    if (status !== "running") return;
    const timer = window.setTimeout(() => {
      const nextStep = currentStep + 1;
      if (nextStep > lastStep) return;
      setCurrentStep(nextStep);
      setLogs((entries) => [...entries, { step: nextStep, message: getMissionLog(sector, mission, nextStep) }]);
      if (nextStep === lastStep) setStatus("complete");
    }, reduceMotion ? 0 : 1500);
    return () => window.clearTimeout(timer);
  }, [currentStep, lastStep, mission, reduceMotion, sector, status]);

  const clearSimulation = () => {
    setStatus("idle");
    setCurrentStep(0);
    setLogs([]);
    setValidated(false);
  };

  const selectSector = (nextSectorId: SectorId) => {
    const nextSector = getSector(nextSectorId);
    const nextMissionId = nextSector.allowedMissions.includes(missionId) ? missionId : nextSector.allowedMissions[0];
    setSectorId(nextSectorId);
    setMissionId(nextMissionId);
    clearSimulation();
  };

  const selectMission = (nextMissionId: MissionId) => {
    if (!sector.allowedMissions.includes(nextMissionId)) return;
    setMissionId(nextMissionId);
    clearSimulation();
  };

  const showFinalState = () => {
    setCurrentStep(lastStep);
    setLogs(missionSteps.map((_, index) => ({ step: index, message: getMissionLog(sector, mission, index) })));
    setStatus("complete");
    setValidated(false);
  };

  const play = () => {
    if (status === "running") return;
    if (status === "paused") {
      setStatus("running");
      return;
    }
    if (reduceMotion) {
      showFinalState();
      return;
    }
    setCurrentStep(0);
    setLogs([{ step: 0, message: getMissionLog(sector, mission, 0) }]);
    setValidated(false);
    setStatus("running");
  };

  const replay = () => {
    if (reduceMotion) {
      showFinalState();
      return;
    }
    setCurrentStep(0);
    setLogs([{ step: 0, message: getMissionLog(sector, mission, 0) }]);
    setValidated(false);
    setStatus("running");
  };

  const onSectorKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = sectors.findIndex((item) => item.id === sectorId);
    const nextIndex = getNextTabIndex(event.key, currentIndex, sectors.length);
    if (nextIndex === currentIndex) return;
    event.preventDefault();
    const nextId = sectors[nextIndex].id;
    selectSector(nextId);
    document.getElementById(`sector-tab-${nextId}`)?.focus();
  };

  return (
    <section id="missions" className="bg-[#d8d8d0] py-20 text-ink sm:py-28" aria-labelledby="missions-title">
      <div className="container-shell">
        <SectionHeading
          index="03"
          eyebrow="Simulateur de mission"
          titleId="missions-title"
          title="Une consigne. Cinq temps. Une validation humaine."
          description="Composez un scénario fictif, observez les trajectoires et suivez le journal d’exécution. Cette expérience est une simulation : aucun robot réel n’est connecté."
        />

        <div className="mb-5 flex items-center justify-between gap-4 border border-ink/25 bg-signal px-4 py-3">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em]">Environnement de simulation / aucune donnée réelle</p>
          <span className="hidden h-2 w-2 bg-ink sm:block" aria-hidden="true" />
        </div>

        <div className="grid overflow-x-auto border-b border-ink/25 min-[700px]:grid-cols-4 min-[700px]:overflow-visible" role="tablist" aria-label="Secteurs de mission" onKeyDown={onSectorKeyDown}>
          {sectors.map((item, index) => (
            <button
              key={item.id}
              id={`sector-tab-${item.id}`}
              type="button"
              role="tab"
              aria-label={item.label}
              aria-selected={sectorId === item.id}
              aria-controls={`sector-panel-${item.id}`}
              tabIndex={sectorId === item.id ? 0 : -1}
              onClick={() => selectSector(item.id)}
              className={`min-h-16 min-w-48 border-r border-ink/20 px-4 text-left transition-colors last:border-r-0 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink min-[700px]:min-w-0 ${
                sectorId === item.id ? "bg-ink text-paper" : "hover:bg-paper/60"
              }`}
            >
              <span className={`mr-3 font-mono text-[9px] ${sectorId === item.id ? "text-signal" : "text-ink"}`}>0{index + 1}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em]">{item.shortLabel}</span>
            </button>
          ))}
        </div>

        <div
          id={`sector-panel-${sector.id}`}
          role="tabpanel"
          aria-labelledby={`sector-tab-${sector.id}`}
          className="border border-t-0 border-ink/25 bg-paper p-4 sm:p-6 lg:p-8"
        >
          <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="text-2xl font-medium tracking-[-0.035em]">{sector.label}</h3>
              <p className="mt-2 text-sm text-neutral-600">{sector.description}</p>
            </div>
            <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-neutral-600">Secteur {sector.id} / plan fictif</p>
          </div>

          <fieldset className="mb-8">
            <legend id="mission-type-label" className="eyebrow mb-4 text-neutral-700">02 / Choisir une mission compatible</legend>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {missions.map((item) => {
                const compatible = sector.allowedMissions.includes(item.id);
                const selected = missionId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={!compatible}
                    aria-pressed={selected}
                    aria-describedby={compatible ? undefined : `incompatible-${item.id}`}
                    onClick={() => selectMission(item.id)}
                    className={`min-h-28 border p-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                      selected ? "border-ink bg-signal" : compatible ? "border-ink/25 bg-transparent hover:border-ink" : "border-ink/10 bg-ink/5 text-neutral-500 opacity-60"
                    }`}
                  >
                    <span className="block text-sm font-medium">{item.label}</span>
                    <span className="mt-2 block font-mono text-[8px] uppercase leading-relaxed tracking-[0.08em]">
                      {compatible ? item.robots.map((robot) => robot.toUpperCase()).join(" + ") : `Incompatible / ${sector.shortLabel}`}
                    </span>
                    {!compatible ? <span id={`incompatible-${item.id}`} className="mt-1 block text-[10px]">Combinaison non proposée dans ce concept.</span> : null}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-neutral-600">Les combinaisons incohérentes sont désactivées et expliquées. Changer de secteur réinitialise la simulation en cours.</p>
          </fieldset>

          <div className="grid gap-6 xl:grid-cols-12">
            <div className="xl:col-span-8">
              <div className="relative border border-ink bg-ink text-paper">
                <div className="flex flex-col gap-3 border-b border-paper/20 p-4 min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between">
                  <div>
                    <p className="eyebrow text-signal">Carte opérationnelle simulée</p>
                    <p className="mt-1 text-sm text-neutral-300">{mission.label} / {mission.robots.map((robot) => robot.toUpperCase()).join(" + ")}</p>
                  </div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-neutral-400" role="status">{statusLabels[status]}</p>
                </div>

                <svg viewBox="0 0 560 340" className="block h-auto w-full" role="img" aria-labelledby="mission-map-title mission-map-description">
                  <title id="mission-map-title">{`Trajectoire simulée — ${mission.label} dans ${sector.label}`}</title>
                  <desc id="mission-map-description">{`Étape ${currentStep + 1} sur 5 : ${missionSteps[currentStep].title}. Robots ${mission.robots.join(", ")}. Obstacle : ${sector.obstacle.label}. Zone de sécurité en pointillés jaunes.`}</desc>
                  <defs>
                    <pattern id="mission-grid" width="28" height="28" patternUnits="userSpaceOnUse">
                      <path d="M28 0H0V28" fill="none" stroke="#F3F1E9" strokeOpacity="0.08" />
                    </pattern>
                    <pattern id="safety-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                      <line x1="0" y1="0" x2="0" y2="8" stroke="#FFD800" strokeOpacity="0.18" strokeWidth="3" />
                    </pattern>
                  </defs>
                  <rect width="560" height="340" fill="url(#mission-grid)" />
                  <path d="M25 45H535M25 295H535" stroke="#F3F1E9" strokeOpacity="0.18" strokeDasharray="3 7" />
                  <text x="25" y="30" fill="#A6A79F" fontSize="9" fontFamily="monospace">NORD / PLAN 01</text>
                  <rect x="385" y="45" width="150" height="92" fill="url(#safety-hatch)" stroke="#FFD800" strokeDasharray="6 5" />
                  <text x="397" y="65" fill="#FFD800" fontSize="9" fontFamily="monospace">ZONE RESTREINTE</text>
                  <text x="397" y="80" fill="#F3F1E9" opacity="0.6" fontSize="8" fontFamily="monospace">ACCÈS VALIDATION HUMAINE</text>
                  <rect x={sector.obstacle.x} y={sector.obstacle.y} width={sector.obstacle.width} height={sector.obstacle.height} fill="#F3F1E9" fillOpacity="0.08" stroke="#A6A79F" strokeDasharray="4 4" />
                  <text x={sector.obstacle.x + 8} y={sector.obstacle.y + 20} fill="#A6A79F" fontSize="9" fontFamily="monospace">{sector.obstacle.label.toUpperCase()}</text>
                  <path d={path} fill="none" stroke="#A6A79F" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="5 7" />
                  <motion.path
                    d={path}
                    fill="none"
                    stroke="#FFD800"
                    strokeWidth="3"
                    initial={false}
                    animate={{ pathLength: status === "idle" ? 0 : currentStep / lastStep }}
                    transition={{ duration: reduceMotion ? 0 : 0.7 }}
                  />
                  {points.map((point, index) => (
                    <g key={`${point.x}-${point.y}`}>
                      <circle cx={point.x} cy={point.y} r="7" fill="#111210" stroke={index <= currentStep && status !== "idle" ? "#FFD800" : "#A6A79F"} strokeWidth="2" />
                      <text x={point.x + 10} y={point.y - 10} fill="#A6A79F" fontSize="8" fontFamily="monospace">0{index + 1}</text>
                    </g>
                  ))}
                  {mission.robots.map((robot, index) => (
                    <motion.g
                      key={robot}
                      initial={false}
                      animate={{ x: currentPoint.x, y: currentPoint.y }}
                      transition={{ duration: reduceMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <g transform={`translate(${index * 24 - (mission.robots.length - 1) * 12} ${robot === "air" ? -35 : 12})`}>
                        {robot === "h1" ? (
                          <g stroke="#111210" strokeWidth="1.5">
                            <rect x="-9" y="-25" width="18" height="14" fill="#F3F1E9" />
                            <rect x="-12" y="-9" width="24" height="24" fill="#FFD800" />
                            <path d="M-7 15v12M7 15v12" stroke="#F3F1E9" strokeWidth="4" />
                          </g>
                        ) : null}
                        {robot === "r1" ? (
                          <g stroke="#111210" strokeWidth="1.5">
                            <rect x="-18" y="-10" width="36" height="20" fill="#F3F1E9" />
                            <rect x="-10" y="-18" width="20" height="8" fill="#FFD800" />
                            <circle cx="-12" cy="12" r="5" fill="#111210" stroke="#F3F1E9" />
                            <circle cx="12" cy="12" r="5" fill="#111210" stroke="#F3F1E9" />
                          </g>
                        ) : null}
                        {robot === "air" ? (
                          <g stroke="#111210" strokeWidth="1.5">
                            <path d="M-25-8h50M0-8v25" stroke="#F3F1E9" strokeWidth="3" />
                            <circle cx="-25" cy="-8" r="8" fill="#FFD800" />
                            <circle cx="25" cy="-8" r="8" fill="#FFD800" />
                            <rect x="-9" y="-3" width="18" height="18" fill="#F3F1E9" />
                            <circle cx="0" cy="6" r="4" fill="#FFD800" />
                          </g>
                        ) : null}
                      </g>
                    </motion.g>
                  ))}
                </svg>

                <div className="flex flex-col gap-3 border-t border-paper/20 p-4 sm:flex-row sm:items-center">
                  <button type="button" onClick={play} disabled={status === "running"} className="button-primary flex-1 disabled:opacity-40">
                    {status === "paused" ? "Reprendre" : "Lancer la simulation"}<ArrowIcon />
                  </button>
                  <button type="button" onClick={() => setStatus("paused")} disabled={status !== "running"} className="button-secondary-inverse flex-1 disabled:opacity-40">Pause</button>
                  <button type="button" onClick={replay} className="button-secondary-inverse flex-1">Rejouer</button>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6 xl:col-span-4">
              <div className="border border-ink/25">
                <div className="border-b border-ink/20 px-4 py-3">
                  <h3 className="eyebrow">Timeline de mission</h3>
                </div>
                <ol className="grid sm:grid-cols-5 xl:grid-cols-1">
                  {missionSteps.map((step, index) => {
                    const active = status !== "idle" && index === currentStep;
                    const done = status === "complete" || (status !== "idle" && index < currentStep);
                    return (
                      <li key={step.title} aria-current={active ? "step" : undefined} className={`relative flex gap-3 border-b border-ink/10 p-3 last:border-b-0 sm:block sm:border-b-0 sm:border-r sm:p-3 xl:flex xl:border-b xl:border-r-0 ${active ? "bg-signal" : done ? "bg-ink/5" : ""}`}>
                        <span className={`flex h-6 w-6 shrink-0 items-center justify-center border font-mono text-[9px] ${active || done ? "border-ink bg-ink text-signal" : "border-ink/30"}`}>0{index + 1}</span>
                        <div>
                          <p className="text-xs font-medium leading-tight sm:mt-2 xl:mt-0">{step.short}</p>
                          <p className="mt-1 hidden text-[10px] leading-relaxed text-neutral-600 xl:block">{step.description}</p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="min-h-56 flex-1 border border-ink bg-ink p-4 text-paper">
                <div className="mb-4 flex items-center justify-between border-b border-paper/20 pb-3">
                  <h3 className="eyebrow text-signal">Journal d’exécution</h3>
                  <span className="font-mono text-[9px] text-neutral-400">T+ SIM</span>
                </div>
                <div aria-live="polite" aria-relevant="additions" className="font-mono text-[10px] leading-relaxed">
                  {logs.length === 0 ? <p className="text-neutral-400">En attente du lancement. Les événements simulés apparaîtront ici.</p> : null}
                  <ol className="space-y-3">
                    {logs.map((entry) => (
                      <li key={entry.step} className="grid grid-cols-[42px_1fr] gap-2 border-b border-paper/10 pb-3 last:border-0">
                        <span className="text-neutral-400">T+{String(entry.step * 2).padStart(2, "0")}:00</span>
                        <span className="text-neutral-300">{entry.message}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>

          {status === "complete" ? (
            <motion.div initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-6 border-2 border-ink bg-signal p-5 sm:p-7" role="region" aria-label="Rapport final simulé">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <p className="eyebrow">05 / Rapport final / Simulation</p>
                  <h3 className="mt-3 text-2xl font-medium tracking-[-0.04em] sm:text-3xl">{mission.label} — {sector.shortLabel}</h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed">5 étapes simulées, {mission.robots.length} robot{mission.robots.length > 1 ? "s" : ""} mobilisé{mission.robots.length > 1 ? "s" : ""}, aucun incident injecté. Ce rapport ne constitue pas une preuve d’exécution réelle.</p>
                </div>
                <div className="lg:col-span-4">
                  <button type="button" onClick={() => setValidated(true)} disabled={validated} className="button-secondary w-full border-ink disabled:opacity-60">
                    {validated ? "Validation simulée confirmée" : "Confirmer la validation humaine"}
                  </button>
                  <p className="mt-2 text-center font-mono text-[9px] uppercase tracking-[0.08em]" role="status">{validated ? "État local : validé dans la simulation" : "Action requise pour clore le scénario"}</p>
                </div>
              </div>
            </motion.div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
