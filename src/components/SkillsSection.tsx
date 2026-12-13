"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import {
  ArchitecturalGridOverlay,
  SpotlightCard,
} from "./InteractivePrimitives";
import { SectionHeader } from "./SectionHeader";

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedTab, setSelectedTab] = useState<string>("all");

  const visibleCategories =
    selectedTab === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedTab);

  return (
    <section
      id="skills"
      className="relative border-t border-white/20 bg-gradient-to-br from-[#D94318] via-[#E44B20] to-[#B7320E] py-24 sm:py-32"
    >
      <ArchitecturalGridOverlay className="opacity-55" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            index="02"
            eyebrow="SERVICES, SKILLS & CAPABILITIES"
            headingLeading="SKILLS &"
            headingAccent="TECHNOLOGIES."
            description="Technologies, development environments, and creative disciplines I actively build with and explore."
            tone="orange"
          />

          <p className="max-w-xs border-l-2 border-[#260803] pl-4 font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-[#260803] font-semibold">
            NO SYNTHETIC SCORES — FOCUSED ON HANDS-ON LEARNING &amp; REAL BUILDING.
          </p>
        </div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Skill Categories"
          className="mt-12 flex flex-wrap gap-2 border-b border-white/25 pb-6"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedTab === "all"}
            onClick={() => setSelectedTab("all")}
            className={`relative px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
              selectedTab === "all"
                ? "text-white"
                : "text-[#F5E8DF] hover:text-white"
            }`}
          >
            {selectedTab === "all" && (
              <motion.span
                layoutId="skillsCategoryBg"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                className="absolute inset-0 -z-10 border border-white/30 bg-[#260803]"
              />
            )}
            ALL STACKS
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const active = selectedTab === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedTab(category.id)}
                className={`relative px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  active ? "text-white" : "text-[#F5E8DF] hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skillsCategoryBg"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 border border-white/30 bg-[#260803]"
                  />
                )}
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Categories Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedTab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 space-y-12"
          >
            {visibleCategories.map((category) => (
              <div key={category.id} className="space-y-6">
                <div className="flex flex-col justify-between gap-2 border-l-2 border-white pl-4 sm:flex-row sm:items-end">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#260803] font-bold">
                      {category.eyebrow}
                    </p>
                    <h3 className="mt-1 font-heading text-2xl font-bold tracking-wide text-white">
                      {category.label}
                    </h3>
                  </div>
                  <p className="max-w-md text-sm text-white/90">
                    {category.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {category.items.map((skill, idx) => (
                    <motion.div
                      key={`${category.id}-${skill.name}`}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <SpotlightCard
                        enableTilt
                        spotlightColor="rgba(255, 255, 255, 0.14)"
                        className="h-full border border-white/20 bg-[#260803] p-5 shadow-[0_16px_40px_rgba(38,8,3,0.35)] transition-all duration-300 hover:border-white hover:bg-[#1B0502]"
                      >
                        <div className="relative z-10 flex items-start justify-between gap-4">
                          <div>
                            <h4 className="font-heading text-lg font-semibold text-white transition-colors group-hover:text-[#FF6235]">
                              {skill.name}
                            </h4>
                            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5E8DF]/75">
                              {skill.focusLabel}
                            </p>
                          </div>

                          <div
                            className="flex h-7 items-end gap-1 pt-1"
                            aria-hidden="true"
                          >
                            {skill.signalPattern.map((heightRatio, barIdx) => (
                              <motion.span
                                key={barIdx}
                                initial={{ scaleY: 0.35 }}
                                animate={
                                  prefersReducedMotion
                                    ? { scaleY: heightRatio }
                                    : {
                                        scaleY: [
                                          heightRatio,
                                          Math.max(0.28, 1.05 - heightRatio),
                                          heightRatio,
                                        ],
                                      }
                                }
                                transition={{
                                  duration: 2.2 + barIdx * 0.2,
                                  delay: idx * 0.06 + barIdx * 0.08,
                                  repeat: prefersReducedMotion ? 0 : Infinity,
                                  ease: "easeInOut",
                                }}
                                style={{ height: "100%", originY: 1 }}
                                className="w-1 rounded-full bg-gradient-to-t from-[#D94318] via-[#FF6235] to-white"
                              />
                            ))}
                          </div>
                        </div>

                        <div className="relative z-10 mt-5 h-[3px] w-full overflow-hidden rounded-full bg-white/15">
                          <div
                            className={`h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#FF6235] to-white ${
                              prefersReducedMotion ? "" : "animate-shimmer-slide"
                            }`}
                          />
                        </div>
                      </SpotlightCard>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
