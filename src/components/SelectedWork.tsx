"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Code2, Globe } from "lucide-react";

/* ──────────────── Types ──────────────── */
interface WorkCardProps {
  index: number;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  links: { label: string; href: string; icon: React.ElementType }[];
}

/* ──────────────── Spotlight Border Hook ──────────────── */
function useSpotlightBorder() {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const onMouseEnter = () => setHovered(true);
  const onMouseLeave = () => setHovered(false);

  return { ref, hovered, onMouseEnter, onMouseLeave };
}

/* ──────────────── Tech Stack Pill ──────────────── */
function TechPill({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 text-[10px] font-mono rounded-md border border-white/10
      bg-white/[0.02] text-cyan/70 tracking-wide">
      <span className="w-1 h-1 rounded-full bg-cyan mr-1" />
      {name}
    </span>
  );
}

/* ──────────────── Link Button ──────────────── */
function LinkButton({ label, href, icon: Icon }: { label: string; href: string; icon: React.ElementType }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-mono font-medium rounded-md
      border border-white/10 bg-white/[0.02] text-slate/60 hover:text-cyan hover:border-cyan/30
      transition-all duration-300"
    >
      <Icon className="w-3 h-3 text-cyan/50 group-hover:text-cyan transition-colors" />
      {label}
    </a>
  );
}

/* ──────────────── Work Card ──────────────── */
function WorkCard({ index, title, category, description, techStack, links }: WorkCardProps) {
  const { ref, hovered, onMouseEnter, onMouseLeave } = useSpotlightBorder();
  const color = index % 2 === 0 ? "cyan" : "amber";
  const accentClasses = color === "cyan"
    ? {
        badge: "border-cyan/20 bg-cyan/5 text-cyan",
        category: "border-cyan/20 bg-cyan/5 text-cyan/70",
        glow: "shadow-cyan-glow",
      }
    : {
        badge: "border-amber/20 bg-amber/5 text-amber",
        category: "border-amber/20 bg-amber/5 text-amber/70",
        glow: "shadow-amber-glow",
      };

  return (
    <motion.div
      ref={ref}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-7 md:p-9
        transition-all duration-500 ${hovered ? accentClasses.glow : ""}`}
    >
      {/* Spotlight border glow */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 rounded-2xl border pointer-events-none transition-opacity duration-500 ${
          color === "cyan" ? "border-cyan/25" : "border-amber/25"
        } ${hovered ? `opacity-100 ${accentClasses.glow}` : "opacity-0"}`}
      />

      {/* Index badge */}
      <div className="relative z-10 mb-5">
        <span className={`inline-flex items-center justify-center w-10 h-10 rounded-full border
          ${accentClasses.badge} font-mono text-sm font-bold`}>
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Category tag */}
      <span className={`relative z-10 inline-block px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-widest
        border ${accentClasses.category} rounded-md mb-4`}>
        {category}
      </span>

      {/* Title */}
      <h3 className="relative z-10 font-display text-xl md:text-2xl font-semibold mb-3 tracking-tight">
        {title}
      </h3>

      {/* Description */}
      <p className="relative z-10 text-slate/70 leading-relaxed mb-6 text-sm md:text-base">
        {description}
      </p>

      {/* Tech stack pills */}
      <div className="relative z-10 flex flex-wrap gap-2 mb-6">
        {techStack.map((tech, i) => (
          <TechPill key={i} name={tech} />
        ))}
      </div>

      {/* Action buttons */}
      <div className="relative z-10 flex items-center gap-3 flex-wrap">
        {links.map((link, i) => (
          <LinkButton key={i} label={link.label} href={link.href} icon={link.icon} />
        ))}
      </div>
    </motion.div>
  );
}

/* ──────────────── Selected Work Section ──────────────── */
export default function SelectedWork() {
  const projects = [
    {
      index: 0,
      title: "Autonomous Multi-Agent Code Reviewer",
      category: "AI / LLM Systems",
      description:
        "A multi-agent orchestration system where specialized AI agents collaborate to review, refactor, and approve code changes. Features real-time critique generation, automated test synthesis, and consensus-based approval workflows across 12+ agent specializations.",
      techStack: ["Next.js", "LangGraph", "OpenAI GPT-4o", "Redis", "PostgreSQL", "Docker"],
      links: [
        { label: "Live Architecture", href: "#", icon: Globe },
        { label: "Source Code", href: "#", icon: Code2 },
      ],
    },
    {
      index: 1,
      title: "Real-Time Multimodal RAG Knowledge Engine",
      category: "Knowledge Systems",
      description:
        "A production-grade retrieval-augmented generation pipeline that ingests documents, codebases, and data in 12 languages. Processes queries through vision, audio, and text encoders with sub-200ms latency and 94% answer accuracy on benchmark evals.",
      techStack: ["Rust", "Python", "VectorDB", "Whisper", "CLIP", "FastAPI", "Kubernetes"],
      links: [
        { label: "Live Architecture", href: "#", icon: Globe },
        { label: "Source Code", href: "#", icon: Code2 },
      ],
    },
    {
      index: 2,
      title: "High-Throughput AI SaaS Platform",
      category: "Full Stack Systems",
      description:
        "A scalable SaaS platform serving 50K+ concurrent users with AI-powered features. Handles 120K requests/sec with <50ms p95 latency, featuring auto-scaling infrastructure, real-time WebSocket dashboards, and a self-service admin console.",
      techStack: ["TypeScript", "Node.js", "PostgreSQL", "Redis Cluster", "Vercel", "Tailwind", "WebSockets"],
      links: [
        { label: "Live Architecture", href: "#", icon: Globe },
        { label: "Source Code", href: "#", icon: Code2 },
      ],
    },
  ];

  return (
    <section id="work" className="relative z-10 px-6 md:px-12 py-24">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
            Selected Work
          </h2>
          <div className="w-16 h-[1px] bg-gradient-to-r from-cyan to-amber" />
        </motion.div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <WorkCard key={project.index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
