"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { animate } from "animejs/animation";
import { stagger } from "animejs/utils";
import { useCart } from "@/context/CartContext";
import { CloseIcon, MenuIcon } from "./Icons";

const NAV_LINKS = [
  { href: "/#ritual", id: "ritual", label: "Ritual" },
  { href: "/#about", id: "about", label: "About" },
  { href: "/#collection", id: "collection", label: "Shop" },
  { href: "/menu", id: null, label: "Menu" },
  { href: "/#contact", id: "contact", label: "Contact" },
];

export function Navbar() {
  const { totalItems, openCart } = useCart();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const mobilePanelRef = useRef<HTMLElement>(null);
  const hasMountedRef = useRef(false);

  const onLightSurface = pathname !== "/" || scrolledPastHero;

  useEffect(() => {
    if (pathname !== "/") return;

    const updateSurface = () => {
      const ritualEl = document.getElementById("ritual");
      if (!ritualEl) {
        setScrolledPastHero(window.scrollY > window.innerHeight * 1.8);
        return;
      }
      const rect = ritualEl.getBoundingClientRect();
      setScrolledPastHero(rect.top <= 64);
    };

    updateSurface();
    window.addEventListener("scroll", updateSurface, { passive: true });
    window.addEventListener("resize", updateSurface, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateSurface);
      window.removeEventListener("resize", updateSurface);
    };
  }, [pathname]);

  useEffect(() => {
    const panel = mobilePanelRef.current;
    if (!panel) return;

    const links = panel.querySelectorAll("[data-mobile-nav-item]");
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      panel.style.opacity = "0";
      panel.style.visibility = "hidden";
      panel.style.transform = "translateY(-10px)";
      return;
    }

    if (prefersReduced) {
      panel.style.visibility = mobileOpen ? "visible" : "hidden";
      panel.style.opacity = mobileOpen ? "1" : "0";
      panel.style.transform = "none";
      return;
    }

    if (mobileOpen) {
      panel.style.visibility = "visible";
      const aPanel = animate(panel, {
        opacity: [0, 1],
        translateY: [-10, 0],
        duration: 300,
        ease: "inOutCubic",
      });
      const aLinks = animate(links, {
        opacity: [0, 1],
        translateY: [-6, 0],
        duration: 280,
        delay: stagger(35, { start: 40 }),
        ease: "inOutCubic",
      });
      return () => {
        aPanel.pause();
        aLinks.pause();
      };
    } else {
      const aPanel = animate(panel, {
        opacity: 0,
        translateY: -10,
        duration: 220,
        ease: "inOutCubic",
        onComplete: () => {
          panel.style.visibility = "hidden";
        },
      });
      return () => {
        aPanel.pause();
      };
    }
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string | null
  ) => {
    setMobileOpen(false);
    if (!id || pathname !== "/") return;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        onLightSurface
          ? "border-b border-[#1a1614]/10 bg-[#faf8f5]/95 text-[#1a1614] backdrop-blur-md"
          : "bg-gradient-to-b from-[#1a1411]/45 to-transparent text-[#f4efe6]"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-6 focus:z-50 focus:bg-[#1a1614] focus:text-[#faf8f5] focus:px-4 focus:py-2 focus:text-xs"
      >
        Skip to main content
      </a>

      <div className="grid h-[72px] w-full grid-cols-3 items-center px-[1.5rem] sm:px-[3rem] lg:px-[6rem]">
        {/* Left: Navigation links / mobile menu */}
        <div className="flex items-center">
          <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.id)}
                className="text-sm font-normal tracking-[0.02em] opacity-85 transition-opacity hover:opacity-100"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <CloseIcon className="h-[18px] w-[18px]" />
            ) : (
              <MenuIcon className="h-[18px] w-[18px]" />
            )}
          </button>
        </div>

        {/* Center: Wordmark target for preloader handoff */}
        <div className="flex justify-center">
          <Link
            id="navbar-brand-target"
            href="/"
            className="font-display text-[28px] leading-none font-normal tracking-[0.02em] transition-opacity hover:opacity-75 sm:text-[30px]"
          >
            ettarra
          </Link>
        </div>

        {/* Right: Quiet Bag trigger */}
        <div className="flex justify-end">
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open shopping bag, ${totalItems} ${totalItems === 1 ? "item" : "items"}`}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-normal tracking-[0.02em] opacity-85 transition-opacity hover:opacity-100 cursor-pointer"
          >
            <span>Bag</span>
            <span className="tabular-nums">({totalItems})</span>
          </button>
        </div>
      </div>

      {/* Animated mobile drawer */}
      <nav
        id="mobile-nav-panel"
        ref={mobilePanelRef}
        aria-label="Mobile"
        aria-hidden={!mobileOpen}
        className={`absolute inset-x-0 top-full border-t px-[1.5rem] py-4 shadow-lg md:hidden will-change-transform ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        } ${
          onLightSurface
            ? "border-[#1a1614]/10 bg-[#faf8f5] text-[#1a1614]"
            : "border-[#f4efe6]/15 bg-[#1a1411]/95 text-[#f4efe6] backdrop-blur-md"
        }`}
      >
        <ul className="flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.label} data-mobile-nav-item>
              <Link
                href={link.href}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={(e) => handleNavClick(e, link.id)}
                className="block py-2.5 text-sm font-normal border-b border-current/10 last:border-b-0"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
