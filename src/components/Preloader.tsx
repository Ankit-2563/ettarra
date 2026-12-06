"use client";

import React, { useEffect, useRef, useState } from "react";
import { createTimeline } from "animejs/timeline";

export function Preloader() {
  const [done, setDone] = useState(false);
  const backdropRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const backdrop = backdropRef.current;
    const wordmark = wordmarkRef.current;
    if (!backdrop || !wordmark) return;

    const navTarget = document.getElementById("navbar-brand-target");

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      const id = window.setTimeout(() => setDone(true), 150);
      return () => window.clearTimeout(id);
    }

    if (navTarget) {
      navTarget.style.opacity = "0";
    }

    // Center of viewport (where wordmark starts) -> center of h-16 (64px) navbar = 32px from top
    const wordRect = wordmark.getBoundingClientRect();
    const startCenterX = window.innerWidth / 2;
    const startCenterY = window.innerHeight / 2;

    let targetCenterX = startCenterX;
    let targetCenterY = 32;
    let targetScale = 22 / Math.max(wordRect.height, 48);

    if (navTarget) {
      const navRect = navTarget.getBoundingClientRect();
      targetCenterX = navRect.left + navRect.width / 2;
      targetCenterY = navRect.top + navRect.height / 2;
      if (wordRect.height > 0 && navRect.height > 0) {
        targetScale = navRect.height / wordRect.height;
      }
    }

    const dx = targetCenterX - startCenterX;
    const dy = targetCenterY - startCenterY;

    const ritualEl = document.getElementById("ritual");
    const landsOnLight = ritualEl
      ? ritualEl.getBoundingClientRect().top <= 64
      : window.scrollY > window.innerHeight * 1.8;

    const tl = createTimeline({
      defaults: { ease: "inOutCubic" },
    })
      // 1. Reveal wordmark in center of coffee-brown screen
      .add(wordmark, {
        opacity: [0, 1],
        translateY: [14, 0],
        duration: 280,
      })
      // 2. Fly wordmark up into the exact center of the navbar while backdrop stays solid
      .add(
        wordmark,
        {
          translateX: [0, dx],
          translateY: [0, dy],
          scale: [1, targetScale],
          ...(landsOnLight ? { color: ["#f4efe6", "#1a1614"] } : {}),
          duration: 520,
          ease: "inOutExpo",
        },
        "+=120"
      )
      // 3. Once wordmark is seated in the navbar, dissolve the coffee-brown backdrop
      .add(
        backdrop,
        {
          opacity: [1, 0],
          duration: 320,
          ease: "inOutCubic",
          onComplete: () => {
            if (navTarget) {
              navTarget.style.opacity = "";
            }
            setDone(true);
          },
        },
        "-=140"
      );

    return () => {
      if (navTarget) {
        navTarget.style.opacity = "";
      }
      tl.revert();
    };
  }, []);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center"
    >
      <div
        ref={backdropRef}
        className="pointer-events-auto absolute inset-0 bg-[#4b2e20]"
      />

      <span
        ref={wordmarkRef}
        style={{ opacity: 0 }}
        className="relative z-10 block origin-center font-display text-5xl font-normal tracking-[0.02em] text-[#f4efe6] sm:text-6xl will-change-transform"
      >
        ettarra
      </span>
    </div>
  );
}
