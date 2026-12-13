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
      className="relative overflow-hidden border-t border-white/10 bg-[#0A0909] py-24 sm:py-32"
    >
      <ArchitecturalGridOverlay className="opacity-25" />
      <div className="pointer-events-none absolute right-10 top-1/4 h-[380px] w-[380px] rounded-full bg-[#E84E24]/12 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="05"
          eyebrow="MEDIA, GAMING & TUTORIALS"
          headingLeading="CREATING BEYOND"
          headingAccent="THE SCREEN."
          description="Beyond software architecture, I explore gaming media, visual editing, AI workflows, and technical storytelling across dedicated creative channels."
        />

        <div className="content-topics-wrap">
          <SpotlightCard
            spotlightColor="rgba(255, 107, 61, 0.16)"
            className="mt-10 border border-white/10 bg-[#121010] p-6"
          >
            <div className="relative z-10 mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#FF6B3D]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>CREATIVE FOCUS &amp; TOPICS</span>
            </div>
            <div className="relative z-10 flex flex-wrap gap-2.5">
              {CREATIVE_INTERESTS.map((topic) => (
                <span
                  key={topic}
                  className="content-topic-chip border border-white/10 bg-[#0A0909] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F8F6F4] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF6B3D] hover:bg-[#E84E24] hover:text-white"
                >
                  {topic}
                </span>
              ))}
            </div>
          </SpotlightCard>
        </div>

        <div className="channels-grid mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {YOUTUBE_CHANNELS.map((channel, idx) => (
            <div key={channel.id} className="channel-showcase-card h-full">
              <SpotlightCard
                enableTilt
                cursorLabel="WATCH"
                spotlightColor="rgba(255, 107, 61, 0.18)"
                className="h-full border border-white/10 bg-[#121010] transition-all duration-300 hover:border-[#FF6B3D]/60 hover:bg-[#161312]"
              >
                <div className="relative flex h-44 items-center justify-between overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#C93B14] via-[#7A2008] to-[#0A0909] px-6 sm:px-8">
                  <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-30" />
                  <div className="relative z-10 space-y-2">
                    <span className="inline-flex items-center gap-2 border border-white/20 bg-[#0A0909]/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-white">
                      <Radio className="h-3 w-3 text-[#FF6B3D]" />
                      YOUTUBE CHANNEL 0{idx + 1}
                    </span>
                    <p className="font-mono text-xs tracking-[0.2em] text-white/90">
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
                        className="w-1.5 rounded-full bg-gradient-to-b from-white to-[#FF6B3D] opacity-90"
                      />
                    ))}
                  </div>
                </div>

                <div className="relative z-10 p-6 sm:p-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#FF6B3D]">
                    {channel.focus}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-white transition-colors group-hover:text-[#FF6B3D] sm:text-4xl">
                    {channel.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#B2A8A1] sm:text-base">
                    {channel.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#B2A8A1]">
                      <PlaySquare className="h-4 w-4 text-[#FF6B3D]" />
                      OFFICIAL CHANNEL
                    </span>

                    <MagneticWrapper strength={0.2}>
                      <a
                        href={channel.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-white/15 bg-gradient-to-r from-[#C93B14] to-[#E84E24] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-white hover:from-white hover:to-white hover:text-[#0A0909] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B3D]"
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
    </section>
  );
}
