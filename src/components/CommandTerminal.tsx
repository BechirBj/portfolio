"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Copy, Check, Send, Cpu, Globe, Zap, Code } from "lucide-react";

/* ──────────────── Types ──────────────── */
type Command = {
  id: string;
  label: string;
  input: string;
  output: string;
  icon: React.ElementType;
  color: "cyan" | "amber";
};

interface TerminalLine {
  type: "prompt" | "input" | "output" | "cursor";
  text: string;
  color: string;
}

/* ──────────────── Constants ──────────────── */
const PRESET_COMMANDS: Command[] = [
  {
    id: "whoami",
    label: "whoami",
    input: "whoami",
    output:
      "┌─────────────────────────────────────────────────┐\n" +
      "│  Full Stack AI Engineer                          │\n" +
      "│  🧠 Neural Architect · 🔧 Systems Builder        │\n" +
      "│  📡 Available for AI & Full Stack Roles          │\n" +
      "└─────────────────────────────────────────────────┘",
    icon: Cpu,
    color: "cyan",
  },
  {
    id: "stack",
    label: "stack --ai",
    input: "stack --ai",
    output:
      "┌─────────────────────────────────────────────────┐\n" +
      "│  AI Stack: OpenAI, LangGraph, Whisper, CLIP     │\n" +
      "│  Data: VectorDB, Redis, PostgreSQL, DuckDB       │\n" +
      "│  Infra: Docker, K8s, Vercel, Next.js            │\n" +
      "│  Visual: Three.js, R3F, Framer Motion           │\n" +
      "└─────────────────────────────────────────────────┘",
    icon: Zap,
    color: "cyan",
  },
  {
    id: "architecture",
    label: "architecture",
    input: "architecture",
    output:
      "┌─────────────────────────────────────────────────┐\n" +
      "│  Neural Core · Edge Mesh · Kinetic UI           │\n" +
      "│  LLM Pipeline · P2P Grid · 60fps Physics        │\n" +
      "│  Sub-200ms Latency · 94% Accuracy               │\n" +
      "│  120K req/s · <50ms p95                        │\n" +
      "└─────────────────────────────────────────────────┘",
    icon: Globe,
    color: "amber",
  },
  {
    id: "contact",
    label: "contact",
    input: "contact",
    output:
      "┌─────────────────────────────────────────────────┐\n" +
      "│  ✉  hello@neuralglass.dev                       │\n" +
      "│  🔗 github.com/neuralglass                      │\n" +
      "│  🌐 neuralglass.dev                             │\n" +
      "│  📍 San Francisco · Remote                      │\n" +
      "└─────────────────────────────────────────────────┘",
    icon: Code,
    color: "amber",
  },
];

/* ──────────────── Helpers ──────────────── */
function copyToClipboard(text: string) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).catch(() => {});
  }
}

/* ──────────────── Terminal Line ──────────────── */
function TerminalLineContent({ text, type, color }: { text: string; type: TerminalLine["type"]; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className={`font-mono text-[13px] leading-relaxed whitespace-pre-wrap break-words ${
        type === "cursor" ? "inline-block w-2 h-4 bg-cyan animate-pulse" : ""
      }`}
      style={type === "cursor" ? { color } : undefined}
    >
      {type !== "cursor" && <span style={{ color }}>{text}</span>}
    </motion.div>
  );
}

/* ──────────────── Command Panel ──────────────── */
function CommandPanel({
  command,
  onRun,
  onCopy,
  isRunning,
}: {
  command: Command;
  onRun: () => void;
  onCopy: () => void;
  isRunning: boolean;
}) {
  const Icon = command.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`relative overflow-hidden rounded-xl border border-white/5 bg-white/[0.02] p-5 ${
        isRunning ? "animate-pulse" : ""
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className={`w-2 h-2 rounded-full bg-${command.color}`}></div>
          <span className="font-mono text-[11px] font-semibold tracking-wide text-slate/60">
            {command.label}
          </span>
        </div>
        <button
          onClick={onCopy}
          className="p-1.5 rounded-md border border-white/10 bg-white/[0.02] text-slate/50 hover:text-cyan hover:border-cyan/30 transition-colors"
          title="Copy to clipboard"
        >
          <Copy className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Input */}
      <div className="mb-3">
        <span className="text-cyan/60 font-mono text-[11px]">$ </span>
        <span className="font-mono text-[13px] text-cyan/80">{command.input}</span>
      </div>

      {/* Output */}
      <AnimatePresence mode="wait">
        {isRunning ? (
          <motion.div
            key="running"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="font-mono text-[13px] text-slate/40">
              _ processing...
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="output"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="font-mono text-[13px] text-slate/70 leading-relaxed whitespace-pre-wrap">
              {command.output}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Send button */}
      <button
        onClick={onRun}
        disabled={isRunning}
        className="mt-3 w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg
          border border-white/10 bg-white/[0.02] text-[11px] font-mono font-medium
          text-slate/50 hover:text-cyan hover:border-cyan/30 transition-all disabled:opacity-40"
      >
        <Send className="w-3 h-3" />
        {isRunning ? "Running..." : "Execute →"}
      </button>
    </motion.div>
  );
}

/* ──────────────── Command Terminal Section ──────────────── */
export default function CommandTerminal() {
  const [history, setHistory] = useState<TerminalLine[]>([]);
  const [input, setInput] = useState("");
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handlePresetRun = useCallback(
    (command: Command) => {
      if (running) return;
      setRunning(true);
      setCopied(false);

      setHistory((prev) => [
        ...prev,
        { type: "prompt", text: `$ ${command.input}`, color: "#00F0FF" },
      ]);

      // Simulate processing delay
      setTimeout(() => {
        setHistory((prev) => [
          ...prev,
          { type: "output", text: command.output, color: "#8A8F98" },
        ]);
        setRunning(false);
      }, 800);
    },
    [running]
  );

  const handleCopy = useCallback(() => {
    const text = history
      .filter((h) => h.type !== "cursor")
      .map((h) => h.text)
      .join("\n");
    copyToClipboard(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }, [history]);

  const handleCustomSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!input.trim() || running) return;
      setRunning(true);
      setCopied(false);

      setHistory((prev) => [
        ...prev,
        { type: "prompt", text: `$ ${input.trim()}`, color: "#00F0FF" },
      ]);

      setTimeout(() => {
        const response = `┌──────────────────────────────────────────────┐\n│  [AI Response Engine]                         │\n│  Processing: "${input.trim()}"                │\n│  Status: ANALYZING...                         │\n│  Latency: 2.4ms · Tokens: 128                 │\n└──────────────────────────────────────────────┘`;
        setHistory((prev) => [
          ...prev,
          { type: "output", text: response, color: "#8A8F98" },
        ]);
        setInput("");
        setRunning(false);
      }, 1000);
    },
    [input, running]
  );

  return (
    <section id="terminal" className="relative z-10 px-6 md:px-12 py-24">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
            Command Terminal
          </h2>
          <div className="w-16 h-[1px] bg-gradient-to-r from-cyan to-amber" />
        </motion.div>

        {/* Terminal window */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-lg p-6 md:p-8"
        >
          {/* Window controls */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-3 font-mono text-[11px] text-slate/50 tracking-wide uppercase">
                neural-shell
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan" />
              <span className="text-[10px] text-slate/50 font-mono tracking-widest uppercase">
                live
              </span>
            </div>
          </div>

          {/* Terminal body */}
          <div className="min-h-[260px] flex flex-col">
            {/* History */}
            <div className="flex-1 overflow-y-auto max-h-[260px] pr-2 space-y-2">
              {history.map((line, i) => (
                <TerminalLineContent key={i} text={line.text} type={line.type} color={line.color} />
              ))}
              {running && (
                <div className="flex items-center gap-2 font-mono text-[13px] text-cyan/40">
                  <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
                  {input || "processing..."}
                </div>
              )}
            </div>

            {/* Input bar */}
            <form onSubmit={handleCustomSubmit} className="mt-4 flex items-center gap-3">
              <span className="text-cyan/60 font-mono text-[13px]">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={running}
                placeholder="Type a command or press a preset..."
                className="flex-1 bg-transparent text-[13px] font-mono text-titanium placeholder:text-slate/30
                  border-none outline-none focus:ring-0"
              />
              <button
                type="submit"
                disabled={!input.trim() || running}
                className="px-3 py-1.5 rounded-md bg-cyan/10 text-cyan hover:bg-cyan/20
                  transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </motion.div>

        {/* Preset commands */}
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          {PRESET_COMMANDS.map((cmd) => (
            <CommandPanel
              key={cmd.id}
              command={cmd}
              onRun={() => handlePresetRun(cmd)}
              onCopy={handleCopy}
              isRunning={running}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
