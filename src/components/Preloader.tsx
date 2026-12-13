"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SITE_CONFIG } from "@/data/portfolio";

export function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<"counting" | "splitting" | "done">(
    "counting"
  );
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const start = performance.now();
    const duration = 740;
    let rafId = 0;
    let splitTimer: ReturnType<typeof setTimeout> | undefined;
    let doneTimer: ReturnType<typeof setTimeout> | undefined;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setPhase("splitting");
        splitTimer = setTimeout(() => setPhase("done"), 620);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (splitTimer) clearTimeout(splitTimer);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || phase === "done") return null;

  const isSplitting = phase === "splitting";

  return (
    <AnimatePresence>
      <div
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

        {/* Glowing Red Vertical Center Seam */}
        <motion.div
          animate={{
            opacity: isSplitting ? 0 : 1,
            scaleY: isSplitting ? 0.2 : 1,
          }}
          transition={{ duration: 0.35 }}
          className="absolute left-1/2 top-0 z-10 h-full w-[2px] -translate-x-1/2 bg-[#FF2A2A] shadow-[0_0_16px_rgba(255,42,42,0.9)]"
        />

        {/* Centered / Symmetric Telemetry & RAWAT Wordmark Stage */}
        <motion.div
          animate={{ opacity: isSplitting ? 0 : 1, y: isSplitting ? -10 : 0 }}
          transition={{ duration: 0.28 }}
          className="relative z-20 flex w-full max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row md:px-12"
        >
          {/* Left Percentage Readout */}
          <div className="flex flex-col items-center md:items-start">
            <span className="font-mono text-6xl font-bold leading-none tracking-[-0.05em] text-[#FF2A2A] drop-shadow-[0_0_24px_rgba(255,42,42,0.3)] tabular-nums sm:text-7xl md:text-8xl">
              {String(progress).padStart(2, "0")}%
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
      </div>
    </AnimatePresence>
  );
}
