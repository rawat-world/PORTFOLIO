"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, PlaySquare, Radio, Sparkles } from "lucide-react";
import { CREATIVE_INTERESTS, YOUTUBE_CHANNELS } from "@/data/portfolio";
import {
  ArchitecturalGridOverlay,
  MagneticWrapper,
  SpotlightCard,
} from "./InteractivePrimitives";
import { SectionHeader } from "./SectionHeader";

gsap.registerPlugin(ScrollTrigger);

export function ContentSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".content-topic-chip",
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.035,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".content-topics-wrap",
            start: "top 86%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".channel-showcase-card",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".channels-grid",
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
      id="content"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#000000] py-16 sm:py-24 lg:py-32"
    >
      <ArchitecturalGridOverlay className="opacity-20" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-1/4 h-[300px] w-[300px] rounded-full sm:h-[380px] sm:w-[380px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,42,42,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="MEDIA, GAMING & TUTORIALS"
          headingLeading="CREATING BEYOND"
          headingAccent="the screen."
          description="Beyond software architecture, I explore gaming media, visual editing, AI workflows, and technical storytelling across dedicated creative channels."
        />

        <div className="content-topics-wrap relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-8 top-4 h-44 w-44 rounded-full bg-[#FF2A2A]/[0.09] blur-[85px]"
          />
          <SpotlightCard
            spotlightColor="rgba(255, 42, 42, 0.16)"
            className="liquid-glass-rack relative z-10 mt-8 rounded-[24px] p-5 sm:mt-10 sm:p-6"
          >
            <div className="relative z-10 mb-4 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#FF2A2A]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>CREATIVE FOCUS &amp; TOPICS</span>
            </div>
            <div className="relative z-10 flex flex-wrap gap-2 sm:gap-2.5">
              {CREATIVE_INTERESTS.map((topic) => (
                <span
                  key={topic}
                  className="content-topic-chip liquid-glass-pill-btn inline-flex min-h-[38px] items-center rounded-full px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/80 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF2A2A] hover:bg-[#FF2A2A] hover:text-white sm:text-[11px] sm:tracking-[0.16em]"
                >
                  {topic}
                </span>
              ))}
            </div>
          </SpotlightCard>
        </div>

        <div className="relative mt-6 sm:mt-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/4 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[#FF2A2A]/[0.09] blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-8 bottom-0 h-56 w-56 rounded-full bg-white/[0.06] blur-[95px]"
          />
          <div className="channels-grid relative z-10 grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2">
          {YOUTUBE_CHANNELS.map((channel, idx) => (
            <div key={channel.id} className="channel-showcase-card h-full">
              <SpotlightCard
                enableTilt
                cursorLabel="WATCH"
                spotlightColor="rgba(255, 42, 42, 0.2)"
                className="liquid-glass-card h-full rounded-[24px] transition-all duration-300 hover:border-[#FF2A2A]/60"
              >
                <div className="relative flex h-36 items-center justify-between gap-4 overflow-hidden border-b border-white/[0.08] bg-gradient-to-br from-[#FF2A2A]/25 via-[#0A0A0C] to-black px-5 sm:h-44 sm:px-8">
                  <div className="halftone-dots-red pointer-events-none absolute inset-0 opacity-45" />
                  <div className="relative z-10 space-y-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white">
                      <Radio className="h-3 w-3 text-[#FF2A2A]" />
                      YOUTUBE CHANNEL 0{idx + 1}
                    </span>
                    <p className="font-mono text-xs tracking-[0.18em] text-white/80">
                      {channel.handle}
                    </p>
                  </div>

                  <div
                    className="relative z-10 flex items-center gap-1.5"
                    aria-hidden="true"
                  >
                    {[0.4, 0.85, 0.6, 1, 0.5, 0.9, 0.65].map((bar, bIdx) => (
                      <motion.span
                        key={bIdx}
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : { scaleY: [bar, 0.25, bar] }
                        }
                        transition={{
                          duration: 1.5,
                          delay: bIdx * 0.09,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        style={{ height: 42, originY: 0.5 }}
                        className="w-1.5 rounded-full bg-gradient-to-b from-white to-[#FF2A2A] opacity-90"
                      />
                    ))}
                  </div>
                </div>

                <div className="relative z-10 p-5 sm:p-8">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#FF2A2A]">
                    {channel.focus}
                  </p>
                  <h3 className="mt-2 font-sans text-2xl font-bold uppercase tracking-tight text-white transition-colors group-hover:text-[#FF2A2A] sm:text-3xl">
                    {channel.name}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-white/55 sm:text-base">
                    {channel.description}
                  </p>

                  <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/55">
                      <PlaySquare className="h-4 w-4 text-[#FF2A2A]" />
                      OFFICIAL CHANNEL
                    </span>

                    <MagneticWrapper strength={0.2}>
                      <a
                        href={channel.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="liquid-glass-pill-btn inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:border-[#FF2A2A] hover:bg-[#FF2A2A] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2A2A]"
                      >
                        <span>WATCH ON YOUTUBE</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </MagneticWrapper>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
