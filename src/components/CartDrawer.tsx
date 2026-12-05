"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { CheckIcon, CloseIcon, MinusIcon, PlusIcon } from "./Icons";

export function CartDrawer() {
  const {
    items,
    isOpen,
    totalItems,
    subtotalINR,
    freeShippingThresholdINR,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleClose = () => {
    setOrderPlaced(false);
    closeCart();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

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

  const remainingForFreeShipping = Math.max(
    0,
    freeShippingThresholdINR - subtotalINR
  );
  const shippingProgress = Math.min(
    100,
    Math.round((subtotalINR / freeShippingThresholdINR) * 100)
  );

  const handleCheckout = () => {
    clearCart();
    setOrderPlaced(true);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cart-drawer-title"
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="m-0 ml-auto h-dvh max-h-dvh w-full max-w-md border-l border-[#1a1614]/15 bg-[#faf8f5] p-0 text-[#1a1614] shadow-2xl"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-[#1a1614]/10 px-6 py-5">
          <div>
            <h1
              id="cart-drawer-title"
              className="font-display text-2xl font-normal text-[#1a1614]"
            >
              Roast Bag
            </h1>
            <p className="mt-0.5 font-mono text-xs text-[#6b6159] tabular-nums">
              {totalItems} {totalItems === 1 ? "pouch" : "pouches"}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#1a1614]/15 text-[#6b6159] hover:bg-[#f2efe9] hover:text-[#1a1614] cursor-pointer"
          >
            <CloseIcon className="h-[18px] w-[18px]" />
          </button>
        </div>

        {items.length > 0 && (
          <div className="border-b border-[#1a1614]/10 bg-[#f2efe9] px-6 py-3">
            <p className="text-xs text-[#544b45]">
              {remainingForFreeShipping === 0
                ? "Complimentary nationwide dispatch unlocked."
                : `Add ₹${remainingForFreeShipping} more for complimentary dispatch.`}
            </p>
            <div className="mt-2 h-1 w-full bg-[#1a1614]/10">
              <div
                className="h-full bg-[#4b2e20] transition-[width] duration-300"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderPlaced ? (
            <div className="border border-[#1a1614]/10 bg-[#f2efe9] p-6">
              <div className="flex items-center gap-2 text-[#4b2e20]">
                <CheckIcon className="h-5 w-5" />
                <h2 className="font-display text-xl text-[#1a1614]">
                  Roast order reserved
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#544b45]">
                Your beans are queued for Tuesday&apos;s 12kg cast-iron drum
                batch and will ship within 48 hours of roasting.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center bg-[#1a1614] px-4 py-2.5 text-sm font-medium text-[#faf8f5] cursor-pointer"
              >
                Continue browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-display text-xl text-[#1a1614]">
                Your roast bag is empty
              </p>
              <p className="mt-2 text-sm text-[#6b6159]">
                Select a single-estate lot, bag weight, and grind from the
                collection to begin.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 inline-flex min-h-[40px] items-center justify-center border border-[#1a1614]/20 px-5 py-2 text-sm font-medium text-[#1a1614] hover:bg-[#f2efe9] cursor-pointer"
              >
                Explore collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#1a1614]/10">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 py-4">
                  <div className="relative h-20 w-16 shrink-0 bg-[#f2efe9] p-1.5">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="64px"
                      className="object-contain p-1"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="font-display text-base font-normal text-[#1a1614]">
                          {item.name}
                        </h2>
                        <p className="mt-0.5 text-xs text-[#6b6159]">
                          {item.weightGrams === 1000
                            ? "1kg"
                            : `${item.weightGrams}g`}{" "}
                          — {item.grind}
                        </p>
                      </div>
                      <span className="font-mono text-sm text-[#1a1614] tabular-nums">
                        ₹{item.unitPriceINR * item.quantity}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#1a1614]/15">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity - 1)
                          }
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center text-[#544b45] hover:bg-[#f2efe9] cursor-pointer"
                        >
                          <MinusIcon />
                        </button>
                        <span className="min-w-[28px] text-center font-mono text-xs tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity + 1)
                          }
                          aria-label={`Increase quantity of ${item.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center text-[#544b45] hover:bg-[#f2efe9] cursor-pointer"
                        >
                          <PlusIcon />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="text-xs text-[#6b6159] underline underline-offset-4 hover:text-[#1a1614] cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && !orderPlaced && (
          <div className="border-t border-[#1a1614]/10 bg-[#f2efe9] px-6 py-5">
            <div className="flex items-baseline justify-between text-sm">
              <span className="text-[#544b45]">Subtotal</span>
              <span className="font-mono text-lg text-[#1a1614] tabular-nums">
                ₹{subtotalINR}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#6b6159]">
              Roasted to order. Dispatched Tuesday &amp; Friday.
            </p>
            <button
              type="button"
              onClick={handleCheckout}
              className="mt-4 flex min-h-[44px] w-full items-center justify-center bg-[#1a1614] px-5 py-3 text-sm font-medium text-[#faf8f5] transition-colors hover:bg-[#4b2e20] cursor-pointer"
            >
              Reserve roast batch
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
