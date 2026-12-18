import React from "react";
import Hero from "@/components/sections/Hero";

export default function HomePage() {
  return (
    <>
      <Hero />
      <section
        id="shop"
        className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:px-12"
      >
        <div className="min-h-[45vh] rounded-2xl border border-[#3B240B]/10 bg-[#FCF8D9]/45 p-8 sm:p-12">
          <p className="text-xs font-semibold tracking-[0.12em] text-[#3B240B]/65 uppercase">
            Shop by Need
          </p>
          <h2 className="mt-3 font-serif text-3xl text-[#3B240B] sm:text-4xl">
            Targeted Ayurvedic &amp; Botanical Support
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#3B240B]/75">
            Explore pure, thoughtfully crafted formulations built around daily
            balance, vitality, and long-term wellness.
          </p>
        </div>
      </section>
    </>
  );
}
