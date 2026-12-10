"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface NavbarProps {
  liteView: boolean;
  onToggleLiteView: () => void;
}

const LINKS = [
  { index: "01", label: "Projects", href: "#work" },
  { index: "02", label: "Capabilities", href: "#capabilities" },
  { index: "03", label: "About", href: "#about" },
  { index: "04", label: "Contact", href: "#contact" },
];

export default function Navbar({ liteView, onToggleLiteView }: NavbarProps) {
  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.2, 0.75, 0.25, 1] }}
      className="sticky top-0 z-50 border-b border-line bg-background/90 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-4 sm:px-8 lg:px-12">
        <a href="#top" className="focus-ring min-w-fit">
          <span className="block font-display text-[0.7rem] font-semibold tracking-[0.16em] text-ink">
            FULL STACK AI ENGINEER
          </span>
          <span className="mt-1 block font-mono text-[0.58rem] tracking-[0.1em] text-muted">
            INDEPENDENT ENGINEERING STUDIO
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-5">
          <div className="hidden items-center gap-2 text-[0.58rem] uppercase tracking-[0.12em] text-muted md:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/35" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span>Available · Local</span>
          </div>
          <button
            type="button"
            aria-pressed={liteView}
            onClick={onToggleLiteView}
            className="focus-ring inline-flex items-center gap-2 border border-line px-3 py-2 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            Lite view
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full transition-colors ${
                liteView ? "bg-accent" : "bg-muted"
              }`}
            />
          </button>
        </div>

        <nav
          aria-label="Main navigation"
          className="order-3 flex w-full items-center gap-5 overflow-x-auto border-t border-line pt-3 sm:order-none sm:w-auto sm:gap-6 sm:border-0 sm:pt-0"
        >
          {LINKS.map(({ index, label, href }) => (
            <a
              key={href}
              href={href}
              className="focus-ring group flex shrink-0 items-center gap-1.5 font-mono text-[0.59rem] uppercase tracking-[0.08em] text-muted transition-colors hover:text-ink"
            >
              <span className="text-accent/80">{index}.</span>
              <span>{label}</span>
              {href === "#contact" && (
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100"
                />
              )}
            </a>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}
