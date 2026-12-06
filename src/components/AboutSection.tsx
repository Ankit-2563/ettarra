"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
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
            translateY: [18, 0],
            opacity: [0.85, 1],
            duration: 640,
            delay: stagger(90),
            ease: "inOutCubic",
          });
          io.disconnect();
        }
      },
      { threshold: 0.14 }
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
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Portrait architectural café photograph */}
          <div data-about-reveal className="lg:col-span-5">
            <div className="relative aspect-[4/4.8] w-full overflow-hidden bg-[#f2efe9]">
              <Image
                src="/images/about-us/cafe-interior.avif"
                alt="Ettarra coffee house interior with pendant light, timber framing, and warm minimalist seating"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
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

              <div className="mt-8">
                <Link
                  href="/menu"
                  className="inline-flex min-h-[42px] items-center justify-center border border-[#1a1614]/25 px-6 py-2.5 text-xs font-medium tracking-[0.04em] text-[#1a1614] transition-colors hover:bg-[#1a1614] hover:text-[#faf8f5]"
                >
                  Explore café menu
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
