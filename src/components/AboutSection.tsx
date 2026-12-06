"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { animate } from "animejs/animation";
import { stagger } from "animejs/utils";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const items = section.querySelectorAll("[data-about-reveal]");
    if (items.length === 0) return;

    let played = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (played) return;
        if (entries.some((entry) => entry.isIntersecting)) {
          played = true;
          animate(items, {
            translateY: [16, 0],
            opacity: [0.85, 1],
            duration: 600,
            delay: stagger(90),
            ease: "inOutCubic",
          });
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    io.observe(section);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="About Ettarra"
      className="w-full border-t border-[#1a1614]/10 bg-[#faf8f5] py-20 text-[#1a1614] sm:py-28"
    >
      <div className="w-full px-[1.5rem] sm:px-[3rem] lg:px-[6rem]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div data-about-reveal className="lg:col-span-7">
            <h2 className="font-display text-3xl leading-[1.15] font-normal tracking-[-0.015em] text-[#1a1614] sm:text-4xl lg:text-[2.75rem]">
              About Ettarra
            </h2>

            <p className="mt-6 max-w-[54ch] text-lg leading-[1.65] text-[#1a1614]/85 sm:text-xl">
              For the Ettarra siblings, An’na and Tam’ma, coffee is more than a
              beverage, as it is for most coffee lovers. It is nostalgia,
              warmth, and comfort in a cup. Ettarra, the coffee house is just
              that—western brews borrowed from South-Indian coffee beans for
              you.
            </p>

            <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-[#1a1614]/10 pt-6 text-xs sm:grid-cols-2">
              <div>
                <dt className="tracking-[0.08em] uppercase text-[#6b6159]">
                  Founders
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-[#1a1614]">
                  An’na &amp; Tam’ma
                </dd>
              </div>
              <div>
                <dt className="tracking-[0.08em] uppercase text-[#6b6159]">
                  Approach
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-[#1a1614]">
                  Western brews from South-Indian beans
                </dd>
              </div>
            </dl>
          </div>

          <div data-about-reveal className="lg:col-span-5">
            <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[4px] bg-[#f2efe9]">
              <Image
                src="/images/about-us/cafe-interior.avif"
                alt="Ettarra coffee house interior with pendant light, timber framing, and warm minimalist seating"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
