"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JOURNEY_MILESTONES } from "@/data/portfolio";
import {
  ArchitecturalGridOverlay,
  SpotlightCard,
} from "./InteractivePrimitives";
import { SectionHeader } from "./SectionHeader";

gsap.registerPlugin(ScrollTrigger);

export function JourneySection() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);
  const travelerOrbRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 75%",
              end: "bottom 70%",
              scrub: 0.35,
              onUpdate: (self) => {
                if (travelerOrbRef.current) {
                  travelerOrbRef.current.style.top = `${Math.round(self.progress * 100)}%`;
                }
              },
            },
          }
        );
      }

      const items = gsap.utils.toArray<HTMLElement>(".journey-stage-item");
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { x: -28, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 86%",
              once: true,
            },
          }
        );

        ScrollTrigger.create({
          trigger: item,
          start: "top 60%",
          end: "bottom 40%",
          onToggle: (self) => {
            item.dataset.active = self.isActive ? "true" : "false";
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="journey"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0A0A0C] py-16 sm:py-24 lg:py-32"
    >
      <ArchitecturalGridOverlay className="opacity-20" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-1/4 h-[300px] w-[300px] rounded-full sm:h-[380px] sm:w-[380px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,42,42,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 space-y-6">
              <SectionHeader
                index="04"
                eyebrow="EVOLUTION & CONTINUOUS LEARNING"
                headingLeading="MY JOURNEY OF"
                headingAccent="building."
                description="An ongoing progression shaped by curiosity, hands-on experimentation, and building real digital ideas step by step."
                tone="dark"
              />

              <SpotlightCard
                spotlightColor="rgba(255, 42, 42, 0.18)"
                className="liquid-glass-card rounded-[20px] p-5"
              >
                <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/75">
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF2A2A]" />
                    PROGRESSIVE PATH
                  </span>
                  <span className="font-bold text-[#FF2A2A]">07 STAGES</span>
                </div>
                <p className="relative z-10 mt-3 font-sans text-sm leading-relaxed text-white/50">
                  Every stage builds directly on practical problem-solving—moving
                  from foundational syntax into web systems, AI integrations, and
                  creative technology.
                </p>
              </SpotlightCard>
            </div>
          </div>

          <div
            ref={containerRef}
            className="relative pl-7 sm:pl-12 lg:col-span-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 top-1/4 h-72 w-72 rounded-full bg-[#FF2A2A]/[0.08] blur-[105px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-4 bottom-16 h-60 w-60 rounded-full bg-white/[0.05] blur-[95px]"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-2.5 top-2 w-[2px] bg-white/10 sm:left-4"
            />
            <div
              ref={spineRef}
              aria-hidden="true"
              style={{ transformOrigin: "top center" }}
              className="absolute bottom-2 left-2.5 top-2 w-[2px] bg-gradient-to-b from-[#FF2A2A] via-white/80 to-[#FF2A2A] shadow-[0_0_16px_rgba(255,42,42,0.8)] sm:left-4"
            />
            {!prefersReducedMotion && (
              <span
                ref={travelerOrbRef}
                aria-hidden="true"
                style={{ top: "0%" }}
                className="pointer-events-none absolute left-[5px] z-10 h-3 w-3 -translate-y-1/2 rounded-full border border-white bg-[#FF2A2A] shadow-[0_0_18px_rgba(255,42,42,1)] sm:left-[11px]"
              />
            )}

            <div className="space-y-5 sm:space-y-6">
              {JOURNEY_MILESTONES.map((milestone) => (
                <div
                  key={milestone.step}
                  className="journey-stage-item group relative"
                >
                  <span
                    aria-hidden="true"
                    className="journey-node-dot absolute -left-[25px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#FF2A2A] bg-black transition-all duration-300 group-hover:scale-125 group-hover:border-white sm:-left-[39px] sm:top-7"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF2A2A]" />
                  </span>

                  <SpotlightCard
                    enableTilt
                    spotlightColor="rgba(255, 42, 42, 0.18)"
                    className="liquid-glass-card journey-stage-card rounded-[20px] p-5 transition-all duration-300 hover:border-[#FF2A2A]/55 sm:p-7"
                  >
                    <div className="relative z-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-bold text-[#FF2A2A]">
                            STAGE {milestone.step}
                          </span>
                          <span className="h-1 w-1 rounded-full bg-white/25" />
                          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
                            {milestone.phase}
                          </span>
                        </div>
                        <h3 className="mt-2 font-sans text-xl font-bold text-white transition-colors group-hover:text-[#FF2A2A] sm:text-2xl">
                          {milestone.title}
                        </h3>
                      </div>

                      <span className="self-start rounded-full border border-white/[0.14] bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/75 backdrop-blur-md sm:self-center">
                        ONGOING PATH
                      </span>
                    </div>

                    <p className="relative z-10 mt-3 font-sans text-sm leading-relaxed text-white/55 sm:text-base">
                      {milestone.description}
                    </p>
                  </SpotlightCard>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
