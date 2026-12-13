"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  headingLeading: string;
  headingAccent?: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "orange";
}

export function SectionHeader({
  index,
  eyebrow,
  headingLeading,
  headingAccent,
  description,
  align = "left",
  tone = "dark",
}: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const centered = align === "center";
  const isOrange = tone === "orange";

  const leadingWords = headingLeading.split(" ");
  const accentWords = headingAccent ? headingAccent.split(" ") : [];

  useEffect(() => {
    if (prefersReducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const eyebrowEl = rootRef.current?.querySelector(".header-eyebrow");
      const barEl = rootRef.current?.querySelector(".header-accent-bar");
      const wordEls = rootRef.current?.querySelectorAll(".header-word");
      const descEl = rootRef.current?.querySelector(".header-desc");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 86%",
          once: true,
        },
      });

      if (eyebrowEl) {
        tl.fromTo(
          eyebrowEl,
          { x: -16, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
          0
        );
      }

      if (barEl) {
        tl.fromTo(
          barEl,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.65, ease: "power3.out" },
          0.08
        );
      }

      if (wordEls?.length) {
        tl.fromTo(
          wordEls,
          { yPercent: 115, rotateZ: 2.5, opacity: 0 },
          {
            yPercent: 0,
            rotateZ: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.06,
            ease: "power4.out",
          },
          0.1
        );
      }

      if (descEl) {
        tl.fromTo(
          descEl,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
          0.26
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div
      ref={rootRef}
      className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
    >
      <div
        className={`header-eyebrow mb-3 inline-flex items-center gap-3 ${
          centered ? "justify-center" : ""
        }`}
      >
        <span
          className={`h-2 w-2 ${
            isOrange
              ? "bg-white shadow-[0_0_10px_rgba(255,255,255,0.85)]"
              : "bg-[#FF6B3D] shadow-[0_0_12px_rgba(255,107,61,0.9)]"
          }`}
        />
        <span
          className={`font-mono text-[10px] uppercase tracking-[0.2em] sm:text-[11px] sm:tracking-[0.26em] ${
            isOrange ? "text-white/90" : "text-[#B2A8A1]"
          }`}
        >
          {index} — {eyebrow}
        </span>
      </div>

      <div
        className={`header-accent-bar mb-4 h-[2px] w-20 origin-left sm:w-24 ${
          centered ? "mx-auto" : ""
        } ${
          isOrange
            ? "bg-gradient-to-r from-[#0A0909] via-white to-transparent"
            : "bg-gradient-to-r from-[#FF6B3D] via-white/40 to-transparent"
        }`}
      />

      <h2 className="font-display text-[clamp(1.95rem,7vw,4.75rem)] font-bold uppercase leading-[0.95] tracking-[-0.02em] text-white sm:text-[clamp(2.5rem,5.8vw,4.75rem)] sm:leading-[0.94]">
        {leadingWords.map((word, wIdx) => (
          <span
            key={`lead-${wIdx}`}
            className="mr-[0.24em] inline-block overflow-hidden align-bottom"
          >
            <span className="header-word inline-block will-change-transform">
              {word}
            </span>
          </span>
        ))}

        {accentWords.map((word, wIdx) => (
          <span
            key={`acc-${wIdx}`}
            className="mr-[0.24em] inline-block overflow-hidden align-bottom last:mr-0"
          >
            <span
              className={`header-word inline-block will-change-transform ${
                isOrange
                  ? "text-[#0A0909]"
                  : "bg-gradient-to-r from-[#FF6B3D] via-[#E84E24] to-[#F3EAE3] bg-clip-text text-transparent"
              }`}
            >
              {word}
            </span>
          </span>
        ))}
      </h2>

      {description && (
        <p
          className={`header-desc mt-4 text-base leading-relaxed sm:text-lg ${
            isOrange ? "text-white/90" : "text-[#B2A8A1]"
          } ${centered ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
