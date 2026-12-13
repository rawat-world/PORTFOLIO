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
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      prefersReducedMotion ||
      !portraitWrapRef.current ||
      !portraitImgRef.current
    ) {
      return;
    }

    const ctx = gsap.context(() => {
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
    }, portraitWrapRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="about"
      className="relative border-t border-white/15 bg-[#1B0502] py-24 sm:py-32"
    >
      <ArchitecturalGridOverlay className="opacity-30" />
      <div className="pointer-events-none absolute right-0 top-16 h-[440px] w-[440px] rounded-full bg-[#D94318]/20 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="01"
          eyebrow={ABOUT_CONTENT.eyebrow}
          headingLeading="BEHIND THE"
          headingAccent="CODE."
        />

        {/* Editorial Portrait + Story Grid */}
        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            ref={portraitWrapRef}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div
              data-cursor-label="RAWAT"
              className="group relative overflow-hidden border border-white/20 bg-[#260803] p-3 transition-colors duration-500 hover:border-[#FF6235]"
            >
              <span className="pointer-events-none absolute left-1.5 top-1.5 z-20 h-2.5 w-2.5 border-l border-t border-white/75" />
              <span className="pointer-events-none absolute right-1.5 top-1.5 z-20 h-2.5 w-2.5 border-r border-t border-white/75" />
              <span className="pointer-events-none absolute bottom-1.5 left-1.5 z-20 h-2.5 w-2.5 border-b border-l border-white/75" />
              <span className="pointer-events-none absolute bottom-1.5 right-1.5 z-20 h-2.5 w-2.5 border-b border-r border-white/75" />

              <div className="relative aspect-[4/4.3] overflow-hidden bg-[#260803]">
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
                    className="animate-scan-sweep pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-transparent via-[#FF6235]/20 to-transparent"
                  />
                )}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(38,8,3,0.12) 0%, transparent 45%, rgba(27,5,2,0.9) 100%)",
                  }}
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#FF6235]">
                      IDENTITY / CREATOR
                    </p>
                    <p className="mt-1 font-heading text-xl font-bold tracking-wider text-white">
                      RAWAT
                    </p>
                  </div>
                  <span className="border border-white/25 bg-[#D94318]/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur-md">
                    LEARNING BY BUILDING
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Personal narrative */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 lg:col-span-7"
          >
            {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`leading-relaxed ${
                  idx === 0
                    ? "font-heading text-xl font-medium text-white sm:text-2xl"
                    : "text-base text-[#F5E8DF]/85 sm:text-lg"
                }`}
              >
                {paragraph}
              </motion.p>
            ))}

            <div className="grid grid-cols-1 gap-4 border-t border-white/15 pt-6 sm:grid-cols-3">
              {[
                { label: "APPROACH", value: "Build & Experiment" },
                { label: "DIRECTION", value: "Code, AI & Media" },
                { label: "MINDSET", value: "Continuous Growth" },
              ].map((pill) => (
                <SpotlightCard
                  key={pill.label}
                  enableTilt
                  className="border border-white/15 bg-[#260803] p-4 transition-colors hover:border-[#FF6235]"
                >
                  <p className="relative z-10 font-mono text-[10px] uppercase tracking-[0.24em] text-[#FF6235]">
                    {pill.label}
                  </p>
                  <p className="relative z-10 mt-1.5 font-heading text-sm font-semibold text-white">
                    {pill.value}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </motion.div>
        </div>

        {/* 8 Animated Interest Cards */}
        <div className="mt-16">
          <div className="mb-6 flex items-center justify-between border-b border-white/15 pb-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#F5E8DF]/80">
              CORE INTERESTS &amp; EXPLORATIONS
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#FF6235]">
              08 FOCUS AREAS
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_CONTENT.interests.map((interest, idx) => {
              const Icon = ICON_MAP[interest.iconKey];
              return (
                <motion.div
                  key={interest.title}
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <SpotlightCard
                    enableTilt
                    cursorLabel="EXPLORE"
                    className="h-full border border-white/15 bg-[#260803]/90 p-6 transition-all duration-300 hover:border-[#FF6235] hover:bg-[#310B05]"
                  >
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center border border-white/20 bg-[#D94318]/20 text-[#FF6235] transition-all duration-300 group-hover:scale-110 group-hover:border-[#FF6235] group-hover:bg-[#D94318] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#F5E8DF]/55 group-hover:text-white">
                        0{idx + 1} / {interest.tag}
                      </span>
                    </div>

                    <h3 className="relative z-10 mt-5 font-heading text-lg font-semibold text-white transition-colors group-hover:text-[#FF6235]">
                      {interest.title}
                    </h3>
                    <p className="relative z-10 mt-2 text-sm leading-relaxed text-[#F5E8DF]/80">
                      {interest.subtitle}
                    </p>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
