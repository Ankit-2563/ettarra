"use client";

import React, { useMemo, useState } from "react";
import {
  BrewMethod,
  COFFEES,
  CoffeeProduct,
  RoastLevel,
} from "@/data/coffees";
import { FilterDropdown } from "./FilterDropdown";
import { ProductGridCard } from "./ProductGridCard";

const ROAST_TABS: ("All" | RoastLevel)[] = [
  "All",
  "Light Filter",
  "Medium Omni",
  "Dark Espresso",
];

const BREW_OPTIONS: ("All" | BrewMethod)[] = [
  "All",
  "Pour-Over",
  "Filter",
  "Espresso",
  "Moka Pot",
  "French Press",
];

interface CollectionSceneProps {
  onQuickView: (coffee: CoffeeProduct) => void;
}

export function CollectionScene({ onQuickView }: CollectionSceneProps) {
  const [roastFilter, setRoastFilter] = useState<"All" | RoastLevel>("All");
  const [brewFilter, setBrewFilter] = useState<"All" | BrewMethod>("All");

  const filtered = useMemo(() => {
    return COFFEES.filter((coffee) => {
      const matchesRoast =
        roastFilter === "All" || coffee.roastLevel === roastFilter;
      const matchesBrew =
        brewFilter === "All" || coffee.brewMethods.includes(brewFilter);
      return matchesRoast && matchesBrew;
    });
  }, [roastFilter, brewFilter]);

  return (
    <section
      id="collection"
      aria-label="Coffee collection"
      className="w-full bg-[#faf8f5] py-20 text-[#1a1614] sm:py-28"
    >
      <div className="w-full px-[1.5rem] sm:px-[3rem] lg:px-[6rem]">
        <h2 className="font-display text-3xl leading-[1.2] font-normal tracking-[-0.015em] text-[#1a1614] sm:text-4xl lg:text-[2.75rem]">
          {ROAST_TABS.map((tab, idx) => {
            const label = tab === "All" ? "All Coffee" : tab;
            const active = roastFilter === tab;
            return (
              <React.Fragment key={tab}>
                <button
                  type="button"
                  onClick={() => setRoastFilter(tab)}
                  className={`transition-colors cursor-pointer ${
                    active
                      ? "text-[#1a1614]"
                      : "text-[#9c938b] hover:text-[#1a1614]"
                  }`}
                >
                  {label}
                </button>
                {idx < ROAST_TABS.length - 1 && (
                  <span className="text-[#9c938b]">, </span>
                )}
              </React.Fragment>
            );
          })}
        </h2>

        <div className="mt-8 flex flex-wrap items-center gap-4 border-b border-[#1a1614]/10 pb-3">
          <FilterDropdown
            label="Roast"
            value={roastFilter}
            options={ROAST_TABS}
            onChange={setRoastFilter}
          />
          <FilterDropdown
            label="Brew"
            value={brewFilter}
            options={BREW_OPTIONS}
            onChange={setBrewFilter}
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((coffee) => (
            <ProductGridCard
              key={coffee.id}
              coffee={coffee}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
