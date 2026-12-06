"use client";

import React, { createContext, useContext, useState } from "react";
import dynamic from "next/dynamic";
import { CoffeeProduct } from "@/data/coffees";

const ProductModal = dynamic(
  () => import("@/components/ProductModal").then((m) => m.ProductModal),
  { ssr: false }
);

const CartDrawer = dynamic(
  () => import("@/components/CartDrawer").then((m) => m.CartDrawer),
  { ssr: false }
);

interface QuickViewContextValue {
  openQuickView: (coffee: CoffeeProduct) => void;
}

const QuickViewContext = createContext<QuickViewContextValue | null>(null);

export function QuickViewProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [selectedCoffee, setSelectedCoffee] = useState<CoffeeProduct | null>(
    null
  );

  return (
    <QuickViewContext.Provider value={{ openQuickView: setSelectedCoffee }}>
      {children}
      {selectedCoffee && (
        <ProductModal
          coffee={selectedCoffee}
          onClose={() => setSelectedCoffee(null)}
        />
      )}
      <CartDrawer />
    </QuickViewContext.Provider>
  );
}

export function useQuickView() {
  const ctx = useContext(QuickViewContext);
  if (!ctx) {
    throw new Error("useQuickView must be used within QuickViewProvider");
  }
  return ctx;
}
