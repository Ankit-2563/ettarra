"use client";

import React, { useEffect, useRef } from "react";
import { animate } from "animejs/animation";
import { onScroll } from "animejs/events";

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const observer = onScroll({
      target: document.documentElement,
      enter: "top top",
      leave: "bottom bottom",
      sync: 0.15,
    });

    const anim = animate(bar, {
      scaleX: [0, 1],
      ease: "inOutSine",
      autoplay: observer,
    });

    return () => {
      anim.revert();
      observer.revert();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
    >
      <div
        ref={barRef}
        style={{ transform: "scaleX(0)" }}
        className="h-full w-full origin-left bg-[#4b2e20]/80 will-change-transform"
      />
    </div>
  );
}
