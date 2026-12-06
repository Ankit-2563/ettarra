"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { CoffeeProduct } from "@/data/coffees";
import { Preloader } from "./Preloader";
import { Navbar } from "./Navbar";
import { OpeningFilmScene } from "./OpeningFilmScene";
import { RitualScene } from "./RitualScene";
import { AboutSection } from "./AboutSection";
import { CollectionScene } from "./CollectionScene";
import { Footer } from "./Footer";

const ProductModal = dynamic(
  () => import("./ProductModal").then((m) => m.ProductModal),
  { ssr: false }
);

const CartDrawer = dynamic(
  () => import("./CartDrawer").then((m) => m.CartDrawer),
  { ssr: false }
);

export function EttarraStorefront() {
  const [selectedCoffee, setSelectedCoffee] = useState<CoffeeProduct | null>(
    null
  );

  return (
    <>
      <Preloader />
      <Navbar />
      <main id="main-content" className="flex-1">
        <OpeningFilmScene />
        <RitualScene />
        <AboutSection />
        <CollectionScene onQuickView={setSelectedCoffee} />
      </main>
      <Footer />
      {selectedCoffee && (
        <ProductModal
          coffee={selectedCoffee}
          onClose={() => setSelectedCoffee(null)}
        />
      )}
      <CartDrawer />
    </>
  );
}
