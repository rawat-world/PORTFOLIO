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
        className={`header-eyebrow mb-3 inline-flex items-center gap-2.5 ${
          centered ? "justify-center" : ""
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            isOrange
              ? "bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)]"
              : "bg-[#FF2A2A] shadow-[0_0_12px_rgba(255,42,42,0.9)]"
          }`}
        />
        <span
          className={`font-mono text-[10px] font-bold uppercase tracking-[0.2em] sm:text-xs sm:tracking-[0.22em] ${
            isOrange ? "text-white/90" : "text-[#FF2A2A]"
          }`}
        >
          {index} {"//"} {eyebrow}
        </span>
      </div>

      <div
        className={`header-accent-bar mb-5 h-[1px] w-24 origin-left sm:w-28 ${
          centered ? "mx-auto" : ""
        } ${
          isOrange
            ? "bg-gradient-to-r from-black via-white to-transparent"
            : "bg-gradient-to-r from-[#FF2A2A] via-white/25 to-transparent"
        }`}
      />

      <h2 className="font-mono text-[clamp(1.85rem,6.6vw,3.6rem)] font-bold uppercase leading-[1.06] tracking-[-0.04em] text-white">
        {leadingWords.map((word, wIdx) => (
          <span
            key={`lead-${wIdx}`}
            className="mr-[0.24em] inline-block overflow-hidden align-baseline"
          >
            <span className="header-word inline-block will-change-transform">
              {word}
            </span>
          </span>
        ))}

        {accentWords.map((word, wIdx) => (
          <span
            key={`acc-${wIdx}`}
            className="mr-[0.24em] inline-block overflow-hidden align-baseline last:mr-0"
          >
            <span
              className={`header-word inline-block will-change-transform ${
                isOrange
                  ? "serif-italic text-black"
                  : "serif-italic text-[#FF2A2A]"
              }`}
            >
              {word}
            </span>
          </span>
        ))}
      </h2>

      {description && (
        <p
          className={`header-desc mt-4 font-sans text-sm leading-relaxed sm:text-base ${
            isOrange ? "text-white/90" : "text-white/50"
          } ${centered ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
