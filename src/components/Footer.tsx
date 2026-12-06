"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate } from "animejs/animation";
import { stagger } from "animejs/utils";
import { CheckIcon } from "./Icons";

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-3.5 w-3.5"
    >
      <rect x="3" y="3" width="14" height="14" rx="4" />
      <circle cx="10" cy="10" r="3.2" />
      <circle cx="14.2" cy="5.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-3.5 w-3.5"
    >
      <circle cx="10" cy="10" r="7.2" />
      <path d="M2.8 10h14.4M10 2.8c2 2.1 2.8 4.6 2.8 7.2S12 15.1 10 17.2C8 15.1 7.2 12.6 7.2 10S8 4.9 10 2.8Z" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-3.5 w-3.5"
    >
      <path d="M10 17.2s5.2-4.6 5.2-8.8a5.2 5.2 0 1 0-10.4 0c0 4.2 5.2 8.8 5.2 8.8Z" />
      <circle cx="10" cy="8.4" r="1.8" />
    </svg>
  );
}

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "submitted">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const cols = footer.querySelectorAll("[data-footer-slide]");
    const wordmark = footer.querySelector("[data-footer-wordmark]");

    let played = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (played) return;
        if (entries.some((e) => e.isIntersecting)) {
          played = true;
          if (cols.length > 0) {
            animate(cols, {
              translateY: [24, 0],
              opacity: [0.35, 1],
              duration: 620,
              delay: stagger(75),
              ease: "inOutCubic",
            });
          }
          if (wordmark) {
            animate(wordmark, {
              translateY: [48, 0],
              opacity: [0.2, 1],
              duration: 820,
              delay: 120,
              ease: "inOutCubic",
            });
          }
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    io.observe(footer);
    return () => io.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setErrorMessage("Enter a valid email address.");
      return;
    }
    setStatus("submitted");
    setErrorMessage("");
  };

  return (
    <footer
      ref={footerRef}
      className="border-t border-[#1a1614]/10 bg-[#faf8f5] pt-16 pb-8 text-[#1a1614] sm:pt-24"
    >
      <div className="w-full px-[1.5rem] sm:px-[3rem] lg:px-[6rem]">
        {/* Top row: Newsletter left, 3 link columns right */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div data-footer-slide className="lg:col-span-5">
            <p className="max-w-sm text-xs leading-relaxed tracking-[0.08em] uppercase text-[#6b6159]">
              Sign up for Tuesday roast notes (10% off your first bag)
            </p>

            {status === "submitted" ? (
              <div
                role="status"
                className="mt-4 inline-flex min-h-[44px] items-center gap-2.5 border border-[#1a1614]/15 bg-[#f2efe9] px-4 py-2.5 text-sm text-[#1a1614]"
              >
                <CheckIcon className="h-4 w-4 text-[#4b2e20]" />
                <span>
                  Subscribed <span className="font-medium">{email}</span>
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-4 max-w-sm">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <div className="flex items-center">
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    aria-invalid={status === "error"}
                    aria-describedby={
                      status === "error" ? "footer-newsletter-error" : undefined
                    }
                    placeholder="Email address"
                    className="h-11 flex-1 rounded-none border border-[#1a1614]/25 bg-[#faf8f5] px-4 text-sm text-[#1a1614] placeholder:text-[#6b6159] transition-colors focus:border-[#1a1614] focus:outline-none focus-visible:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to Tuesday roast notes"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-none bg-[#1a1614] text-[#faf8f5] transition-colors hover:bg-[#4b2e20] focus-visible:outline-2 focus-visible:outline-[#1a1614] focus-visible:outline-offset-2 cursor-pointer"
                  >
                    <ArrowRightIcon />
                  </button>
                </div>
                {status === "error" && (
                  <p
                    id="footer-newsletter-error"
                    role="alert"
                    className="mt-2 text-xs text-[#6b6159]"
                  >
                    {errorMessage}
                  </p>
                )}
              </form>
            )}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div data-footer-slide>
              <h3 className="text-xs font-medium tracking-[0.08em] uppercase text-[#6b6159]">
                Shop
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#1a1614]">
                <li>
                  <a href="#collection" className="hover:opacity-65 transition-opacity">
                    All Coffee
                  </a>
                </li>
                <li>
                  <a href="#collection" className="hover:opacity-65 transition-opacity">
                    Light Filter
                  </a>
                </li>
                <li>
                  <a href="#collection" className="hover:opacity-65 transition-opacity">
                    Medium Omni
                  </a>
                </li>
                <li>
                  <a href="#collection" className="hover:opacity-65 transition-opacity">
                    Dark Espresso
                  </a>
                </li>
              </ul>
            </div>

            <div data-footer-slide>
              <h3 className="text-xs font-medium tracking-[0.08em] uppercase text-[#6b6159]">
                Ettarra
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#1a1614]">
                <li>
                  <Link href="/menu" className="hover:opacity-65 transition-opacity">
                    Café Menu
                  </Link>
                </li>
                <li>
                  <Link href="/#ritual" className="hover:opacity-65 transition-opacity">
                    The Ritual
                  </Link>
                </li>
                <li>
                  <Link href="/#about" className="hover:opacity-65 transition-opacity">
                    About Ettarra
                  </Link>
                </li>
                <li>
                  <a
                    href="mailto:roastery@ettarra.in"
                    className="hover:opacity-65 transition-opacity"
                  >
                    roastery@ettarra.in
                  </a>
                </li>
              </ul>
            </div>

            <div data-footer-slide>
              <h3 className="text-xs font-medium tracking-[0.08em] uppercase text-[#6b6159]">
                Stay in touch
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#1a1614]">
                <li>
                  <a
                    href="#ritual"
                    className="inline-flex items-center gap-2 hover:opacity-65 transition-opacity"
                  >
                    <InstagramIcon />
                    <span>Instagram</span>
                  </a>
                </li>
                <li>
                  <a
                    href="#collection"
                    className="inline-flex items-center gap-2 hover:opacity-65 transition-opacity"
                  >
                    <GlobeIcon />
                    <span>Roast Ledger</span>
                  </a>
                </li>
                <li>
                  <a
                    href="#ritual"
                    className="inline-flex items-center gap-2 hover:opacity-65 transition-opacity"
                  >
                    <MapPinIcon />
                    <span>Bandra West</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Monumental wordmark spanning full container width in Playfair Display */}
        <div className="mt-14 overflow-hidden sm:mt-20">
          <div data-footer-wordmark className="will-change-transform">
            <svg
              viewBox="0 0 740 205"
              role="img"
              aria-label="ettarra"
              className="block h-auto w-full select-none overflow-visible"
            >
              <text
                x="370"
                y="176"
                textAnchor="middle"
                className="fill-[#1a1614] font-display text-[238px] font-normal tracking-[-0.03em]"
              >
                ettarra
              </text>
            </svg>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="mt-6 flex flex-col justify-between gap-3 border-t border-[#1a1614]/10 pt-6 text-[13px] text-[#6b6159] sm:flex-row sm:items-center">
          <p>© 2026 Ettarra Coffee Roasters. All rights reserved.</p>
          <p>
            Designed and Developed by{" "}
            <a
              href="https://kairosartifex.site"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 transition-colors hover:text-[#1a1614]"
            >
              Kairos Artifex
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
