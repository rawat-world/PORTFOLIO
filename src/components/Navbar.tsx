"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { MagneticWrapper } from "./InteractivePrimitives";
import { NAV_ITEMS, SITE_CONFIG, YOUTUBE_CHANNELS } from "@/data/portfolio";

const PRIMARY_NAV = [
  { id: "home", label: "Home", count: null },
  { id: "about", label: "About", count: null },
  { id: "projects", label: "Work", count: "06" },
  { id: "skills", label: "Services", count: "04" },
  { id: "contact", label: "Contact", count: null },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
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

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/15 bg-[#260803]/90 py-3.5 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.4)]"
            : "border-b border-transparent bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 sm:px-8">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
            aria-label="RAWAT — Back to top"
            className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <BrandMark />
          </a>

          {/* Reference-matched transparent horizontal navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-8 md:flex lg:gap-11"
          >
            {PRIMARY_NAV.map((item) => {
              const isActive =
                activeId === item.id ||
                (item.id === "skills" && activeId === "journey") ||
                (item.id === "projects" && activeId === "content");
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`group relative py-1 font-sans text-xs font-medium tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isActive
                      ? "text-white"
                      : "text-[#F5E8DF]/85 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.count && (
                    <sup className="ml-0.5 font-mono text-[9px] text-white/70">
                      ({item.count})
                    </sup>
                  )}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-[1.5px] bg-white transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Reference-style minimal two-line animated menu trigger */}
          <MagneticWrapper strength={0.22}>
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={
                drawerOpen ? "Close navigation drawer" : "Open full navigation menu"
              }
              aria-expanded={drawerOpen}
              className="group flex h-10 w-10 flex-col items-end justify-center gap-1.5 rounded-sm px-1 text-white transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {drawerOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <>
                  <span className="h-[2px] w-7 bg-white transition-all duration-300 group-hover:w-5" />
                  <span className="h-[2px] w-7 bg-white transition-all duration-300 group-hover:w-7" />
                </>
              )}
            </button>
          </MagneticWrapper>
        </div>
      </header>

      {/* Full-screen Deep Burgundy Editorial Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            key="editorial-nav-drawer"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-gradient-to-br from-[#260803] via-[#1B0502] to-[#D94318]/45 px-6 pb-10 pt-24 backdrop-blur-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Full Site Navigation"
          >
            <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-35" />

            <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 gap-10 overflow-y-auto py-4 md:grid-cols-12">
              <nav className="flex flex-col justify-center gap-1.5 md:col-span-7">
                {NAV_ITEMS.map((item, index) => {
                  const isActive = activeId === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.035 * index, duration: 0.32 }}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                      }}
                      className={`group flex items-center justify-between border-b border-white/12 py-3 font-display text-2xl font-bold uppercase tracking-tight transition-colors sm:text-3xl ${
                        isActive
                          ? "text-[#FF6235]"
                          : "text-white hover:text-[#FF6235]"
                      }`}
                    >
                      <span className="flex items-center gap-4">
                        <span className="font-mono text-xs text-[#F5E8DF]/55">
                          0{index + 1}
                        </span>
                        {item.label}
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-[#F5E8DF]/55 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                    </motion.a>
                  );
                })}
              </nav>

              <div className="flex flex-col justify-end space-y-6 border-t border-white/12 pt-6 md:col-span-5 md:border-l md:border-t-0 md:pl-10 md:pt-0">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#FF6235]">
                    DIRECT CONTACT
                  </p>
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="mt-2 block break-all font-heading text-lg font-semibold text-white hover:text-[#F5E8DF]"
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#FF6235]">
                    CHANNELS &amp; PROFILES
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <a
                      href={SITE_CONFIG.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-white/20 bg-white/[0.04] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5E8DF] transition-colors hover:border-white hover:text-white"
                    >
                      Instagram {SITE_CONFIG.instagram.handle}
                    </a>
                    {YOUTUBE_CHANNELS.map((ch) => (
                      <a
                        key={ch.id}
                        href={ch.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-white/20 bg-white/[0.04] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5E8DF] transition-colors hover:border-white hover:text-white"
                      >
                        {ch.name}
                      </a>
                    ))}
                  </div>
                </div>

                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#F5E8DF]/55">
                  ©2026 RAWAT — {SITE_CONFIG.tagline}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
