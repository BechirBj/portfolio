"use client";

import {
  useState,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Check, Copy, Send, Terminal } from "lucide-react";

const EMAIL = "hello@neuralglass.dev";
const SOCIALS = [
  { label: "GitHub", url: "https://github.com/" },
  { label: "LinkedIn", url: "https://www.linkedin.com/" },
];
const PRESETS = ["whoami", "stack --ai", "architecture", "contact"];

const RESPONSES: Record<string, string> = {
  whoami:
    "Full Stack AI Engineer.\nI connect applied AI, product engineering, and reliable systems.",
  "stack --ai":
    "AI: retrieval, evaluation, agent workflows\nProduct: TypeScript, Next.js, React\nSystems: Python, PostgreSQL, Redis, cloud + GPU",
  architecture:
    "Observe → retrieve → reason → verify → respond.\nHuman review stays in the loop wherever the decision needs it.",
  contact: `Email: ${EMAIL}\nStatus: open to thoughtful collaborations.`,
  help: "Try: whoami · stack --ai · architecture · contact",
};

interface Entry {
  command: string;
  response: string;
}

function EngineerPass({
  copyStatus,
  onCopy,
}: {
  copyStatus: string;
  onCopy: (label: string, value: string) => void;
}) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const tiltX = useSpring(rawX, { stiffness: 150, damping: 18, mass: 0.45 });
  const tiltY = useSpring(rawY, { stiffness: 150, damping: 18, mass: 0.45 });
  const foilRawX = useMotionValue(50);
  const foilRawY = useMotionValue(50);
  const foilX = useSpring(foilRawX, { stiffness: 90, damping: 20 });
  const foilY = useSpring(foilRawY, { stiffness: 90, damping: 20 });
  const foil = useMotionTemplate`radial-gradient(circle at ${foilX}% ${foilY}%, rgba(255, 85, 0, 0.28), rgba(244, 243, 239, 0.09) 26%, transparent 62%)`;

  const trackPointer = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    rawX.set((0.5 - y) * 12);
    rawY.set((x - 0.5) * 14);
    foilRawX.set(x * 100);
    foilRawY.set(y * 100);
  };

  const resetTilt = () => {
    rawX.set(0);
    rawY.set(0);
    foilRawX.set(50);
    foilRawY.set(50);
  };

  return (
    <motion.article
      className="engineer-pass"
      style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 1000 }}
      onPointerMove={trackPointer}
      onPointerLeave={resetTilt}
    >
      <div className="engineer-pass-inner">
        <motion.div className="engineer-pass-foil" style={{ background: foil }} aria-hidden="true" />
        <div className="relative z-10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-accent">
                Studio access / 001
              </p>
              <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-muted">
                Independent practice
              </p>
            </div>
            <span className="pass-chip">
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(255,85,0,.8)]" />
              Available
            </span>
          </div>

          <div className="mt-8 border-y border-line py-5">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-muted">
              Identity / role
            </p>
            <h3 className="mt-2 font-display text-2xl font-medium leading-tight tracking-[-0.05em] text-ink">
              Full Stack
              <br />
              AI Engineer
            </h3>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="focus-ring min-w-0 break-all font-mono text-[0.65rem] text-ink transition-colors hover:text-accent"
            >
              {EMAIL}
            </a>
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.06em] text-muted">
              Contact key
            </span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => onCopy("Email", EMAIL)}
              className="pass-action focus-ring"
            >
              {copyStatus === "Email copied" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
              Email
            </button>
            {SOCIALS.map((social) => (
              <button
                key={social.label}
                type="button"
                onClick={() => onCopy(social.label, social.url)}
                className="pass-action focus-ring"
              >
                {copyStatus === `${social.label} copied` ? (
                  <Check aria-hidden="true" />
                ) : (
                  <Copy aria-hidden="true" />
                )}
                {social.label}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="mt-3 min-h-4 break-words font-mono text-[0.65rem] text-muted">
            {copyStatus}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export default function CommandTerminal() {
  const [terminalOpen, setTerminalOpen] = useState(true);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<Entry[]>([
    {
      command: "whoami",
      response: RESPONSES.whoami,
    },
  ]);
  const [copyStatus, setCopyStatus] = useState("");

  const runCommand = (rawCommand: string) => {
    const command = rawCommand.trim().replace(/^\$\s*/, "");
    if (!command) return;

    const response =
      RESPONSES[command.toLowerCase()] ??
      `No live model is connected to this portfolio terminal.\nFor a real conversation, try: ${EMAIL}`;
    setHistory((current) => [...current, { command, response }].slice(-8));
    setInput("");
  };

  const submitCommand = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runCommand(input);
  };

  const copyToClipboard = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(`${label} copied`);
    } catch {
      setCopyStatus(`Copy unavailable — ${label}: ${value}`);
    }
  };

  return (
    <section
      id="contact"
      className="studio-board studio-board-contact scroll-mt-24 mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-24">
        <div>
          <p className="studio-board-index eyebrow text-accent">04 / Contact</p>
          <h2 className="mt-5 max-w-xl font-display text-3xl font-medium leading-[0.98] tracking-[-0.06em] sm:text-5xl lg:text-7xl">
            Have a good problem?
          </h2>
          <p className="mt-6 max-w-md text-sm leading-6 text-muted sm:text-base sm:leading-7">
            I’m open to building ambitious AI products with teams who care about
            thoughtful engineering and useful outcomes.
          </p>

          <p className="mt-9 eyebrow">Engineer identity pass</p>
          <div className="mt-4">
            <EngineerPass copyStatus={copyStatus} onCopy={copyToClipboard} />
          </div>

          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-muted">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-ink"
              >
                {social.label} <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>

        <div id="terminal" className="min-w-0 scroll-mt-24 border border-line bg-surface">
          <div className="flex items-center justify-between border-b border-line px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2.5">
              <Terminal aria-hidden="true" className="h-4 w-4 text-accent" />
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ink">
                Studio / terminal
              </span>
              <span className="hidden font-mono text-[0.65rem] text-muted sm:inline">
                LOCAL DEMO
              </span>
            </div>
            <button
              type="button"
              aria-expanded={terminalOpen}
              onClick={() => setTerminalOpen((open) => !open)}
              className="focus-ring min-h-10 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-muted transition-colors hover:text-ink"
            >
              {terminalOpen ? "Close" : "Open"}
            </button>
          </div>

          <AnimatePresence initial={false}>
            {terminalOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="p-4 sm:p-5">
                  <div
                    aria-live="polite"
                    className="flex max-h-64 min-h-44 min-w-0 flex-col gap-4 overflow-y-auto border border-line bg-background p-4"
                  >
                    {history.map((entry, index) => (
                      <div key={`${entry.command}-${index}`} className="font-mono text-xs leading-6">
                        <p className="break-words text-accent">
                          <span className="text-muted">$ </span>
                          {entry.command}
                        </p>
                        <p className="mt-1 break-words whitespace-pre-wrap text-ink/75">{entry.response}</p>
                      </div>
                    ))}
                    <span className="h-4 w-2 animate-pulse bg-accent" aria-hidden="true" />
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => runCommand(preset)}
                        className="focus-ring min-h-10 border border-line px-2.5 py-1.5 font-mono text-[0.65rem] text-muted transition-colors hover:border-accent/60 hover:text-ink"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>

                  <form onSubmit={submitCommand}                   className="mt-4 flex min-w-0 items-center gap-3 border-t border-line pt-4">
                    <label htmlFor="terminal-command" className="font-mono text-sm text-accent">$</label>
                    <input
                      id="terminal-command"
                      value={input}
                      onChange={(event) => setInput(event.target.value)}
                      autoComplete="off"
                      placeholder="Type a command…"
                      className="min-w-0 flex-1 bg-transparent font-mono text-xs text-ink outline-none placeholder:text-muted"
                    />
                    <button
                      type="submit"
                      aria-label="Run command"
                      className="focus-ring inline-flex h-11 w-11 shrink-0 items-center justify-center bg-ink text-background transition-colors hover:bg-accent hover:text-background"
                    >
                      <Send aria-hidden="true" className="h-4 w-4" />
                    </button>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
