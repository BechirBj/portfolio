"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Brain, GitBranch, Layers, Server } from "lucide-react";

const CAPABILITIES = [
  {
    number: "01",
    title: "Production AI & RAG",
    detail:
      "Retrieval pipelines, evaluation harnesses, multimodal search, and serving paths designed for dependable production use.",
    stack: "RAG / EVALUATION / MULTIMODAL",
    icon: Brain,
  },
  {
    number: "02",
    title: "Full Stack Systems",
    detail:
      "End-to-end product engineering across responsive interfaces, typed APIs, data models, and observable services.",
    stack: "TYPESCRIPT / NEXT.JS / POSTGRES",
    icon: Layers,
  },
  {
    number: "03",
    title: "Agentic Workflows & Local LLMs",
    detail:
      "Tool-using agents, orchestration, human review loops, and private model workflows with measurable boundaries.",
    stack: "AGENTS / TOOLS / LOCAL INFERENCE",
    icon: GitBranch,
  },
  {
    number: "04",
    title: "GPU & Cloud Infrastructure",
    detail:
      "Production deployment, inference capacity, resilient queues, and the telemetry needed to keep systems accountable.",
    stack: "CLOUD / GPU / OBSERVABILITY",
    icon: Server,
  },
];

const TECH_KEYCAPS = [
  "Next.js",
  "Python",
  "PyTorch",
  "PostgreSQL",
  "Docker",
  "Three.js",
  "Ollama",
];

export default function BentoSystems() {
  const [active, setActive] = useState("01");
  const activeIndex = CAPABILITIES.findIndex((capability) => capability.number === active);
  const selected = CAPABILITIES[activeIndex] ?? CAPABILITIES[0];
  const SelectedIcon = selected.icon;

  return (
    <section
      id="capabilities"
      className="studio-board studio-board-capabilities scroll-mt-24 mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
        <div>
          <p className="studio-board-index eyebrow text-accent">02 / Capabilities</p>
          <h2 className="mt-5 max-w-sm font-display text-3xl font-medium leading-[1.02] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
            Built across the whole stack.
          </h2>
          <p className="mt-6 max-w-sm text-sm leading-6 text-muted">
            Four connected disciplines, designed as a working deck: select a
            card to bring its system into focus.
          </p>
          <a
            href="#work"
            className="focus-ring mt-8 inline-flex min-h-11 items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-ink transition-colors hover:text-accent"
          >
            View the work <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>

        <div className="grid gap-10 xl:grid-cols-[0.95fr_1.05fr] xl:gap-8">
          <div>
            <div className="capability-deck" aria-label="Capability card deck">
              {CAPABILITIES.map(({ number, title, icon: Icon }, index) => {
                const isActive = active === number;
                const relative = index - activeIndex;

                return (
                  <motion.button
                    key={number}
                    type="button"
                    aria-pressed={isActive}
                    onMouseEnter={() => setActive(number)}
                    onFocus={() => setActive(number)}
                    onClick={() => setActive(number)}
                    className={`capability-card focus-ring absolute inset-x-0 top-0 flex h-[6.6rem] items-start justify-between gap-4 p-5 text-left ${
                      isActive ? "capability-card-active" : ""
                    }`}
                    style={{
                      zIndex: isActive ? 10 : index + 1,
                      transformStyle: "preserve-3d",
                    }}
                    animate={{
                      x: isActive ? 0 : relative * 5,
                      y: isActive ? 0 : 80 + Math.abs(relative) * 13,
                      z: isActive ? 38 : 0,
                      rotateX: isActive ? 0 : -5,
                      rotateZ: isActive ? 0 : relative * 2.4,
                      scale: isActive ? 1 : 0.96,
                    }}
                    transition={{ type: "spring", stiffness: 190, damping: 22 }}
                  >
                    <span className="flex items-start gap-4">
                      <span className="font-mono text-[0.65rem] text-accent">{number}</span>
                      <span className="font-display text-lg font-medium leading-tight tracking-[-0.025em] text-ink">
                        {title}
                      </span>
                    </span>
                    <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-muted" />
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-4 grid grid-cols-4 gap-2">
              {CAPABILITIES.map((capability) => (
                <button
                  key={capability.number}
                  type="button"
                  aria-label={`Select ${capability.title}`}
                  aria-pressed={active === capability.number}
                  onClick={() => setActive(capability.number)}
                  className={`focus-ring min-h-10 border px-2 py-2 font-mono text-[0.65rem] transition-colors ${
                    active === capability.number
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-line text-muted hover:border-line-strong hover:text-ink"
                  }`}
                >
                  {capability.number}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={selected.number}
                initial={{ opacity: 0, y: 12, rotateX: -3 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -8, rotateX: 2 }}
                transition={{ duration: 0.25 }}
                className="capability-detail-board min-h-48 p-6 sm:p-8"
                style={{ transformPerspective: 900, transformStyle: "preserve-3d" }}
                aria-live="polite"
              >
                <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
                  <div>
                    <p className="eyebrow text-accent">Pillar / {selected.number}</p>
                    <h3 className="mt-3 font-display text-2xl font-medium tracking-[-0.04em] text-ink">
                      {selected.title}
                    </h3>
                  </div>
                  <SelectedIcon aria-hidden="true" className="h-5 w-5 text-accent" />
                </div>
                <p className="mt-5 text-sm leading-6 text-muted">{selected.detail}</p>
                <p className="mt-5 font-mono text-[0.65rem] tracking-[0.08em] text-accent">
                  {selected.stack}
                </p>
              </motion.article>
            </AnimatePresence>

            <div>
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="eyebrow">Tooling / keycap matrix</p>
                <span className="font-mono text-[0.65rem] text-muted">PRESS TO TEST</span>
              </div>
              <div className="keycap-matrix">
                {TECH_KEYCAPS.map((technology) => (
                  <motion.button
                    key={technology}
                    type="button"
                    whileHover={{
                      y: 3,
                      boxShadow: "0 1px 0 rgba(0,0,0,.4), inset 0 1px 1px rgba(255,255,255,.08)",
                    }}
                    whileTap={{
                      y: 5,
                      scale: 0.98,
                      boxShadow: "0 0 0 rgba(0,0,0,0), inset 0 2px 3px rgba(0,0,0,.28)",
                    }}
                    transition={{ type: "spring", stiffness: 340, damping: 20 }}
                    className="physical-keycap focus-ring"
                  >
                    {technology}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
