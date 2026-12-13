"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ProjectItem } from "@/data/portfolio";

interface ProjectPreviewArtProps {
  variant: ProjectItem["previewVariant"];
  accentHex?: string;
}

export function ProjectPreviewArt({ variant }: ProjectPreviewArtProps) {
  const prefersReducedMotion = useReducedMotion();

  if (variant === "ai-assistant") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#260803] via-[#3A0E06] to-[#D94318]/40 p-5">
        <div className="absolute h-48 w-48 rounded-full bg-[#F05225]/35 blur-[64px]" />
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-full max-w-xs space-y-2.5 rounded-lg border border-white/20 bg-[#1B0502]/95 p-4 shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-white/15 pb-2">
            <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#FF6235]">
              <motion.span
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }
                }
                transition={{ duration: 1.6, repeat: Infinity }}
                className="h-2 w-2 rounded-full bg-[#FF6235]"
              />
              LIZA AI CORE
            </span>
            <span className="font-mono text-[9px] text-[#F5E8DF]/60">
              CONCEPT UI
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="ml-auto w-4/5 rounded border border-[#FF6235]/40 bg-[#D94318]/25 px-3 py-1.5 font-mono text-[10px] text-white">
              Optimize workflow &amp; draft interface logic
            </div>
            <div className="w-5/6 rounded border border-white/12 bg-white/[0.05] px-3 py-1.5 font-mono text-[10px] text-[#F5E8DF]">
              Synthesizing personalized response graph...
            </div>
          </div>
          <div className="flex items-end gap-1 pt-1">
            {[0.45, 0.9, 0.65, 1, 0.55, 0.85, 0.4, 0.75, 0.95, 0.6].map(
              (val, idx) => (
                <motion.span
                  key={idx}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { scaleY: [val, Math.max(0.22, 1 - val), val] }
                  }
                  transition={{
                    duration: 1.4,
                    delay: idx * 0.08,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{ height: 20, originY: 1 }}
                  className="flex-1 rounded-full bg-gradient-to-t from-[#D94318] to-white"
                />
              )
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  if (variant === "esports-arena") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#1B0502] via-[#2C0A04] to-[#F05225]/35 p-5">
        <div className="absolute h-48 w-48 rounded-full bg-[#FF6235]/30 blur-[64px]" />
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, -3, 0] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-full max-w-xs space-y-3 rounded-lg border border-white/20 bg-[#260803]/95 p-4 shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF6235]">
              <motion.span
                animate={
                  prefersReducedMotion ? undefined : { opacity: [1, 0.3, 1] }
                }
                transition={{ duration: 1.5, repeat: Infinity }}
                className="h-1.5 w-1.5 rounded-full bg-[#FF6235]"
              />
              BROKEN STAR // ARENA
            </span>
            <span className="bg-[#D94318] px-2 py-0.5 font-mono text-[9px] text-white">
              BRACKET CONCEPT
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            {[
              "LOBBY SLOTS",
              "SQUAD CHECK-IN",
              "WALLET LEDGER",
              "ADMIN PANEL",
            ].map((item, idx) => (
              <div
                key={item}
                className="border border-white/12 bg-white/[0.04] p-2.5 transition-colors duration-300 group-hover:border-[#FF6235]/60"
              >
                <p className="font-mono text-[8px] tracking-[0.18em] text-[#F5E8DF]/65">
                  MODULE 0{idx + 1}
                </p>
                <p className="mt-1 font-heading text-[11px] font-semibold text-white">
                  {item}
                </p>
              </div>
            ))}
          </div>
          <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/15">
            <div
              className={`h-full w-2/3 bg-gradient-to-r from-[#FF6235] to-white ${
                prefersReducedMotion ? "" : "animate-shimmer-slide"
              }`}
            />
          </div>
        </motion.div>
      </div>
    );
  }

  if (variant === "card-store") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#260803] via-[#3B0F06] to-[#D94318]/45 p-5">
        <div className="absolute h-44 w-44 rounded-full bg-[#F05225]/35 blur-[60px]" />
        <motion.div
          whileHover={prefersReducedMotion ? undefined : { rotateX: 6, rotateY: -6 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-xs"
        >
          <div className="relative overflow-hidden rounded-lg border border-white/20 bg-gradient-to-br from-[#360E06] to-[#1B0502] p-4 shadow-2xl">
            <div
              className={`pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/15 to-transparent ${
                prefersReducedMotion ? "hidden" : "animate-shimmer-slide"
              }`}
            />
            <div className="flex items-center justify-between">
              <span className="font-heading text-xs font-bold tracking-[0.2em] text-white">
                RAWAT STORE
              </span>
              <span className="h-5 w-8 rounded border border-white/30 bg-[#D94318]" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {["CATALOG", "ACCOUNT", "CHECKOUT"].map((label) => (
                <div
                  key={label}
                  className="rounded border border-white/15 bg-white/[0.05] px-2 py-2 text-center font-mono text-[8px] tracking-[0.15em] text-[#F5E8DF]"
                >
                  {label}
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[9px] text-[#F5E8DF]/75">
              <span>ADMIN WORKFLOW</span>
              <span className="text-[#FF6235]">CONCEPT UI</span>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  if (variant === "delivery-hub") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#1A0502] to-[#320C05] p-5">
        <div className="absolute h-44 w-44 rounded-full bg-[#D94318]/30 blur-[60px]" />
        <div className="relative w-full max-w-xs rounded-lg border border-white/18 bg-[#260803]/95 p-4">
          <div className="flex items-center justify-between border-b border-white/15 pb-2">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#FF6235]">
              DISPATCH MATRIX
            </span>
            <span className="font-mono text-[9px] text-[#F5E8DF]/70">
              FLOW CONCEPT
            </span>
          </div>
          <svg
            viewBox="0 0 260 90"
            className="mt-3 h-24 w-full"
            aria-hidden="true"
          >
            <path
              d="M20 70 C 70 20, 120 75, 170 30 S 225 35, 240 20"
              fill="none"
              stroke="rgba(245, 232, 223, 0.3)"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <motion.path
              d="M20 70 C 70 20, 120 75, 170 30 S 225 35, 240 20"
              fill="none"
              stroke="url(#routeWarmGrad)"
              strokeWidth="2.5"
              initial={{ pathLength: 0.15 }}
              animate={
                prefersReducedMotion
                  ? { pathLength: 1 }
                  : { pathLength: [0.15, 1, 0.15] }
              }
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            />
            <defs>
              <linearGradient id="routeWarmGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#FF6235" />
                <stop offset="100%" stopColor="#FFFFFF" />
              </linearGradient>
            </defs>
            <circle cx="20" cy="70" r="5" fill="#FF6235" />
            <motion.circle
              cx="132"
              cy="47"
              r="5"
              fill="#F05225"
              animate={prefersReducedMotion ? undefined : { scale: [1, 1.45, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
            <circle cx="240" cy="20" r="5" fill="#FFFFFF" />
          </svg>
          <div className="flex justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-[#F5E8DF]/80">
            <span>CUSTOMER</span>
            <span>TRANSIT</span>
            <span>DELIVERED</span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "music-studio") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#260803] via-[#1B0502] to-[#D94318]/40 p-5">
        <div className="absolute h-44 w-44 rounded-full bg-[#F05225]/35 blur-[60px]" />
        <div className="relative flex w-full max-w-xs flex-col items-center gap-4 rounded-lg border border-white/18 bg-[#1E0603]/95 p-5">
          <div className="relative flex h-16 w-16 items-center justify-center">
            <span
              className={`absolute inset-0 rounded-full border border-dashed border-[#FF6235]/70 ${
                prefersReducedMotion ? "" : "animate-slow-spin"
              }`}
            />
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-[#D94318]/30">
              <div className="h-4 w-4 rounded-full bg-gradient-to-br from-white to-[#FF6235]" />
            </div>
          </div>
          <div className="flex h-9 w-full items-center justify-center gap-1.5">
            {[0.35, 0.75, 0.55, 1, 0.7, 0.9, 0.45, 0.85, 0.6, 0.95, 0.5, 0.7].map(
              (height, idx) => (
                <motion.span
                  key={idx}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { scaleY: [height, 0.25, height] }
                  }
                  transition={{
                    duration: 1.35,
                    delay: idx * 0.07,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{ height: 30, originY: 0.5 }}
                  className="w-1.5 rounded-full bg-gradient-to-b from-white via-[#FF6235] to-[#D94318]"
                />
              )
            )}
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#F5E8DF]/80">
            SOUND &amp; BRAND CONCEPT
          </p>
        </div>
      </div>
    );
  }

  // portfolio-cinema — keeps face cleanly framed with object-[50%_6%] inside warm burnt-orange/burgundy overlay
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#260803]">
      <Image
        src="/media/rawat-hero-poster.jpg"
        alt="RAWAT Personal Portfolio preview"
        fill
        sizes="(max-width: 768px) 100vw, 58vw"
        className="object-cover object-[50%_6%] opacity-90 transition-transform duration-700 ease-out group-hover:scale-105"
      />
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="animate-scan-sweep pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-transparent via-[#FF6235]/20 to-transparent"
        />
      )}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(217,67,24,0.16) 0%, rgba(38,8,3,0.1) 42%, rgba(27,5,2,0.9) 100%)",
        }}
      />
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between border border-white/20 bg-[#260803]/85 px-3.5 py-2.5 backdrop-blur-md">
        <span className="font-heading text-xs font-bold tracking-[0.22em] text-white">
          RAWAT.PORTFOLIO
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[#FF6235]">
          <motion.span
            animate={prefersReducedMotion ? undefined : { opacity: [1, 0.35, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-[#FF6235]"
          />
          LIVE BUILD
        </span>
      </div>
    </div>
  );
}
