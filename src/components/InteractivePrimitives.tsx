"use client";

import { useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

interface MagneticWrapperProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Subtle magnetic cursor-attraction wrapper for interactive controls.
 * Remains static on touch screens and when reduced motion is preferred.
 */
export function MagneticWrapper({
  children,
  className = "",
  strength = 0.24,
}: MagneticWrapperProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== "mouse" || !ref.current) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x: dx, y: dy });
  };

  const handlePointerLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 0.12s ease-out",
      }}
      className={`inline-block will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  cursorLabel?: string;
  enableTilt?: boolean;
}

/**
 * Pointer-tracked architectural surface with radial spotlight glow,
 * specular glass sheen, animated top beam, and optional 3D perspective tilt.
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(255, 98, 53, 0.24)",
  cursorLabel,
  enableTilt = false,
}: SpotlightCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({
    x: 50,
    y: 50,
    rx: 0,
    ry: 0,
    active: false,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== "mouse" || !cardRef.current) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = enableTilt ? (0.5 - py) * 6 : 0;
    const ry = enableTilt ? (px - 0.5) * 6 : 0;

    setSpot({
      x: px * 100,
      y: py * 100,
      rx,
      ry,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setSpot((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  return (
    <div
      ref={cardRef}
      data-cursor-label={cursorLabel}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        enableTilt && !prefersReducedMotion
          ? {
              transform: `perspective(1000px) rotateX(${spot.rx}deg) rotateY(${spot.ry}deg)`,
              transition: spot.active
                ? "transform 0.14s ease-out"
                : "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
            }
          : undefined
      }
      className={`group relative overflow-hidden will-change-transform ${className}`}
    >
      {/* Animated top energy line on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 top-0 z-20 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-white via-[#FF6235] to-[#F05225] transition-transform duration-500 ease-out group-hover:scale-x-100"
      />
      {/* Corner micro accents on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 right-1.5 z-20 h-2 w-2 border-b border-r border-white/0 transition-colors duration-300 group-hover:border-[#FF6235]"
      />
      {/* Pointer-tracked radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(480px circle at ${spot.x}% ${spot.y}%, ${spotlightColor}, transparent 65%)`,
        }}
      />
      {children}
    </div>
  );
}

/**
 * Fine translucent white architectural grid lines with "+" intersection markers.
 */
export function ArchitecturalGridOverlay({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div className="mx-auto relative h-full w-full max-w-7xl px-5 sm:px-8">
        <div className="absolute bottom-0 left-5 top-0 w-px bg-white/15 sm:left-8" />
        <div className="absolute bottom-0 left-1/3 top-0 hidden w-px bg-white/15 md:block" />
        <div className="absolute bottom-0 left-2/3 top-0 hidden w-px bg-white/15 md:block" />
        <div className="absolute bottom-0 right-5 top-0 w-px bg-white/15 sm:right-8" />

        <div className="absolute left-0 right-0 top-20 h-px bg-white/18 sm:top-22" />
        <div className="absolute bottom-28 left-0 right-0 hidden h-px bg-white/15 sm:block" />

        {[
          "left-5 top-20 sm:left-8 sm:top-22",
          "left-1/3 top-20 hidden md:block sm:top-22",
          "left-2/3 top-20 hidden md:block sm:top-22",
          "right-5 top-20 sm:right-8 sm:top-22",
          "left-5 bottom-28 hidden sm:block sm:left-8",
          "left-1/3 bottom-28 hidden md:block",
          "left-2/3 bottom-28 hidden md:block",
          "right-5 bottom-28 hidden sm:block sm:right-8",
        ].map((pos, idx) => (
          <span
            key={idx}
            className={`absolute -translate-x-1/2 -translate-y-1/2 font-mono text-xs leading-none text-white/60 select-none ${pos}`}
          >
            +
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Scroll-velocity reactive architectural marquee ribbon.
 * Accelerates dynamically with user scroll momentum.
 */
export function KineticMarquee({
  items,
  reverse = false,
  variant = "burgundy",
}: {
  items: string[];
  reverse?: boolean;
  variant?: "burgundy" | "vermilion";
}) {
  const prefersReducedMotion = useReducedMotion();
  const isVermilion = variant === "vermilion";

  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 380,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 3.5], {
    clamp: false,
  });

  const baseSpeed = reverse ? 2.4 : -2.4;
  const xPercent = useTransform(baseX, (v) => `${(((v % 50) - 50) % 50)}%`);

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion) return;
    const clampedDelta = Math.min(delta, 50) / 1000;
    const direction = reverse ? 1 : -1;
    let moveBy = baseSpeed * clampedDelta;
    moveBy += direction * Math.abs(velocityFactor.get()) * 1.4 * clampedDelta;
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden border-y py-4 select-none ${
        isVermilion
          ? "border-white/20 bg-[#C93B14]"
          : "border-white/[0.08] bg-[#121010]"
      }`}
    >
      <div
        className={`pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-16 sm:w-28 bg-gradient-to-r to-transparent ${
          isVermilion ? "from-[#C93B14]" : "from-[#121010]"
        }`}
      />
      <div
        className={`pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-16 sm:w-28 bg-gradient-to-l to-transparent ${
          isVermilion ? "from-[#C93B14]" : "from-[#121010]"
        }`}
      />

      <motion.div
        style={prefersReducedMotion ? undefined : { x: xPercent }}
        className="flex w-max items-center gap-10 whitespace-nowrap will-change-transform"
      >
        {[...items, ...items, ...items, ...items].map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className={`inline-flex items-center gap-10 font-mono text-[11px] uppercase tracking-[0.28em] ${
              isVermilion ? "font-semibold text-white" : "text-[#B2A8A1]"
            }`}
          >
            <span>{label}</span>
            <span
              className={`h-1.5 w-1.5 rotate-45 ${
                isVermilion ? "bg-[#0A0909]" : "bg-[#FF6B3D]"
              }`}
            />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
