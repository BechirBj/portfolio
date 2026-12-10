"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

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
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.2, 0.75, 0.25, 1] }}
      className="sticky top-0 z-50 border-b border-line bg-background/90 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-5 gap-y-3 px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
        <a href="#top" className="focus-ring min-w-0">
          <span className="block font-display text-[0.65rem] font-semibold tracking-[0.08em] text-ink sm:text-[0.7rem] sm:tracking-[0.16em]">
            FULL STACK AI ENGINEER
          </span>
          <span className="mt-1 hidden font-mono text-[0.65rem] tracking-[0.08em] text-muted sm:block">
            INDEPENDENT ENGINEERING STUDIO
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-5">
          <div className="hidden items-center gap-2 text-[0.65rem] uppercase tracking-[0.1em] text-muted md:flex">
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
            className="focus-ring inline-flex min-h-11 items-center gap-2 border border-line px-3 py-2 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            Lite view
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full transition-colors ${
                liteView ? "bg-accent" : "bg-muted"
              }`}
            />
          </button>
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="focus-ring inline-flex h-10 w-10 items-center justify-center border border-line text-ink transition-colors hover:border-line-strong hover:text-accent md:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="h-4 w-4" />
            ) : (
              <Menu aria-hidden="true" className="h-4 w-4" />
            )}
          </button>
        </div>

        <nav
          id="primary-navigation"
          aria-label="Main navigation"
          className={`order-3 w-full flex-col border-t border-line pt-2 md:order-none md:flex md:w-auto md:flex-row md:items-center md:gap-6 md:border-0 md:pt-0 ${
            menuOpen ? "flex" : "hidden"
          }`}
        >
          {LINKS.map(({ index, label, href }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="focus-ring group flex min-h-11 w-full items-center gap-1.5 border-b border-line py-2 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-muted transition-colors hover:text-ink last:border-0 md:min-h-0 md:w-auto md:border-0 md:py-0"
            >
              <span className="text-accent">{index}.</span>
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
