"use client";

import { useState, useEffect, useRef, type MouseEvent as ReactMouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Terminal, Cpu, Layers, ArrowUpRight } from "lucide-react";

/* ──────────────── Types ──────────────── */
type SectionLink = {
  label: string;
  href: string;
  icon: React.ElementType;
};

/* ──────────────── Constants ──────────────── */
const LINKS: SectionLink[] = [
  { label: "Architecture", href: "#architecture", icon: Layers },
  { label: "Selected Work", href: "#work", icon: Terminal },
  { label: "Stack", href: "#stack", icon: Cpu },
  { label: "Terminal", href: "#terminal", icon: Terminal },
];

/* ──────────────── Magnetic Hook ──────────────── */
function useMagnetic(targetRef: React.RefObject<HTMLButtonElement | null>) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = useSpring(x, { stiffness: 120, damping: 18, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 120, damping: 18, mass: 0.3 });

  const handleMouse = (e: ReactMouseEvent<HTMLButtonElement>) => {
    if (!targetRef.current) return;
    const rect = targetRef.current.getBoundingClientRect();
    const dx = e.clientX - rect.left - rect.width / 2;
    const dy = e.clientY - rect.top - rect.height / 2;
    x.set(dx);
    y.set(dy);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return { spring, springY, handleMouse, reset };
}

/* ──────────────── Navbar Component ──────────────── */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const targetRef = useRef<HTMLButtonElement>(null);
  const { spring, springY, handleMouse, reset } = useMagnetic(targetRef);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = LINKS.map((link) => {
    const Icon = link.icon;
    return (
      <a
        key={link.label}
        href={link.href}
        className="group flex items-center gap-2 px-5 py-2.5 text-xs font-medium tracking-wide text-slate/70
hover:text-cyan transition-colors duration-300"
      >
        <Icon className="w-3.5 h-3.5 text-cyan/60 group-hover:text-cyan transition-colors" />
        {link.label}
      </a>
    );
  });

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 glass-lg px-6 py-2.5 flex items-center gap-1 ${
        scrolled ? "glass" : ""
      }`}
    >
      {/* Status indicator — live dot */}
      <div className="flex items-center gap-2 px-4 py-1.5 border-r border-white/8">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan opacity-40" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan" />
        </span>
        <span className="text-[10px] font-mono text-cyan/80 tracking-wider uppercase">
          ● AVAILABLE FOR AI & FULL STACK ROLES
        </span>
      </div>

      {/* Section links */}
      <div className="flex-1 flex items-center gap-1">{links}</div>

      {/* CTA — magnetic */}
      <motion.button
        ref={targetRef}
        onMouseMove={handleMouse}
        onMouseLeave={reset}
        style={{ x: spring, y: springY }}
        className="relative overflow-hidden px-5 py-2.5 bg-gradient-to-r from-cyan to-cyan-dim text-[10px]
font-mono font-semibold tracking-widest uppercase text-obsidian rounded-lg transition-transform duration-200
hover:shadow-cyan-glow"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        <span className="relative z-10 flex items-center gap-1.5">
          Initiate Contact <ArrowUpRight className="w-3 h-3" />
        </span>
      </motion.button>
    </motion.nav>
  );
}