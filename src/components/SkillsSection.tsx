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
      className="relative overflow-hidden border-t border-white/10 bg-[#121010] py-16 sm:py-24 lg:py-32"
    >
      <ArchitecturalGridOverlay className="opacity-30" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-[340px] w-[340px] rounded-full sm:h-[420px] sm:w-[420px]"
        style={{
          background:
            "radial-gradient(circle, rgba(232,78,36,0.14) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
          <SectionHeader
            index="02"
            eyebrow="SERVICES, SKILLS & CAPABILITIES"
            headingLeading="SKILLS &"
            headingAccent="TECHNOLOGIES."
            description="Modular engineering stacks, developer platforms, and creative disciplines I build with and actively explore."
            tone="dark"
          />

          <div className="w-fit border border-white/10 bg-[#0A0909]/95 px-4 py-3 backdrop-blur-md">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF6B3D]">
              CAPABILITY MATRIX
            </p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#B2A8A1]">
              {String(totalCount).padStart(2, "0")} ACTIVE SLOTS • NO FAKE SCORES
            </p>
          </div>
        </div>

        {/* Interactive Studio Discipline Switcher */}
        <div
          role="tablist"
          aria-label="Skill Categories"
          className="no-scrollbar mt-10 flex flex-nowrap gap-2 overflow-x-auto border-b border-white/10 pb-4 sm:mt-12 sm:flex-wrap sm:gap-2.5 sm:overflow-visible sm:pb-6"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedTab === "all"}
            onClick={() => setSelectedTab("all")}
            className={`relative inline-flex min-h-[44px] shrink-0 items-center gap-2 border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B3D] sm:tracking-[0.18em] ${
              selectedTab === "all"
                ? "border-[#E84E24]/70 text-white"
                : "border-white/10 bg-[#0A0909]/60 text-[#B2A8A1] hover:border-white/25 hover:text-white"
            }`}
          >
            {selectedTab === "all" && (
              <motion.span
                layoutId="skillsCategoryBg"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                className="absolute inset-0 -z-10 bg-gradient-to-r from-[#C93B14] to-[#E84E24]"
              />
            )}
            <span>ALL STACKS</span>
            <span
              className={`font-mono text-[9px] ${
                selectedTab === "all" ? "text-white/90" : "text-[#FF6B3D]"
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
                className={`relative inline-flex min-h-[44px] shrink-0 items-center gap-2 border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B3D] sm:tracking-[0.18em] ${
                  active
                    ? "border-[#E84E24]/70 text-white"
                    : "border-white/10 bg-[#0A0909]/60 text-[#B2A8A1] hover:border-white/25 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skillsCategoryBg"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 bg-gradient-to-r from-[#C93B14] to-[#E84E24]"
                  />
                )}
                <span className="text-[9px] text-white/55">0{cIdx + 1}</span>
                <span>{category.label}</span>
                <span
                  className={`text-[9px] ${
                    active ? "text-white/90" : "text-[#FF6B3D]"
                  }`}
                >
                  ({String(category.items.length).padStart(2, "0")})
                </span>
              </button>
            );
          })}
        </div>

        {/* Modular Engineering Racks */}
        <div ref={gridContainerRef} className="mt-8 space-y-8 sm:mt-10 sm:space-y-10">
          {visibleCategories.map((category) => (
            <div
              key={`${selectedTab}-${category.id}`}
              className="skill-rack border border-white/10 bg-[#0E0D0D]/95 p-4 shadow-[0_24px_70px_rgba(0,0,0,0.45)] sm:p-7"
            >
              {/* Rack Top Header */}
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.26em] text-[#FF6B3D]">
                      {category.eyebrow}
                    </span>
                    <span className="border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[#B2A8A1]">
                      {category.layerBadge}
                    </span>
                  </div>
                  <h3 className="mt-2 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {category.label}
                  </h3>
                </div>

                <div className="flex flex-col items-start gap-1 sm:items-end">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/75">
                    {String(category.items.length).padStart(2, "0")} MODULAR
                    SLOTS
                  </span>
                  <p className="max-w-md text-xs leading-relaxed text-[#B2A8A1] sm:text-right sm:text-sm">
                    {category.description}
                  </p>
                </div>
              </div>

              <div className="rack-divider my-6 h-[1px] w-full origin-left bg-gradient-to-r from-[#E84E24] via-white/20 to-transparent" />

              {/* Pro Modular Skill Slots Grid */}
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
                        spotlightColor="rgba(255, 107, 61, 0.2)"
                        className="flex h-full flex-col justify-between border border-white/10 bg-[#141212] p-4 transition-all duration-300 hover:border-[#FF6B3D]/55 hover:bg-[#191615] sm:p-5"
                      >
                        {/* Top Metadata & Emblem */}
                        <div className="relative z-10">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3.5">
                              {/* Crisp Architectural Code Emblem Tile */}
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/15 bg-[#0A0909] font-mono text-xs font-bold tracking-wider text-white transition-all duration-300 group-hover:rotate-[-4deg] group-hover:scale-105 group-hover:border-[#FF6B3D] group-hover:bg-[#E84E24]">
                                {skill.code}
                              </span>

                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#FF6B3D]">
                                    SLOT {String(idx + 1).padStart(2, "0")}
                                  </span>
                                  <span className="text-white/20">•</span>
                                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#B2A8A1]/80">
                                    {skill.layer}
                                  </span>
                                </div>
                                <h4 className="mt-0.5 font-heading text-lg font-bold tracking-tight text-white transition-colors group-hover:text-[#FF6B3D]">
                                  {skill.name}
                                </h4>
                              </div>
                            </div>

                            <span
                              className={`shrink-0 border px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.18em] ${
                                skill.stageTag === "CORE STACK"
                                  ? "border-[#E84E24]/50 bg-[#E84E24]/15 text-[#FF8A65]"
                                  : skill.stageTag === "ACTIVE FOCUS"
                                    ? "border-white/15 bg-white/[0.05] text-[#F8F6F4]"
                                    : "border-white/10 bg-transparent text-[#B2A8A1]"
                              }`}
                            >
                              {skill.stageTag}
                            </span>
                          </div>

                          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F8F6F4]/85">
                            {skill.focusLabel}
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#B2A8A1]">
                            {skill.summary}
                          </p>
                        </div>

                        {/* Precision 5-Segment Studio Telemetry Footer */}
                        <div className="relative z-10 mt-5 border-t border-white/10 pt-3.5">
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#B2A8A1]/70">
                              FOCUS SIGNAL
                            </span>

                            <div
                              className="flex items-center gap-1"
                              aria-hidden="true"
                            >
                              {[0, 1, 2, 3, 4].map((segIdx) => {
                                const lit = segIdx < activeSegments;
                                return (
                                  <motion.span
                                    key={segIdx}
                                    animate={
                                      lit && !prefersReducedMotion
                                        ? { opacity: [0.55, 1, 0.55] }
                                        : undefined
                                    }
                                    transition={{
                                      duration: 1.8,
                                      delay: idx * 0.1 + segIdx * 0.14,
                                      repeat: Infinity,
                                      ease: "easeInOut",
                                    }}
                                    className={`h-1.5 w-4 transition-all duration-300 ${
                                      lit
                                        ? "bg-gradient-to-r from-[#C93B14] to-[#FF6B3D] group-hover:from-[#FF6B3D] group-hover:to-white"
                                        : "bg-white/10"
                                    }`}
                                  />
                                );
                              })}
                            </div>
                          </div>

                          <div className="relative mt-2.5 h-[2px] w-full overflow-hidden bg-white/10">
                            <div
                              className={`h-full w-1/2 bg-gradient-to-r from-transparent via-[#E84E24] to-[#FF8A65] ${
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
