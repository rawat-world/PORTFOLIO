"use client";

import { motion, useReducedMotion } from "framer-motion";

interface BrandMarkProps {
  compact?: boolean;
  animated?: boolean;
  variant?: "pill" | "full";
  className?: string;
}

export function BrandSymbol({
  className = "h-7 w-7",
  animated = false,
}: {
  className?: string;
  animated?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M14 4H34L44 14V34L34 44H14L4 34V14L14 4Z"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="1.4"
        initial={animated ? { pathLength: 0, opacity: 0 } : undefined}
        animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      />

      <motion.path
        d="M15 35V13H26.5C30.6 13 33 15.2 33 18.8C33 22.1 30.8 24.4 27 24.8L34 35"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
        initial={animated ? { pathLength: 0, opacity: 0 } : undefined}
        animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      />

      <motion.path
        d="M15 24.5H26"
        stroke="#FF2A2A"
        strokeWidth="2.6"
        strokeLinecap="square"
        initial={animated ? { pathLength: 0, opacity: 0 } : undefined}
        animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.45, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        cx="33.5"
        cy="34.5"
        r="2.4"
        fill="#FF2A2A"
        initial={animated ? { scale: 0, opacity: 0 } : undefined}
        animate={animated ? { scale: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.3, delay: 0.45 }}
      />
    </svg>
  );
}

/**
 * Interactive RAWAT wordmark styled in LOOP's Space Mono minimalism:
 * white monochrome letters + glowing #FF2A2A signature dot.
 */
export function BrandMark({
  compact = false,
  animated = false,
  variant = "full",
  className = "",
}: BrandMarkProps) {
  const prefersReducedMotion = useReducedMotion();
  const letters = (variant === "pill" ? "rawat" : "RAWAT").split("");

  return (
    <motion.span
      whileHover={prefersReducedMotion ? undefined : "hovered"}
      initial="rest"
      className={`group inline-flex items-center gap-2 select-none ${className}`}
    >
      {variant === "full" && (
        <motion.span
          variants={{
            rest: { rotate: 0, scale: 1 },
            hovered: { rotate: 90, scale: 1.05 },
          }}
          transition={{ type: "spring", stiffness: 280, damping: 20 }}
          className="inline-flex"
        >
          <BrandSymbol className="h-7 w-7 shrink-0" animated={animated} />
        </motion.span>
      )}

      {!compact && (
        <span className="inline-flex items-baseline font-mono text-base font-bold tracking-[-0.05em] text-white sm:text-[1.05rem]">
          {letters.map((char, idx) => (
            <motion.span
              key={idx}
              variants={{
                rest: { y: 0, color: "#FFFFFF" },
                hovered: {
                  y: -2,
                  color: "#FFFFFF",
                },
              }}
              transition={{
                type: "spring",
                stiffness: 420,
                damping: 20,
                delay: idx * 0.025,
              }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
          <motion.span
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: [0.7, 1, 0.7], scale: [1, 1.18, 1] }
            }
            transition={{ duration: 2.2, repeat: Infinity }}
            className="ml-[1px] inline-block text-[#FF2A2A] drop-shadow-[0_0_6px_rgba(255,42,42,0.85)]"
          >
            .
          </motion.span>
        </span>
      )}
    </motion.span>
  );
}
