"use client";

import React, { useState } from "react";
import { CoffeeProduct } from "@/data/coffees";
import { Navbar } from "./Navbar";
import { Preloader } from "./Preloader";
import { OpeningFilmScene } from "./OpeningFilmScene";
import { RitualScene } from "./RitualScene";
import { AboutSection } from "./AboutSection";
import { CollectionScene } from "./CollectionScene";
import { CommunityLedgerSection } from "./CommunityLedgerSection";
import { Footer } from "./Footer";
import { ProductModal } from "./ProductModal";
import { CartDrawer } from "./CartDrawer";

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
        <CommunityLedgerSection />
      </main>
      <Footer />
      <ProductModal
        coffee={selectedCoffee}
        onClose={() => setSelectedCoffee(null)}
      />
      <CartDrawer />
    </>
  );
}
