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
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A0909] via-[#141110] to-[#C93B14]/35 p-5">
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: [1, 1.18, 1], opacity: [0.3, 0.5, 0.3] }
          }
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute h-52 w-52 rounded-full bg-[#E84E24]/35 blur-[64px]"
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute h-56 w-56 rounded-full border border-dashed border-white/15 ${
            prefersReducedMotion ? "" : "animate-slow-spin"
          }`}
        />

        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-full max-w-xs space-y-2.5 rounded-lg border border-white/15 bg-[#0A0909]/95 p-4 shadow-2xl backdrop-blur-md"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#FF6B3D]">
              <motion.span
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [1, 1.6, 1], opacity: [1, 0.45, 1] }
                }
                transition={{ duration: 1.5, repeat: Infinity }}
                className="h-2 w-2 rounded-full bg-[#FF6B3D] shadow-[0_0_8px_#FF6B3D]"
              />
              LIZA AI CORE
            </span>
            <span className="font-mono text-[9px] text-[#B2A8A1]">
              CONCEPT UI
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="ml-auto w-4/5 rounded border border-[#E84E24]/45 bg-[#C93B14]/25 px-3 py-1.5 font-mono text-[10px] text-white">
              Optimize workflow &amp; draft interface logic
            </div>
            <div className="flex w-5/6 items-center gap-1.5 rounded border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] text-[#F8F6F4]">
              <span>Synthesizing neural response</span>
              {!prefersReducedMotion && (
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.9, repeat: Infinity }}
                  className="inline-block h-3 w-1.5 bg-[#FF6B3D]"
                />
              )}
            </div>
          </div>

          <div className="flex items-end gap-1 pt-1">
            {[0.45, 0.9, 0.65, 1, 0.55, 0.85, 0.4, 0.75, 0.95, 0.6, 0.8, 0.5].map(
              (val, idx) => (
                <motion.span
                  key={idx}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { scaleY: [val, Math.max(0.22, 1 - val), val] }
                  }
                  transition={{
                    duration: 1.35,
                    delay: idx * 0.07,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{ height: 22, originY: 1 }}
                  className="flex-1 rounded-full bg-gradient-to-t from-[#C93B14] via-[#FF6B3D] to-white"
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
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A0909] via-[#131110] to-[#E84E24]/30 p-5">
        <div className="absolute h-52 w-52 rounded-full bg-[#FF6B3D]/25 blur-[64px]" />
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-full max-w-xs space-y-3 rounded-lg border border-white/15 bg-[#121010]/95 p-4 shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF6B3D]">
              <motion.span
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [1, 1.7, 1], opacity: [1, 0.25, 1] }
                }
                transition={{ duration: 1.4, repeat: Infinity }}
                className="h-2 w-2 rounded-full bg-[#FF6B3D]"
              />
              BROKEN STAR // ARENA
            </span>
            <span className="bg-[#E84E24] px-2 py-0.5 font-mono text-[9px] font-semibold text-white">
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
              <motion.div
                key={item}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        borderColor: [
                          "rgba(255,255,255,0.12)",
                          "rgba(255,107,61,0.65)",
                          "rgba(255,255,255,0.12)",
                        ],
                      }
                }
                transition={{
                  duration: 2.8,
                  delay: idx * 0.6,
                  repeat: Infinity,
                }}
                className="border bg-white/[0.03] p-2.5"
              >
                <p className="font-mono text-[8px] tracking-[0.18em] text-[#B2A8A1]">
                  MODULE 0{idx + 1}
                </p>
                <p className="mt-1 font-heading text-[11px] font-semibold text-white">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/12">
            <div
              className={`h-full w-2/3 bg-gradient-to-r from-[#FF6B3D] to-white ${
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
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A0909] via-[#151211] to-[#C93B14]/30 p-5">
        <div className="absolute h-44 w-44 rounded-full bg-[#E84E24]/25 blur-[60px]" />

        <div className="relative w-full max-w-xs py-2">
          {/* Floating background accent card */}
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { rotate: [-4, -2, -4], y: [2, -3, 2] }
            }
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden="true"
            className="absolute inset-x-3 -top-1 bottom-3 rounded-lg border border-white/12 bg-gradient-to-br from-[#C93B14]/50 to-[#121010]"
          />

          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [-2, 3, -2] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            whileHover={
              prefersReducedMotion ? undefined : { rotateX: 6, rotateY: -6 }
            }
            className="relative overflow-hidden rounded-lg border border-white/15 bg-gradient-to-br from-[#191615] to-[#0A0909] p-4 shadow-2xl"
          >
            <div
              className={`pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/15 to-transparent ${
                prefersReducedMotion ? "hidden" : "animate-shimmer-slide"
              }`}
            />
            <div className="flex items-center justify-between">
              <span className="rawat-name-shimmer font-heading text-xs font-bold tracking-[0.2em]">
                RAWAT STORE
              </span>
              <span className="h-5 w-8 rounded border border-white/25 bg-[#E84E24]" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {["CATALOG", "ACCOUNT", "CHECKOUT"].map((label) => (
                <div
                  key={label}
                  className="rounded border border-white/10 bg-white/[0.04] px-2 py-2 text-center font-mono text-[8px] tracking-[0.15em] text-[#F8F6F4]"
                >
                  {label}
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[9px] text-[#B2A8A1]">
              <span>ADMIN WORKFLOW</span>
              <span className="text-[#FF6B3D]">CONCEPT UI</span>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if (variant === "delivery-hub") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A0909] to-[#171312] p-5">
        <div className="absolute h-44 w-44 rounded-full bg-[#E84E24]/25 blur-[60px]" />
        <div className="relative w-full max-w-xs rounded-lg border border-white/15 bg-[#121010]/95 p-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#FF6B3D]">
              <motion.span
                animate={prefersReducedMotion ? undefined : { opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="h-1.5 w-1.5 rounded-full bg-[#FF6B3D]"
              />
              DISPATCH MATRIX
            </span>
            <span className="font-mono text-[9px] text-[#B2A8A1]">
              FLOW CONCEPT
            </span>
          </div>
          <svg
            viewBox="0 0 260 90"
            className="mt-3 h-24 w-full"
            aria-hidden="true"
          >
            <path
              id="rawatDeliveryCurve"
              d="M20 70 C 70 20, 120 75, 170 30 S 225 35, 240 20"
              fill="none"
              stroke="rgba(178, 168, 161, 0.25)"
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
                <stop offset="0%" stopColor="#FF6B3D" />
                <stop offset="100%" stopColor="#FFFFFF" />
              </linearGradient>
            </defs>

            {/* Origin & Destination Radar Pulses */}
            <circle cx="20" cy="70" r="5" fill="#FF6B3D" />
            <motion.circle
              cx="240"
              cy="20"
              r="9"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.2"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scale: [0.6, 1.5], opacity: [0.8, 0] }
              }
              transition={{ duration: 1.8, repeat: Infinity }}
              style={{ transformOrigin: "240px 20px" }}
            />
            <circle cx="240" cy="20" r="5" fill="#FFFFFF" />

            {/* Moving Courier Beacon along Bezier Route */}
            {!prefersReducedMotion && (
              <circle r="4.5" fill="#FFFFFF" stroke="#FF6B3D" strokeWidth="2">
                <animateMotion
                  dur="3.4s"
                  repeatCount="indefinite"
                  path="M20 70 C 70 20, 120 75, 170 30 S 225 35, 240 20"
                />
              </circle>
            )}
          </svg>
          <div className="flex justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-[#B2A8A1]">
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
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A0909] via-[#121010] to-[#C93B14]/30 p-5">
        <div className="absolute h-44 w-44 rounded-full bg-[#E84E24]/25 blur-[60px]" />
        <div className="relative flex w-full max-w-xs flex-col items-center gap-4 rounded-lg border border-white/15 bg-[#121010]/95 p-5 shadow-2xl">
          <div className="relative flex h-16 w-16 items-center justify-center">
            <span
              className={`absolute inset-0 rounded-full border border-dashed border-[#FF6B3D]/80 ${
                prefersReducedMotion ? "" : "animate-slow-spin"
              }`}
            />
            <span
              className={`absolute inset-1.5 rounded-full border border-dotted border-white/35 ${
                prefersReducedMotion ? "" : "animate-slow-spin-reverse"
              }`}
            />
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#E84E24]/30">
              <motion.div
                animate={
                  prefersReducedMotion ? undefined : { scale: [1, 1.35, 1] }
                }
                transition={{ duration: 1.2, repeat: Infinity }}
                className="h-3.5 w-3.5 rounded-full bg-gradient-to-br from-white to-[#FF6B3D]"
              />
            </div>
          </div>
          <div className="flex h-9 w-full items-center justify-center gap-1">
            {[
              0.35, 0.75, 0.55, 1, 0.7, 0.9, 0.45, 0.85, 0.6, 0.95, 0.5, 0.7,
              0.85, 0.4,
            ].map((height, idx) => (
              <motion.span
                key={idx}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scaleY: [height, 0.2, height] }
                }
                transition={{
                  duration: 1.25,
                  delay: idx * 0.06,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ height: 32, originY: 0.5 }}
                className="w-1.5 rounded-full bg-gradient-to-b from-white via-[#FF6B3D] to-[#C93B14]"
              />
            ))}
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B2A8A1]">
            SOUND &amp; BRAND CONCEPT
          </p>
        </div>
      </div>
    );
  }

  // portfolio-cinema — keeps RAWAT's face clearly framed with object-[50%_6%] + animated HUD viewfinder
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0A0909]">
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
          className="animate-scan-sweep pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-transparent via-[#FF6B3D]/25 to-transparent"
        />
      )}

      {/* Animated viewfinder corner brackets */}
      <span className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r-2 border-t-2 border-white/60 transition-colors group-hover:border-[#FF6B3D]" />
      <span className="pointer-events-none absolute left-3 bottom-16 h-3 w-3 border-b-2 border-l-2 border-white/60 transition-colors group-hover:border-[#FF6B3D]" />

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(201,59,20,0.12) 0%, rgba(10,9,9,0.08) 42%, rgba(10,9,9,0.9) 100%)",
        }}
      />
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between border border-white/15 bg-[#0A0909]/85 px-3.5 py-2.5 backdrop-blur-md">
        <span className="rawat-name-shimmer font-heading text-xs font-bold tracking-[0.22em]">
          RAWAT.PORTFOLIO
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[#FF6B3D]">
          <motion.span
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: [1, 1.6, 1], opacity: [1, 0.35, 1] }
            }
            transition={{ duration: 1.5, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-[#FF6B3D]"
          />
          SCROLL-SYNCED 24FPS
        </span>
      </div>
    </div>
  );
}
