"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate } from "animejs/animation";
import { onScroll } from "animejs/events";

export function OpeningFilmScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const pulseLineRef = useRef<HTMLSpanElement>(null);
  const [mountVideo, setMountVideo] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const startVideo = () => {
      if (!cancelled) setMountVideo(true);
    };

    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(startVideo, { timeout: 900 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(id);
      };
    }

    const timer = globalThis.setTimeout(startVideo, 600);
    return () => {
      cancelled = true;
      globalThis.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const title = titleRef.current;
    const scrollHint = scrollHintRef.current;
    const pulseLine = pulseLineRef.current;
    if (!section || !title || !scrollHint || !pulseLine) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    // Timer-driven gentle breathing pulse on the scroll indicator line
    const aPulse = animate(pulseLine, {
      scaleY: [0.55, 1],
      opacity: [0.4, 0.9],
      duration: 1600,
      loop: true,
      alternate: true,
      ease: "inOutSine",
    });

    const scrollObserver = onScroll({
      target: section,
      enter: "top top",
      leave: "bottom top",
      sync: 0.22,
    });

    const aVideo = video
      ? animate(video, {
          scale: [1, 1.07],
          ease: "inOutSine",
          autoplay: scrollObserver,
        })
      : null;

    const aTitle = animate(title, {
      opacity: [1, 0],
      translateY: [0, -32],
      ease: "inOutCubic",
      autoplay: scrollObserver,
    });

    const aHint = animate(scrollHint, {
      opacity: [1, 0],
      translateY: [0, 14],
      ease: "inOutCubic",
      autoplay: scrollObserver,
    });

    return () => {
      aPulse.revert();
      aVideo?.revert();
      aTitle.revert();
      aHint.revert();
      scrollObserver.revert();
    };
  }, [mountVideo]);

  return (
    <section
      ref={sectionRef}
      aria-label="Opening film"
      className="relative h-dvh w-full overflow-hidden bg-[#1a1411]"
    >
      <Image
        src="/images/hero-roastery.avif"
        alt="Ettarra pour-over dripper and stoneware espresso cup"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover brightness-105"
      />

      {mountVideo && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover brightness-105 will-change-transform"
        >
          <source src="/videos/coffee-hero-warm.webm" type="video/webm" />
          <source src="/videos/coffee-hero-warm.mp4" type="video/mp4" />
        </video>
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#1a1411]/30 via-[#1a1411]/18 to-[#1a1411]/40"
      />

      <div
        ref={titleRef}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center will-change-transform"
      >
        <h1 className="font-display text-4xl leading-[0.98] font-normal tracking-[-0.015em] text-[#f4efe6] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
          CONSIDERED,
          <br />
          EVERY CUP.
        </h1>
      </div>

      <div
        ref={scrollHintRef}
        aria-hidden="true"
        className="absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-3 text-[#f4efe6]/85 will-change-transform"
      >
        <span className="text-[10px] font-medium tracking-[0.22em] uppercase">
          Scroll
        </span>
        <span
          ref={pulseLineRef}
          className="h-8 w-px origin-top bg-[#f4efe6]/60 will-change-transform"
        />
      </div>
    </section>
  );
}
