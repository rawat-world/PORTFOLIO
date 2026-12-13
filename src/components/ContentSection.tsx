"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, PlaySquare, Radio, Sparkles } from "lucide-react";
import { CREATIVE_INTERESTS, YOUTUBE_CHANNELS } from "@/data/portfolio";
import {
  ArchitecturalGridOverlay,
  MagneticWrapper,
  SpotlightCard,
} from "./InteractivePrimitives";
import { SectionHeader } from "./SectionHeader";

export function ContentSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="content"
      className="relative border-t border-white/15 bg-[#1B0502] py-24 sm:py-32"
    >
      <ArchitecturalGridOverlay className="opacity-30" />
      <div className="pointer-events-none absolute right-10 top-1/4 h-[380px] w-[380px] rounded-full bg-[#D94318]/18 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="05"
          eyebrow="MEDIA, GAMING & TUTORIALS"
          headingLeading="CREATING BEYOND"
          headingAccent="THE SCREEN."
          description="Beyond software architecture, I explore gaming media, visual editing, AI workflows, and technical storytelling across dedicated creative channels."
        />

        {/* Creative Interests Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <SpotlightCard className="mt-10 border border-white/15 bg-[#260803] p-6">
            <div className="relative z-10 mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#FF6235]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>CREATIVE FOCUS &amp; TOPICS</span>
            </div>
            <div className="relative z-10 flex flex-wrap gap-2.5">
              {CREATIVE_INTERESTS.map((topic, idx) => (
                <motion.span
                  key={topic}
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  transition={{ delay: idx * 0.03, duration: 0.35 }}
                  className="border border-white/15 bg-[#1B0502] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5E8DF] transition-colors duration-200 hover:border-[#FF6235] hover:bg-[#D94318] hover:text-white"
                >
                  {topic}
                </motion.span>
              ))}
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Video Channel Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {YOUTUBE_CHANNELS.map((channel, idx) => (
            <motion.div
              key={channel.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SpotlightCard
                enableTilt
                cursorLabel="WATCH"
                className="h-full border border-white/15 bg-[#260803] transition-all duration-300 hover:border-[#FF6235] hover:bg-[#2F0A04]"
              >
                <div className="relative flex h-44 items-center justify-between overflow-hidden border-b border-white/15 bg-gradient-to-br from-[#D94318] via-[#B4300E] to-[#260803] px-6 sm:px-8">
                  <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-35" />
                  <div className="relative z-10 space-y-2">
                    <span className="inline-flex items-center gap-2 border border-white/25 bg-[#260803]/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-white">
                      <Radio className="h-3 w-3 text-[#FF6235]" />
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
                        className="w-1.5 rounded-full bg-gradient-to-b from-white to-[#FF6235] opacity-90"
                      />
                    ))}
                  </div>
                </div>

                <div className="relative z-10 p-6 sm:p-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#FF6235]">
                    {channel.focus}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
                    {channel.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F5E8DF]/85 sm:text-base">
                    {channel.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-5">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5E8DF]/75">
                      <PlaySquare className="h-4 w-4 text-[#FF6235]" />
                      OFFICIAL CHANNEL
                    </span>

                    <MagneticWrapper strength={0.2}>
                      <a
                        href={channel.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-white/25 bg-[#D94318] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-white hover:text-[#260803] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <span>WATCH ON YOUTUBE</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </MagneticWrapper>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
