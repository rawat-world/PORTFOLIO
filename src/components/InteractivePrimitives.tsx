"use client";

import { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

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
 * animated top accent beam, and optional subtle 3D perspective tilt.
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(255, 98, 53, 0.22)",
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
    const rx = enableTilt ? (0.5 - py) * 5 : 0;
    const ry = enableTilt ? (px - 0.5) * 5 : 0;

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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 top-0 z-20 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-white via-[#FF6235] to-[#F05225] transition-transform duration-500 ease-out group-hover:scale-x-100"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(460px circle at ${spot.x}% ${spot.y}%, ${spotlightColor}, transparent 65%)`,
        }}
      />
      {children}
    </div>
  );
}

/**
 * Fine translucent white architectural grid lines with "+" intersection markers,
 * matching the editorial grid structure from the reference image.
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
        {/* Vertical column dividers */}
        <div className="absolute bottom-0 left-5 top-0 w-px bg-white/15 sm:left-8" />
        <div className="absolute bottom-0 left-1/3 top-0 hidden w-px bg-white/15 md:block" />
        <div className="absolute bottom-0 left-2/3 top-0 hidden w-px bg-white/15 md:block" />
        <div className="absolute bottom-0 right-5 top-0 w-px bg-white/15 sm:right-8" />

        {/* Horizontal upper & lower structural bands */}
        <div className="absolute left-0 right-0 top-20 h-px bg-white/18 sm:top-22" />
        <div className="absolute bottom-28 left-0 right-0 hidden h-px bg-white/15 sm:block" />

        {/* '+' intersection crosshairs */}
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
 * Editorial monochrome/vermilion architectural marquee ribbon with edge fade masks.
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

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden border-y py-4 select-none ${
        isVermilion
          ? "border-white/20 bg-[#D94318]"
          : "border-white/12 bg-[#1A0502]"
      }`}
    >
      <div
        className={`pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-16 sm:w-28 bg-gradient-to-r to-transparent ${
          isVermilion ? "from-[#D94318]" : "from-[#1A0502]"
        }`}
      />
      <div
        className={`pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-16 sm:w-28 bg-gradient-to-l to-transparent ${
          isVermilion ? "from-[#D94318]" : "from-[#1A0502]"
        }`}
      />

      <div
        className={`flex w-max items-center gap-10 whitespace-nowrap ${
          prefersReducedMotion
            ? "px-6"
            : reverse
              ? "animate-marquee-reverse"
              : "animate-marquee"
        }`}
      >
        {[...items, ...items].map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className={`inline-flex items-center gap-10 font-mono text-[11px] uppercase tracking-[0.28em] ${
              isVermilion ? "text-white font-semibold" : "text-[#F5E8DF]/85"
            }`}
          >
            <span>{label}</span>
            <span
              className={`h-1.5 w-1.5 rotate-45 ${
                isVermilion ? "bg-[#260803]" : "bg-[#FF6235]"
              }`}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
