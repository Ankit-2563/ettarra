"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { animate } from "animejs";

interface Milestone {
  id: string;
  label: string;
  displayValue: string;
  numericTarget: number | null;
  decimals?: number;
  suffix?: string;
  caption: string;
  detail: string;
  image: string;
  imageAlt: string;
}

const MILESTONES: Milestone[] = [
  {
    id: "cups",
    label: "Cups Served",
    displayValue: "25,000+",
    numericTarget: 25000,
    suffix: "+",
    caption: "Poured at our slow bar",
    detail:
      "From morning Anna Filter Kaapi in brass dabarahs to afternoon pour-overs and cortados.",
    image: "/images/hero-roastery.jpg",
    imageAlt: "Ceramic pour-over dripper and stoneware espresso cup in warm morning light",
  },
  {
    id: "chips",
    label: "Bowls Banana Chips Served",
    displayValue: "29,000+",
    numericTarget: 29000,
    suffix: "+",
    caption: "The table ritual",
    detail:
      "Thin-sliced, crisp Kerala-style banana chips served warm alongside every kaapi and cold brew.",
    image: "/images/coffee-ratnagiri.jpg",
    imageAlt: "Ettarra roasted coffee and warm stone café table",
  },
  {
    id: "rating",
    label: "Zomato Rating",
    displayValue: "4.9/5",
    numericTarget: 4.9,
    decimals: 1,
    suffix: "/5",
    caption: "Guest consensus",
    detail:
      "Consistently rated by neighborhood regulars across Bandra West and Pali Hill for hospitality and extraction.",
    image: "/images/roaster-drum.jpg",
    imageAlt: "Cast-iron coffee roaster drum and copper cooling tray",
  },
  {
    id: "press",
    label: "Featured In",
    displayValue: "Mumbai Foodie, CurlyTales.",
    numericTarget: null,
    caption: "City press & guides",
    detail:
      "Spotlit by Mumbai Foodie and CurlyTales for bringing South-Indian estate beans into contemporary western brews.",
    image: "/images/hero-roastery.jpg",
    imageAlt: "Ettarra coffee house slow bar setup",
  },
];

export function CommunityLedgerSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const stageContentRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>(MILESTONES[0].id);
  const [hasEntered, setHasEntered] = useState(false);

  const active =
    MILESTONES.find((m) => m.id === activeId) ?? MILESTONES[0];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setHasEntered(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    io.observe(section);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEntered) return;
    const counterEl = counterRef.current;
    const stageEl = stageContentRef.current;
    if (!counterEl || !stageEl) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      counterEl.textContent = active.displayValue;
      return;
    }

    const aStage = animate(stageEl, {
      opacity: [0.35, 1],
      translateY: [10, 0],
      duration: 380,
      ease: "inOutCubic",
    });

    if (active.numericTarget === null) {
      counterEl.textContent = active.displayValue;
      return () => {
        aStage.pause();
      };
    }

    const state = { val: 0 };
    const target = active.numericTarget;
    const decimals = active.decimals ?? 0;
    const suffix = active.suffix ?? "";

    const aCount = animate(state, {
      val: target,
      duration: 820,
      ease: "inOutCubic",
      onUpdate: () => {
        if (!counterRef.current) return;
        if (decimals > 0) {
          counterRef.current.textContent = `${state.val.toFixed(decimals)}${suffix}`;
        } else {
          counterRef.current.textContent = `${Math.round(state.val).toLocaleString("en-IN")}${suffix}`;
        }
      },
    });

    return () => {
      aStage.pause();
      aCount.pause();
    };
  }, [active, hasEntered]);

  return (
    <section
      ref={sectionRef}
      aria-label="Ettarra by the numbers and press"
      className="w-full border-t border-[#1a1614]/10 bg-[#faf8f5] py-20 text-[#1a1614] sm:py-28"
    >
      <div className="w-full px-[1.5rem] sm:px-[3rem] lg:px-[6rem]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Interactive 4-row hairline ledger */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h2 className="font-display text-3xl leading-[1.15] font-normal tracking-[-0.015em] text-[#1a1614] sm:text-4xl">
                Poured daily, remembered warmly.
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#6b6159]">
                Select any milestone from our coffee house ledger to inspect the
                craft behind the counter.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Ettarra milestones"
              className="mt-10 border-t border-[#1a1614]/12"
            >
              {MILESTONES.map((item) => {
                const selected = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveId(item.id)}
                    className={`group flex w-full items-baseline justify-between gap-4 border-b border-[#1a1614]/12 py-4 text-left transition-colors cursor-pointer ${
                      selected
                        ? "text-[#1a1614]"
                        : "text-[#8e837a] hover:text-[#1a1614]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full transition-colors ${
                          selected ? "bg-[#4b2e20]" : "bg-transparent"
                        }`}
                      />
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                    <span
                      className={`font-mono text-xs tabular-nums transition-colors ${
                        selected ? "text-[#4b2e20]" : "text-[#8e837a]"
                      }`}
                    >
                      {item.id === "press" ? "2 publications" : item.displayValue}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Tactile studio stage */}
          <div
            role="tabpanel"
            aria-label={active.label}
            className="relative flex min-h-[380px] flex-col justify-between overflow-hidden bg-[#f2efe9] p-7 sm:p-10 lg:col-span-7"
          >
            <div ref={stageContentRef} className="relative z-10 flex h-full flex-col justify-between gap-8">
              <div className="flex items-start justify-between gap-6">
                <div className="max-w-lg">
                  <p className="text-[11px] font-medium tracking-[0.1em] uppercase text-[#6b6159]">
                    {active.caption}
                  </p>
                  <div className="mt-4">
                    <span
                      ref={counterRef}
                      className={`block font-display font-normal tracking-[-0.025em] text-[#1a1614] tabular-nums ${
                        active.numericTarget === null
                          ? "text-3xl leading-[1.15] sm:text-5xl"
                          : "text-5xl leading-none sm:text-7xl"
                      }`}
                    >
                      {active.displayValue}
                    </span>
                  </div>
                </div>

                <div className="relative hidden h-28 w-24 shrink-0 overflow-hidden bg-[#faf8f5] sm:block">
                  <Image
                    src={active.image}
                    alt={active.imageAlt}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-[#1a1614]/12 pt-6 sm:flex-row sm:items-end">
                <p className="max-w-md text-sm leading-relaxed text-[#544b45]">
                  {active.detail}
                </p>
                <Link
                  href="/menu"
                  className="inline-flex min-h-[36px] shrink-0 items-center border border-[#1a1614]/20 px-4 py-2 text-xs font-medium text-[#1a1614] transition-colors hover:bg-[#1a1614] hover:text-[#faf8f5]"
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
