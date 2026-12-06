import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: "Menu | Ettarra Coffee House",
  description:
    "Western brews borrowed from South-Indian coffee beans. Explore Ettarra's slow-bar café menu.",
};

const MENU_GROUPS = [
  {
    category: "Signature Kaapi & Espresso",
    items: [
      {
        name: "Anna Filter Kaapi",
        note: "Traditional South-Indian decoction, frothy milk, jaggery option",
        price: "₹220",
      },
      {
        name: "Ettarra Double Espresso",
        note: "Pulled on Balmaadi Estate, dark cacao and toasted hazelnut",
        price: "₹210",
      },
      {
        name: "Cortado",
        note: "Equal parts double ristretto and textured micro-foam",
        price: "₹250",
      },
      {
        name: "Flat White",
        note: "Velvety steamed milk over Baba Budan Peak espresso",
        price: "₹270",
      },
    ],
  },
  {
    category: "Manual Pour-Over & Filter",
    items: [
      {
        name: "Kodai Shroom V60",
        note: "Washed Kodaikanal lot, plum, blood orange, dragon fruit",
        price: "₹290",
      },
      {
        name: "Ratnagiri Lot 42 Chemex",
        note: "Mandarin zest, wild honey, jasmine finish",
        price: "₹290",
      },
      {
        name: "Araku Highlands AeroPress",
        note: "Sun-dried natural, ripe fig and toasted almond",
        price: "₹280",
      },
    ],
  },
  {
    category: "Cold Brews & Tonics",
    items: [
      {
        name: "Espresso & Tonic",
        note: "Double shot over artisanal tonic water and fresh lime peel",
        price: "₹310",
      },
      {
        name: "18-Hour Slow Cold Brew",
        note: "Steeped coarse in filtered water, clean chocolate sweetness",
        price: "₹260",
      },
      {
        name: "Iced Jaggery Latte",
        note: "Chilled espresso, organic palm jaggery, oat or dairy milk",
        price: "₹290",
      },
    ],
  },
];

export default function MenuPage() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="flex-1 bg-[#faf8f5] pt-32 pb-24 text-[#1a1614]"
      >
        <div className="w-full px-[1.5rem] sm:px-[3rem] lg:px-[6rem]">
          <div className="max-w-2xl border-b border-[#1a1614]/10 pb-10">
            <h1 className="font-display text-4xl leading-[1.1] font-normal tracking-[-0.02em] sm:text-5xl">
              Café Menu
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#544b45]">
              Western brews borrowed from South-Indian coffee beans, prepared to
              order at our Pali Hill slow bar.
            </p>
          </div>

          <div className="mt-14 space-y-16">
            {MENU_GROUPS.map((group) => (
              <section key={group.category} aria-label={group.category}>
                <h2 className="text-xs font-medium tracking-[0.1em] uppercase text-[#8e837a]">
                  {group.category}
                </h2>
                <div className="mt-4 border-t border-[#1a1614]/10">
                  {group.items.map((entry) => (
                    <div
                      key={entry.name}
                      className="flex items-baseline justify-between gap-6 border-b border-[#1a1614]/10 py-5"
                    >
                      <div>
                        <h3 className="font-display text-xl font-normal text-[#1a1614]">
                          {entry.name}
                        </h3>
                        <p className="mt-1 text-xs text-[#6b6159]">
                          {entry.note}
                        </p>
                      </div>
                      <span className="font-mono text-sm text-[#1a1614] tabular-nums shrink-0">
                        {entry.price}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
