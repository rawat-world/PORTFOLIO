"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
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
 * Runs via direct DOM rAF transforms with zero React re-renders during movement,
 * and falls back cleanly on touch screens (mobile/tablet) and reduced motion.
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
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || e.pointerType !== "mouse" || !ref.current) {
      return;
    }
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);

    rafRef.current = requestAnimationFrame(() => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const dx = (clientX - (rect.left + rect.width / 2)) * strength;
      const dy = (clientY - (rect.top + rect.height / 2)) * strength;
      ref.current.style.transition = "transform 0.12s ease-out";
      ref.current.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (!ref.current) return;
    ref.current.style.transition = "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)";
    ref.current.style.transform = "translate3d(0px, 0px, 0)";
  };

  return (
    <div
      ref={ref}
      onPointerMove={enabled ? handlePointerMove : undefined}
      onPointerLeave={enabled ? handlePointerLeave : undefined}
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
 * Pointer-tracked architectural Liquid Glass surface with direct rAF radial spotlight
 * and micro-tilt on desktop (zero React re-renders per frame), plus crisp touch feedback.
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
  const glowRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactivePointer || e.pointerType !== "mouse" || !cardRef.current) {
      return;
    }
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);

    rafRef.current = requestAnimationFrame(() => {
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const px = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const py = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));

      if (enableTilt) {
        const rx = (0.5 - py) * 5.5;
        const ry = (px - 0.5) * 5.5;
        card.style.transition = "transform 0.14s ease-out";
        card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }

      if (glowRef.current) {
        glowRef.current.style.opacity = "1";
        glowRef.current.style.background = `radial-gradient(460px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, ${spotlightColor}, transparent 65%)`;
      }
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (enableTilt && cardRef.current) {
      cardRef.current.style.transition =
        "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)";
      cardRef.current.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    }
    if (glowRef.current) {
      glowRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={cardRef}
      data-cursor-label={interactivePointer ? cursorLabel : undefined}
      onPointerMove={interactivePointer ? handlePointerMove : undefined}
      onPointerLeave={interactivePointer ? handlePointerLeave : undefined}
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
          ref={glowRef}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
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
  const skewVelocity = useTransform(smoothVelocity, [-1800, 1800], [3.2, -3.2]);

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
        style={
          prefersReducedMotion ? undefined : { x: xPercent, skewX: skewVelocity }
        }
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
