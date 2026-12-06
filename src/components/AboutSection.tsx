"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { animate, stagger } from "animejs";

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
            translateY: [18, 0],
            opacity: [0.85, 1],
            duration: 620,
            delay: stagger(80),
            ease: "inOutCubic",
          });
          io.disconnect();
        }
      },
      { threshold: 0.12 }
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
        {/* Top wide panoramic image */}
        <div
          data-about-reveal
          className="relative aspect-[16/7] w-full overflow-hidden rounded-[6px] bg-[#f2efe9] sm:aspect-[16/6]"
        >
          <Image
            src="/images/roaster-drum.jpg"
            alt="Cast-iron coffee roaster drum and copper cooling tray inside Ettarra roastery"
            fill
            sizes="(max-width: 768px) 100vw, 90vw"
            className="object-cover"
          />
        </div>

        {/* Middle asymmetric editorial statement */}
        <div
          data-about-reveal
          className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12"
        >
          <h2 className="font-display text-2xl leading-[1.25] font-normal tracking-[-0.015em] text-[#1a1614] sm:text-3xl lg:col-span-7 lg:text-[2.35rem]">
            For the Ettarra siblings, An’na and Tam’ma, coffee is nostalgia,
            warmth, and comfort in a cup.
          </h2>

          <p className="text-xs leading-relaxed text-[#6b6159] sm:text-sm lg:col-span-4 lg:col-start-9">
            More than a beverage, as it is for most coffee lovers, it is a
            daily ritual rooted in South-Indian estates and shared across the
            counter.
          </p>
        </div>

        {/* Bottom 3-column architectural row */}
        <div
          data-about-reveal
          className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-4">
            <h3 className="inline-block border-b border-[#1a1614]/60 pb-1 text-xs font-medium text-[#1a1614]">
              About Ettarra
            </h3>
            <p className="mt-6 max-w-[26ch] font-display text-xl leading-[1.35] font-normal text-[#1a1614] sm:text-2xl">
              Western brews borrowed from South-Indian coffee beans for you.
            </p>
          </div>

          <div className="space-y-4 text-xs leading-relaxed text-[#6b6159] sm:text-sm lg:col-span-4">
            <h3 className="inline-block border-b border-[#1a1614]/60 pb-1 text-xs font-medium text-[#1a1614]">
              Our House
            </h3>
            <p className="pt-2">
              Every lot begins in the shade-grown hills of Chikmagalur, Araku
              Valley, and the Nilgiris, where single-estate cherries are
              harvested at peak ripeness and roasted in small drum batches.
            </p>
            <p>
              Whether pulled as a syrupy espresso, brewed slow through a V60, or
              poured in a traditional brass dabarah, each cup carries the warmth
              of home.
            </p>
          </div>

          <div className="lg:col-span-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] bg-[#f2efe9]">
              <Image
                src="/images/hero-roastery.jpg"
                alt="Ceramic pour-over dripper and stoneware espresso cup in warm morning light"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
