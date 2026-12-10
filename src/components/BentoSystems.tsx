"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cpu,
  Globe,
  Zap,
  Database,
  Server,
  GitBranch,
  Brain,
  Layers,
  Search,
  Clock,
  Shield,
  ArrowUpRight,
  Activity,
} from "lucide-react";

/* ──────────────── Types ──────────────── */
interface BentoCardProps {
  title: string;
  subtitle: string;
  icon: React.ElementType;
  accent: "cyan" | "amber";
  children?: React.ReactNode;
  className?: string;
}

/* ──────────────── 1. Token-Streaming Visualizer ──────────────── */
function TokenVisualizer({ accent }: { accent: "cyan" | "amber" }) {
  const [tokens, setTokens] = useState<string[]>([]);
  const [streaming, setStreaming] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef<number | null>(null);

  const tokenPool = [
    "import", "export", "async", "await", "const", "let", "function",
    "class", "interface", "type", "enum", "extends", "implements",
    "pipeline", "inference", "embedding", "retrieval", "rag", "llm",
    "quantize", "optimize", "deploy", "monitor", "scale", "vector",
    "index", "search", "context", "chain", "agent", "tool", "memory",
  ];

  const startStream = useCallback(() => {
    setStreaming(true);
    setCurrentIndex(0);
    setTokens([]);

    intervalRef.current = window.setInterval(() => {
      setTokens((prev) => {
        const next = [...prev, tokenPool[Math.floor(Math.random() * tokenPool.length)]];
        return next.slice(-16);
      });
      setCurrentIndex((prev) => prev + 1);
    }, 80);
  }, []);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const color = accent === "cyan" ? "#00F0FF" : "#FFB800";
  const dimColor = accent === "cyan" ? "#00C8D4" : "#D49400";

  return (
    <div className="flex flex-col gap-3">
      {/* Header bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Search className={`w-4 h-4 ${accent === "cyan" ? "text-cyan" : "text-amber"}`} />
          <span className="text-[10px] font-mono text-slate/50 uppercase tracking-wider">
            token stream
          </span>
        </div>
        <button
          onClick={startStream}
          className={`px-3 py-1 rounded text-[10px] font-mono uppercase tracking-wider border transition-colors ${
            streaming
              ? `bg-${accent}/10 border-${accent}/20 text-${accent}`
              : `bg-white/5 border-white/10 text-slate/50 hover:border-${accent}/30 hover:text-${accent}`
          }`}
        >
          {streaming ? "streaming..." : "initiate"}
        </button>
      </div>

      {/* Animated token line */}
      <div className="relative h-8 flex items-center gap-1 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        <AnimatePresence mode="popLayout">
          {tokens.map((token, i) => (
            <motion.span
              key={`${token}-${i}`}
              initial={{ opacity: 0, scale: 0.5, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, x: -4 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="text-[10px] font-mono font-medium"
              style={{ color }}
            >
              {token}
            </motion.span>
          ))}
        </AnimatePresence>
        {!streaming && (
          <span className="text-[10px] font-mono text-slate/30">—</span>
        )}
      </div>

      {/* Vector search ring */}
      <div className="relative w-20 h-20 mx-auto">
        <svg className="w-full h-full" viewBox="0 0 80 80">
          {/* Orbit */}
          <circle
            cx="40"
            cy="40"
            r="32"
            fill="none"
            stroke="rgba(255,255,255,0.04)"
            strokeWidth="0.5"
          />
          {/* Arc progress */}
          <motion.circle
            cx="40"
            cy="40"
            r="32"
            fill="none"
            stroke={color}
            strokeWidth="0.8"
            strokeLinecap="round"
            strokeDasharray="100.53"
            strokeDashoffset={currentIndex * 1.2}
            initial={{ strokeDashoffset: 0 }}
            animate={{ strokeDashoffset: currentIndex * 1.2 }}
            transition={{ duration: 0.08 }}
          />
          {/* Dot */}
          <circle
            cx="40"
            cy="40"
            r="2"
            fill={color}
            opacity={streaming ? 1 : 0.3}
          />
        </svg>
        {/* Center brain icon */}
        <Brain className="w-6 h-6 absolute inset-0 m-auto text-white/8" />
      </div>
    </div>
  );
}

/* ──────────────── 2. Latency Telemetry ──────────────── */
function TelemetryBar({
  label,
  value,
  unit,
  accent,
}: {
  label: string;
  value: number;
  unit: string;
  accent: "cyan" | "amber";
}) {
  const color = accent === "cyan" ? "#00F0FF" : "#FFB800";
  const dimColor = accent === "cyan" ? "#00C8D4" : "#D49400";

  return (
    <div className="flex items-center gap-3">
      <span className="text-[10px] font-mono text-slate/50 uppercase tracking-wider w-20 shrink-0">
        {label}
      </span>
      <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden relative">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${dimColor}, ${color})`,
          }}
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(value, 100)}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </div>
      <span className="text-[10px] font-mono text-slate/60">
        {value}{unit}
      </span>
    </div>
  );
}

/* ──────────────── 3. Node Graph Preview ──────────────── */
function NodeGraph() {
  const nodes = [
    { id: "user", label: "User", color: "#00F0FF", x: 0, y: -1 },
    { id: "orchestrator", label: "Orchestrator", color: "#FFB800", x: 0, y: 0 },
    { id: "llm", label: "LLM", color: "#00F0FF", x: 0, y: 1 },
    { id: "tool", label: "Tool", color: "#FFB800", x: -0.5, y: 2 },
    { id: "memory", label: "Memory", color: "#00F0FF", x: 0.5, y: 2 },
    { id: "output", label: "Output", color: "#FFB800", x: 0, y: 3 },
  ];

  return (
    <div className="relative w-40 h-32 mx-auto">
      {/* Connections */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
        {nodes.map((n, i) =>
          i < nodes.length - 1 ? (
            <motion.line
              key={`c-${i}`}
              x1={n.x * 50}
              y1={n.y * 50}
              x2={nodes[i + 1].x * 50}
              y2={nodes[i + 1].y * 50}
              stroke="rgba(0, 240, 255, 0.08)"
              strokeWidth="0.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: i * 0.2 }}
            />
          ) : null
        )}
      </svg>

      {/* Nodes */}
      {nodes.map((n, i) => (
        <motion.div
          key={n.id}
          className="absolute flex flex-col items-center"
          style={{ left: `${n.x * 50 + 25}px`, top: `${n.y * 50 + 25}px` }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: i * 0.1, duration: 0.3 }}
        >
          <div
            className="w-3 h-3 rounded-full mb-1"
            style={{ backgroundColor: n.color }}
          />
          <span className="text-[8px] font-mono text-slate/60 text-center leading-tight">
            {n.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

/* ──────────────── 4. Specs Badge ──────────────── */
function SpecsBadge({ accent }: { accent: "cyan" | "amber" }) {
  const specs = [
    { label: "GPU", value: "RTX 4090", sub: "inference" },
    { label: "Quant", value: "GPTQ / AWQ", sub: "4-bit" },
    { label: "Latency", value: "12ms", sub: "p95" },
    { label: "Throughput", value: "82 tok/s", sub: "batch" },
  ];

  return (
    <div className="space-y-2.5">
      {specs.map((s, i) => (
        <div key={i} className="flex items-center justify-between">
          <span className="text-[10px] font-mono text-slate/40 uppercase tracking-wider">
            {s.label}
          </span>
          <span className="text-[10px] font-mono text-slate/30">{s.sub}</span>
          <span
            className={`text-[10px] font-semibold ${
              accent === "cyan" ? "text-cyan" : "text-amber"
            }`}
          >
            {s.value}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ──────────────── BentoCard ──────────────── */
function BentoCard({
  title,
  subtitle,
  icon: Icon,
  accent,
  children,
  className,
}: BentoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className={`glass-lg p-6 md:p-8 ${className || ""}`}
    >
      {/* Card header */}
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
          style={{
            background: accent === "cyan" ? "rgba(0, 240, 255, 0.08)" : "rgba(255, 184, 0, 0.08)",
            border: `1px solid ${accent === "cyan" ? "rgba(0, 240, 255, 0.15)" : "rgba(255, 184, 0, 0.15)"}`,
          }}
        >
          <Icon
            className={`w-5 h-5 ${
              accent === "cyan" ? "text-cyan" : "text-amber"
            }`}
          />
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold text-titanium">
            {title}
          </h3>
          <p className="text-[10px] font-mono text-slate/40 uppercase tracking-wider">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Card content */}
      {children}
    </motion.div>
  );
}

/* ──────────────── BentoSystems ──────────────── */
export default function BentoSystems() {
  return (
    <section className="relative z-10 px-6 md:px-12 py-24">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
            Systems
          </h2>
          <div className="w-16 h-[1px] bg-gradient-to-r from-cyan to-amber" />
        </motion.div>

        {/* Bento Grid — asymmetric layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {/* Card 1 — Large: AI & RAG Pipelines */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-2 glass-lg p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-lg bg-cyan/8 flex items-center justify-center">
                <Brain className="w-5 h-5 text-cyan" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-titanium">
                  Production AI & RAG Pipelines
                </h3>
                <p className="text-[10px] font-mono text-slate/40 uppercase tracking-wider">
                  AI Engineering
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {/* Left: Token stream + vector ring */}
              <div className="space-y-4">
                <TokenVisualizer accent="cyan" />
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4 text-cyan/60" />
                  <span className="text-[10px] font-mono text-slate/40 uppercase tracking-wider">
                    vector store
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-cyan/60" />
                  <span className="text-[10px] font-mono text-slate/40 uppercase tracking-wider">
                    retrieval
                  </span>
                </div>
              </div>

              {/* Right: Tech stack badges */}
              <div className="space-y-3">
                {[
                  { icon: Cpu, label: "LangChain / LlamaIndex", accent: "cyan" },
                  { icon: Globe, label: "OpenAI / Anthropic", accent: "cyan" },
                  { icon: Database, label: "Qdrant / pgvector", accent: "cyan" },
                  { icon: GitBranch, label: "RAG / Agentic", accent: "cyan" },
                ].map((tech, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 px-3 py-2 rounded bg-cyan/3 border border-cyan/10"
                  >
                    <tech.icon className="w-3.5 h-3.5 text-cyan/70" />
                    <span className="text-[10px] font-mono text-cyan/80">
                      {tech.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Card 2 — Full Stack Telemetry */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="glass-lg p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-lg bg-amber/8 flex items-center justify-center">
                <Server className="w-5 h-5 text-amber" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-titanium">
                  Distributed Full Stack Systems
                </h3>
                <p className="text-[10px] font-mono text-slate/40 uppercase tracking-wider">
                  Full Stack Architecture
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Tech stack */}
              <div className="flex flex-wrap gap-2">
                {[
                  { icon: Server, label: "Next.js 15", accent: "cyan" },
                  { icon: Globe, label: "Node.js", accent: "amber" },
                  { icon: Database, label: "PostgreSQL", accent: "cyan" },
                  { icon: Layers, label: "Redis", accent: "amber" },
                  { icon: Cpu, label: "Docker", accent: "cyan" },
                  { icon: Zap, label: "Python / FastAPI", accent: "amber" },
                ].map((tech, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded text-[10px] font-mono border ${
                      tech.accent === "cyan"
                        ? "bg-cyan/3 text-cyan/80 border-cyan/10"
                        : "bg-amber/3 text-amber/80 border-amber/10"
                    }`}
                  >
                    <tech.icon className="w-3 h-3" />
                    {tech.label}
                  </div>
                ))}
              </div>

              {/* Telemetry bars */}
              <div className="space-y-2.5 pt-2">
                <TelemetryBar label="API latency" value={12} unit="ms" accent="cyan" />
                <TelemetryBar label="Uptime" value={99.99} unit="%" accent="amber" />
                <TelemetryBar label="Req/s" value={1850} unit="" accent="cyan" />
                <TelemetryBar label="Error rate" value={0.02} unit="%" accent="amber" />
              </div>
            </div>
          </motion.div>

          {/* Card 3 — Agentic Workflows */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-lg p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-lg bg-cyan/8 flex items-center justify-center">
                <GitBranch className="w-5 h-5 text-cyan" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-titanium">
                  Agentic Workflows & Local LLMs
                </h3>
                <p className="text-[10px] font-mono text-slate/40 uppercase tracking-wider">
                  AI Engineering
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Node graph */}
              <div className="flex justify-center">
                <NodeGraph />
              </div>

              {/* Multi-agent labels */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Orchestrator", desc: "Route & delegate", accent: "cyan" },
                  { label: "Planner", desc: "Decompose tasks", accent: "amber" },
                  { label: "Executor", desc: "Run tools", accent: "cyan" },
                  { label: "Critic", desc: "Validate outputs", accent: "amber" },
                ].map((a, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded bg-${a.accent === "cyan" ? "cyan" : "amber"}/3 border
border-${a.accent}/10`}
                  >
                    <div
                      className={`text-[10px] font-semibold ${
                        a.accent === "cyan" ? "text-cyan" : "text-amber"
                      }`}
                    >
                      {a.label}
                    </div>
                    <div className="text-[9px] text-slate/40 mt-0.5">
                      {a.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Card 4 — Hardware & Edge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="glass-lg p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-lg bg-amber/8 flex items-center justify-center">
                <Shield className="w-5 h-5 text-amber" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-titanium">
                  Hardware & Edge Optimization
                </h3>
                <p className="text-[10px] font-mono text-slate/40 uppercase tracking-wider">
                  Full Stack Architecture
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Specs */}
              <SpecsBadge accent="amber" />

              {/* Optimization badges */}
              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  { icon: Cpu, label: "vLLM / TensorRT", accent: "cyan" },
                  { icon: Zap, label: "GGUF / GPTQ", accent: "amber" },
                  { icon: Globe, label: "ONNX Runtime", accent: "cyan" },
                  { icon: Server, label: "Edge TPU", accent: "amber" },
                ].map((tech, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded text-[10px] font-mono border ${
                      tech.accent === "cyan"
                        ? "bg-cyan/3 text-cyan/80 border-cyan/10"
                        : "bg-amber/3 text-amber/80 border-amber/10"
                    }`}
                  >
                    <tech.icon className="w-3 h-3" />
                    {tech.label}
                  </div>
                ))}
              </div>

              {/* Performance highlight */}
              <div className="flex items-center gap-3 mt-2 p-3 rounded bg-amber/4 border border-amber/10">
                <Clock className="w-4 h-4 text-amber" />
                <div>
                  <div className="text-[10px] font-mono text-amber/70 uppercase tracking-wider">
                    inference target
                  </div>
                  <div className="text-sm font-semibold text-amber">
                    &lt;50ms end-to-end
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}