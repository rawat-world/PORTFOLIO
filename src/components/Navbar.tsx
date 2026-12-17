"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { NAV_ITEMS, SITE_CONFIG, YOUTUBE_CHANNELS } from "@/data/portfolio";

const CAPSULE_LINKS = [
  { id: "home", label: "home" },
  { id: "about", label: "about" },
  { id: "skills", label: "skills" },
  { id: "projects", label: "projects" },
  { id: "journey", label: "journey" },
  { id: "content", label: "youtube" },
  { id: "contact", label: "contact" },
] as const;

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const scrollPctRef = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      if (scrollPctRef.current) {
        const pct = Math.min(100, Math.max(0, Math.round(latest * 100)));
        scrollPctRef.current.textContent = `${String(pct).padStart(2, "0")}%`;
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          const found = visible[0].target.id;
          setActiveId(found === "social" ? "contact" : found);
        }
      },
      {
        rootMargin: "-32% 0px -48% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const scrollToSection = (id: string) => {
    setDrawerOpen(false);
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveId("home");
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: "smooth" });
      setActiveId(id);
    }
  };

  const indicatorTarget = hoveredId ?? activeId;

  return (
    <>
      {/* LOOP Signature Floating Liquid Glass Navigation Pill */}
      <header className="pointer-events-none fixed left-0 right-0 top-4 z-50 flex justify-center px-3 sm:top-6 sm:px-6">
        <div className="loop-glass-pill pointer-events-auto relative flex w-full max-w-[1120px] items-center justify-between gap-2 rounded-full px-3 py-1.5 sm:px-3.5">
          {/* Left: Space Mono Brand + Red Dot */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
            aria-label="RAWAT — Back to top"
            className="relative z-10 rounded-full px-2.5 py-1 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2A2A]"
          >
            <BrandMark variant="pill" />
          </a>

          {/* Center: Frosted Nav Channel with Liquid Mercury Indicator */}
          <nav
            aria-label="Primary Navigation"
            onMouseLeave={() => setHoveredId(null)}
            className="relative z-10 hidden items-center rounded-full border border-white/[0.08] bg-black/35 p-1 shadow-[inset_0_1px_3px_rgba(0,0,0,0.45)] lg:flex"
          >
            {CAPSULE_LINKS.map((item) => {
              const isActive = activeId === item.id;
              const hasPill = indicatorTarget === item.id;

              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`relative z-10 rounded-full px-3.5 py-1.5 font-sans text-xs font-medium tracking-[0.03em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2A2A] ${
                    isActive
                      ? "text-[#FF4040] drop-shadow-[0_0_10px_rgba(255,42,42,0.65)]"
                      : "text-white/55 hover:text-white"
                  }`}
                >
                  {hasPill && (
                    <motion.span
                      layoutId="loopMercuryNavBead"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="pointer-events-none absolute inset-0 -z-10 rounded-full border-t border-l border-white/50 bg-gradient-to-b from-white/[0.24] via-white/[0.08] to-white/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_2px_10px_rgba(0,0,0,0.35)] backdrop-blur-md"
                    />
                  )}
                  <span className="whitespace-nowrap">
                    {isActive ? `[ ${item.label} ]` : item.label}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Right: Live Scroll Readout + Frosted Glass Capsule CTA + Mobile/Tablet Drawer Button */}
          <div className="relative z-10 flex items-center gap-2">
            <span
              ref={scrollPctRef}
              aria-hidden="true"
              className="hidden items-center rounded-full border border-white/[0.1] bg-black/50 px-2.5 py-1 font-mono text-[10px] tabular-nums tracking-[0.14em] text-white/55 md:inline-flex"
            >
              00%
            </span>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contact");
              }}
              className="liquid-glass-pill-btn hidden min-h-[34px] items-center gap-1.5 rounded-full px-4 py-1.5 font-sans text-[11px] font-semibold lowercase tracking-[0.04em] text-white/95 transition-all duration-300 hover:border-[#FF2A2A] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2A2A] sm:inline-flex"
            >
              <span>let&apos;s talk</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#FF2A2A]" />
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={
                drawerOpen ? "Close navigation drawer" : "Open full navigation menu"
              }
              aria-expanded={drawerOpen}
              className="liquid-glass-pill-btn flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:border-[#FF2A2A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2A2A] lg:h-9 lg:w-9"
            >
              {drawerOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* LOOP Asymmetric Split Overlay Drawer (Black + High-Contrast #FF2A2A Red) */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            key="loop-editorial-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#000000] md:flex-row"
            role="dialog"
            aria-modal="true"
            aria-label="Full Site Navigation"
          >
            {/* Left Monochrome Identity Panel */}
            <div className="flex flex-col justify-between border-b border-white/10 bg-[#000000] p-6 sm:p-10 md:w-[40%] md:border-b-0 md:border-r">
              <div className="flex items-center justify-between">
                <BrandMark variant="pill" />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-colors hover:border-[#FF2A2A] hover:bg-[#FF2A2A] md:hidden"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="hidden space-y-6 md:block">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#FF2A2A]">
                    DIRECT EMAIL
                  </p>
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="mt-2 block break-all font-sans text-base font-medium text-white hover:text-[#FF2A2A]"
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/45">
                    CHANNELS
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={SITE_CONFIG.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="liquid-glass-pill-btn rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 hover:border-[#FF2A2A] hover:text-white"
                    >
                      Instagram {SITE_CONFIG.instagram.handle}
                    </a>
                    {YOUTUBE_CHANNELS.map((ch) => (
                      <a
                        key={ch.id}
                        href={ch.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="liquid-glass-pill-btn rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 hover:border-[#FF2A2A] hover:text-white"
                      >
                        {ch.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <p className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-white/35 md:block">
                ©2026 RAWAT — ALL-ROUND DEVELOPER
              </p>
            </div>

            {/* Right Bold Crimson Navigation Panel (LOOP .mobile-overlay-right signature) */}
            <div className="relative flex flex-1 flex-col justify-between overflow-y-auto bg-[#FF2A2A] p-6 sm:p-10 md:w-[60%] md:p-12">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="hidden h-11 w-11 items-center justify-center self-end rounded-full border border-black/20 text-black transition-all hover:border-black hover:bg-black hover:text-white md:flex"
              >
                <X className="h-5 w-5" />
              </button>

              <nav className="my-auto flex flex-col">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeId === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.03 * idx, duration: 0.28 }}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                      }}
                      className={`group flex items-end justify-between border-b border-black/15 py-3 transition-colors ${
                        isActive ? "text-white" : "text-black hover:text-white"
                      }`}
                    >
                      <span className="font-sans text-3xl font-black uppercase tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                        {item.label}
                      </span>
                      <span className="font-mono text-xs font-bold tracking-[0.14em] opacity-60 group-hover:opacity-100">
                        0{idx + 1} ↗
                      </span>
                    </motion.a>
                  );
                })}
              </nav>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/15 pt-4 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-black/80 md:hidden">
                <a href={`mailto:${SITE_CONFIG.contactEmail}`}>
                  {SITE_CONFIG.contactEmail}
                </a>
                <span>©2026 RAWAT</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
