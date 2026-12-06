"use client";

import React, { useEffect, useRef } from "react";
import { animate, onScroll } from "animejs";

export function OpeningFilmScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const title = titleRef.current;
    if (!section || !video || !title) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const scrollObserver = onScroll({
      target: section,
      enter: "top top",
      leave: "bottom top",
      sync: 0.25,
    });

    const aVideo = animate(video, {
      scale: [1, 1.06],
      ease: "inOutSine",
      autoplay: scrollObserver,
    });

    const aTitle = animate(title, {
      opacity: [1, 0],
      translateY: [0, -28],
      ease: "inOutCubic",
      autoplay: scrollObserver,
    });

    return () => {
      aVideo.revert();
      aTitle.revert();
      scrollObserver.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Opening film"
      className="relative h-dvh w-full overflow-hidden bg-[#1a1411]"
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/images/hero-roastery.avif"
        className="absolute inset-0 h-full w-full object-cover brightness-105 will-change-transform"
      >
        <source src="/videos/coffee-hero-warm.webm" type="video/webm" />
        <source src="/videos/coffee-hero-warm.mp4" type="video/mp4" />
      </video>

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
        aria-hidden="true"
        className="absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-3 text-[#f4efe6]/80"
      >
        <span className="text-[10px] font-medium tracking-[0.22em] uppercase">
          Scroll
        </span>
        <span className="h-8 w-px bg-[#f4efe6]/55" />
      </div>
    </section>
  );
}
