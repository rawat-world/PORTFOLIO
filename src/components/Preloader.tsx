"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SITE_CONFIG } from "@/data/portfolio";

export function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<"counting" | "splitting" | "done">(
    "counting"
  );
  const counterRef = useRef<HTMLSpanElement>(null);
  const seamFillRef = useRef<HTMLDivElement>(null);

  const dismissEarly = useCallback(() => {
    setPhase((prev) => (prev === "done" ? "done" : "splitting"));
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const start = performance.now();
    const duration = 640;
    let rafId = 0;
    let splitTimer: ReturnType<typeof setTimeout> | undefined;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      const pct = Math.round(eased * 100);

      if (counterRef.current) {
        counterRef.current.textContent = `${String(pct).padStart(2, "0")}%`;
      }
      if (seamFillRef.current) {
        seamFillRef.current.style.transform = `scaleY(${eased.toFixed(4)})`;
      }

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setPhase("splitting");
        splitTimer = setTimeout(() => setPhase("done"), 620);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismissEarly();
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
      if (splitTimer) clearTimeout(splitTimer);
    };
  }, [prefersReducedMotion, dismissEarly]);

  useEffect(() => {
    if (phase !== "splitting") return;
    const t = setTimeout(() => setPhase("done"), 620);
    return () => clearTimeout(t);
  }, [phase]);

  if (prefersReducedMotion || phase === "done") return null;

  const isSplitting = phase === "splitting";

  return (
    <AnimatePresence>
      <motion.div
        key="rawat-preloader"
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        {/* Left Split Curtain Panel */}
        <motion.div
          initial={{ x: "0%" }}
          animate={{ x: isSplitting ? "-100%" : "0%" }}
          transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
          className="pointer-events-auto absolute bottom-0 left-0 top-0 w-1/2 border-r border-[#FF2A2A]/20 bg-[#000000]"
        />

        {/* Right Split Curtain Panel */}
        <motion.div
          initial={{ x: "0%" }}
          animate={{ x: isSplitting ? "100%" : "0%" }}
          transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
          className="pointer-events-auto absolute bottom-0 right-0 top-0 w-1/2 border-l border-[#FF2A2A]/20 bg-[#000000]"
        />

        {/* Glowing Red Vertical Center Seam Track */}
        <motion.div
          animate={{
            opacity: isSplitting ? 0 : 1,
            scaleY: isSplitting ? 0.2 : 1,
          }}
          transition={{ duration: 0.35 }}
          className="absolute left-1/2 top-0 z-10 h-full w-[2px] -translate-x-1/2 bg-white/10"
        >
          <div
            ref={seamFillRef}
            style={{ transform: "scaleY(0)" }}
            className="h-full w-full origin-top bg-[#FF2A2A] shadow-[0_0_16px_rgba(255,42,42,0.95)]"
          />
        </motion.div>

        {/* Centered / Symmetric Telemetry & RAWAT Wordmark Stage */}
        <motion.div
          animate={{ opacity: isSplitting ? 0 : 1, y: isSplitting ? -10 : 0 }}
          transition={{ duration: 0.28 }}
          className="relative z-20 flex w-full max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row md:px-12"
        >
          {/* Left Percentage Readout */}
          <div className="flex flex-col items-center md:items-start">
            <span
              ref={counterRef}
              className="font-mono text-6xl font-bold leading-none tracking-[-0.05em] text-[#FF2A2A] drop-shadow-[0_0_24px_rgba(255,42,42,0.3)] tabular-nums sm:text-7xl md:text-8xl"
            >
              00%
            </span>
            <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-white/45 sm:text-xs">
              ALL-ROUND DEVELOPER // LOADING
            </span>
          </div>

          {/* Right Brand Reveal */}
          <div className="flex flex-col items-center md:items-end">
            <div className="overflow-hidden">
              <p className="font-mono text-4xl font-bold uppercase tracking-[0.06em] text-white sm:text-6xl md:text-7xl">
                {"RAWAT".split("").map((char, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.08 + idx * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
                <span className="text-[#FF2A2A]">.</span>
              </p>
            </div>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
              {SITE_CONFIG.tagline}
            </p>
          </div>
        </motion.div>

        {/* Bottom-Right Subtle Skip Control */}
        <button
          type="button"
          onClick={dismissEarly}
          tabIndex={-1}
          className="liquid-glass-pill-btn pointer-events-auto absolute bottom-6 right-6 z-20 rounded-full px-3.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-white/60 transition-all hover:border-[#FF2A2A] hover:text-white"
        >
          SKIP
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
