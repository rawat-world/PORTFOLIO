"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { HERO_COPY, PROJECTS, SITE_CONFIG } from "@/data/portfolio";
import { Hero3DCanvas } from "./Hero3DCanvas";
import {
  ArchitecturalGridOverlay,
  MagneticWrapper,
} from "./InteractivePrimitives";
import { ProjectPreviewArt } from "./ProjectPreviewArt";

gsap.registerPlugin(ScrollTrigger);

interface NavigatorWithConnection extends Navigator {
  connection?: {
    saveData?: boolean;
    effectiveType?: string;
  };
}

const TOTAL_FRAMES = 240;
const RAWAT_LETTERS = "RAWAT".split("");
const subscribeNothing = () => () => {};

function useClientDeliveryProfile(): "desktop" | "mobile" | "poster-only" {
  return useSyncExternalStore(
    subscribeNothing,
    () => {
      const nav = navigator as NavigatorWithConnection;
      const saveData = Boolean(nav.connection?.saveData);
      const effectiveType = nav.connection?.effectiveType || "";
      if (saveData || effectiveType === "slow-2g" || effectiveType === "2g") {
        return "poster-only";
      }
      return window.matchMedia("(max-width: 767px)").matches
        ? "mobile"
        : "desktop";
    },
    () => "desktop"
  );
}

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const bgWatermarkRef = useRef<HTMLDivElement>(null);
  const ambientParallaxRef = useRef<HTMLDivElement>(null);
  const introTextRef = useRef<HTMLDivElement>(null);
  const midBeatRef = useRef<HTMLDivElement>(null);
  const fgTitleRef = useRef<HTMLDivElement>(null);
  const fgWordmarkRef = useRef<HTMLHeadingElement>(null);
  const floatingProjectRef = useRef<HTMLDivElement>(null);
  const floatingProfileRef = useRef<HTMLDivElement>(null);

  const scrubProgressBarRef = useRef<HTMLDivElement>(null);
  const scrubPercentRef = useRef<HTMLSpanElement>(null);
  const scrubFrameRef = useRef<HTMLSpanElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  const targetProgressRef = useRef(0);
  const smoothedTimeRef = useRef(0);
  const lastSeekWrittenRef = useRef(-1);
  const rafIdRef = useRef<number | null>(null);
  const isMetadataReadyRef = useRef(false);

  const deliveryProfile = useClientDeliveryProfile();
  const [videoFailed, setVideoFailed] = useState(false);

  const posterFallbackOnly =
    Boolean(prefersReducedMotion) ||
    deliveryProfile === "poster-only" ||
    videoFailed;

  const videoSrc =
    deliveryProfile === "mobile"
      ? "/media/rawat-hero-mobile.mp4"
      : "/media/rawat-hero.mp4";

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || posterFallbackOnly) return;

    const primeFirstFrame = () => {
      videoEl.pause();
      if (Number.isFinite(videoEl.duration) && videoEl.duration > 0) {
        isMetadataReadyRef.current = true;
        if (targetProgressRef.current === 0) {
          videoEl.currentTime = 0;
          lastSeekWrittenRef.current = 0;
          smoothedTimeRef.current = 0;
        }
        ScrollTrigger.refresh();
      }
    };

    const preventPlayback = () => {
      videoEl.pause();
    };

    videoEl.pause();
    if (videoEl.readyState >= 1) {
      primeFirstFrame();
    }

    videoEl.addEventListener("loadedmetadata", primeFirstFrame);
    videoEl.addEventListener("loadeddata", primeFirstFrame);
    videoEl.addEventListener("play", preventPlayback);

    return () => {
      videoEl.removeEventListener("loadedmetadata", primeFirstFrame);
      videoEl.removeEventListener("loadeddata", primeFirstFrame);
      videoEl.removeEventListener("play", preventPlayback);
    };
  }, [videoSrc, posterFallbackOnly]);

  useEffect(() => {
    if (posterFallbackOnly || !sectionRef.current) return;

    const sectionEl = sectionRef.current;
    const videoEl = videoRef.current;

    const updateHud = (progress: number) => {
      const clamped = Math.max(0, Math.min(1, progress));
      const pct = Math.round(clamped * 100);
      const frame = Math.min(
        TOTAL_FRAMES,
        Math.max(1, Math.round(clamped * (TOTAL_FRAMES - 1)) + 1)
      );

      if (scrubProgressBarRef.current) {
        scrubProgressBarRef.current.style.transform = `scaleX(${clamped})`;
      }
      if (scrubPercentRef.current) {
        scrubPercentRef.current.textContent = `${String(pct).padStart(2, "0")}%`;
      }
      if (scrubFrameRef.current) {
        scrubFrameRef.current.textContent = `FRAME ${String(frame).padStart(3, "0")} / ${TOTAL_FRAMES}`;
      }
      if (scrollCueRef.current) {
        const cueOpacity = Math.max(0, 1 - clamped * 7);
        scrollCueRef.current.style.opacity = cueOpacity.toFixed(3);
      }
    };

    const stopRaf = () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };

    const syncFrame = () => {
      rafIdRef.current = null;

      if (!videoEl || !isMetadataReadyRef.current) return;
      const duration = videoEl.duration;
      if (!Number.isFinite(duration) || duration <= 0) return;

      if (!videoEl.paused) videoEl.pause();

      const maxSeekTime = Math.max(0, duration - 0.042);
      const targetTime =
        targetProgressRef.current <= 0.001
          ? 0
          : Math.min(maxSeekTime, targetProgressRef.current * maxSeekTime);

      const diff = targetTime - smoothedTimeRef.current;
      const lerpFactor = window.innerWidth < 1024 ? 0.36 : 0.28;
      if (Math.abs(diff) < 0.003) {
        smoothedTimeRef.current = targetTime;
      } else {
        smoothedTimeRef.current += diff * lerpFactor;
      }

      if (
        !videoEl.seeking &&
        videoEl.readyState >= 1 &&
        Math.abs(lastSeekWrittenRef.current - smoothedTimeRef.current) >= 0.008
      ) {
        videoEl.currentTime = smoothedTimeRef.current;
        lastSeekWrittenRef.current = smoothedTimeRef.current;
      }

      updateHud(
        maxSeekTime > 0 ? smoothedTimeRef.current / maxSeekTime : 0
      );

      if (
        Math.abs(targetTime - smoothedTimeRef.current) >= 0.003 ||
        Math.abs(lastSeekWrittenRef.current - targetTime) >= 0.008
      ) {
        rafIdRef.current = requestAnimationFrame(syncFrame);
      }
    };

    const scheduleSync = () => {
      if (rafIdRef.current === null) {
        rafIdRef.current = requestAnimationFrame(syncFrame);
      }
    };

    const onSeeked = () => {
      if (!videoEl || !isMetadataReadyRef.current) return;
      const maxSeekTime = Math.max(0, videoEl.duration - 0.042);
      const targetTime =
        targetProgressRef.current <= 0.001
          ? 0
          : Math.min(maxSeekTime, targetProgressRef.current * maxSeekTime);

      if (Math.abs(lastSeekWrittenRef.current - targetTime) >= 0.008) {
        scheduleSync();
      }
    };

    videoEl?.addEventListener("seeked", onSeeked);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      if (midBeatRef.current) {
        gsap.set(midBeatRef.current, { autoAlpha: 0, y: 24 });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: "top top",
          end: () => {
            const vw = window.innerWidth;
            const mult = vw < 768 ? 1.45 : vw < 1024 ? 1.85 : 2.3;
            return `+=${Math.round(window.innerHeight * mult)}`;
          },
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            targetProgressRef.current = self.progress;
            updateHud(self.progress);
            scheduleSync();
          },
        },
      });

      if (videoWrapRef.current) {
        tl.to(
          videoWrapRef.current,
          { scale: 1.05, ease: "none", duration: 1 },
          0
        );
      }
      if (bgWatermarkRef.current) {
        tl.to(
          bgWatermarkRef.current,
          { yPercent: -10, scale: 1.04, letterSpacing: "0.04em", ease: "none", duration: 1 },
          0
        );
      }
      if (fgWordmarkRef.current) {
        tl.to(
          fgWordmarkRef.current,
          { letterSpacing: "0.02em", ease: "none", duration: 1 },
          0
        );
      }
      if (floatingProjectRef.current) {
        tl.to(
          floatingProjectRef.current,
          { y: -24, ease: "none", duration: 1 },
          0
        );
      }
      if (floatingProfileRef.current) {
        tl.to(
          floatingProfileRef.current,
          { y: -14, ease: "none", duration: 1 },
          0
        );
      }

      if (introTextRef.current) {
        tl.to(
          introTextRef.current,
          { y: -28, autoAlpha: 0, ease: "power2.inOut", duration: 0.24 },
          0.22
        );
      }
      if (midBeatRef.current) {
        tl.to(
          midBeatRef.current,
          { y: 0, autoAlpha: 1, ease: "power2.out", duration: 0.18 },
          0.42
        ).to(
          midBeatRef.current,
          { y: -20, autoAlpha: 0.85, ease: "none", duration: 0.25 },
          0.72
        );
      }
      if (fgTitleRef.current) {
        tl.to(
          fgTitleRef.current,
          { y: -10, ease: "none", duration: 1 },
          0
        );
      }
    }, sectionRef);

    updateHud(0);
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    return () => {
      stopRaf();
      videoEl?.removeEventListener("seeked", onSeeked);
      ctx.revert();
    };
  }, [posterFallbackOnly]);

  // Subtle fine-pointer ambient parallax strictly on layers behind RAWAT video subject
  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !ambientParallaxRef.current) {
      return;
    }
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    if (!finePointer) return;

    const section = sectionRef.current;
    const layer = ambientParallaxRef.current;
    let parallaxRaf: number | null = null;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      if (parallaxRaf !== null) cancelAnimationFrame(parallaxRaf);
      parallaxRaf = requestAnimationFrame(() => {
        layer.style.transform = `translate3d(${(-nx * 18).toFixed(2)}px, ${(-ny * 12).toFixed(2)}px, 0)`;
      });
    };

    const handlePointerLeave = () => {
      if (parallaxRaf !== null) cancelAnimationFrame(parallaxRaf);
      layer.style.transform = "translate3d(0px, 0px, 0)";
    };

    section.addEventListener("pointermove", handlePointerMove, { passive: true });
    section.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      if (parallaxRaf !== null) cancelAnimationFrame(parallaxRaf);
      section.removeEventListener("pointermove", handlePointerMove);
      section.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [prefersReducedMotion]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const flagshipProject = PROJECTS[0];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative z-[2] flex h-[100svh] min-h-[580px] w-full flex-col justify-between overflow-hidden bg-[#000000] pt-20 pb-4 sm:min-h-[640px] sm:pt-28 sm:pb-8"
    >
      {/* 1. LOOP AMBIENT HALFTONE + DUAL HUMAN/AI GLOW + BACKGROUND RAWAT */}
      <div
        ref={ambientParallaxRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden transition-transform duration-700 ease-out will-change-transform"
      >
        {/* Human Crimson Glow (Left) */}
        <div
          className="absolute -left-24 top-[28%] h-[340px] w-[340px] rounded-full sm:h-[520px] sm:w-[520px]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,42,42,0.16) 0%, transparent 68%)",
          }}
        />
        {/* Artificial Intelligence Crisp White Glow (Right) */}
        <div
          className="absolute -right-24 top-[24%] h-[320px] w-[320px] rounded-full sm:h-[480px] sm:w-[480px]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 68%)",
          }}
        />

        {/* Dual Red & White Halftone Dot Matrix Accent Zones */}
        <div
          className="halftone-dots-red absolute bottom-0 left-0 top-0 w-1/2 opacity-55"
          style={{
            maskImage:
              "radial-gradient(ellipse 75% 55% at 15% 48%, black, transparent)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 55% at 15% 48%, black, transparent)",
          }}
        />
        <div
          className="halftone-dots-white absolute bottom-0 right-0 top-0 w-1/2 opacity-45"
          style={{
            maskImage:
              "radial-gradient(ellipse 75% 55% at 85% 48%, black, transparent)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 55% at 85% 48%, black, transparent)",
          }}
        />

        {/* Oversized Monospace Watermark Typography */}
        <div
          ref={bgWatermarkRef}
          className="absolute inset-x-0 top-[14%] flex justify-center sm:top-[11%] md:top-[8%]"
        >
          <p className="flex font-mono text-[clamp(4.4rem,22vw,21rem)] font-bold uppercase leading-[0.82] tracking-[-0.06em] text-white/[0.08] select-none">
            {RAWAT_LETTERS.map((char, idx) => (
              <motion.span
                key={idx}
                initial={{ y: 20, opacity: 0 }}
                animate={
                  prefersReducedMotion
                    ? { y: 0, opacity: 1 }
                    : { y: [0, idx % 2 === 0 ? -7 : 7, 0], opacity: 1 }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.5 }
                    : {
                        y: {
                          duration: 6 + idx * 0.4,
                          repeat: Infinity,
                          ease: "easeInOut",
                        },
                        opacity: { duration: 0.7, delay: idx * 0.07 },
                      }
                }
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </p>
        </div>
      </div>

      {/* 2. INTERACTIVE THREE.JS 3D SCULPTURE & GRID STRICTLY BEHIND THE VIDEO */}
      <Hero3DCanvas scrubProgressRef={targetProgressRef} />
      <ArchitecturalGridOverlay className="z-[1] opacity-45" />

      {/* 3. SCROLL-CONTROLLED MONOCHROME VIDEO IN FRONT OF BACKGROUND ANIMATION (NO AUTOPLAY / NO LOOP) */}
      <div
        ref={videoWrapRef}
        className="hero-video-stage-mask pointer-events-none absolute inset-0 z-[2] flex items-end justify-center overflow-hidden will-change-transform"
      >
        <div className="relative h-full w-full">
          <Image
            src="/media/rawat-hero-poster.jpg"
            alt="RAWAT monochrome cinematic studio portrait"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_10%] grayscale contrast-[1.24] brightness-[0.76]"
          />

          {!posterFallbackOnly && (
            <video
              ref={videoRef}
              key={videoSrc}
              src={videoSrc}
              poster="/media/rawat-hero-poster.jpg"
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              onError={() => setVideoFailed(true)}
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover object-[50%_10%] grayscale contrast-[1.24] brightness-[0.76]"
            />
          )}

          {/* Soft Black Rim Integration Around Center Subject */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 48% 72% at 50% 48%, rgba(0,0,0,0) 32%, rgba(0,0,0,0.45) 68%, rgba(0,0,0,0.88) 95%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.04) 24%, rgba(0,0,0,0.12) 68%, rgba(0,0,0,0.88) 100%)",
            }}
          />
          <div className="bg-noise absolute inset-0 opacity-25" />
        </div>
      </div>

      {/* 4. FOREGROUND LOOP ASYMMETRIC COMPOSITION */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 sm:px-6 lg:px-8">
        <div className="my-auto grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-8">
          {/* Left Concept Column: Human Creativity */}
          <div className="relative min-h-[132px] sm:min-h-[160px] md:col-span-6 lg:col-span-5">
            <div ref={introTextRef}>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-3.5 sm:space-y-4"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-[#FF2A2A]/35 bg-[#FF2A2A]/[0.08] px-3 py-1 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF2A2A] shadow-[0_0_8px_#FF2A2A]" />
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF2A2A]">
                    ALL-ROUND DEVELOPER
                  </span>
                </div>

                <p className="max-w-md font-sans text-xs font-medium uppercase leading-relaxed tracking-[0.06em] text-white/90 sm:text-sm">
                  {SITE_CONFIG.tagline} HUMAN CRAFT{" "}
                  <span className="serif-italic text-sm sm:text-base">meets</span>{" "}
                  ARTIFICIAL INTELLIGENCE.
                </p>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <MagneticWrapper strength={0.2}>
                    <button
                      type="button"
                      onClick={() => scrollTo("projects")}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-white px-5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-black transition-all duration-300 hover:bg-[#FF2A2A] hover:text-white hover:shadow-[0_0_24px_rgba(255,42,42,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2A2A]"
                    >
                      <span>{HERO_COPY.primaryCta}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </MagneticWrapper>

                  <MagneticWrapper strength={0.16}>
                    <button
                      type="button"
                      onClick={() => scrollTo("contact")}
                      className="liquid-glass-pill-btn hidden min-h-[42px] items-center gap-2 rounded-full px-5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white/90 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2A2A] sm:inline-flex"
                    >
                      <span>{HERO_COPY.secondaryCta}</span>
                    </button>
                  </MagneticWrapper>

                  {!posterFallbackOnly && (
                    <span className="liquid-glass-card inline-flex items-center gap-2 rounded-full px-3 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-white/80 sm:hidden">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FF2A2A]" />
                      SCROLL TO SCRUB ↓
                    </span>
                  )}
                </div>
              </motion.div>
            </div>

            {!posterFallbackOnly && (
              <div
                ref={midBeatRef}
                className="pointer-events-none invisible absolute inset-0 flex flex-col justify-center opacity-0"
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#FF2A2A]">
                  — CREATIVE TECHNOLOGY &amp; AI
                </p>
                <p className="mt-2 max-w-sm font-sans text-xs font-medium uppercase leading-relaxed tracking-[0.06em] text-white sm:text-sm">
                  COMBINING WEB SYSTEMS, INTELLIGENT AUTOMATION, AND CINEMATIC
                  CRAFT.
                </p>
              </div>
            )}
          </div>

          <div className="hidden md:block md:col-span-1 lg:col-span-4" />

          {/* Right Concept Column: Liquid Glass AI Preview Card + Studio Coordinate */}
          <motion.div
            ref={floatingProjectRef}
            initial={{ opacity: 0, x: 24, y: 12 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.72, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="hidden flex-col items-end gap-3 md:col-span-5 md:flex lg:col-span-3"
          >
            <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.22em] text-white/40">
              <span className="h-[1px] w-6 bg-white/25" />
              <span>AI LAB // 02</span>
            </div>
            <div className={prefersReducedMotion ? "" : "animate-float-gentle"}>
              <MagneticWrapper strength={0.14}>
                <button
                  type="button"
                  onClick={() => scrollTo("projects")}
                  data-cursor-label="WORK"
                  className="liquid-glass-card group relative w-[205px] rounded-[22px] p-2.5 text-left transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2A2A] lg:w-[238px]"
                >
                  <div className="relative z-10 h-32 w-full overflow-hidden rounded-[15px] border border-white/15 bg-black">
                    <ProjectPreviewArt variant={flagshipProject.previewVariant} />
                  </div>
                  <div className="relative z-10 flex items-center justify-between px-1.5 pt-2.5 pb-1">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FF2A2A] shadow-[0_0_8px_#FF2A2A]" />
                      RAWAT AI
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/50">
                      /SYSTEM
                    </span>
                  </div>
                </button>
              </MagneticWrapper>
            </div>
          </motion.div>
        </div>

        {/* Bottom Row: Signature RAWAT Brand Lockup + Scrub HUD + Glass Connect Pill */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-5">
          <div ref={fgTitleRef} className="space-y-1">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="font-mono text-[10px] font-bold tracking-[0.2em] text-white/45 sm:text-xs"
            >
              PORTFOLIO // 2026
            </motion.p>

            {/* Interactive Split-Letter Shimmer RAWAT Brand */}
            <div className="overflow-hidden py-0.5 sm:py-1">
              <h1
                ref={fgWordmarkRef}
                aria-label="RAWAT"
                data-cursor-label="RAWAT"
                className="inline-flex font-mono text-[clamp(3.35rem,14vw,8.6rem)] font-bold uppercase leading-[0.84] tracking-[-0.06em] sm:text-[clamp(4.2rem,11vw,8.6rem)]"
              >
                {RAWAT_LETTERS.map((char, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ y: "110%", opacity: 0, rotateX: -35 }}
                    animate={{ y: "0%", opacity: 1, rotateX: 0 }}
                    whileHover={
                      prefersReducedMotion
                        ? undefined
                        : {
                            y: -12,
                            scale: 1.07,
                            transition: {
                              type: "spring",
                              stiffness: 420,
                              damping: 18,
                            },
                          }
                    }
                    transition={{
                      duration: 0.78,
                      delay: 0.18 + idx * 0.065,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`inline-block cursor-default will-change-transform ${
                      idx >= 3
                        ? "text-[#FF2A2A] drop-shadow-[0_0_24px_rgba(255,42,42,0.35)]"
                        : "rawat-name-shimmer"
                    }`}
                  >
                    {char}
                  </motion.span>
                ))}
                <span className="font-mono text-[#FF2A2A]">.</span>
              </h1>
            </div>

            <motion.p
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.52 }}
              className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/55 sm:text-[10px] sm:tracking-[0.24em]"
            >
              {HERO_COPY.topLabel}
            </motion.p>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-2.5 sm:justify-end sm:gap-3.5">
            {!posterFallbackOnly && (
              <div
                ref={scrollCueRef}
                aria-hidden="true"
                className="liquid-glass-card hidden items-center gap-2.5 rounded-full px-3.5 py-2 transition-opacity duration-300 lg:inline-flex"
              >
                <span className="flex h-4 w-2 justify-center rounded-full border border-white/35 pt-0.5">
                  <span
                    className={`h-1 w-1 rounded-full bg-[#FF2A2A] ${
                      prefersReducedMotion ? "" : "animate-scroll-bead"
                    }`}
                  />
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/75">
                  SCROLL TO SCRUB
                </span>
              </div>
            )}

            {!posterFallbackOnly && (
              <div className="liquid-glass-card relative flex flex-col gap-1.5 rounded-2xl px-3.5 py-2">
                <div className="relative z-10 flex items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.16em] text-white/65">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF2A2A] shadow-[0_0_6px_#FF2A2A]" />
                    <span ref={scrubFrameRef}>FRAME 001 / {TOTAL_FRAMES}</span>
                  </span>
                  <span ref={scrubPercentRef} className="tabular-nums text-[#FF2A2A]">
                    00%
                  </span>
                </div>
                <div className="relative z-10 h-[2px] w-24 overflow-hidden rounded-full bg-white/15 sm:w-40">
                  <div
                    ref={scrubProgressBarRef}
                    style={{ transform: "scaleX(0)" }}
                    className="h-full w-full origin-left bg-gradient-to-r from-[#FF2A2A] to-white"
                  />
                </div>
              </div>
            )}

            {/* Liquid Glass Let's Talk Floating Card */}
            <motion.div
              ref={floatingProfileRef}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <MagneticWrapper strength={0.16}>
                <button
                  type="button"
                  onClick={() => scrollTo("contact")}
                  data-cursor-label="TALK"
                  className="liquid-glass-card group relative flex items-center gap-2.5 rounded-[22px] p-2 text-left transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2A2A] sm:gap-3.5 sm:p-2.5"
                >
                  <div className="relative z-10 h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-black sm:h-14 sm:w-14">
                    <Image
                      src="/media/rawat-portrait.jpg"
                      alt="RAWAT contact avatar"
                      fill
                      sizes="56px"
                      className="object-cover object-[50%_12%] grayscale contrast-125"
                    />
                  </div>

                  <div className="relative z-10 min-w-[100px] pr-1 sm:min-w-[126px]">
                    <span
                      aria-hidden="true"
                      className="absolute right-0 top-0.5 h-2 w-2 rounded-full bg-[#FF2A2A] shadow-[0_0_8px_#FF2A2A]"
                    />
                    <p className="font-mono text-[9px] lowercase tracking-[0.1em] text-white/50 sm:text-[10px]">
                      let&apos;s talk
                    </p>
                    <p className="mt-0.5 font-mono text-xs font-bold tracking-wider text-white sm:text-sm">
                      RAWAT<span className="text-[#FF2A2A]">.</span>
                    </p>
                    <p className="font-sans text-[10px] font-medium text-[#FF2A2A] sm:text-[11px]">
                      All-Round Dev
                    </p>
                  </div>

                  <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-black transition-all duration-300 group-hover:bg-[#FF2A2A] group-hover:text-white sm:h-11 sm:w-11">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </button>
              </MagneticWrapper>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
