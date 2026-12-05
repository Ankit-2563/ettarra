"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { animate, stagger } from "animejs";
import { CheckIcon } from "./Icons";

interface FilterDropdownProps<T extends string> {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (next: T) => void;
  align?: "left" | "right";
  direction?: "down" | "up";
  bordered?: boolean;
}

export function FilterDropdown<T extends string>({
  label,
  value,
  options,
  onChange,
  align = "left",
  direction = "down",
  bordered = false,
}: FilterDropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const chevronRef = useRef<SVGSVGElement>(null);
  const hasMountedRef = useRef(false);
  const listboxId = useId();

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  useEffect(() => {
    const menu = menuRef.current;
    const chevron = chevronRef.current;
    if (!menu || !chevron) return;

    const optionItems = menu.querySelectorAll("[data-dropdown-item]");
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const initialY = direction === "up" ? 6 : -6;
    const closeY = direction === "up" ? 4 : -4;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      menu.style.opacity = "0";
      menu.style.transform = `translateY(${initialY}px) scale(0.97)`;
      return;
    }

    if (prefersReduced) {
      menu.style.opacity = open ? "1" : "0";
      menu.style.transform = "none";
      chevron.style.transform = open ? "rotate(180deg)" : "rotate(0deg)";
      return;
    }

    if (open) {
      const aMenu = animate(menu, {
        opacity: [0, 1],
        translateY: [initialY, 0],
        scale: [0.97, 1],
        duration: 280,
        ease: "inOutCubic",
      });
      const aItems = animate(optionItems, {
        opacity: [0, 1],
        translateY: [direction === "up" ? 4 : -4, 0],
        duration: 240,
        delay: stagger(24, { start: 30 }),
        ease: "inOutCubic",
      });
      const aChev = animate(chevron, {
        rotate: 180,
        duration: 260,
        ease: "inOutCubic",
      });
      return () => {
        aMenu.pause();
        aItems.pause();
        aChev.pause();
      };
    } else {
      const aMenu = animate(menu, {
        opacity: 0,
        translateY: closeY,
        scale: 0.98,
        duration: 180,
        ease: "inOutCubic",
      });
      const aChev = animate(chevron, {
        rotate: 0,
        duration: 200,
        ease: "inOutCubic",
      });
      return () => {
        aMenu.pause();
        aChev.pause();
      };
    }
  }, [open, direction]);

  return (
    <div ref={rootRef} className="relative inline-block">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex items-center gap-1.5 text-xs text-[#6b6159] transition-colors hover:text-[#1a1614] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#1a1614]/40 cursor-pointer ${
          bordered
            ? "min-h-[36px] border border-[#1a1614]/15 bg-[#faf8f5] px-3 py-1.5 hover:bg-[#f2efe9]"
            : "min-h-[34px] rounded-[4px] px-2 py-1 hover:bg-[#1a1614]/[0.04]"
        }`}
      >
        <span>{label}:</span>
        <span className="font-medium text-[#1a1614]">{value}</span>
        <svg
          ref={chevronRef}
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="ml-0.5 h-3 w-3 text-[#6b6159]"
        >
          <path d="M4 6l4 4 4-4" />
        </svg>
      </button>

      <ul
        id={listboxId}
        ref={menuRef}
        role="listbox"
        aria-label={label}
        aria-hidden={!open}
        className={`absolute z-30 min-w-[196px] rounded-[6px] border border-[#1a1614]/10 bg-white/95 p-1.5 backdrop-blur-md shadow-[0_14px_34px_-10px_rgba(26,22,20,0.14),0_2px_6px_-1px_rgba(26,22,20,0.05)] ${
          align === "right" ? "right-0" : "left-0"
        } ${
          direction === "up"
            ? "bottom-full mb-2 origin-bottom"
            : "top-full mt-2 origin-top"
        } ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {options.map((opt) => {
          const selected = opt === value;
          return (
            <li
              key={opt}
              data-dropdown-item
              role="option"
              aria-selected={selected}
            >
              <button
                type="button"
                tabIndex={open ? 0 : -1}
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-[4px] px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                  selected
                    ? "bg-[#f4f2ee] font-medium text-[#1a1614]"
                    : "text-[#544b45] hover:bg-[#f4f2ee]/60 hover:text-[#1a1614]"
                }`}
              >
                <span>{opt}</span>
                {selected && (
                  <CheckIcon className="h-3.5 w-3.5 text-[#1a1614]" />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
