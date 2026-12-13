"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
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
  const introTextRef = useRef<HTMLDivElement>(null);
  const midBeatRef = useRef<HTMLDivElement>(null);
  const fgTitleRef = useRef<HTMLDivElement>(null);
  const fgWordmarkRef = useRef<HTMLHeadingElement>(null);
  const floatingProjectRef = useRef<HTMLDivElement>(null);
  const floatingProfileRef = useRef<HTMLDivElement>(null);

  const scrubProgressBarRef = useRef<HTMLDivElement>(null);
  const scrubPercentRef = useRef<HTMLSpanElement>(null);
  const scrubFrameRef = useRef<HTMLSpanElement>(null);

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
          { yPercent: -10, scale: 1.05, letterSpacing: "0.04em", ease: "none", duration: 1 },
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
          { y: -26, ease: "none", duration: 1 },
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
      className="relative flex h-[100svh] min-h-[580px] w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#C93B14] via-[#DF4B20] to-[#9E2A0B] pt-18 pb-4 sm:min-h-[640px] sm:pt-24 sm:pb-8"
    >
      {/* 1. STUDIO BURNT-ORANGE DEPTH + ANIMATED OVERSIZED BACKGROUND RAWAT */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute left-1/2 top-[44%] h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-75 blur-2xl sm:h-[600px] sm:w-[600px] sm:blur-[85px] lg:h-[760px] lg:w-[760px]"
          style={{
            background:
              "radial-gradient(circle, #FF6B3D 0%, #E84E24 45%, transparent 72%)",
          }}
        />

        {/* Animated individual oversized background RAWAT letters */}
        <div
          ref={bgWatermarkRef}
          className="absolute inset-x-0 top-[13%] flex justify-center sm:top-[10%] md:top-[7%]"
        >
          <p className="flex font-display text-[clamp(4.4rem,22vw,22.5rem)] font-bold uppercase leading-[0.82] tracking-[-0.04em] text-white/[0.14] select-none">
            {RAWAT_LETTERS.map((char, idx) => (
              <motion.span
                key={idx}
                initial={{ y: 24, opacity: 0 }}
                animate={
                  prefersReducedMotion
                    ? { y: 0, opacity: 1 }
                    : {
                        y: [0, idx % 2 === 0 ? -8 : 8, 0],
                        opacity: 1,
                      }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.5 }
                    : {
                        y: {
                          duration: 5.5 + idx * 0.4,
                          repeat: Infinity,
                          ease: "easeInOut",
                        },
                        opacity: { duration: 0.7, delay: idx * 0.08 },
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

      {/* 2. CENTRAL SCROLL-CONTROLLED VIDEO (NO AUTOPLAY / NO LOOP) */}
      <div
        ref={videoWrapRef}
        className="pointer-events-none absolute inset-0 z-[1] flex items-end justify-center overflow-hidden will-change-transform"
      >
        <div className="relative h-full w-full">
          <Image
            src="/media/rawat-hero-poster.jpg"
            alt="RAWAT studio portrait background"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_10%] contrast-[1.06] saturate-[0.92]"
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
              className="absolute inset-0 h-full w-full object-cover object-[50%_10%] contrast-[1.06] saturate-[0.92]"
            />
          )}

          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 46% 68% at 50% 48%, rgba(201,59,20,0.12) 22%, rgba(201,59,20,0.72) 60%, rgba(168,44,11,0.96) 90%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(201,59,20,0.5) 0%, rgba(201,59,20,0.06) 24%, rgba(201,59,20,0.14) 64%, rgba(10,9,9,0.58) 100%)",
            }}
          />
          <div className="bg-noise absolute inset-0 opacity-30" />
        </div>
      </div>

      {/* 3. FINE WHITE ARCHITECTURAL GRID + '+' INTERSECTION MARKERS */}
      <ArchitecturalGridOverlay className="z-[2]" />

      {/* 4. FOREGROUND EDITORIAL COMPOSITION */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 sm:px-6 lg:px-8">
        <div className="my-auto grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-8">
          <div className="relative min-h-[116px] sm:min-h-[145px] md:col-span-6 lg:col-span-4">
            <div ref={introTextRef}>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-3 sm:space-y-4"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/90 sm:tracking-[0.26em]">
                  — INDEPENDENT CREATOR • DEVELOPER
                </p>
                <p className="max-w-xs text-xs font-medium uppercase leading-relaxed tracking-[0.05em] text-white sm:text-sm sm:tracking-[0.06em]">
                  I BUILD DIGITAL EXPERIENCES THAT ARE MEANINGFUL, MODERN AND
                  IMPACTFUL.
                </p>
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <MagneticWrapper strength={0.2}>
                    <button
                      type="button"
                      onClick={() => scrollTo("projects")}
                      className="inline-flex min-h-[40px] items-center gap-2 border border-white bg-white px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0A0909] transition-all hover:bg-[#0A0909] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:tracking-[0.2em]"
                    >
                      <span>EXPLORE MY WORK</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </MagneticWrapper>

                  {!posterFallbackOnly && (
                    <span className="inline-flex items-center border border-white/25 bg-[#0A0909]/65 px-2.5 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white/90 backdrop-blur-sm sm:hidden">
                      SCROLL TO SCRUB VIDEO ↓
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
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#F3EAE3] sm:tracking-[0.26em]">
                  — CREATIVE TECHNOLOGY &amp; AI
                </p>
                <p className="mt-2 max-w-xs text-xs font-semibold uppercase leading-relaxed tracking-[0.06em] text-white sm:text-sm">
                  COMBINING WEB DEVELOPMENT, AI TOOLS, AND CINEMATIC VIDEO
                  CRAFT.
                </p>
              </div>
            )}
          </div>

          <div className="hidden md:block md:col-span-1 lg:col-span-5" />

          {/* Mid-Right White Floating Project Card */}
          <motion.div
            ref={floatingProjectRef}
            initial={{ opacity: 0, x: 24, y: 12 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.72, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="hidden justify-end md:col-span-5 md:flex lg:col-span-3"
          >
            <div className={prefersReducedMotion ? "" : "animate-float-gentle"}>
              <MagneticWrapper strength={0.14}>
                <button
                  type="button"
                  onClick={() => scrollTo("projects")}
                  data-cursor-label="WORK"
                  className="group w-[196px] bg-white p-2 text-left shadow-[0_24px_60px_rgba(10,9,9,0.45)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white lg:w-[235px]"
                >
                  <div className="relative h-32 w-full overflow-hidden bg-[#0A0909]">
                    <ProjectPreviewArt variant={flagshipProject.previewVariant} />
                  </div>
                  <div className="flex items-center justify-between pt-2.5 pb-1 px-1">
                    <span className="inline-flex items-center gap-1.5 font-heading text-[11px] font-bold uppercase tracking-wider text-[#0A0909]">
                      <Sparkles
                        className={`h-3 w-3 text-[#D94318] ${
                          prefersReducedMotion ? "" : "animate-slow-spin"
                        }`}
                      />
                      RAWAT AI
                    </span>
                    <span className="font-mono text-[10px] text-[#0A0909]/65">
                      /Web &amp; AI
                    </span>
                  </div>
                </button>
              </MagneticWrapper>
            </div>
          </motion.div>
        </div>

        {/* Bottom Row: Signature Animated RAWAT Name + Telemetry + Let's Talk Widget */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-5">
          <div ref={fgTitleRef} className="space-y-1">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="font-mono text-[11px] font-medium tracking-[0.12em] text-white sm:text-xs"
            >
              ©2026
            </motion.p>

            {/* Signature Kinetic Split-Letter Interactive Shimmer RAWAT Name */}
            <div className="overflow-hidden py-0.5 sm:py-1">
              <h1
                ref={fgWordmarkRef}
                aria-label="RAWAT"
                data-cursor-label="RAWAT"
                className="inline-flex font-display text-[clamp(3.35rem,14vw,9.4rem)] font-bold uppercase leading-[0.82] tracking-[-0.04em] sm:text-[clamp(4.2rem,11.5vw,9.4rem)]"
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
                    className="rawat-name-shimmer inline-block cursor-default will-change-transform drop-shadow-[0_12px_30px_rgba(10,9,9,0.35)]"
                  >
                    {char}
                  </motion.span>
                ))}
              </h1>
            </div>

            <motion.p
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.52 }}
              className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F3EAE3] sm:text-[10px] sm:tracking-[0.24em]"
            >
              CREATIVE DEVELOPER &amp; DIGITAL CREATOR
            </motion.p>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-2.5 sm:justify-end sm:gap-4">
            {!posterFallbackOnly && (
              <div className="flex flex-col gap-1 border border-white/25 bg-[#0A0909]/85 px-2.5 py-1.5 backdrop-blur-md sm:gap-1.5 sm:px-3.5 sm:py-2">
                <div className="flex items-center justify-between gap-3 font-mono text-[8px] uppercase tracking-[0.16em] text-[#F3EAE3] sm:gap-4 sm:text-[9px] sm:tracking-[0.18em]">
                  <span ref={scrubFrameRef}>FRAME 001 / {TOTAL_FRAMES}</span>
                  <span ref={scrubPercentRef} className="tabular-nums text-[#FF6B3D]">
                    00%
                  </span>
                </div>
                <div className="h-[3px] w-24 overflow-hidden bg-white/15 sm:w-40">
                  <div
                    ref={scrubProgressBarRef}
                    style={{ transform: "scaleX(0)" }}
                    className="h-full w-full origin-left bg-gradient-to-r from-[#FF6B3D] to-white"
                  />
                </div>
              </div>
            )}

            {/* Executive Obsidian Profile / Let's Talk Floating Card */}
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
                  className="group flex items-center gap-2.5 border border-white/20 bg-[#0A0909] p-2 text-left shadow-[0_24px_60px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:-translate-y-1 hover:border-[#FF6B3D]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:gap-3.5 sm:p-2.5"
                >
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden bg-[#121010] sm:h-14 sm:w-14">
                    <Image
                      src="/media/rawat-portrait.jpg"
                      alt="RAWAT contact avatar"
                      fill
                      sizes="56px"
                      className="object-cover object-[50%_12%]"
                    />
                  </div>

                  <div className="relative min-w-[100px] pr-1 sm:min-w-[120px]">
                    <span
                      aria-hidden="true"
                      className={`absolute right-0 top-0 font-mono text-[10px] leading-none text-[#FF6B3D] sm:text-[11px] ${
                        prefersReducedMotion ? "" : "animate-slow-spin"
                      }`}
                    >
                      ✻
                    </span>
                    <p className="font-mono text-[9px] text-[#B2A8A1] sm:text-[10px]">
                      Let&apos;s Talk
                    </p>
                    <p className="mt-0.5 font-heading text-xs font-bold text-white sm:text-sm">
                      RAWAT
                    </p>
                    <p className="font-sans text-[10px] font-medium text-[#FF6B3D] sm:text-[11px]">
                      Creative Developer
                    </p>
                  </div>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-white text-[#0A0909] transition-colors duration-300 group-hover:bg-[#E84E24] group-hover:text-white sm:h-11 sm:w-11">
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
