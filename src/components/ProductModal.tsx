"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate } from "animejs/animation";
import {
  calculatePriceINR,
  CoffeeProduct,
  GRIND_OPTIONS,
  GrindOption,
  WEIGHT_OPTIONS,
  WeightGrams,
} from "@/data/coffees";
import { useCart } from "@/context/CartContext";
import { CloseIcon } from "./Icons";
import { FilterDropdown } from "./FilterDropdown";

interface ProductModalProps {
  coffee: CoffeeProduct | null;
  onClose: () => void;
}

export function ProductModal({ coffee, onClose }: ProductModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);
  const { addItem } = useCart();

  const [weight, setWeight] = useState<WeightGrams>(250);
  const [grind, setGrind] = useState<GrindOption>("Whole Bean");
  const targetPrice = coffee ? calculatePriceINR(coffee.basePriceINR, weight) : 0;
  const [displayPrice, setDisplayPrice] = useState<number>(targetPrice);
  const prevPriceRef = useRef<number>(targetPrice);

  useEffect(() => {
    const from = prevPriceRef.current;
    const to = targetPrice;
    prevPriceRef.current = to;
    if (from === to) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const id = window.requestAnimationFrame(() => setDisplayPrice(to));
      return () => window.cancelAnimationFrame(id);
    }

    const counter = { val: from };
    const anim = animate(counter, {
      val: to,
      duration: 360,
      ease: "inOutCubic",
      onUpdate: () => {
        setDisplayPrice(Math.round(counter.val));
      },
    });

    return () => {
      anim.pause();
    };
  }, [targetPrice]);

  const handleClose = () => {
    setWeight(250);
    setGrind("Whole Bean");
    onClose();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (coffee) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [coffee]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const r = dialog.getBoundingClientRect();
    pressedOutsideRef.current =
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const r = dialog.getBoundingClientRect();
    const outside =
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom;
    if (pressedOutsideRef.current && outside) {
      handleClose();
    }
    pressedOutsideRef.current = false;
  };

  if (!coffee) {
    return <dialog ref={dialogRef} className="hidden" />;
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="product-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="m-auto w-[calc(100%-2rem)] max-w-3xl overflow-visible border border-[#1a1614]/15 bg-[#faf8f5] p-0 text-[#1a1614] shadow-2xl"
    >
      <div className="grid grid-cols-1 md:grid-cols-12">
        <div className="relative min-h-[260px] border-b border-[#1a1614]/10 bg-[#f2efe9] md:col-span-5 md:min-h-[460px] md:border-r md:border-b-0">
          <Image
            src={coffee.image}
            alt={coffee.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 320px"
            className="object-contain p-8 drop-shadow-[0_16px_16px_rgba(0,0,0,0.04)]"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1
                  id="product-modal-title"
                  className="font-display text-2xl font-normal text-[#1a1614] sm:text-3xl"
                >
                  {coffee.name}
                </h1>
                <p className="mt-1 text-xs text-[#6b6159]">
                  {coffee.estate}, {coffee.region}
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close roast profile"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#1a1614]/15 text-[#6b6159] hover:bg-[#f2efe9] hover:text-[#1a1614] cursor-pointer shrink-0"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#544b45]">
              {coffee.description}
            </p>

            <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-[#1a1614]/10 py-4 text-xs sm:grid-cols-3">
              <div>
                <dt className="text-[#6b6159]">Process</dt>
                <dd className="mt-0.5 font-medium text-[#1a1614]">
                  {coffee.process}
                </dd>
              </div>
              <div>
                <dt className="text-[#6b6159]">Varietal</dt>
                <dd className="mt-0.5 font-medium text-[#1a1614]">
                  {coffee.varietal}
                </dd>
              </div>
              <div>
                <dt className="text-[#6b6159]">Elevation</dt>
                <dd className="mt-0.5 font-medium text-[#1a1614] tabular-nums">
                  {coffee.elevation}
                </dd>
              </div>
            </dl>

            <div className="mt-5">
              <p className="text-xs font-medium text-[#1a1614]">
                Barista dial-in recipe
              </p>
              <dl className="mt-2 grid grid-cols-5 gap-2 border border-[#1a1614]/10 bg-[#f2efe9] p-3 text-xs">
                <div>
                  <dt className="text-[#6b6159]">Dose</dt>
                  <dd className="mt-0.5 font-mono text-[#1a1614] tabular-nums">
                    {coffee.brewRecipe.dose}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#6b6159]">Water</dt>
                  <dd className="mt-0.5 font-mono text-[#1a1614] tabular-nums">
                    {coffee.brewRecipe.water}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#6b6159]">Temp</dt>
                  <dd className="mt-0.5 font-mono text-[#1a1614] tabular-nums">
                    {coffee.brewRecipe.tempC}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#6b6159]">Time</dt>
                  <dd className="mt-0.5 font-mono text-[#1a1614] tabular-nums">
                    {coffee.brewRecipe.time}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#6b6159]">Ratio</dt>
                  <dd className="mt-0.5 font-mono text-[#1a1614] tabular-nums">
                    {coffee.brewRecipe.ratio}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t border-[#1a1614]/10 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                role="group"
                aria-label="Select bag weight"
                className="flex border border-[#1a1614]/15"
              >
                {WEIGHT_OPTIONS.map((opt) => {
                  const active = weight === opt.grams;
                  return (
                    <button
                      key={opt.grams}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setWeight(opt.grams)}
                      className={`min-h-[36px] px-3 text-xs font-medium tabular-nums cursor-pointer ${
                        active
                          ? "bg-[#1a1614] text-[#faf8f5]"
                          : "text-[#544b45] hover:bg-[#f2efe9]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <FilterDropdown
                label="Grind"
                value={grind}
                options={GRIND_OPTIONS}
                onChange={setGrind}
                align="right"
                direction="up"
                bordered
              />
            </div>

            <button
              type="button"
              onClick={() => {
                addItem(coffee, weight, grind, 1);
                handleClose();
              }}
              className="flex min-h-[44px] w-full items-center justify-between bg-[#1a1614] px-5 py-3 text-sm font-medium text-[#faf8f5] transition-colors hover:bg-[#4b2e20] cursor-pointer"
            >
              <span>Add to Bag</span>
              <span className="font-mono tabular-nums">₹{displayPrice}</span>
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
