"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Cpu, Database, GitBranch, X } from "lucide-react";

const PROJECTS = [
  {
    number: "01",
    category: "AI SYSTEMS · KNOWLEDGE",
    title: "Context with provenance.",
    name: "Multimodal RAG knowledge engine",
    description:
      "A retrieval system that brings documents, code, and media into one grounded answer workflow—with citations, evaluation, and clear paths back to source.",
    metrics: [
      { value: "<200ms", label: "retrieval target" },
      { value: "12", label: "input languages" },
      { value: "94%", label: "eval score" },
    ],
    stack: ["Python", "FastAPI", "Vector search", "Whisper", "Kubernetes"],
    architecture: [
      "Ingest and normalize documents, code, and audio into a shared metadata model.",
      "Retrieve with hybrid vector and lexical search, then rerank against the question.",
      "Generate cited answers and validate source coverage before returning results.",
    ],
    outcome: "A grounded knowledge workflow with traceable sources and measurable retrieval quality.",
    icon: Database,
    tone: "stone",
  },
  {
    number: "02",
    category: "FULL STACK SAAS · PLATFORM",
    title: "Infrastructure, out of sight.",
    name: "High-throughput AI SaaS platform",
    description:
      "A product platform connecting inference, billing, and live operations into a clear experience for teams building with AI at scale.",
    metrics: [
      { value: "50k+", label: "concurrent users" },
      { value: "120k", label: "requests / sec" },
      { value: "<50ms", label: "p95 latency" },
    ],
    stack: ["TypeScript", "Next.js", "PostgreSQL", "Redis", "WebSockets"],
    architecture: [
      "Route authenticated product traffic through typed APIs and resilient queues.",
      "Separate high-volume inference workloads from account and billing operations.",
      "Stream usage and service health into live operational views with traceable events.",
    ],
    outcome: "A cohesive platform surface that keeps inference, billing, and operations understandable.",
    icon: Cpu,
    tone: "orange",
  },
  {
    number: "03",
    category: "MULTI-AGENT · DEVELOPER TOOLS",
    title: "A second set of eyes.",
    name: "Autonomous multi-agent code reviewer",
    description:
      "A coordinated review workflow that gives specialized agents distinct roles in analysis, test generation, and human-approved change proposals.",
    metrics: [
      { value: "12", label: "agent roles" },
      { value: "3-stage", label: "review loop" },
      { value: "Human", label: "approval gate" },
    ],
    stack: ["LangGraph", "OpenAI", "Redis", "GitHub API", "Docker"],
    architecture: [
      "Dispatch repository context to isolated analysis, testing, and review roles.",
      "Collect findings into a shared, evidence-linked review state.",
      "Require human approval before any proposed change can be applied.",
    ],
    outcome: "A bounded agent workflow that makes review evidence visible and keeps changes human-approved.",
    icon: GitBranch,
    tone: "stone",
  },
];

type Project = (typeof PROJECTS)[number];

function ProjectFolder({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, { stiffness: 160, damping: 18, mass: 0.45 });
  const rotateY = useSpring(rawY, { stiffness: 160, damping: 18, mass: 0.45 });
  const Icon = project.icon;

  const trackPointer = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
    rawX.set(-vertical * 8);
    rawY.set(horizontal * 10);
  };

  const resetTilt = () => {
    rawX.set(0);
    rawY.set(0);
    setHovered(false);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay: Number(project.number) * 0.06 }}
      className="project-folder-stage"
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      onPointerMove={trackPointer}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={resetTilt}
    >
      <div className={`project-folder project-folder-${project.tone}`}>
        <motion.div
          aria-hidden="true"
          className="folder-blueprint"
          animate={{
            y: hovered ? -20 : 2,
            rotate: hovered ? -2 : 0.7,
          }}
          transition={{ type: "spring", stiffness: 240, damping: 20, mass: 0.5 }}
        >
          <div className="folder-blueprint-top">
            <span>SYS / {project.number}</span>
            <span>ARCHITECTURE</span>
          </div>
          <div className="blueprint-flow">
            <span />
            <i />
            <span />
            <i />
            <span />
          </div>
          <div className="blueprint-lines">
            <span />
            <span />
            <span />
          </div>
        </motion.div>

        <span className="project-folder-tab">FOLDER // {project.number}</span>
        <button
          type="button"
          className="project-folder-face focus-ring"
          onClick={() => onOpen(project)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
          aria-label={`Open ${project.name} case study`}
        >
          <span className="flex items-center justify-between border-b border-line pb-4">
            <span className="font-mono text-[0.65rem] tracking-[0.1em] text-accent">
              {project.category}
            </span>
            <Icon aria-hidden="true" className="h-4 w-4 text-muted" />
          </span>
          <span className="mt-5 block font-display text-2xl font-medium leading-[1.05] tracking-[-0.045em] text-ink sm:text-[1.8rem]">
            {project.title}
          </span>
          <span className="mt-2 block text-xs text-muted">{project.name}</span>
          <span className="mt-5 grid grid-cols-3 border-y border-line py-3">
            {project.metrics.map((metric, index) => (
              <span
                key={metric.label}
                className={`px-2 first:pl-0 ${
                  index > 0 ? "border-l border-line" : ""
                }`}
              >
                <span className="block font-display text-lg font-medium text-ink">
                  {metric.value}
                </span>
                <span className="mt-1 block font-mono text-[0.65rem] uppercase leading-4 tracking-[0.04em] text-muted">
                  {metric.label}
                </span>
              </span>
            ))}
          </span>
          <span className="mt-4 flex items-center justify-between gap-3">
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.07em] text-muted">
              {project.stack.slice(0, 3).join(" / ")}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[0.65rem] uppercase tracking-[0.06em] text-ink">
              Open dossier <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
            </span>
          </span>
        </button>
      </div>
    </motion.article>
  );
}

export default function SelectedWork() {
  const [opened, setOpened] = useState<Project | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!opened) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpened(null);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [opened]);

  return (
    <section id="work" className="studio-board studio-board-work scroll-mt-24 border-y border-line bg-surface/40">
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mb-12 flex flex-col gap-6 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="studio-board-index eyebrow text-accent">01 / Selected work</p>
            <h2 className="mt-5 max-w-3xl font-display text-3xl font-medium leading-[0.98] tracking-[-0.06em] sm:text-5xl lg:text-7xl">
              Systems made
              <br className="hidden sm:block" /> for what&apos;s next.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-muted">
            Three working dossiers across applied AI, full-stack platforms, and
            agentic developer tools. Select a folder to inspect its architecture.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 border-t border-line pt-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {PROJECTS.map((project) => (
            <ProjectFolder
              key={project.number}
              project={project}
              onOpen={setOpened}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {opened && (
          <motion.div
            className="case-drawer-backdrop fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpened(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={`case-title-${opened.number}`}
              tabIndex={-1}
              className="case-drawer relative my-auto w-full max-w-3xl border border-line-strong p-4 sm:p-8"
              initial={{ opacity: 0, y: 32, rotateX: 5, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, rotateX: -3, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 180, damping: 22 }}
              style={{ transformPerspective: 1200, transformStyle: "preserve-3d" }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="case-drawer-backplate" aria-hidden="true" />
              <div className="relative">
                <div className="flex items-start justify-between gap-6 border-b border-line pb-5">
                  <div>
                    <p className="eyebrow text-accent">
                      Dossier // {opened.number} · {opened.category}
                    </p>
                    <h2
                      id={`case-title-${opened.number}`}
                      className="mt-4 break-words font-display text-2xl font-medium leading-tight tracking-[-0.05em] text-ink sm:text-4xl"
                    >
                      {opened.name}
                    </h2>
                  </div>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    aria-label="Close case study"
                    onClick={() => setOpened(null)}
                    className="focus-ring inline-flex h-10 w-10 shrink-0 items-center justify-center border border-line text-muted transition-colors hover:border-line-strong hover:text-ink"
                  >
                    <X aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-6 max-w-2xl text-sm leading-7 text-muted sm:text-base">
                  {opened.description}
                </p>
                <p className="mt-4 max-w-2xl border-l border-accent pl-4 text-sm leading-6 text-ink/80">
                  {opened.outcome}
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {opened.metrics.map((metric) => (
                    <div key={metric.label} className="case-metric-panel p-4">
                      <p className="font-display text-2xl font-medium text-ink">
                        {metric.value}
                      </p>
                      <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.06em] text-muted">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 grid gap-8 border-t border-line pt-7 sm:grid-cols-[1.15fr_0.85fr]">
                  <div>
                    <p className="eyebrow text-accent">System architecture</p>
                    <ol className="mt-4 space-y-3">
                      {opened.architecture.map((step, index) => (
                        <li key={step} className="flex gap-3 text-sm leading-6 text-muted">
                          <span className="font-mono text-[0.65rem] text-accent">
                            0{index + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div>
                    <p className="eyebrow text-accent">Technology</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {opened.stack.map((item) => (
                        <span key={item} className="physical-chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-6">
                  <a
                    href="#contact"
                    onClick={() => setOpened(null)}
                    className="focus-ring inline-flex items-center gap-2 bg-ink px-4 py-3 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-background transition-colors hover:bg-accent hover:text-background"
                  >
                    Live architecture <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={`https://github.com/search?q=${encodeURIComponent(opened.name)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="focus-ring inline-flex items-center gap-2 border border-line px-4 py-3 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-muted transition-colors hover:border-line-strong hover:text-ink"
                  >
                    Source code <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
