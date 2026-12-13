"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import {
  ArchitecturalGridOverlay,
  MagneticWrapper,
  SpotlightCard,
} from "./InteractivePrimitives";
import { ProjectModal } from "./ProjectModal";
import { ProjectPreviewArt } from "./ProjectPreviewArt";
import { SectionHeader } from "./SectionHeader";
import { GitHubVectorIcon } from "./SocialIcons";

gsap.registerPlugin(ScrollTrigger);

type ProjectFilter = "all" | "concept" | "live";

const BENTO_SPAN_CLASSES: Record<number, string> = {
  0: "lg:col-span-6",
  1: "lg:col-span-6",
  2: "lg:col-span-7",
  3: "lg:col-span-5",
  4: "lg:col-span-5",
  5: "lg:col-span-7",
};

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const bentoGridRef = useRef<HTMLDivElement>(null);

  const filteredProjects = PROJECTS.filter((project) => {
    if (filter === "concept") return project.status === "CONCEPT ARCHITECTURE";
    if (filter === "live") return project.status === "LIVE EXPERIENCE";
    return true;
  });

  useEffect(() => {
    if (prefersReducedMotion || !bentoGridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-bento-card",
        { y: 36, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: bentoGridRef.current,
            start: "top 84%",
            once: true,
          },
        }
      );
      ScrollTrigger.refresh();
    }, bentoGridRef);

    return () => ctx.revert();
  }, [filter, prefersReducedMotion]);

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-white/10 bg-[#0A0909] py-16 sm:py-24 lg:py-32"
    >
      <ArchitecturalGridOverlay className="opacity-25" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-[340px] w-[340px] rounded-full sm:h-[420px] sm:w-[420px]"
        style={{
          background:
            "radial-gradient(circle, rgba(232,78,36,0.14) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
          <SectionHeader
            index="03"
            eyebrow="SELECTED WORK & CONCEPTS"
            headingLeading="FEATURED"
            headingAccent="PROJECTS."
            description="Digital product concepts, interactive experiences, and platform architectures built to explore modern code, AI, and creative design."
          />

          <div
            role="tablist"
            aria-label="Filter projects by stage"
            className="flex flex-wrap gap-2"
          >
            {(
              [
                { id: "all", label: "ALL (06)" },
                { id: "concept", label: "CONCEPTS (05)" },
                { id: "live", label: "LIVE BUILD (01)" },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`relative min-h-[44px] border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B3D] sm:tracking-[0.2em] ${
                    active
                      ? "border-[#E84E24]/70 text-white"
                      : "border-white/10 bg-[#121010]/70 text-[#B2A8A1] hover:border-white/25 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectsFilterHighlight"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 bg-gradient-to-r from-[#C93B14] to-[#E84E24]"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          ref={bentoGridRef}
          key={filter}
          className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-6"
        >
          {filteredProjects.map((project, idx) => {
            const spanClass =
              filter === "all"
                ? BENTO_SPAN_CLASSES[idx] || "lg:col-span-6"
                : filteredProjects.length === 1
                  ? "md:col-span-2 lg:col-span-12"
                  : "lg:col-span-6";

            const isWidescreenHighlight =
              (filter === "all" && (idx < 2 || idx === 5)) ||
              filteredProjects.length === 1;

            return (
              <div
                key={project.id}
                className={`project-bento-card ${spanClass}`}
              >
                <SpotlightCard
                  enableTilt
                  cursorLabel="INSPECT"
                  spotlightColor="rgba(255, 107, 61, 0.2)"
                  className="flex h-full flex-col justify-between border border-white/10 bg-[#121010] transition-all duration-400 hover:border-[#FF6B3D]/70 hover:shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
                >
                  <div className="relative z-10">
                    <div
                      className={`relative w-full overflow-hidden border-b border-white/10 ${
                        isWidescreenHighlight ? "h-56 sm:h-68" : "h-48 sm:h-56"
                      }`}
                    >
                      <ProjectPreviewArt variant={project.previewVariant} />
                      <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 border border-white/15 bg-[#0A0909]/90 px-2.5 py-1 backdrop-blur-md sm:left-4 sm:top-4 sm:gap-2.5 sm:px-3">
                        <span className="font-mono text-[10px] font-semibold text-[#FF6B3D]">
                          {project.number}
                        </span>
                        <span className="h-3 w-[1px] bg-white/15" />
                        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#F8F6F4]">
                          {project.status === "LIVE EXPERIENCE"
                            ? "LIVE EXPERIENCE"
                            : "CONCEPT ARCHITECTURE"}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 sm:p-7">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF6B3D]">
                        {project.category}
                      </p>
                      <h3 className="mt-2 font-heading text-xl font-bold tracking-tight text-white transition-colors group-hover:text-[#FF6B3D] sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#B2A8A1] sm:mt-3 sm:text-base">
                        {project.shortDescription}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#F8F6F4]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 flex items-center justify-between gap-3 border-t border-white/10 bg-[#0E0D0D]/95 px-5 py-3.5 sm:px-7 sm:py-4">
                    <MagneticWrapper strength={0.18}>
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="group/btn inline-flex min-h-[40px] items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:text-[#FF6B3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B3D]"
                      >
                        <span>VIEW PROJECT</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </button>
                    </MagneticWrapper>

                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#B2A8A1] transition-colors hover:border-[#FF6B3D]/60 hover:text-white"
                      >
                        <GitHubVectorIcon className="h-3.5 w-3.5" />
                        <span>GITHUB</span>
                      </a>
                    ) : (
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#B2A8A1]/70">
                        {project.status === "LIVE EXPERIENCE"
                          ? "INTERACTIVE"
                          : "CONCEPT SPEC"}
                      </span>
                    )}
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
