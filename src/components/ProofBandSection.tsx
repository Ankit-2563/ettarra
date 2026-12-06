"use client";

import React, { useEffect, useRef } from "react";
import { animate } from "animejs/animation";
import { onScroll } from "animejs/events";
import { stagger } from "animejs/utils";

const STATEMENT_WORDS = [
  "Ettarra",
  "pours",
  "South-Indian",
  "estate",
  "coffee",
  "into",
  "modern",
  "western",
  "brews,",
  "featured",
  "in",
  "Mumbai",
  "Foodie",
  "and",
  "CurlyTales,",
  "and",
  "loved",
  "across",
  "Bandra",
  "every",
  "morning.",
];

const METRICS = [
  {
    id: "rating",
    target: 4.9,
    decimals: 1,
    suffix: "/5",
    fallback: "4.9/5",
    label: "Zomato rating",
  },
  {
    id: "cups",
    target: 25000,
    decimals: 0,
    suffix: "+",
    fallback: "25,000+",
    label: "Cups Served",
  },
  {
    id: "chips",
    target: 29000,
    decimals: 0,
    suffix: "+",
    fallback: "29,000+",
    label: "Bowls Banana chips served",
  },
];

export function ProofBandSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const metricRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      wordRefs.current.forEach((el) => {
        if (el) el.style.opacity = "1";
      });
      return;
    }

    const words = wordRefs.current.filter(Boolean) as HTMLSpanElement[];
    const scrollObserver = onScroll({
      target: section,
      enter: "top 85%",
      leave: "top 25%",
      sync: 0.15,
    });

    const aWords = animate(words, {
      opacity: [0.42, 1],
      duration: 600,
      delay: stagger(28),
      ease: "inOutCubic",
      autoplay: scrollObserver,
    });

    let counted = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (counted) return;
        if (entries.some((entry) => entry.isIntersecting)) {
          counted = true;
          METRICS.forEach((metric, idx) => {
            const el = metricRefs.current[idx];
            if (!el) return;
            const state = { val: 0 };
            animate(state, {
              val: metric.target,
              duration: 900,
              delay: idx * 90,
              ease: "inOutCubic",
              onUpdate: () => {
                if (metric.decimals > 0) {
                  el.textContent = `${state.val.toFixed(metric.decimals)}${metric.suffix}`;
                } else {
                  el.textContent = `${Math.round(state.val).toLocaleString("en-IN")}${metric.suffix}`;
                }
              },
            });
          });
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    io.observe(section);
    return () => {
      io.disconnect();
      aWords.revert();
      scrollObserver.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Guest reception and press"
      className="w-full bg-[#4b2e20] py-24 text-[#faf8f5] sm:py-32"
    >
      <div className="w-full px-[1.5rem] sm:px-[3rem] lg:px-[6rem]">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#faf8f5]/80">
            Featured in Mumbai Foodie, CurlyTales.
          </p>

          <h2 className="mt-8 font-display text-2xl leading-[1.24] font-normal tracking-[-0.01em] text-[#faf8f5] sm:text-4xl lg:text-[2.65rem]">
            {STATEMENT_WORDS.map((word, index) => (
              <React.Fragment key={`${word}-${index}`}>
                <span
                  ref={(el) => {
                    wordRefs.current[index] = el;
                  }}
                  style={{ opacity: 0.42 }}
                >
                  {word}
                </span>
                {index < STATEMENT_WORDS.length - 1 ? " " : ""}
              </React.Fragment>
            ))}
          </h2>
        </div>

        <dl className="mx-auto mt-16 grid max-w-4xl grid-cols-1 divide-y divide-[#faf8f5]/15 border-t border-[#faf8f5]/15 pt-10 text-center sm:mt-20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {METRICS.map((metric, idx) => (
            <div
              key={metric.id}
              className="flex flex-col items-center px-4 py-6 sm:py-2"
            >
              <dd className="order-1">
                <span
                  ref={(el) => {
                    metricRefs.current[idx] = el;
                  }}
                  className="font-sans text-4xl font-semibold tracking-[-0.02em] text-[#faf8f5] tabular-nums sm:text-5xl"
                >
                  {metric.fallback}
                </span>
              </dd>
              <dt className="order-2 mt-2.5 font-display text-sm tracking-[0.02em] text-[#faf8f5]/85 sm:text-base">
                {metric.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
