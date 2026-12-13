"use client";

import { useRef, useState, useSyncExternalStore } from "react";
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

const emptySubscribe = () => () => {};

function useFinePointer(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () =>
      window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    () => false
  );
}

interface MagneticWrapperProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Subtle magnetic cursor-attraction wrapper for interactive controls.
 * Remains zero-overhead on touch screens (mobile/tablet) and reduced motion.
 */
export function MagneticWrapper({
  children,
  className = "",
  strength = 0.24,
}: MagneticWrapperProps) {
  const prefersReducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const enabled = finePointer && !prefersReducedMotion;
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || e.pointerType !== "mouse" || !ref.current) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x: dx, y: dy });
  };

  const handlePointerLeave = () => {
    if (offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0 });
    }
  };

  return (
    <div
      ref={ref}
      onPointerMove={enabled ? handlePointerMove : undefined}
      onPointerLeave={enabled ? handlePointerLeave : undefined}
      style={
        enabled
          ? {
              transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
              transition:
                offset.x === 0 && offset.y === 0
                  ? "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)"
                  : "transform 0.12s ease-out",
            }
          : undefined
      }
      className={`inline-block ${enabled ? "will-change-transform" : "active:scale-[0.98] transition-transform duration-150"} ${className}`}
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
 * Pointer-tracked architectural surface with radial spotlight glow on desktop,
 * and zero heavy GPU layer retention + tactile press state on mobile & tablet touch devices.
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(255, 42, 42, 0.2)",
  cursorLabel,
  enableTilt = false,
}: SpotlightCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const interactivePointer = finePointer && !prefersReducedMotion;
  const cardRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({
    x: 50,
    y: 50,
    rx: 0,
    ry: 0,
    active: false,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactivePointer || e.pointerType !== "mouse" || !cardRef.current) {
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
    if (spot.active || spot.rx !== 0 || spot.ry !== 0) {
      setSpot((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
    }
  };

  return (
    <div
      ref={cardRef}
      data-cursor-label={interactivePointer ? cursorLabel : undefined}
      onPointerMove={interactivePointer ? handlePointerMove : undefined}
      onPointerLeave={interactivePointer ? handlePointerLeave : undefined}
      style={
        interactivePointer && enableTilt
          ? {
              transform: `perspective(1000px) rotateX(${spot.rx}deg) rotateY(${spot.ry}deg)`,
              transition: spot.active
                ? "transform 0.14s ease-out"
                : "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
            }
          : undefined
      }
      className={`group relative overflow-hidden ${
        interactivePointer
          ? "will-change-transform"
          : "active:scale-[0.99] transition-transform duration-150"
      } ${className}`}
    >
      {/* Animated top energy line on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 top-0 z-20 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-[#FF2A2A] via-white to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100"
      />
      {/* Corner micro accents on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 z-20 h-2 w-2 border-b border-r border-white/0 transition-colors duration-300 group-hover:border-[#FF2A2A]"
      />
      {/* Pointer-tracked radial glow rendered only on mouse devices */}
      {interactivePointer && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(480px circle at ${spot.x}% ${spot.y}%, ${spotlightColor}, transparent 65%)`,
          }}
        />
      )}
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
      <div className="mx-auto relative h-full w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="absolute bottom-0 left-4 top-0 w-px bg-white/15 sm:left-6 lg:left-8" />
        <div className="absolute bottom-0 left-1/2 top-0 hidden w-px bg-white/12 sm:block md:hidden" />
        <div className="absolute bottom-0 left-1/3 top-0 hidden w-px bg-white/15 md:block" />
        <div className="absolute bottom-0 left-2/3 top-0 hidden w-px bg-white/15 md:block" />
        <div className="absolute bottom-0 right-4 top-0 w-px bg-white/15 sm:right-6 lg:right-8" />

        <div className="absolute left-0 right-0 top-16 h-px bg-white/15 sm:top-20" />
        <div className="absolute bottom-28 left-0 right-0 hidden h-px bg-white/15 sm:block" />

        {[
          "left-4 top-16 sm:left-6 sm:top-20 lg:left-8",
          "left-1/3 top-20 hidden md:block",
          "left-2/3 top-20 hidden md:block",
          "right-4 top-16 sm:right-6 sm:top-20 lg:right-8",
          "left-4 bottom-28 hidden sm:block sm:left-6 lg:left-8",
          "left-1/3 bottom-28 hidden md:block",
          "left-2/3 bottom-28 hidden md:block",
          "right-4 bottom-28 hidden sm:block sm:right-6 lg:right-8",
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
        className="relative w-full overflow-hidden border-y border-white/[0.06] bg-[#050505] py-4 select-none sm:py-5"
      >
        <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-16 bg-gradient-to-r from-[#050505] to-transparent sm:w-28" />
        <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-16 bg-gradient-to-l from-[#050505] to-transparent sm:w-28" />

        <motion.div
          style={prefersReducedMotion ? undefined : { x: xPercent }}
          className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform sm:gap-12"
        >
          {[...items, ...items, ...items, ...items].map((label, idx) => (
            <span
              key={`${label}-${idx}`}
              className="group/item inline-flex items-center gap-8 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-white/30 transition-colors hover:text-white sm:gap-12 sm:text-xs sm:tracking-[0.26em]"
            >
              <span
                className={
                  isVermilion
                    ? "text-white/45 transition-colors hover:text-[#FF2A2A]"
                    : "transition-colors hover:text-[#FF2A2A]"
                }
              >
                {label}
              </span>
              <span
                className={`h-1.5 w-1.5 rotate-45 ${
                  isVermilion ? "bg-[#FF2A2A]" : "bg-white/25"
                }`}
              />
            </span>
          ))}
        </motion.div>
      </div>
  );
}
