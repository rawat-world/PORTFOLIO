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
    const duration = 900;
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
        timeoutId = setTimeout(() => setDismissed(true), 160);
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
            transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-gradient-to-br from-[#D94318] via-[#B4300E] to-[#260803] px-6 py-10 text-white"
          aria-hidden="true"
        >
          <ArchitecturalGridOverlay />

          <div className="relative z-10 flex w-full max-w-7xl items-center justify-between font-mono text-[11px] uppercase tracking-[0.26em] text-[#F5E8DF]/80">
            <span>RAWAT®</span>
            <span>©2026</span>
          </div>

          <div className="relative z-10 flex flex-col items-center gap-5">
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex items-center justify-center border border-white/25 bg-[#260803]/45 p-6 backdrop-blur-md"
            >
              <BrandSymbol className="h-16 w-16" animated />
            </motion.div>

            <div className="text-center">
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18 }}
                className="font-display text-5xl font-bold uppercase tracking-[-0.02em] text-white sm:text-6xl"
              >
                RAWAT
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.88 }}
                transition={{ duration: 0.45, delay: 0.3 }}
                className="mt-2 font-mono text-[10px] uppercase tracking-[0.28em] text-[#F5E8DF]"
              >
                {SITE_CONFIG.tagline}
              </motion.p>
            </div>
          </div>

          <div className="relative z-10 w-full max-w-md space-y-2.5">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.24em] text-[#F5E8DF]">
              <span>LOADING PORTFOLIO</span>
              <span className="tabular-nums text-white">
                {String(progress).padStart(2, "0")}%
              </span>
            </div>
            <div className="h-[2px] w-full overflow-hidden bg-white/20">
              <motion.div
                className="h-full bg-white"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
