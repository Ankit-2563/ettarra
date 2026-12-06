"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  calculatePriceINR,
  CoffeeProduct,
  GRIND_OPTIONS,
  GrindOption,
  WEIGHT_OPTIONS,
  WeightGrams,
} from "@/data/coffees";
import { useCart } from "@/context/CartContext";
import { useQuickView } from "@/context/QuickViewContext";
import { CheckIcon } from "./Icons";

interface ProductGridCardProps {
  coffee: CoffeeProduct;
}

export function ProductGridCard({ coffee }: ProductGridCardProps) {
  const { addItem } = useCart();
  const { openQuickView } = useQuickView();
  const [weight, setWeight] = useState<WeightGrams>(250);
  const [grind, setGrind] = useState<GrindOption>("Whole Bean");
  const [quickOpen, setQuickOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const priceINR = calculatePriceINR(coffee.basePriceINR, weight);

  const handleAdd = () => {
    addItem(coffee, weight, grind, 1);
    setJustAdded(true);
    window.setTimeout(() => {
      setJustAdded(false);
      setQuickOpen(false);
    }, 1100);
  };

  return (
    <article data-product-card className="group flex flex-col">
      <div
        onMouseLeave={() => setQuickOpen(false)}
        className="relative aspect-[4/4.6] w-full overflow-hidden bg-[#f2efe9]"
      >
        <span className="absolute top-3.5 left-3.5 z-10 text-[10px] font-medium tracking-[0.12em] uppercase text-[#6b6159]">
          {coffee.batchLabel}
        </span>

        <button
          type="button"
          onClick={() => openQuickView(coffee)}
          aria-label={`Inspect ${coffee.name} roast profile`}
          className="relative flex h-full w-full items-center justify-center p-6 sm:p-8 cursor-pointer"
        >
          <Image
            src={coffee.image}
            alt={coffee.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`object-contain p-6 transition-transform duration-300 ease-in-out drop-shadow-[0_18px_26px_rgba(26,22,20,0.14)] ${
              quickOpen
                ? "-translate-y-[15%] scale-[0.78]"
                : "md:group-hover:-translate-y-[15%] md:group-hover:scale-[0.78] md:group-focus-within:-translate-y-[15%] md:group-focus-within:scale-[0.78]"
            }`}
          />
        </button>

        <button
          type="button"
          onClick={() => setQuickOpen((prev) => !prev)}
          aria-expanded={quickOpen}
          className="absolute right-3.5 bottom-3.5 z-10 bg-[#faf8f5]/90 px-2.5 py-1 text-[10px] font-medium tracking-[0.1em] uppercase text-[#1a1614] transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 cursor-pointer"
        >
          {quickOpen ? "Close" : "Quick add"}
        </button>

        <div
          className={`absolute inset-x-0 bottom-0 z-20 border-t border-[#1a1614]/10 bg-[#faf8f5] transition-transform duration-300 ease-in-out ${
            quickOpen
              ? "translate-y-0"
              : "translate-y-full md:group-hover:translate-y-0 md:group-focus-within:translate-y-0"
          }`}
        >
          <div className="px-4 py-3 text-center text-[11px] text-[#6b6159] border-b border-[#1a1614]/10">
            Select Size &amp; Grind
          </div>

          <div className="grid grid-cols-2 gap-3 px-4 py-3 text-xs text-[#1a1614]">
            <div className="space-y-1.5">
              {WEIGHT_OPTIONS.map((opt) => (
                <label
                  key={opt.grams}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="radio"
                    name={`weight-${coffee.id}`}
                    checked={weight === opt.grams}
                    onChange={() => setWeight(opt.grams)}
                    className="h-3 w-3 accent-[#1a1614]"
                  />
                  <span className="tabular-nums">{opt.label}</span>
                </label>
              ))}
            </div>

            <div className="space-y-1.5">
              {GRIND_OPTIONS.slice(0, 3).map((g) => (
                <label
                  key={g}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="radio"
                    name={`grind-${coffee.id}`}
                    checked={grind === g}
                    onChange={() => setGrind(g)}
                    className="h-3 w-3 accent-[#1a1614]"
                  />
                  <span>{g}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="flex min-h-[40px] w-full items-center justify-center gap-2 bg-[#1a1614] px-4 py-2.5 text-xs font-medium text-[#faf8f5] transition-colors hover:bg-[#322b27] cursor-pointer"
          >
            {justAdded ? (
              <>
                <CheckIcon className="h-3.5 w-3.5" />
                <span>Added to Bag</span>
              </>
            ) : (
              <span className="tabular-nums">Add to Bag (₹{priceINR})</span>
            )}
          </button>
        </div>
      </div>

      <div className="pt-3.5">
        <button
          type="button"
          onClick={() => openQuickView(coffee)}
          className="text-left text-xs font-semibold tracking-[0.06em] uppercase text-[#1a1614] hover:text-[#4b2e20] transition-colors cursor-pointer"
        >
          {coffee.name}
        </button>
        <p className="mt-1 text-xs text-[#6b6159]">
          {coffee.tastingNotes.join(", ")}
        </p>
        <p className="mt-1.5 text-xs font-medium text-[#1a1614] tabular-nums">
          From ₹{coffee.basePriceINR}
        </p>
      </div>
    </article>
  );
}
