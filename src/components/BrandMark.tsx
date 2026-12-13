"use client";

import { motion } from "framer-motion";

interface BrandMarkProps {
  compact?: boolean;
  animated?: boolean;
  className?: string;
}

export function BrandSymbol({
  className = "h-8 w-8",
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
      <defs>
        <linearGradient
          id="rawatEmberGrad"
          x1="6"
          y1="6"
          x2="42"
          y2="42"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#F5E8DF" />
          <stop offset="100%" stopColor="#FF6235" />
        </linearGradient>
      </defs>

      <motion.path
        d="M14 4H34L44 14V34L34 44H14L4 34V14L14 4Z"
        stroke="rgba(255,255,255,0.26)"
        strokeWidth="1.4"
        initial={animated ? { pathLength: 0, opacity: 0 } : undefined}
        animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      />

      <motion.path
        d="M15 35V13H26.5C30.6 13 33 15.2 33 18.8C33 22.1 30.8 24.4 27 24.8L34 35"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
        initial={animated ? { pathLength: 0, opacity: 0 } : undefined}
        animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      />

      <motion.path
        d="M15 24.5H26"
        stroke="url(#rawatEmberGrad)"
        strokeWidth="2.6"
        strokeLinecap="square"
        initial={animated ? { pathLength: 0, opacity: 0 } : undefined}
        animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.45, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.rect
        x="31.5"
        y="32.5"
        width="4"
        height="4"
        fill="#FFFFFF"
        initial={animated ? { scale: 0, opacity: 0 } : undefined}
        animate={animated ? { scale: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.3, delay: 0.55 }}
      />
    </svg>
  );
}

export function BrandMark({
  compact = false,
  animated = false,
  className = "",
}: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <BrandSymbol className="h-7 w-7 shrink-0" animated={animated} />
      {!compact && (
        <span className="font-heading text-lg font-bold tracking-tight text-white">
          RAWAT<sup className="ml-0.5 text-[10px] font-medium text-[#F5E8DF]">®</sup>
        </span>
      )}
    </span>
  );
}
