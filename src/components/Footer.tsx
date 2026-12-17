"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { MagneticWrapper } from "./InteractivePrimitives";
import { NAV_ITEMS, SITE_CONFIG, YOUTUBE_CHANNELS } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const FOOTER_LETTERS = "HUMAN × RAWAT".split("");

function formatIstClock() {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

export function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const footerRef = useRef<HTMLElement>(null);
  const giantWordRef = useRef<HTMLParagraphElement>(null);
  const [istTime, setIstTime] = useState<string | null>(null);

  useEffect(() => {
    const initialTimer = window.setTimeout(() => {
      setIstTime(`${formatIstClock()} IST`);
    }, 0);
    const interval = window.setInterval(() => {
      setIstTime(`${formatIstClock()} IST`);
    }, 15000);
    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, []);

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
        { yPercent: 28, opacity: 0.2, letterSpacing: "-0.06em" },
        {
          yPercent: 0,
          opacity: 1,
          letterSpacing: "0.01em",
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
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#000000] pt-14 pb-8 sm:pt-20"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
        backgroundSize: "44px 44px",
      }}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-white/[0.08] pb-10 sm:gap-10 sm:pb-14 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <BrandMark variant="pill" />
            <p className="max-w-sm font-sans text-sm leading-relaxed text-white/50">
              {SITE_CONFIG.tagline} Personal digital studio uniting modern web
              systems, AI integration, and creative media.
            </p>
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="inline-block font-mono text-xs tracking-[0.12em] text-[#FF2A2A] transition-colors hover:text-white"
            >
              {SITE_CONFIG.contactEmail}
            </a>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-white/30">
              navigation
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
                    className="font-sans text-xs lowercase tracking-[0.04em] text-white/50 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-6 md:col-span-3 md:items-end">
            <div className="space-y-2 md:text-right">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-white/30">
                official channels
              </p>
              <div className="flex flex-col gap-1.5 font-mono text-xs text-[#FF2A2A]">
                <a
                  href={SITE_CONFIG.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-all hover:text-white hover:drop-shadow-[0_0_8px_#FF2A2A]"
                >
                  Instagram ({SITE_CONFIG.instagram.handle})
                </a>
                {YOUTUBE_CHANNELS.map((ch) => (
                  <a
                    key={ch.id}
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-all hover:text-white hover:drop-shadow-[0_0_8px_#FF2A2A]"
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
                className="liquid-glass-pill-btn inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-all hover:border-[#FF2A2A] hover:bg-[#FF2A2A] hover:text-white"
              >
                <span>BACK TO TOP</span>
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </MagneticWrapper>
          </div>
        </div>

        {/* LOOP Signature Outlined Perspective Footer Typography */}
        <div
          aria-hidden="true"
          className="mt-8 overflow-hidden text-center select-none sm:mt-12"
        >
          <p
            ref={giantWordRef}
            className="inline-flex flex-wrap items-baseline justify-center font-mono text-[clamp(2.4rem,10.5vw,9.6rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em] will-change-transform"
          >
            {FOOTER_LETTERS.map((char, idx) => (
              <motion.span
                key={`${char}-${idx}`}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -12, scale: 1.05 }
                }
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 18,
                }}
                className={
                  char === " "
                    ? "w-3 sm:w-6"
                    : idx >= 8
                      ? "inline-block text-[#FF2A2A] opacity-35 transition-opacity duration-300 hover:opacity-100"
                      : "loop-text-outline inline-block transition-all duration-300 hover:text-white"
                }
              >
                {char}
              </motion.span>
            ))}
          </p>
        </div>

        <div className="liquid-glass-card relative mt-6 flex flex-col items-center justify-between gap-3 rounded-2xl px-4 py-4 text-center sm:mt-8 sm:flex-row sm:px-6 sm:text-left">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45 sm:text-[11px]">
            ©2026 RAWAT — ALL-ROUND DEVELOPER &amp; DIGITAL CREATOR
          </p>
          <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/65 sm:text-[11px]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF2A2A]" />
            <span>RAWAT // {istTime ?? "UTC+5:30 IST"}</span>
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45 sm:text-[11px]">
            NEXT.JS • GSAP • LENIS • THREE.JS
          </p>
        </div>
      </div>
    </footer>
  );
}
