"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { ProjectItem } from "@/data/portfolio";
import { ProjectPreviewArt } from "./ProjectPreviewArt";
import { GitHubVectorIcon } from "./SocialIcons";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  currentIndex?: number;
  totalCount?: number;
}

export function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
  currentIndex = 0,
  totalCount = 0,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
      if (e.key === "ArrowRight" && onNext) onNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-3 backdrop-blur-xl sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass-rack relative max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-[24px] shadow-[0_25px_90px_rgba(0,0,0,0.92)]"
          >
            <div className="relative h-48 w-full overflow-hidden border-b border-white/[0.08] sm:h-64">
              <ProjectPreviewArt variant={project.previewVariant} />
              {totalCount > 1 && onPrev && onNext && (
                <div className="absolute left-3 top-3 z-20 flex items-center gap-1.5 sm:left-4 sm:top-4">
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="Previous project"
                    className="liquid-glass-pill-btn flex h-9 items-center gap-1 rounded-full px-3 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white transition-all hover:border-[#FF2A2A] hover:text-[#FF2A2A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2A2A]"
                  >
                    <span aria-hidden="true">←</span> PREV
                  </button>
                  <span className="rounded-full border border-white/[0.12] bg-black/75 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-white/65 backdrop-blur-md">
                    {String(currentIndex + 1).padStart(2, "0")} /{" "}
                    {String(totalCount).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="Next project"
                    className="liquid-glass-pill-btn flex h-9 items-center gap-1 rounded-full px-3 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white transition-all hover:border-[#FF2A2A] hover:text-[#FF2A2A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2A2A]"
                  >
                    NEXT <span aria-hidden="true">→</span>
                  </button>
                </div>
              )}

              <div className="absolute right-3 top-3 z-20 flex items-center gap-2 sm:right-4 sm:top-4">
                <span className="hidden rounded-full border border-white/[0.12] bg-black/75 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/50 backdrop-blur-md sm:inline-block">
                  [ ESC ]
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="liquid-glass-pill-btn flex h-10 w-10 items-center justify-center rounded-full text-white transition-all hover:border-[#FF2A2A] hover:bg-[#FF2A2A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2A2A]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-5 p-5 sm:space-y-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-[#FF2A2A]">
                    PROJECT {project.number}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-white/30" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
                    {project.category}
                  </span>
                </div>

                <span
                  className={`rounded-full border px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] ${
                    project.status === "LIVE EXPERIENCE"
                      ? "border-[#FF2A2A] bg-[#FF2A2A] text-white"
                      : "border-white/15 bg-white/[0.04] text-white/80"
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <div>
                <h3
                  id="project-modal-title"
                  className="font-mono text-2xl font-bold uppercase tracking-tight text-white sm:text-4xl"
                >
                  {project.title}
                </h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-white/60 sm:text-base">
                  {project.fullVision}
                </p>
              </div>

              <div className="space-y-3 border-t border-white/[0.08] pt-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
                  KEY ARCHITECTURAL HIGHLIGHTS
                </p>
                <ul className="space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 font-sans text-sm text-white/85"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF2A2A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/[0.1] bg-black px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/75"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                  {project.status === "CONCEPT ARCHITECTURE"
                    ? "CONCEPT SHOWCASE — NOT CLAIMED AS PUBLICLY DEPLOYED"
                    : "CURRENT EXPERIENCE — EXPLORABLE RIGHT HERE"}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition-colors hover:border-[#FF2A2A] hover:bg-white/5"
                    >
                      <GitHubVectorIcon className="h-4 w-4" />
                      <span>GITHUB</span>
                    </a>
                  )}

                  {project.liveAnchor ? (
                    <a
                      href={project.liveAnchor}
                      onClick={(e) => {
                        e.preventDefault();
                        onClose();
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-black transition-colors hover:bg-[#FF2A2A] hover:text-white"
                    >
                      <span>RETURN TO HERO</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        const contact = document.getElementById("contact");
                        if (contact) {
                          const top =
                            contact.getBoundingClientRect().top + window.scrollY;
                          window.scrollTo({ top, behavior: "smooth" });
                        }
                      }}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FF2A2A] px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white hover:text-black"
                    >
                      <span>DISCUSS THIS CONCEPT</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
