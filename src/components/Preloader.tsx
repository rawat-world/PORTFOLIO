"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BrandSymbol } from "./BrandMark";
import { ArchitecturalGridOverlay } from "./InteractivePrimitives";
import { SITE_CONFIG } from "@/data/portfolio";

export function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const [dismissed, setDismissed] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const start = performance.now();
    const duration = 720;
    let rafId = 0;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        timeoutId = setTimeout(() => setDismissed(true), 140);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [prefersReducedMotion]);

  const showOverlay = !prefersReducedMotion && !dismissed;

  return (
    <AnimatePresence>
      {showOverlay && (
        <motion.div
          key="rawat-preloader"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#0A0909] px-6 py-10 text-white"
          aria-hidden="true"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div
              className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[420px] sm:w-[420px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(217,67,24,0.24) 0%, transparent 70%)",
              }}
            />
          </div>
          <ArchitecturalGridOverlay className="opacity-35" />

          <div className="relative z-10 flex w-full max-w-7xl items-center justify-between font-mono text-[11px] uppercase tracking-[0.26em] text-[#B2A8A1]">
            <span>RAWAT®</span>
            <span>©2026</span>
          </div>

          <div className="relative z-10 flex flex-col items-center gap-6">
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex items-center justify-center border border-white/15 bg-[#121010] p-6 shadow-[0_0_60px_rgba(217,67,24,0.18)]"
            >
              <BrandSymbol className="h-16 w-16" animated />
            </motion.div>

            <div className="text-center">
              <div className="overflow-hidden">
                <p className="font-display text-5xl font-bold uppercase tracking-[0.04em] sm:text-6xl">
                  {"RAWAT".split("").map((char, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ y: "110%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.55,
                        delay: 0.14 + idx * 0.055,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`inline-block ${
                        idx === 1 ? "text-[#FF6B3D]" : "text-white"
                      }`}
                    >
                      {char}
                    </motion.span>
                  ))}
                </p>
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ duration: 0.45, delay: 0.4 }}
                className="mt-2 font-mono text-[10px] uppercase tracking-[0.28em] text-[#B2A8A1]"
              >
                {SITE_CONFIG.tagline}
              </motion.p>
            </div>
          </div>

          <div className="relative z-10 w-full max-w-md space-y-2.5">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.24em] text-[#B2A8A1]">
              <span>LOADING PORTFOLIO</span>
              <span className="tabular-nums text-white">
                {String(progress).padStart(2, "0")}%
              </span>
            </div>
            <div className="h-[2px] w-full overflow-hidden bg-white/15">
              <motion.div
                className="h-full bg-gradient-to-r from-[#D94318] via-[#FF6B3D] to-white"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
