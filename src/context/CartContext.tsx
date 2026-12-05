"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  calculatePriceINR,
  CoffeeProduct,
  GrindOption,
  WeightGrams,
} from "@/data/coffees";

export interface CartItem {
  key: string;
  coffeeId: string;
  name: string;
  region: string;
  image: string;
  weightGrams: WeightGrams;
  grind: GrindOption;
  unitPriceINR: number;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  totalItems: number;
  subtotalINR: number;
  freeShippingThresholdINR: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (
    coffee: CoffeeProduct,
    weightGrams: WeightGrams,
    grind: GrindOption,
    quantity?: number
  ) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "ettarra_bag_v1";
const FREE_SHIPPING_THRESHOLD_INR = 1200;
const CART_EVENT = "ettarra-cart-change";
const EMPTY_JSON = "[]";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CART_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CART_EVENT, callback);
  };
}

function getSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_JSON;
  } catch {
    return EMPTY_JSON;
  }
}

function getServerSnapshot(): string {
  return EMPTY_JSON;
}

function writeStorage(nextItems: CartItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextItems));
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // Ignore storage write errors
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const rawJson = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
  const [isOpen, setIsOpen] = useState(false);

  const items = useMemo<CartItem[]>(() => {
    try {
      const parsed = JSON.parse(rawJson) as CartItem[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [rawJson]);

  const addItem = useCallback(
    (
      coffee: CoffeeProduct,
      weightGrams: WeightGrams,
      grind: GrindOption,
      quantity = 1
    ) => {
      const key = `${coffee.id}__${weightGrams}__${grind}`;
      const unitPriceINR = calculatePriceINR(coffee.basePriceINR, weightGrams);

      const existing = items.find((item) => item.key === key);
      const nextItems = existing
        ? items.map((item) =>
            item.key === key
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [
            ...items,
            {
              key,
              coffeeId: coffee.id,
              name: coffee.name,
              region: coffee.region,
              image: coffee.image,
              weightGrams,
              grind,
              unitPriceINR,
              quantity,
            },
          ];
      writeStorage(nextItems);
      setIsOpen(true);
    },
    [items]
  );

  const updateQuantity = useCallback(
    (key: string, quantity: number) => {
      const nextItems =
        quantity <= 0
          ? items.filter((item) => item.key !== key)
          : items.map((item) =>
              item.key === key ? { ...item, quantity } : item
            );
      writeStorage(nextItems);
    },
    [items]
  );

  const removeItem = useCallback(
    (key: string) => {
      writeStorage(items.filter((item) => item.key !== key));
    },
    [items]
  );

  const clearCart = useCallback(() => {
    writeStorage([]);
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotalINR = items.reduce(
      (sum, item) => sum + item.unitPriceINR * item.quantity,
      0
    );
    return {
      items,
      isOpen,
      totalItems,
      subtotalINR,
      freeShippingThresholdINR: FREE_SHIPPING_THRESHOLD_INR,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    };
  }, [items, isOpen, addItem, updateQuantity, removeItem, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
