"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Code2,
  Cpu,
  Film,
  Gamepad2,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ABOUT_CONTENT, InterestItem } from "@/data/portfolio";
import {
  ArchitecturalGridOverlay,
  SpotlightCard,
} from "./InteractivePrimitives";
import { SectionHeader } from "./SectionHeader";

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP: Record<InterestItem["iconKey"], typeof Globe> = {
  globe: Globe,
  code: Code2,
  sparkles: Sparkles,
  film: Film,
  gamepad: Gamepad2,
  cpu: Cpu,
  layers: Layers,
  shield: ShieldCheck,
};

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (portraitWrapRef.current && portraitImgRef.current) {
        gsap.fromTo(
          portraitImgRef.current,
          { yPercent: -5, scale: 1.08 },
          {
            yPercent: 5,
            scale: 1.01,
            ease: "none",
            scrollTrigger: {
              trigger: portraitWrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      gsap.fromTo(
        ".about-narrative-block",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-narrative-wrap",
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".about-interest-card",
        { y: 32, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.055,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-interests-grid",
            start: "top 84%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-t border-white/[0.08] bg-[#0A0909] py-24 sm:py-32"
    >
      <ArchitecturalGridOverlay className="opacity-20" />
      <div className="pointer-events-none absolute right-0 top-16 h-[440px] w-[440px] rounded-full bg-[#D94318]/12 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="01"
          eyebrow={ABOUT_CONTENT.eyebrow}
          headingLeading="BEHIND THE"
          headingAccent="CODE."
        />

        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div ref={portraitWrapRef} className="lg:col-span-5">
            <div
              data-cursor-label="RAWAT"
              className="group relative overflow-hidden border border-white/12 bg-[#121010] p-3 transition-colors duration-500 hover:border-[#FF6B3D]/60"
            >
              <span className="pointer-events-none absolute left-1.5 top-1.5 z-20 h-2.5 w-2.5 border-l border-t border-white/60" />
              <span className="pointer-events-none absolute right-1.5 top-1.5 z-20 h-2.5 w-2.5 border-r border-t border-white/60" />
              <span className="pointer-events-none absolute bottom-1.5 left-1.5 z-20 h-2.5 w-2.5 border-b border-l border-white/60" />
              <span className="pointer-events-none absolute bottom-1.5 right-1.5 z-20 h-2.5 w-2.5 border-b border-r border-white/60" />

              <div className="relative aspect-[4/4.3] overflow-hidden bg-[#121010]">
                <div
                  ref={portraitImgRef}
                  className="relative h-full w-full will-change-transform"
                >
                  <Image
                    src="/media/rawat-portrait.jpg"
                    alt="Rawat portrait"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-[50%_12%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                {!prefersReducedMotion && (
                  <div
                    aria-hidden="true"
                    className="animate-scan-sweep pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-transparent via-[#FF6B3D]/18 to-transparent"
                  />
                )}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(10,9,9,0.08) 0%, transparent 45%, rgba(10,9,9,0.92) 100%)",
                  }}
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#FF6B3D]">
                      IDENTITY / CREATOR
                    </p>
                    <p className="rawat-name-shimmer mt-1 font-heading text-2xl font-bold tracking-[0.14em]">
                      RAWAT
                    </p>
                  </div>
                  <motion.span
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: [0.85, 1, 0.85] }
                    }
                    transition={{ duration: 2.5, repeat: Infinity }}
                    className="border border-white/15 bg-[#D94318]/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur-md"
                  >
                    LEARNING BY BUILDING
                  </motion.span>
                </div>
              </div>
            </div>
          </div>

          <div className="about-narrative-wrap space-y-6 lg:col-span-7">
            {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={`about-narrative-block leading-relaxed ${
                  idx === 0
                    ? "font-heading text-xl font-medium text-white sm:text-2xl"
                    : "text-base text-[#B2A8A1] sm:text-lg"
                }`}
              >
                {paragraph}
              </p>
            ))}

            <div className="about-narrative-block grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
              {[
                { code: "A1", label: "APPROACH", value: "Build & Experiment" },
                { code: "A2", label: "DIRECTION", value: "Code, AI & Media" },
                { code: "A3", label: "MINDSET", value: "Continuous Growth" },
              ].map((pill) => (
                <SpotlightCard
                  key={pill.label}
                  enableTilt
                  className="border border-white/[0.09] bg-[#121010] p-4 transition-colors hover:border-[#FF6B3D]/55"
                >
                  <div className="relative z-10 flex items-center justify-between">
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#FF6B3D]">
                      {pill.label}
                    </p>
                    <span className="font-mono text-[9px] text-[#B2A8A1]/50">
                      {pill.code}
                    </span>
                  </div>
                  <p className="relative z-10 mt-1.5 font-heading text-sm font-semibold text-white">
                    {pill.value}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16">
          <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#B2A8A1]">
              CORE INTERESTS &amp; EXPLORATIONS
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#FF6B3D]">
              08 FOCUS AREAS
            </span>
          </div>

          <div className="about-interests-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_CONTENT.interests.map((interest, idx) => {
              const Icon = ICON_MAP[interest.iconKey];
              return (
                <div key={interest.title} className="about-interest-card h-full">
                  <SpotlightCard
                    enableTilt
                    cursorLabel="EXPLORE"
                    className="h-full border border-white/[0.09] bg-[#121010] p-6 transition-all duration-300 hover:border-[#FF6B3D]/60 hover:bg-[#191615]"
                  >
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center border border-white/12 bg-[#0A0909] text-[#FF6B3D] transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:border-[#FF6B3D] group-hover:bg-[#E84E24] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#B2A8A1]/55 group-hover:text-white">
                        0{idx + 1} / {interest.tag}
                      </span>
                    </div>

                    <h3 className="relative z-10 mt-5 font-heading text-lg font-semibold text-white transition-colors group-hover:text-[#FF6B3D]">
                      {interest.title}
                    </h3>
                    <p className="relative z-10 mt-2 text-sm leading-relaxed text-[#B2A8A1]">
                      {interest.subtitle}
                    </p>
                  </SpotlightCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
