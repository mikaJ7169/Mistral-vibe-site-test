"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { RobotIllustration } from "@/components/ui/RobotIllustration";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import type { ProductId } from "@/lib/products";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

const robots: { id: ProductId; name: string; role: string }[] = [
  { id: "h1", name: "H1", role: "Manutention & assistance" },
  { id: "r1", name: "R1", role: "Transport & logistique" },
  { id: "air", name: "AIR", role: "Inspection & surveillance" },
];

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const mission = useTransform(scrollYProgress, [0.12, 0.78], [0, 1]);
  const inverseMission = useTransform(mission, [0, 0.65], [1, 0]);
  const stageBackground = useTransform(mission, [0, 1], ["#d8d8d0", "#111210"]);
  const labelColor = useTransform(mission, [0, 1], ["#111210", "#F3F1E9"]);
  const labelBorder = useTransform(mission, [0, 1], ["rgba(17,18,16,0.25)", "rgba(243,241,233,0.3)"]);
  const pathLength = useTransform(mission, [0.15, 1], [0, 1]);
  const h1X = useTransform(mission, [0, 1], [0, -28]);
  const h1Y = useTransform(mission, [0, 1], [0, -12]);
  const r1Y = useTransform(mission, [0, 1], [0, -58]);
  const airX = useTransform(mission, [0, 1], [0, 24]);
  const airY = useTransform(mission, [0, 1], [0, -105]);
  const robotScale = useTransform(mission, [0, 1], [1, 0.88]);

  return (
    <section
      ref={section}
      id="accueil"
      className={`relative bg-ink text-paper ${reduceMotion ? "h-auto" : "h-[180vh]"}`}
      aria-labelledby="hero-title"
    >
      <div
        className={`overflow-hidden ${
          reduceMotion ? "relative min-h-[calc(100svh-74px)]" : "sticky top-[74px] h-[calc(100svh-74px)] min-h-[650px]"
        }`}
      >
        <div className="grid-paper-inverse absolute inset-0" aria-hidden="true" />
        <div className="container-shell relative flex h-full min-h-[inherit] flex-col py-5 sm:py-7">
          <div className="flex items-center justify-between border-b border-paper/20 pb-4">
            <p className="eyebrow text-neutral-300">Système robotique / Concept 01</p>
            <p className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400 sm:flex">
              <span className="h-2 w-2 bg-signal" aria-hidden="true" />
              Supervision humaine active
            </p>
          </div>

          <div className="grid flex-1 items-center gap-5 py-5 lg:grid-cols-12 lg:gap-10 lg:py-8">
            <div className="relative z-10 lg:col-span-5">
              <p className="eyebrow mb-4 text-signal">Navigation par Robostral Navigate*</p>
              <h1 id="hero-title" className="display-title max-w-xl text-[clamp(3.4rem,7vw,7.5rem)]">
                Trois robots.<br />{" "}
                <span className="text-signal">Une seule</span><br />{" "}
                intelligence.
              </h1>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-neutral-300 sm:text-base">
                Une consigne simple devient une mission physique supervisée. H1, R1 et Air coordonnent leurs rôles dans vos opérations.
              </p>
              <div className="mt-6 flex flex-col gap-3 min-[420px]:flex-row">
                <Link href="#flotte" className="button-primary">Configurer ma flotte<ArrowIcon /></Link>
                <Link href="#missions" className="button-secondary-inverse">Voir une mission<ArrowIcon direction="down" /></Link>
              </div>
              <p className="mt-3 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-neutral-400">
                * Modèle Mistral réel. Fonctions de flotte fictives.
              </p>
            </div>

            <motion.div
              className="relative col-span-1 min-h-[270px] overflow-hidden border border-paper/25 sm:min-h-[340px] lg:col-span-7 lg:min-h-[520px]"
              style={{ backgroundColor: reduceMotion ? "#111210" : stageBackground }}
              aria-label="Présentation des trois robots passant à une mission simulée"
            >
              <div className="grid-paper-inverse absolute inset-0 opacity-60" aria-hidden="true" />
              <div className="absolute inset-x-0 top-0 z-20 flex h-10 items-center justify-between border-b border-current/20 px-3 font-mono text-[9px] uppercase tracking-[0.12em] text-ink">
                <motion.span style={{ opacity: reduceMotion ? 0 : inverseMission }} aria-hidden="true">Collection / vue statique</motion.span>
                <motion.span className="absolute left-3 text-signal" style={{ opacity: reduceMotion ? 1 : mission }} aria-hidden="true">
                  Mission 04 / Entrepôt / Simulation
                </motion.span>
                <motion.span className="ml-auto" style={{ color: reduceMotion ? "#F3F1E9" : labelColor }}>RGB-01</motion.span>
              </div>

              <motion.svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 700 520"
                preserveAspectRatio="none"
                aria-hidden="true"
                style={{ opacity: reduceMotion ? 1 : mission }}
              >
                <path d="M80 430 250 330 410 350 610 150" stroke="#FFD800" strokeWidth="2" strokeDasharray="7 8" fill="none" />
                <motion.path
                  d="M80 430 250 330 410 350 610 150"
                  stroke="#FFD800"
                  strokeWidth="4"
                  fill="none"
                  initial={false}
                  animate={reduceMotion ? { pathLength: 1 } : undefined}
                  style={{ pathLength: reduceMotion ? undefined : pathLength }}
                />
                <rect x="390" y="80" width="150" height="90" stroke="#F3F1E9" strokeOpacity="0.35" strokeDasharray="5 5" />
                <text x="400" y="105" fill="#F3F1E9" opacity="0.6" fontSize="12" fontFamily="monospace">ZONE CONTRÔLÉE</text>
                <circle cx="610" cy="150" r="12" stroke="#FFD800" strokeWidth="2" />
                <circle cx="610" cy="150" r="4" fill="#FFD800" />
              </motion.svg>

              <div className="absolute inset-0 grid grid-cols-3 items-center gap-1 px-2 pb-8 pt-12 sm:px-5">
                {robots.map((robot, index) => {
                  const x = index === 0 ? h1X : index === 2 ? airX : undefined;
                  const y = index === 0 ? h1Y : index === 1 ? r1Y : airY;
                  return (
                    <motion.figure
                      key={robot.id}
                      className="relative z-10 m-0 flex h-full min-w-0 flex-col items-center justify-end"
                      style={{
                        x: reduceMotion ? (index === 0 ? -28 : index === 2 ? 24 : 0) : x,
                        y: reduceMotion ? (index === 0 ? -12 : index === 1 ? -58 : -105) : y,
                        scale: reduceMotion ? 0.88 : robotScale,
                      }}
                    >
                      <RobotIllustration
                        variant={robot.id}
                        decorative
                        className="h-auto max-h-[210px] w-full max-w-[190px] sm:max-h-[290px] lg:max-h-[370px]"
                      />
                      <motion.figcaption
                        className="w-full border-t pt-2 text-center"
                        style={{
                          color: reduceMotion ? "#F3F1E9" : labelColor,
                          borderColor: reduceMotion ? "rgba(243,241,233,0.3)" : labelBorder,
                        }}
                      >
                        <span className="block font-sans text-sm font-bold sm:text-base">{robot.name}</span>
                        <span className="mt-1 hidden font-mono text-[8px] uppercase leading-relaxed tracking-[0.08em] min-[420px]:block">{robot.role}</span>
                      </motion.figcaption>
                    </motion.figure>
                  );
                })}
              </div>
              <motion.div
                className="absolute inset-x-5 bottom-16 h-px bg-ink/30"
                style={{ opacity: reduceMotion ? 0 : inverseMission }}
                aria-hidden="true"
              />
            </motion.div>
          </div>

          <div className="flex items-center justify-between border-t border-paper/20 pt-4 font-mono text-[9px] uppercase tracking-[0.13em] text-neutral-400">
            <span>Paris / Europe / 48.8566° N</span>
            <Link href="#gamme" className="flex items-center gap-2 text-neutral-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal">
              {reduceMotion ? "Découvrir la gamme" : "Défiler pour la mission"}
              <ArrowIcon direction="down" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
