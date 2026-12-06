"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { animate } from "animejs/animation";
import { onScroll } from "animejs/events";
import { stagger } from "animejs/utils";

const RITUAL_COLUMNS = [
  {
    title: "Precision in every pour",
    body: "Ninety-three degrees and a thirty-six-second bloom, weighed to the tenth of a gram before water meets grounds.",
    image: "/images/hero-roastery.avif",
    alt: "Ceramic pour-over dripper on a glass carafe and stoneware espresso cup in warm morning light",
  },
  {
    title: "Small-batch drum roasting",
    body: "Twelve-kilogram cast-iron batches profiled for sweetness, rested forty-eight hours, and cupped blind on the bar.",
    image: "/images/roaster-drum.avif",
    alt: "Cast-iron coffee roaster drum releasing freshly roasted beans into a copper cooling tray",
  },
  {
    title: "Direct from Indian estates",
    body: "Single-origin micro-lots from Chikmagalur, Araku Valley, and the Nilgiris, sealed at peak aroma.",
    image: "/images/coffee-ratnagiri.avif",
    alt: "Unbleached kraft pouch of single-estate Ratnagiri coffee resting on pale limestone beside roasted beans",
  },
];

export function RitualScene() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const items = section.querySelectorAll("[data-ritual-col]");
    const media = section.querySelectorAll("[data-ritual-media]");

    // Scroll-linked subtle vertical parallax on the 3 ritual images
    const scrollObserver = onScroll({
      target: section,
      enter: "top bottom",
      leave: "bottom top",
      sync: 0.2,
    });

    const aParallax =
      media.length > 0
        ? animate(media, {
            translateY: [10, -10],
            scale: [1.04, 1],
            ease: "inOutSine",
            autoplay: scrollObserver,
          })
        : null;

    let played = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (played) return;
        if (entries.some((entry) => entry.isIntersecting)) {
          played = true;
          if (items.length > 0) {
            animate(items, {
              translateY: [22, 0],
              opacity: [0.8, 1],
              duration: 680,
              delay: stagger(100),
              ease: "inOutCubic",
            });
          }
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    io.observe(section);
    return () => {
      io.disconnect();
      aParallax?.revert();
      scrollObserver.revert();
    };
  }, []);

  return (
    <section
      id="ritual"
      ref={sectionRef}
      aria-label="The coffee ritual"
      className="w-full bg-[#faf8f5] py-20 text-[#1a1614] sm:py-28 lg:py-32"
    >
      <div className="w-full px-[1.5rem] sm:px-[3rem] lg:px-[6rem]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-7 lg:gap-8">
          {RITUAL_COLUMNS.map((col) => (
            <article key={col.title} data-ritual-col className="flex flex-col">
              <div className="relative aspect-[4/4.35] w-full overflow-hidden rounded-none bg-[#ede8de]">
                <div
                  data-ritual-media
                  className="relative h-full w-full will-change-transform"
                >
                  <Image
                    src={col.image}
                    alt={col.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-in-out hover:scale-[1.03]"
                  />
                </div>
              </div>
              <h2 className="mt-5 max-w-[16ch] font-display text-xl leading-[1.25] font-normal text-[#1a1614] sm:text-2xl">
                {col.title}
              </h2>
              <p className="mt-2.5 max-w-[34ch] text-sm leading-relaxed text-[#6b6159]">
                {col.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
