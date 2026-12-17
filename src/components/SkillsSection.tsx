"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import {
  ArchitecturalGridOverlay,
  SpotlightCard,
} from "./InteractivePrimitives";
import { SectionHeader } from "./SectionHeader";

gsap.registerPlugin(ScrollTrigger);

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedTab, setSelectedTab] = useState<string>("all");
  const gridContainerRef = useRef<HTMLDivElement>(null);

  const totalCount = SKILL_CATEGORIES.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  const visibleCategories =
    selectedTab === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedTab);

  // GSAP ScrollTrigger & Tab-Switch Stagger Choreography for Skill Slots
  useEffect(() => {
    if (prefersReducedMotion || !gridContainerRef.current) return;

    const ctx = gsap.context(() => {
      const racks = gsap.utils.toArray<HTMLElement>(".skill-rack");

      racks.forEach((rack) => {
        const headerRule = rack.querySelector(".rack-divider");
        const slots = rack.querySelectorAll(".skill-slot");

        if (headerRule) {
          gsap.fromTo(
            headerRule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.75,
              ease: "power3.out",
              scrollTrigger: {
                trigger: rack,
                start: "top 86%",
                once: true,
              },
            }
          );
        }

        if (slots.length) {
          gsap.fromTo(
            slots,
            { y: 30, opacity: 0, scale: 0.95, rotateX: 8 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              rotateX: 0,
              duration: 0.62,
              stagger: 0.045,
              ease: "power3.out",
              scrollTrigger: {
                trigger: rack,
                start: "top 84%",
                once: true,
              },
            }
          );
        }
      });

      ScrollTrigger.refresh();
    }, gridContainerRef);

    return () => ctx.revert();
  }, [selectedTab, prefersReducedMotion]);

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0A0A0C] py-16 sm:py-24 lg:py-32"
    >
      <ArchitecturalGridOverlay className="opacity-20" />

      {/* Optical Refraction Backdrop Layer Behind Liquid Glass Containers */}
      <div
        aria-hidden="true"
        className="halftone-dots-red pointer-events-none absolute inset-0 opacity-25"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 50%, black 25%, transparent 90%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 50%, black 25%, transparent 90%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-12 h-[360px] w-[360px] rounded-full sm:h-[520px] sm:w-[520px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,42,42,0.18) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 h-[340px] w-[340px] -translate-y-1/2 rounded-full sm:h-[480px] sm:w-[480px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-1/4 h-[320px] w-[320px] rounded-full sm:h-[420px] sm:w-[420px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,42,42,0.14) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
          <SectionHeader
            index="02"
            eyebrow="SERVICES, SKILLS & CAPABILITIES"
            headingLeading="SKILLS &"
            headingAccent="technologies."
            description="Modular engineering stacks, developer platforms, and creative disciplines I build with and actively explore."
            tone="dark"
          />

          <div className="liquid-glass-card relative w-fit rounded-2xl px-4 py-3">
            <p className="relative z-10 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#FF2A2A]">
              CAPABILITY MATRIX
            </p>
            <p className="relative z-10 mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-white/65">
              {String(totalCount).padStart(2, "0")} LIQUID GLASS SLOTS • NO FAKE SCORES
            </p>
          </div>
        </div>

        {/* Liquid Glass Capsule Switcher Bar */}
        <div
          role="tablist"
          aria-label="Skill Categories"
          className="no-scrollbar mt-10 flex flex-nowrap gap-2 overflow-x-auto border-b border-white/[0.08] pb-4 sm:mt-12 sm:flex-wrap sm:gap-2.5 sm:overflow-visible sm:pb-6"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedTab === "all"}
            onClick={() => setSelectedTab("all")}
            className={`relative inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] backdrop-blur-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2A2A] ${
              selectedTab === "all"
                ? "border-t-white/60 border-[#FF2A2A]/70 text-white"
                : "liquid-glass-pill-btn text-white/70 hover:text-white"
            }`}
          >
            {selectedTab === "all" && (
              <motion.span
                layoutId="skillsCategoryBg"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                className="absolute inset-0 -z-10 rounded-full border-t border-white/50 bg-gradient-to-b from-[#FF4040] to-[#C81616] shadow-[0_6px_20px_rgba(255,42,42,0.4)]"
              />
            )}
            <span>ALL STACKS</span>
            <span
              className={`font-mono text-[9px] ${
                selectedTab === "all" ? "text-black/90 font-bold" : "text-[#FF2A2A]"
              }`}
            >
              ({totalCount})
            </span>
          </button>

          {SKILL_CATEGORIES.map((category, cIdx) => {
            const active = selectedTab === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedTab(category.id)}
                className={`relative inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] backdrop-blur-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2A2A] ${
                  active
                    ? "border-t-white/60 border-[#FF2A2A]/70 text-white"
                    : "liquid-glass-pill-btn text-white/70 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skillsCategoryBg"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full border-t border-white/50 bg-gradient-to-b from-[#FF4040] to-[#C81616] shadow-[0_6px_20px_rgba(255,42,42,0.4)]"
                  />
                )}
                <span className="text-[9px] opacity-65">0{cIdx + 1}</span>
                <span>{category.label}</span>
                <span
                  className={`text-[9px] ${
                    active ? "text-black/90 font-bold" : "text-[#FF2A2A]"
                  }`}
                >
                  ({String(category.items.length).padStart(2, "0")})
                </span>
              </button>
            );
          })}
        </div>

        {/* Liquid Glass Engineering Racks */}
        <div ref={gridContainerRef} className="mt-8 space-y-8 sm:mt-10 sm:space-y-10">
          {visibleCategories.map((category) => (
            <div
              key={`${selectedTab}-${category.id}`}
              className="skill-rack liquid-glass-rack rounded-[28px] p-4 sm:p-7"
            >
              <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#FF2A2A]">
                      {category.eyebrow}
                    </span>
                    <span className="rounded-full border border-white/20 bg-white/[0.07] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-white/75 backdrop-blur-md">
                      {category.layerBadge}
                    </span>
                  </div>
                  <h3 className="mt-2 font-sans text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {category.label}
                  </h3>
                </div>

                <div className="flex flex-col items-start gap-1 sm:items-end">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/65">
                    {String(category.items.length).padStart(2, "0")} MODULAR SLOTS
                  </span>
                  <p className="max-w-md font-sans text-xs leading-relaxed text-white/50 sm:text-right sm:text-sm">
                    {category.description}
                  </p>
                </div>
              </div>

              <div className="rack-divider my-6 h-[1px] w-full origin-left bg-gradient-to-r from-[#FF2A2A] via-white/25 to-transparent" />

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
                {category.items.map((skill, idx) => {
                  const activeSegments = Math.min(
                    5,
                    Math.max(
                      2,
                      Math.round(
                        (skill.signalPattern.reduce((a, b) => a + b, 0) /
                          skill.signalPattern.length) *
                          5
                      )
                    )
                  );

                  return (
                    <div
                      key={`${category.id}-${skill.name}`}
                      className="skill-slot h-full"
                    >
                      <SpotlightCard
                        enableTilt
                        spotlightColor="rgba(255, 255, 255, 0.14)"
                        className="liquid-glass-card flex h-full flex-col justify-between rounded-[22px] p-4 sm:p-5"
                      >
                        <div className="relative z-10">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3.5">
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/25 border-t-white/50 bg-gradient-to-br from-white/[0.18] via-white/[0.04] to-white/[0.1] font-mono text-xs font-bold tracking-wider text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_6px_16px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-[#FF2A2A] group-hover:bg-gradient-to-br group-hover:from-[#FF4040] group-hover:to-[#B81414]">
                                {skill.code}
                              </span>

                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#FF2A2A]">
                                    {String(idx + 1).padStart(2, "0")}
                                  </span>
                                  <span className="text-white/25">•</span>
                                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/50">
                                    {skill.layer}
                                  </span>
                                </div>
                                <h4 className="mt-0.5 font-sans text-base font-semibold tracking-tight text-white transition-colors group-hover:text-[#FF2A2A] sm:text-lg">
                                  {skill.name}
                                </h4>
                              </div>
                            </div>

                            <span
                              className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.16em] backdrop-blur-md ${
                                skill.stageTag === "CORE STACK"
                                  ? "border-[#FF2A2A]/50 bg-[#FF2A2A]/16 text-[#FF4040] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                                  : skill.stageTag === "ACTIVE FOCUS"
                                    ? "border-white/25 bg-white/[0.08] text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                                    : "border-white/15 bg-white/[0.03] text-white/55"
                              }`}
                            >
                              {skill.stageTag}
                            </span>
                          </div>

                          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/80">
                            {skill.focusLabel}
                          </p>
                          <p className="mt-1.5 font-sans text-xs leading-relaxed text-white/55">
                            {skill.summary}
                          </p>
                        </div>

                        <div className="relative z-10 mt-5 border-t border-white/[0.12] pt-3.5">
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/45">
                              FOCUS SIGNAL
                            </span>

                            <div
                              className="flex items-center gap-1"
                              aria-hidden="true"
                            >
                              {[0, 1, 2, 3, 4].map((segIdx) => {
                                const lit = segIdx < activeSegments;
                                return (
                                  <span
                                    key={segIdx}
                                    style={
                                      lit
                                        ? {
                                            transitionDelay: `${segIdx * 35}ms`,
                                          }
                                        : undefined
                                    }
                                    className={`h-1.5 w-4 rounded-full transition-all duration-300 ${
                                      lit
                                        ? "bg-gradient-to-r from-[#FF2A2A] to-white/95 opacity-80 shadow-[0_0_8px_rgba(255,42,42,0.4)] group-hover:scale-x-105 group-hover:opacity-100 group-hover:shadow-[0_0_12px_rgba(255,42,42,0.8)]"
                                        : "bg-white/12 group-hover:bg-white/20"
                                    }`}
                                  />
                                );
                              })}
                            </div>
                          </div>

                          <div className="relative mt-2.5 h-[1.5px] w-full overflow-hidden rounded-full bg-white/12">
                            <div
                              className={`h-full w-1/2 bg-gradient-to-r from-transparent via-[#FF2A2A] to-white ${
                                prefersReducedMotion ? "" : "animate-shimmer-slide"
                              }`}
                            />
                          </div>
                        </div>
                      </SpotlightCard>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
