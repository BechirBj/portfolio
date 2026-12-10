"use client";

import { useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import BentoSystems from "../components/BentoSystems";
import CommandTerminal from "../components/CommandTerminal";
import Navbar from "../components/Navbar";
import NeuralArtifact from "../components/NeuralArtifact";
import SelectedWork from "../components/SelectedWork";

const principles = [
  { index: "A", title: "Useful intelligence", detail: "AI that solves a clear problem, with evaluation built into the product." },
  { index: "B", title: "Systems that hold up", detail: "Reliable data paths, observable services, and interfaces that stay fast." },
  { index: "C", title: "Human-scale craft", detail: "Deliberate interaction, clear language, and details that earn their place." },
];

function MagneticLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 16, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 180, damping: 16, mass: 0.3 });

  const handlePointerMove = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.12);
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.12);
  };

  const resetPosition = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      href={href}
      className={className}
      style={{ x: springX, y: springY }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPosition}
      whileHover={{ scale: 1.015 }}
      transition={{ type: "spring", stiffness: 250, damping: 18 }}
    >
      {children}
    </motion.a>
  );
}

function AgencyStamp() {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.svg
      viewBox="0 0 120 120"
      role="img"
      aria-label="Full Stack AI Engineer, available for work"
      className="agency-stamp"
      animate={{ rotate: 360 }}
      transition={{
        duration: hovered ? 8 : 26,
        ease: "linear",
        repeat: Infinity,
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <defs>
        <path
          id="agency-stamp-circle"
          d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
        />
      </defs>
      <circle cx="60" cy="60" r="57" fill="#141418" stroke="rgba(255,255,255,.18)" />
      <circle cx="60" cy="60" r="34" fill="none" stroke="rgba(255,255,255,.16)" />
      <text className="agency-stamp-type">
        <textPath href="#agency-stamp-circle" startOffset="0%">
          FULL STACK AI ENGINEER • AVAILABLE FOR WORK • FULL STACK AI ENGINEER •
        </textPath>
      </text>
      <text x="60" y="58" textAnchor="middle" className="agency-stamp-center">
        OPEN
      </text>
      <text x="60" y="72" textAnchor="middle" className="agency-stamp-center agency-stamp-small">
        TO BUILD
      </text>
    </motion.svg>
  );
}

export default function Home() {
  const [liteView, setLiteView] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const sceneY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 86]), {
    stiffness: 85,
    damping: 24,
  });
  const sceneRotation = useSpring(useTransform(scrollYProgress, [0, 1], [0, -8]), {
    stiffness: 85,
    damping: 24,
  });
  const sceneScale = useSpring(useTransform(scrollYProgress, [0, 1], [1, 0.92]), {
    stiffness: 85,
    damping: 24,
  });

  const toggleLiteView = () => setLiteView((current) => !current);

  return (
    <main id="top" className="relative min-h-screen">
      <Navbar liteView={liteView} onToggleLiteView={toggleLiteView} />

      <section
        ref={heroRef}
        className="mx-auto flex min-h-[calc(100svh-5rem)] max-w-[1440px] items-center px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-20 lg:pt-20"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:gap-12">
          <div className="relative z-10">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="eyebrow mb-7 flex items-center gap-3"
            >
              <span className="h-px w-8 bg-accent" />
              Applied AI · Product engineering · Spatial interfaces
            </motion.p>
            <h1 className="font-display max-w-3xl text-[clamp(2.8rem,6.2vw,6.5rem)] font-medium leading-[0.91] tracking-[-0.075em] text-ink">
              {["Making", "intelligence", "tangible."].map((line, index) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    className={`block ${index === 2 ? "text-accent" : ""}`}
                    initial={{ y: "110%", opacity: 0.4 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.08 + index * 0.1,
                      ease: [0.2, 0.7, 0.2, 1],
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8 max-w-lg"
            >
              <p className="text-base leading-7 text-muted sm:text-lg sm:leading-8">
                I design and engineer full-stack AI products—from dependable model
                workflows and data systems to the interfaces people use every day.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <MagneticLink
                  href="#work"
                  className="focus-ring inline-flex items-center gap-3 bg-ink px-5 py-3 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-background transition-colors hover:bg-accent hover:text-background"
                >
                  Explore selected work
                  <ArrowDownRight aria-hidden="true" className="h-4 w-4" />
                </MagneticLink>
                <MagneticLink
                  href="#contact"
                  className="focus-ring inline-flex items-center gap-2 border border-line px-5 py-3 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted transition-colors hover:border-line-strong hover:text-ink"
                >
                  Start a conversation
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </MagneticLink>
              </div>
            </motion.div>
            <div className="mt-12 flex items-center gap-4 border-t border-line pt-5">
              <span className="eyebrow text-accent">01 / 04</span>
              <p className="text-xs text-muted">A workspace for ideas made real.</p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            style={{
              y: sceneY,
              rotateY: sceneRotation,
              scale: sceneScale,
              transformPerspective: 1200,
            }}
            className="min-w-0"
          >
            <NeuralArtifact
              liteView={liteView}
              onToggleLiteView={toggleLiteView}
            />
          </motion.div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] grid-cols-2 border-y border-line px-4 py-6 sm:grid-cols-4 sm:px-6 lg:px-8">
        {[
          ["01", "Applied AI"],
          ["02", "Full-stack products"],
          ["03", "Agentic workflows"],
          ["04", "Cloud & GPU systems"],
        ].map(([number, label]) => (
          <div key={number} className="flex items-center gap-3 py-2 sm:border-r sm:border-line sm:px-5 first:sm:pl-0 last:sm:border-0">
            <span className="font-mono text-[0.65rem] text-accent">{number}</span>
            <span className="text-xs text-muted sm:text-sm">{label}</span>
          </div>
        ))}
      </section>

      <BentoSystems />
      <SelectedWork />

      <section id="about" className="studio-board studio-board-about scroll-mt-24 border-y border-line bg-surface/55">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24 lg:px-8 lg:py-28">
          <div>
            <p className="studio-board-index eyebrow text-accent">03 / About & experience</p>
            <h2 className="mt-5 max-w-sm font-display text-3xl font-medium leading-[1.02] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
              Engineering with a point of view.
            </h2>
          </div>
          <div>
            <p className="max-w-3xl text-xl leading-8 text-ink sm:text-2xl sm:leading-9">
              My work lives where rigorous systems meet considered experiences.
              I bring architecture, implementation, and product thinking into one
              connected practice.
            </p>
            <div className="mt-10 border-t border-line">
              {principles.map((principle) => (
                <motion.div
                  key={principle.index}
                  whileHover={{ x: 5 }}
                  className="grid gap-3 border-b border-line py-5 sm:grid-cols-[3rem_0.8fr_1.2fr] sm:items-baseline"
                >
                  <span className="font-mono text-xs text-accent">{principle.index}</span>
                  <h3 className="font-display text-lg text-ink">{principle.title}</h3>
                  <p className="text-sm leading-6 text-muted">{principle.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="studio-stamp-rail mx-auto flex max-w-[1440px] justify-end px-4 sm:px-6 lg:px-8">
        <AgencyStamp />
      </div>

      <CommandTerminal />

      <footer className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-8 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <span>Independent engineering studio</span>
        <span>Built with care · Next.js · Three.js</span>
        <a href="#top" className="focus-ring text-ink transition-colors hover:text-accent">
          Back to top ↑
        </a>
      </footer>
    </main>
  );
}
