"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate } from "animejs/animation";
import { onScroll } from "animejs/events";
import { stagger } from "animejs/utils";
import { CheckIcon } from "./Icons";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const confirmRef = useRef<HTMLDivElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const imgWrap = imageWrapRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const items = section.querySelectorAll("[data-contact-reveal]");

    const scrollObserver = onScroll({
      target: section,
      enter: "top bottom",
      leave: "bottom top",
      sync: 0.2,
    });

    const aImg = imgWrap
      ? animate(imgWrap, {
          scale: [1.05, 1],
          translateY: [10, -10],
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
              translateY: [18, 0],
              opacity: [0.82, 1],
              duration: 640,
              delay: stagger(85),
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
      aImg?.revert();
      scrollObserver.revert();
    };
  }, []);

  useEffect(() => {
    const el = confirmRef.current;
    if (!submitted || !el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const anim = animate(el, {
      opacity: [0.3, 1],
      translateY: [8, 0],
      duration: 340,
      ease: "inOutCubic",
    });

    return () => {
      anim.pause();
    };
  }, [submitted]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-label="Contact Ettarra"
      className="w-full bg-[#faf8f5] py-20 text-[#1a1614] sm:py-28"
    >
      <div className="w-full px-[1.5rem] sm:px-[3rem] lg:px-[6rem]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Heading + concise form + social links */}
          <div
            data-contact-reveal
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <h2 className="font-display text-4xl leading-[1.1] font-normal tracking-[-0.02em] text-[#1a1614] sm:text-5xl">
                Contact us
              </h2>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#6b6159]">
                Get in touch with us for any enquiries, wholesale beans, and
                questions.
              </p>

              {submitted ? (
                <div
                  ref={confirmRef}
                  role="status"
                  className="mt-8 border border-[#1a1614]/12 bg-[#f2efe9] p-6"
                >
                  <div className="flex items-center gap-2 text-[#4b2e20]">
                    <CheckIcon className="h-4 w-4" />
                    <h3 className="font-display text-lg font-normal text-[#1a1614]">
                      Message received
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#544b45]">
                    Thank you, {name}. We will reply to{" "}
                    <span className="font-medium text-[#1a1614]">{email}</span>{" "}
                    shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage("");
                    }}
                    className="mt-4 inline-flex min-h-[36px] items-center justify-center border border-[#1a1614]/25 px-4 py-1.5 text-xs font-medium text-[#1a1614] transition-colors hover:bg-[#1a1614] hover:text-[#faf8f5] cursor-pointer"
                  >
                    Send another note
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-8 max-w-sm space-y-3"
                >
                  <div>
                    <label htmlFor="contact-name" className="sr-only">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="Name"
                      className="h-11 w-full rounded-none border border-[#1a1614]/20 bg-[#faf8f5] px-3.5 text-sm text-[#1a1614] placeholder:text-[#6b6159] transition-colors focus:border-[#1a1614] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="sr-only">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="Email"
                      className="h-11 w-full rounded-none border border-[#1a1614]/20 bg-[#faf8f5] px-3.5 text-sm text-[#1a1614] placeholder:text-[#6b6159] transition-colors focus:border-[#1a1614] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="sr-only">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="Message"
                      className="w-full resize-none rounded-none border border-[#1a1614]/20 bg-[#faf8f5] p-3.5 text-sm text-[#1a1614] placeholder:text-[#6b6159] transition-colors focus:border-[#1a1614] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs text-[#8f3d24]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="flex min-h-[42px] w-full items-center justify-center rounded-none bg-[#1a1614] px-5 py-2.5 text-xs font-medium tracking-[0.04em] text-[#faf8f5] transition-colors duration-200 ease-in-out hover:bg-[#4b2e20] cursor-pointer"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-xs font-medium text-[#1a1614]">
              <a
                href="https://www.instagram.com/ettarra_coffee/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-65"
              >
                Instagram
              </a>
              <a
                href="https://www.facebook.com/ettarra.coffee/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-65"
              >
                Facebook
              </a>
              <a
                href="https://open.spotify.com/playlist/7gS59Rc2bmpgQCh5LOwagR?si=083a56b06f4a4b89&nd=1&dlsi=88d8261818714de9"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-65"
              >
                Spotify
              </a>
            </div>
          </div>

          {/* Right column: 2x2 structured details + wide light-palette image */}
          <div
            data-contact-reveal
            className="flex flex-col justify-between lg:col-span-7"
          >
            <dl className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <dt className="text-xs text-[#6b6159]">general inquiries</dt>
                <dd className="mt-1.5 space-y-0.5 text-sm font-medium text-[#1a1614]">
                  <a
                    href="mailto:roastery@ettarra.in"
                    className="block hover:opacity-70"
                  >
                    roastery@ettarra.in
                  </a>
                  <span className="block tabular-nums">+91 22 2600 4210</span>
                </dd>
              </div>

              <div>
                <dt className="text-xs text-[#6b6159]">wholesale</dt>
                <dd className="mt-1.5 text-sm font-medium text-[#1a1614]">
                  <a
                    href="mailto:beans@ettarra.in"
                    className="hover:opacity-70"
                  >
                    beans@ettarra.in
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs text-[#6b6159]">slow bar hours</dt>
                <dd className="mt-1.5 space-y-0.5 text-sm font-medium text-[#1a1614]">
                  <span className="block">Daily, 07:30 to 21:00</span>
                  <span className="block text-[#544b45]">Friday cupping 16:00</span>
                </dd>
              </div>

              <div>
                <dt className="text-xs text-[#6b6159]">address</dt>
                <dd className="mt-1.5 text-sm font-medium text-[#1a1614]">
                  14 Zig Zag Road, Pali Hill,
                  <br />
                  Bandra West, Mumbai 400050
                </dd>
              </div>
            </dl>

            <div className="relative mt-10 aspect-[16/7.6] w-full overflow-hidden rounded-none bg-[#f2efe9]">
              <div
                ref={imageWrapRef}
                className="relative h-full w-full will-change-transform"
              >
                <Image
                  src="/images/contact-cafe.avif"
                  alt="Warm sunlit minimalist café seating with pale plaster walls, oak bench, and globe pendant lights"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
