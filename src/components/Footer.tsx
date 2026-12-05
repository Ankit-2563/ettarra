import React from "react";

export function Footer() {
  return (
    <footer className="border-t border-[#1a1614]/10 bg-[#faf8f5] py-12 text-xs text-[#6b6159]">
      <div className="flex w-full flex-col justify-between gap-6 px-[1.5rem] sm:flex-row sm:items-center sm:px-[3rem] lg:px-[6rem]">
        <a
          href="#"
          className="font-display text-xl font-normal tracking-[0.02em] text-[#1a1614]"
        >
          ettarra
        </a>

        <nav aria-label="Footer" className="flex flex-wrap gap-6">
          <a href="#ritual" className="transition-colors hover:text-[#1a1614]">
            Ritual
          </a>
          <a href="#collection" className="transition-colors hover:text-[#1a1614]">
            Shop
          </a>
        </nav>

        <p>© 2026 Ettarra Coffee Roasters · Bandra West, Mumbai</p>
      </div>
    </footer>
  );
}
