"use client";

import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { animate } from "animejs/animation";
import { useCart } from "@/context/CartContext";
import { CheckIcon, CloseIcon, MinusIcon, PlusIcon } from "./Icons";

interface CustomerProfile {
  name: string;
  phone: string;
  email: string;
  address: string;
  cityPin: string;
  payment: "UPI" | "Card" | "Cash on Delivery";
}

const PROFILE_KEY = "ettarra_customer_v1";
const PROFILE_EVENT = "ettarra-profile-change";
const EMPTY_PROFILE_JSON = "";

const DEFAULT_PROFILE: CustomerProfile = {
  name: "",
  phone: "",
  email: "",
  address: "",
  cityPin: "",
  payment: "UPI",
};

function subscribeProfile(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(PROFILE_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(PROFILE_EVENT, cb);
  };
}

function getProfileSnapshot(): string {
  try {
    return window.localStorage.getItem(PROFILE_KEY) ?? EMPTY_PROFILE_JSON;
  } catch {
    return EMPTY_PROFILE_JSON;
  }
}

function getServerProfileSnapshot(): string {
  return EMPTY_PROFILE_JSON;
}

function saveProfileStorage(profile: CustomerProfile) {
  try {
    window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    window.dispatchEvent(new Event(PROFILE_EVENT));
  } catch {
    // Ignore storage write errors
  }
}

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

  const rawProfile = useSyncExternalStore(
    subscribeProfile,
    getProfileSnapshot,
    getServerProfileSnapshot
  );

  const savedProfile = useMemo<CustomerProfile | null>(() => {
    if (!rawProfile) return null;
    try {
      const parsed = JSON.parse(rawProfile) as CustomerProfile;
      if (
        parsed &&
        parsed.name?.trim() &&
        parsed.phone?.trim() &&
        parsed.email?.trim() &&
        parsed.address?.trim() &&
        parsed.cityPin?.trim()
      ) {
        return parsed;
      }
      return null;
    } catch {
      return null;
    }
  }, [rawProfile]);

  const draftProfile = useMemo<CustomerProfile>(() => {
    if (!rawProfile) return DEFAULT_PROFILE;
    try {
      const parsed = JSON.parse(rawProfile) as Partial<CustomerProfile>;
      return { ...DEFAULT_PROFILE, ...parsed };
    } catch {
      return DEFAULT_PROFILE;
    }
  }, [rawProfile]);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const pressedOutsideRef = useRef(false);

  const [step, setStep] = useState<"bag" | "details" | "confirm" | "confirmed">("bag");
  const [formOverrides, setFormOverrides] = useState<Partial<CustomerProfile>>({});
  const [saveForNext, setSaveForNext] = useState(true);
  const [formError, setFormError] = useState("");
  const [orderRef, setOrderRef] = useState("ETT-1042");
  const [confirmedSnapshot, setConfirmedSnapshot] = useState<{
    items: typeof items;
    subtotalINR: number;
    shippingINR: number;
    totalINR: number;
    profile: CustomerProfile;
  } | null>(null);

  const form = useMemo<CustomerProfile>(
    () => ({ ...draftProfile, ...formOverrides }),
    [draftProfile, formOverrides]
  );

  const updateField = <K extends keyof CustomerProfile>(
    key: K,
    value: CustomerProfile[K]
  ) => {
    const next = { ...form, [key]: value };
    setFormOverrides((prev) => ({ ...prev, [key]: value }));
    if (saveForNext) {
      saveProfileStorage(next);
    }
  };

  const shippingINR = subtotalINR >= freeShippingThresholdINR || subtotalINR === 0 ? 0 : 90;
  const totalINR = subtotalINR + shippingINR;

  const handleClose = () => {
    setStep("bag");
    setFormError("");
    closeCart();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      if (prefersReduced) {
        dialog.style.transform = "translateX(0%)";
        return;
      }
      const anim = animate(dialog, {
        translateX: ["100%", "0%"],
        duration: 380,
        ease: "inOutCubic",
      });
      return () => {
        anim.pause();
      };
    } else if (dialog.open) {
      if (prefersReduced) {
        dialog.close();
        return;
      }
      const anim = animate(dialog, {
        translateX: ["0%", "100%"],
        duration: 280,
        ease: "inOutCubic",
        onComplete: () => {
          if (dialog.open) {
            dialog.close();
          }
          dialog.style.transform = "";
        },
      });
      return () => {
        anim.pause();
      };
    }
  }, [isOpen]);

  useEffect(() => {
    const el = viewRef.current;
    if (!el || !isOpen) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const anim = animate(el, {
      opacity: [0.4, 1],
      translateY: [8, 0],
      duration: 240,
      ease: "inOutCubic",
    });
    return () => {
      anim.pause();
    };
  }, [step, isOpen]);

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

  const openDetailsStep = () => {
    setFormError("");
    setStep("details");
  };

  const openConfirmStep = () => {
    setFormError("");
    setStep("confirm");
  };

  const completeOrder = (profileToUse: CustomerProfile) => {
    if (saveForNext) {
      saveProfileStorage(profileToUse);
    } else {
      try {
        window.localStorage.removeItem(PROFILE_KEY);
        window.dispatchEvent(new Event(PROFILE_EVENT));
      } catch {
        // Ignore storage errors
      }
    }
    const randomNum = 1000 + Math.floor(Math.random() * 8999);
    setOrderRef(`ETT-${randomNum}`);
    setConfirmedSnapshot({
      items: [...items],
      subtotalINR,
      shippingINR,
      totalINR,
      profile: profileToUse,
    });
    clearCart();
    setStep("confirmed");
  };

  const handleSubmitDetails = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.name.trim() ||
      !form.phone.trim() ||
      !form.email.trim() ||
      !form.address.trim() ||
      !form.cityPin.trim()
    ) {
      setFormError("Please complete all delivery fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setFormError("Enter a valid email address for order updates.");
      return;
    }
    setFormError("");
    if (saveForNext) {
      saveProfileStorage(form);
    }
    setStep("confirm");
  };

  const activeProfile = savedProfile && Object.keys(formOverrides).length === 0 ? savedProfile : form;

  return (
    <dialog
      ref={dialogRef}
      data-drawer
      aria-labelledby="cart-drawer-title"
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="m-0 ml-auto h-dvh max-h-dvh w-full max-w-md border-l border-[#1a1614]/15 bg-[#faf8f5] p-0 text-[#1a1614] shadow-2xl will-change-transform"
    >
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1a1614]/10 px-6 py-5">
          <div>
            <h1
              id="cart-drawer-title"
              className="font-display text-2xl font-normal text-[#1a1614]"
            >
              {step === "details"
                ? "Delivery & Payment"
                : step === "confirm"
                  ? "Confirm Order"
                  : step === "confirmed"
                    ? "Order Confirmed"
                    : "Roast Bag"}
            </h1>
            <p className="mt-0.5 font-mono text-xs text-[#6b6159] tabular-nums">
              {step === "confirmed"
                ? orderRef
                : step === "confirm"
                  ? `${totalItems} ${totalItems === 1 ? "pouch" : "pouches"} · ₹${totalINR}`
                  : `${totalItems} ${totalItems === 1 ? "pouch" : "pouches"}`}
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

        {/* Shipping progress bar */}
        {step === "bag" && items.length > 0 && (
          <div className="border-b border-[#1a1614]/10 bg-[#f2efe9] px-6 py-3">
            <p className="text-xs text-[#544b45]">
              {remainingForFreeShipping === 0
                ? "Complimentary nationwide dispatch unlocked."
                : `Add ₹${remainingForFreeShipping} more for complimentary dispatch.`}
            </p>
            <div className="mt-2 h-1 w-full bg-[#1a1614]/10">
              <div
                className="h-full bg-[#4b2e20] transition-[width] duration-300 ease-in-out"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div ref={viewRef} className="flex-1 overflow-y-auto px-6 py-5">
          {step === "confirmed" ? (
            <div className="border border-[#1a1614]/10 bg-[#f2efe9] p-6">
              <div className="flex items-center gap-2 text-[#4b2e20]">
                <CheckIcon className="h-5 w-5" />
                <h2 className="font-display text-xl text-[#1a1614]">
                  Roast batch reserved
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#544b45]">
                Order <span className="font-mono font-medium text-[#1a1614]">{orderRef}</span>{" "}
                is queued for our next cast-iron drum roast and will dispatch
                within 48 hours.
              </p>

              {(confirmedSnapshot?.profile || savedProfile || form.name) && (
                <div className="mt-5 border-t border-[#1a1614]/10 pt-4 text-xs text-[#544b45] space-y-1">
                  <p className="font-medium text-[#1a1614]">
                    {(confirmedSnapshot?.profile ?? savedProfile ?? form).name} ·{" "}
                    {(confirmedSnapshot?.profile ?? savedProfile ?? form).phone}
                  </p>
                  <p>
                    {(confirmedSnapshot?.profile ?? savedProfile ?? form).address},{" "}
                    {(confirmedSnapshot?.profile ?? savedProfile ?? form).cityPin}
                  </p>
                  <p>
                    Payment: {(confirmedSnapshot?.profile ?? savedProfile ?? form).payment}
                  </p>
                </div>
              )}

              {confirmedSnapshot && confirmedSnapshot.items.length > 0 && (
                <div className="mt-4 border-t border-[#1a1614]/10 pt-4 text-xs">
                  <ul className="space-y-1.5 text-[#544b45]">
                    {confirmedSnapshot.items.map((item) => (
                      <li
                        key={item.key}
                        className="flex items-baseline justify-between gap-2"
                      >
                        <span>
                          {item.quantity}× {item.name} (
                          {item.weightGrams === 1000
                            ? "1kg"
                            : `${item.weightGrams}g`}{" "}
                          {item.grind})
                        </span>
                        <span className="font-mono text-[#1a1614] tabular-nums">
                          ₹{item.unitPriceINR * item.quantity}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex items-baseline justify-between border-t border-[#1a1614]/10 pt-2.5 text-sm font-medium text-[#1a1614]">
                    <span>Total Paid</span>
                    <span className="font-mono tabular-nums">
                      ₹{confirmedSnapshot.totalINR}
                    </span>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handleClose}
                className="mt-6 inline-flex min-h-[42px] w-full items-center justify-center bg-[#1a1614] px-4 py-2.5 text-sm font-medium text-[#faf8f5] transition-colors hover:bg-[#4b2e20] cursor-pointer"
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
          ) : step === "confirm" ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => setStep(savedProfile ? "bag" : "details")}
                  className="text-[#6b6159] underline underline-offset-4 hover:text-[#1a1614] cursor-pointer"
                >
                  {savedProfile ? "Back to bag" : "Back to details"}
                </button>
                <span className="font-mono text-[#6b6159]">Review &amp; Confirm</span>
              </div>

              <div className="border border-[#1a1614]/10 bg-[#f2efe9] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#6b6159]">
                      Delivering to
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#1a1614]">
                      {activeProfile.name} · {activeProfile.phone}
                    </p>
                    <p className="mt-0.5 text-xs text-[#544b45]">
                      {activeProfile.address}, {activeProfile.cityPin}
                    </p>
                    <p className="mt-0.5 text-xs text-[#6b6159]">
                      {activeProfile.email}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={openDetailsStep}
                    className="shrink-0 text-xs text-[#544b45] underline underline-offset-4 hover:text-[#1a1614] cursor-pointer"
                  >
                    Edit
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-[#1a1614]/10 pt-3 text-xs">
                  <span className="text-[#6b6159]">Payment method</span>
                  <span className="font-medium text-[#1a1614]">
                    {activeProfile.payment}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#6b6159]">
                  Order Summary
                </p>
                <ul className="mt-2 divide-y divide-[#1a1614]/10 border-t border-b border-[#1a1614]/10">
                  {items.map((item) => (
                    <li
                      key={item.key}
                      className="flex items-center justify-between gap-3 py-3 text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-10 shrink-0 bg-[#f2efe9] p-1">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="40px"
                            className="object-contain p-0.5"
                          />
                        </div>
                        <div>
                          <p className="font-display text-sm text-[#1a1614]">
                            {item.name}
                          </p>
                          <p className="text-[#6b6159]">
                            {item.quantity}×{" "}
                            {item.weightGrams === 1000
                              ? "1kg"
                              : `${item.weightGrams}g`}{" "}
                            {item.grind}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-sm text-[#1a1614] tabular-nums">
                        ₹{item.unitPriceINR * item.quantity}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : step === "details" ? (
            <form
              id="checkout-details-form"
              onSubmit={handleSubmitDetails}
              noValidate
              className="space-y-4"
            >
              <div className="flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => setStep("bag")}
                  className="text-[#6b6159] underline underline-offset-4 hover:text-[#1a1614] cursor-pointer"
                >
                  Back to bag
                </button>
                <span className="font-mono text-[#1a1614] tabular-nums">
                  Total ₹{totalINR}
                </span>
              </div>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-medium text-[#544b45]"
                >
                  Full name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="Ananya Sharma"
                  className="mt-1.5 h-10 w-full rounded-none border border-[#1a1614]/20 bg-[#faf8f5] px-3 text-sm text-[#1a1614] placeholder:text-[#6b6159]/60 focus:border-[#1a1614] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs font-medium text-[#544b45]"
                  >
                    Phone
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="+91 98200 00000"
                    className="mt-1.5 h-10 w-full rounded-none border border-[#1a1614]/20 bg-[#faf8f5] px-3 text-sm text-[#1a1614] placeholder:text-[#6b6159]/60 focus:border-[#1a1614] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-xs font-medium text-[#544b45]"
                  >
                    Email
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="you@domain.com"
                    className="mt-1.5 h-10 w-full rounded-none border border-[#1a1614]/20 bg-[#faf8f5] px-3 text-sm text-[#1a1614] placeholder:text-[#6b6159]/60 focus:border-[#1a1614] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-medium text-[#544b45]"
                >
                  Street address
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  autoComplete="street-address"
                  required
                  value={form.address}
                  onChange={(e) => updateField("address", e.target.value)}
                  placeholder="14 Zig Zag Road, Pali Hill"
                  className="mt-1.5 h-10 w-full rounded-none border border-[#1a1614]/20 bg-[#faf8f5] px-3 text-sm text-[#1a1614] placeholder:text-[#6b6159]/60 focus:border-[#1a1614] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-city-pin"
                  className="block text-xs font-medium text-[#544b45]"
                >
                  City &amp; PIN code
                </label>
                <input
                  id="checkout-city-pin"
                  type="text"
                  autoComplete="postal-code"
                  required
                  value={form.cityPin}
                  onChange={(e) => updateField("cityPin", e.target.value)}
                  placeholder="Mumbai 400050"
                  className="mt-1.5 h-10 w-full rounded-none border border-[#1a1614]/20 bg-[#faf8f5] px-3 text-sm text-[#1a1614] placeholder:text-[#6b6159]/60 focus:border-[#1a1614] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#544b45]">
                  Payment
                </span>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {(["UPI", "Card", "Cash on Delivery"] as const).map((method) => {
                    const active = form.payment === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        aria-pressed={active}
                        onClick={() => updateField("payment", method)}
                        className={`min-h-[38px] border px-2 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? "border-[#1a1614] bg-[#1a1614] text-[#faf8f5]"
                            : "border-[#1a1614]/20 text-[#544b45] hover:border-[#1a1614]/50"
                        }`}
                      >
                        {method === "Cash on Delivery" ? "COD" : method}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="flex items-center gap-2.5 pt-1 text-xs text-[#544b45] cursor-pointer">
                <input
                  type="checkbox"
                  checked={saveForNext}
                  onChange={(e) => setSaveForNext(e.target.checked)}
                  className="h-3.5 w-3.5 accent-[#1a1614]"
                />
                <span>Save details for 1-click repeat orders</span>
              </label>

              {formError && (
                <p role="alert" className="text-xs text-[#8f3d24]">
                  {formError}
                </p>
              )}
            </form>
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
                          {item.grind}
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

        {/* Footer Actions */}
        {items.length > 0 && step !== "confirmed" && (
          <div className="border-t border-[#1a1614]/10 bg-[#f2efe9] px-6 py-5">
            {step === "bag" && savedProfile && (
              <div className="mb-4 flex items-start justify-between gap-3 border-b border-[#1a1614]/10 pb-3 text-xs">
                <div>
                  <p className="font-medium text-[#1a1614]">
                    Express Checkout · {savedProfile.name}
                  </p>
                  <p className="mt-0.5 text-[#544b45]">
                    {savedProfile.address}, {savedProfile.cityPin} ·{" "}
                    {savedProfile.payment}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openDetailsStep}
                  className="shrink-0 text-[#544b45] underline underline-offset-4 hover:text-[#1a1614] cursor-pointer"
                >
                  Edit
                </button>
              </div>
            )}

            <div className="space-y-1 text-xs text-[#544b45]">
              <div className="flex items-baseline justify-between">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">₹{subtotalINR}</span>
              </div>
              <div className="flex items-baseline justify-between">
                <span>Dispatch</span>
                <span className="font-mono tabular-nums">
                  {shippingINR === 0 ? "Complimentary" : `₹${shippingINR}`}
                </span>
              </div>
              <div className="flex items-baseline justify-between pt-1.5 text-sm font-medium text-[#1a1614]">
                <span>Total</span>
                <span className="font-mono text-base tabular-nums">
                  ₹{totalINR}
                </span>
              </div>
            </div>

            {step === "details" ? (
              <button
                type="submit"
                form="checkout-details-form"
                className="mt-4 flex min-h-[44px] w-full items-center justify-center bg-[#1a1614] px-5 py-3 text-sm font-medium text-[#faf8f5] transition-colors hover:bg-[#4b2e20] cursor-pointer"
              >
                Review Order (₹{totalINR})
              </button>
            ) : step === "confirm" ? (
              <button
                type="button"
                onClick={() => completeOrder(activeProfile)}
                className="mt-4 flex min-h-[44px] w-full items-center justify-center bg-[#1a1614] px-5 py-3 text-sm font-medium text-[#faf8f5] transition-colors hover:bg-[#4b2e20] cursor-pointer"
              >
                Confirm Order (₹{totalINR})
              </button>
            ) : savedProfile ? (
              <button
                type="button"
                onClick={openConfirmStep}
                className="mt-4 flex min-h-[44px] w-full items-center justify-center bg-[#1a1614] px-5 py-3 text-sm font-medium text-[#faf8f5] transition-colors hover:bg-[#4b2e20] cursor-pointer"
              >
                Checkout (₹{totalINR})
              </button>
            ) : (
              <button
                type="button"
                onClick={openDetailsStep}
                className="mt-4 flex min-h-[44px] w-full items-center justify-center bg-[#1a1614] px-5 py-3 text-sm font-medium text-[#faf8f5] transition-colors hover:bg-[#4b2e20] cursor-pointer"
              >
                Checkout (₹{totalINR})
              </button>
            )}
          </div>
        )}
      </div>
    </dialog>
  );
}
