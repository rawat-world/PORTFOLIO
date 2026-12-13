"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { JOURNEY_MILESTONES } from "@/data/portfolio";
import {
  ArchitecturalGridOverlay,
  SpotlightCard,
} from "./InteractivePrimitives";
import { SectionHeader } from "./SectionHeader";

export function JourneySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="journey"
      className="relative border-t border-white/20 bg-gradient-to-br from-[#D94318] via-[#E14A1F] to-[#B7310D] py-24 sm:py-32"
    >
      <ArchitecturalGridOverlay className="opacity-55" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 space-y-6">
              <SectionHeader
                index="04"
                eyebrow="EVOLUTION & CONTINUOUS LEARNING"
                headingLeading="MY JOURNEY OF"
                headingAccent="BUILDING."
                description="An ongoing progression shaped by curiosity, hands-on experimentation, and building real digital ideas step by step."
                tone="orange"
              />

              <SpotlightCard
                spotlightColor="rgba(255, 255, 255, 0.14)"
                className="border border-white/20 bg-[#260803] p-5 shadow-[0_16px_45px_rgba(38,8,3,0.4)]"
              >
                <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#F5E8DF]">
                  <span>PROGRESSIVE PATH</span>
                  <span className="text-[#FF6235]">07 STAGES</span>
                </div>
                <p className="relative z-10 mt-3 text-sm leading-relaxed text-[#F5E8DF]/85">
                  Every stage builds directly on practical problem-solving—moving
                  from foundational syntax into web systems, AI integrations, and
                  creative technology.
                </p>
              </SpotlightCard>
            </div>
          </div>

          <div
            ref={containerRef}
            className="relative pl-8 sm:pl-12 lg:col-span-7"
          >
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-3 top-2 w-[2px] bg-white/25 sm:left-4"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScaleY, originY: 0 }}
              className="absolute bottom-2 left-3 top-2 w-[2px] bg-white shadow-[0_0_16px_rgba(255,255,255,0.85)] sm:left-4"
            />

            <div className="space-y-6">
              {JOURNEY_MILESTONES.map((milestone, idx) => (
                <motion.div
                  key={milestone.step}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[27px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-[#260803] transition-transform duration-300 group-hover:scale-125 sm:-left-[39px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF6235]" />
                  </span>

                  <SpotlightCard
                    enableTilt
                    spotlightColor="rgba(255, 255, 255, 0.12)"
                    className="border border-white/20 bg-[#260803] p-6 shadow-[0_16px_45px_rgba(38,8,3,0.35)] transition-all duration-300 hover:border-white hover:bg-[#1B0502] sm:p-7"
                  >
                    <div className="relative z-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-semibold text-[#FF6235]">
                            STAGE {milestone.step}
                          </span>
                          <span className="h-1 w-1 rounded-full bg-white/30" />
                          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#F5E8DF]/75">
                            {milestone.phase}
                          </span>
                        </div>
                        <h3 className="mt-2 font-heading text-xl font-bold text-white transition-colors group-hover:text-[#FF6235] sm:text-2xl">
                          {milestone.title}
                        </h3>
                      </div>

                      <span className="self-start border border-white/15 bg-white/[0.05] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5E8DF] sm:self-center">
                        ONGOING PATH
                      </span>
                    </div>

                    <p className="relative z-10 mt-3 text-sm leading-relaxed text-[#F5E8DF]/85 sm:text-base">
                      {milestone.description}
                    </p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
