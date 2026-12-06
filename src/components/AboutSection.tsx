"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { animate } from "animejs/animation";
import { onScroll } from "animejs/events";
import { stagger } from "animejs/utils";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const photo = photoRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const items = section.querySelectorAll("[data-about-reveal]");

    const scrollObserver = onScroll({
      target: section,
      enter: "top bottom",
      leave: "bottom top",
      sync: 0.2,
    });

    const aPhoto = photo
      ? animate(photo, {
          scale: [1.06, 1],
          translateY: [12, -12],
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
              translateY: [20, 0],
              opacity: [0.82, 1],
              duration: 680,
              delay: stagger(95),
              ease: "inOutCubic",
            });
          }
          io.disconnect();
        }
      },
      { threshold: 0.14 }
    );

    io.observe(section);
    return () => {
      io.disconnect();
      aPhoto?.revert();
      scrollObserver.revert();
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="About Ettarra"
      className="w-full border-t border-[#1a1614]/10 bg-[#faf8f5] py-20 text-[#1a1614] sm:py-28"
    >
      <div className="w-full px-[1.5rem] sm:px-[3rem] lg:px-[6rem]">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Portrait architectural café photograph */}
          <div data-about-reveal className="lg:col-span-5">
            <div className="relative aspect-[4/4.8] w-full overflow-hidden bg-[#f2efe9]">
              <div
                ref={photoRef}
                className="relative h-full w-full will-change-transform"
              >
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

          {/* Right: Editorial typographic composition */}
          <div
            data-about-reveal
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <span className="inline-block border-b border-[#1a1614]/60 pb-1 text-xs font-medium tracking-[0.06em] uppercase text-[#1a1614]">
                About Ettarra
              </span>

              <h2 className="mt-6 max-w-[18ch] font-display text-3xl leading-[1.14] font-normal tracking-[-0.02em] text-[#1a1614] sm:text-4xl lg:text-[3.1rem]">
                Nostalgia, warmth, and comfort in a cup.
              </h2>

              <p className="mt-6 max-w-[52ch] text-base leading-[1.7] text-[#544b45] sm:text-lg">
                For the Ettarra siblings, An’na and Tam’ma, coffee is more than
                a beverage, as it is for most coffee lovers. Ettarra, the coffee
                house is just that: western brews borrowed from South-Indian
                coffee beans for you.
              </p>
            </div>

            <div className="mt-12 border-t border-[#1a1614]/12 pt-8">
              <dl className="grid grid-cols-1 gap-6 text-xs sm:grid-cols-3">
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
                    Western brews, Indian beans
                  </dd>
                </div>
                <div>
                  <dt className="tracking-[0.08em] uppercase text-[#6b6159]">
                    Coffee House
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-[#1a1614]">
                    Pali Hill, Bandra West
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
