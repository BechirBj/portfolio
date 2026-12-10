"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Cpu, Globe, Zap } from "lucide-react";
import Navbar from "../components/Navbar";
import NeuralArtifact from "../components/NeuralArtifact";
import BentoSystems from "../components/BentoSystems";
import SelectedWork from "../components/SelectedWork";
import CommandTerminal from "../components/CommandTerminal";

/* ──────────────── Hero Content ──────────────── */
function HeroContent() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative z-10 min-h-screen flex flex-col justify-center px-6 md:px-12">
      <motion.div style={{ y: y1, opacity }} className="w-12 h-[1px] bg-gradient-to-r from-cyan to-amber mb-12" />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl"
      >
        <div className="flex items-center gap-3 mb-4">
          <span className="tag tag-cyan">AI ENGINEERING</span>
          <span className="tag tag-amber">FULL STACK</span>
          <span className="tag tag-cyan">3D SYSTEMS</span>
        </div>

        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.1]
mb-6">
          Building the <span className="gradient-cyan-to-amber">future</span>{" "}
          of spatial interfaces.
        </h1>

        <p className="text-slate text-lg md:text-xl max-w-xl leading-relaxed mb-10">
          Full Stack AI Engineer crafting kinetic light systems, neural architectures,
          and tactile spatial experiences — where engineering meets art.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="flex flex-wrap gap-4"
      >
        <a className="btn-primary glow-cyan" href="#work">Explore Projects →</a>
        <a className="btn-secondary" href="#architecture">Read Architecture</a>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <div className="w-[1px] h-8 bg-gradient-to-b from-cyan to-transparent" />
        <span className="text-xs text-slate uppercase tracking-widest">Scroll</span>
      </motion.div>
    </section>
  );
}

/* ──────────────── Stats Bar ──────────────── */
function StatsBar() {
  const stats = [
    { label: "Years Active", value: "5+", cyan: true },
    { label: "Projects Shipped", value: "47", cyan: true },
    { label: "Latency Target", value: "<16ms", amber: true },
    { label: "Uptime", value: "99.99%", amber: true },
  ];

  return (
    <section className="relative z-10 px-6 md:px-12 py-20">
      <div className="glass-lg p-8 md:p-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <div
                className={`font-display text-3xl md:text-4xl font-semibold ${
                  s.cyan ? "glow-text-cyan" : "glow-text-amber"
                }`}
              >
                {s.value}
              </div>
              <div className="text-sm text-slate mt-1 uppercase tracking-widest">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────── Architecture Section ──────────────── */
function ArchitectureSection() {
  return (
    <section id="architecture" className="relative z-10 px-6 md:px-12 py-24">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
            Architecture
          </h2>
          <div className="w-16 h-[1px] bg-gradient-to-r from-cyan to-amber" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: <Cpu className="w-6 h-6 text-cyan" />,
              title: "Neural Core",
              desc: "LLM inference pipeline with quantized models, optimized for edge deployment.",
              tag: "tag-cyan",
            },
            {
              icon: <Globe className="w-6 h-6 text-cyan" />,
              title: "Edge Mesh",
              desc: "Decentralized compute grid with p2p replication and consensus validation.",
              tag: "tag-amber",
            },
            {
              icon: <Zap className="w-6 h-6 text-cyan" />,
              title: "Kinetic UI",
              desc: "Physics-based interactions with 60fps gesture tracking and haptic feedback.",
              tag: "tag-cyan",
            },
          ].map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-lg p-6 md:p-8 hover:border-cyan/20 transition-colors cursor-default"
            >
              <div className="mb-4">{card.icon}</div>
              <h3 className="font-display text-lg font-semibold mb-2">
                {card.title}
              </h3>
              <p className="text-slate text-sm leading-relaxed mb-4">
                {card.desc}
              </p>
              <div className="code-block">
                <span className="text-cyan/60">{"//"}</span>{" "}
                {card.title.toLowerCase().replace(/ /g, "_")}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────── Code Snippet ──────────────── */
function CodeSnippet() {
  return (
    <section className="relative z-10 px-6 md:px-12 py-24">
      <div className="glass-lg p-6 md:p-8 overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-xl font-semibold">
            System Status
          </h3>
          <div className="flex gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
            <span className="text-xs text-slate uppercase tracking-widest">
              Operational
            </span>
          </div>
        </div>
        <div className="code-block text-sm">
          <span className="text-cyan/60">const</span> system = {"{"}{" "}
          <span className="text-cyan">engine</span>:           <span className="text-amber">&quot;kinetic&quot;</span>,{" "}
          <span className="text-cyan">latency</span>: <span className="text-cyan">12.4</span>,{" "}
          <span className="text-cyan">fps</span>: <span className="text-cyan">60</span>,{" "}
          <span className="text-cyan">render</span>: <span className="text-cyan">&quot;threejs&quot;</span>{" "}
          {"}"};
        </div>
      </div>
    </section>
  );
}

/* ──────────────── Main Page ──────────────── */
export default function Home() {
  return (
    <main className="relative">
      {/* 3D Canvas — fixed behind content */}
      <NeuralArtifact />
      <Navbar />

      {/* Content layers */}
      <HeroContent />
      <StatsBar />
      <section className="relative z-10 py-20">
        <div className="section-divider" />
      </section>
      <ArchitectureSection />
      <div id="stack">
        <BentoSystems />
      </div>
      <section className="relative z-10 py-20">
        <div className="section-divider" />
      </section>
      <SelectedWork />
      <CommandTerminal />
      <CodeSnippet />

      {/* Footer */}
      <footer className="relative z-10 glass-lg mt-24 p-8 md:p-12 text-center">
        <p className="text-slate text-sm">
          © 2025 Neural Glass & Kinetic Light. Crafted with precision.
        </p>
        <p className="text-slate/50 text-xs mt-1">
          Next.js 15 · Three.js · TypeScript · Tailwind CSS
        </p>
      </footer>
    </main>
  );
}