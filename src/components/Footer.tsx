"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { MagneticWrapper } from "./InteractivePrimitives";
import { NAV_ITEMS, SITE_CONFIG, YOUTUBE_CHANNELS } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const FOOTER_LETTERS = ["R", "A", "W", "A", "T"];

export function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const footerRef = useRef<HTMLElement>(null);
  const giantWordRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (
      prefersReducedMotion ||
      !footerRef.current ||
      !giantWordRef.current
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        giantWordRef.current,
        { yPercent: 32, opacity: 0.14, letterSpacing: "-0.06em" },
        {
          yPercent: 0,
          opacity: 1,
          letterSpacing: "0.02em",
          ease: "none",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 95%",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    if (id === "home") {
      scrollToTop();
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-white/10 bg-[#080707] pt-14 pb-8 sm:pt-20"
    >
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-15" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-10 sm:gap-10 sm:pb-14 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <BrandMark />
            <p className="max-w-sm text-sm leading-relaxed text-[#B2A8A1]">
              {SITE_CONFIG.tagline} A personal digital studio exploring web
              development, artificial intelligence, and creative visual media.
            </p>
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="inline-block font-mono text-xs tracking-[0.14em] text-[#FF6B3D] transition-colors hover:text-white"
            >
              {SITE_CONFIG.contactEmail}
            </a>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#FF6B3D]">
              NAVIGATION
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className="font-mono text-xs uppercase tracking-[0.18em] text-[#B2A8A1] transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-6 md:col-span-3 md:items-end">
            <div className="space-y-2 md:text-right">
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#FF6B3D]">
                OFFICIAL LINKS
              </p>
              <div className="flex flex-col gap-1.5 font-mono text-xs text-[#B2A8A1]">
                <a
                  href={SITE_CONFIG.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Instagram ({SITE_CONFIG.instagram.handle})
                </a>
                {YOUTUBE_CHANNELS.map((ch) => (
                  <a
                    key={ch.id}
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    {ch.name}
                  </a>
                ))}
              </div>
            </div>

            <MagneticWrapper strength={0.22}>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="inline-flex w-fit items-center gap-2 border border-white/15 bg-gradient-to-r from-[#C93B14] to-[#E84E24] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white transition-all hover:border-white hover:from-white hover:to-white hover:text-[#0A0909]"
              >
                <span>BACK TO TOP</span>
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </MagneticWrapper>
          </div>
        </div>

        <div className="relative mt-6 flex flex-col items-center justify-between gap-3 text-center sm:mt-8 sm:flex-row sm:gap-4 sm:text-left">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B2A8A1]/70 sm:text-[11px] sm:tracking-[0.22em]">
            ©2026 RAWAT — CREATIVE DEVELOPER &amp; DIGITAL CREATOR
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B2A8A1]/70 sm:text-[11px] sm:tracking-[0.22em]">
            BUILT WITH NEXT.JS &amp; GSAP MOTION
          </p>
        </div>

        <div
          aria-hidden="true"
          className="mt-8 overflow-hidden text-center select-none sm:mt-10"
        >
          <p
            ref={giantWordRef}
            className="inline-flex items-baseline justify-center font-display text-[clamp(4rem,21vw,16.5rem)] font-bold uppercase leading-[0.78] tracking-[-0.04em] will-change-transform"
          >
            {FOOTER_LETTERS.map((char, idx) => (
              <motion.span
                key={`${char}-${idx}`}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -16, scale: 1.04 }
                }
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 18,
                }}
                className="rawat-name-shimmer inline-block opacity-30 transition-opacity duration-300 hover:opacity-100"
              >
                {char}
              </motion.span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
