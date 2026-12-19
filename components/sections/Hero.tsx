import React from "react";
import Image from "next/image";
import { HStack } from "@astryxdesign/core/HStack";
import { Section } from "@astryxdesign/core/Section";
import { Stack, StackItem } from "@astryxdesign/core/Stack";
import { Text } from "@astryxdesign/core/Text";
import { MediaTheme } from "@astryxdesign/core/theme";
import { VisuallyHidden } from "@astryxdesign/core/VisuallyHidden";
import { VStack } from "@astryxdesign/core/VStack";
import HeroCta from "@/components/sections/HeroCta";

function BgEdgeSlice({
  viewBox,
  className = "",
}: {
  viewBox: string;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      preserveAspectRatio="none"
      className={`h-full w-full ${className}`}
    >
      <image href="/bg.png" x="0" y="0" width="1672" height="941" />
    </svg>
  );
}

const Hero = () => {
  return (
    <Section
      variant="transparent"
      padding={0}
      aria-label="Phytoatomy featured botanical formulation"
      className="relative h-[calc(100svh-113px)] min-h-[540px] w-full overflow-hidden bg-[var(--phyto-hero-backdrop)] [container-type:size]"
    >
      {/* Scaled-down 16:9 pedestal scene inside first 100vh under Navbar */}
      <VStack
        vAlign="end"
        gap={0}
        className="pointer-events-none absolute inset-0"
      >
        {/* Top 14% seamless wall extension */}
        <HStack gap={0} align="stretch" justify="center" className="h-[14%] w-full">
          <StackItem size="fill" className="relative h-full overflow-hidden">
            <BgEdgeSlice
              viewBox="0 0 18 36"
              className="scale-x-[-1] scale-y-[-1]"
            />
          </StackItem>
          <Stack
            gap={0}
            className="relative h-full w-[calc(86cqh*16/9)] shrink-0 overflow-hidden"
          >
            <BgEdgeSlice viewBox="0 0 1672 36" className="scale-y-[-1]" />
          </Stack>
          <StackItem size="fill" className="relative h-full overflow-hidden">
            <BgEdgeSlice
              viewBox="1654 0 18 36"
              className="scale-x-[-1] scale-y-[-1]"
            />
          </StackItem>
        </HStack>

        {/* Bottom 86% scaled 16:9 travertine pedestal stage */}
        <HStack gap={0} align="stretch" justify="center" className="h-[86%] w-full">
          <StackItem size="fill" className="relative h-full overflow-hidden">
            <BgEdgeSlice viewBox="0 0 18 941" className="scale-x-[-1]" />
          </StackItem>

          <Stack gap={0} className="relative aspect-video h-full shrink-0">
            <Image
              src="/bg.png"
              alt="Warm travertine stone pedestal background"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 86vw"
              className="z-0 object-cover select-none"
            />

            {/* Ambient top-right sunlit studio ray breathing gently across the wall */}
            <Stack
              aria-hidden="true"
              gap={0}
              className="animate-hero-light pointer-events-none absolute -top-[18%] right-[4%] z-[5] h-[68%] w-[46%] rotate-[28deg] rounded-full bg-gradient-to-b from-[var(--phyto-hero-ink)]/35 via-[var(--phyto-hero-cream)]/15 to-transparent blur-3xl"
            />

            {/* Soft slant silhouette shadow projected behind-left onto the upright stone & wall */}
            <Stack
              aria-hidden="true"
              gap={0}
              className="animate-hero-shadow pointer-events-none absolute bottom-[15.35%] left-[33.8%] z-[15] aspect-[3/4] w-[27%]"
            >
              <Image
                src="/hero-product.png"
                alt=""
                fill
                sizes="(max-width: 768px) 52vw, 27vw"
                className="hero-slant-shadow-wall object-contain select-none brightness-0 opacity-[0.18] blur-md"
              />
            </Stack>

            {/* Primary slant silhouette shadow cast diagonally across the travertine pedestal */}
            <Stack
              aria-hidden="true"
              gap={0}
              className="animate-hero-shadow pointer-events-none absolute bottom-[15.35%] left-[33.8%] z-[16] aspect-[3/4] w-[27%]"
            >
              <Image
                src="/hero-product.png"
                alt=""
                fill
                sizes="(max-width: 768px) 52vw, 27vw"
                className="hero-slant-shadow-ground object-contain select-none brightness-0 opacity-[0.44] blur-[5px]"
              />
            </Stack>

            {/* Warm amber glass caustic glow just left of the bottle base */}
            <Stack
              aria-hidden="true"
              gap={0}
              className="animate-hero-shadow pointer-events-none absolute bottom-[16.2%] left-[30.5%] z-[17] h-[2.4%] w-[16%] origin-right -rotate-[12deg] rounded-full bg-gradient-to-l from-[var(--phyto-shadow-amber)] to-transparent blur-sm"
            />

            {/* Crisp diagonal core shadow right along the bottle base */}
            <Stack
              aria-hidden="true"
              gap={0}
              className="animate-hero-shadow pointer-events-none absolute bottom-[16.5%] left-[31.5%] z-[17] h-[2.1%] w-[18%] origin-right -rotate-[11deg] rounded-full bg-gradient-to-l from-[var(--phyto-shadow-core)] via-[var(--phyto-shadow-core-mid)] to-transparent blur-xs"
            />

            {/* Tight ambient-occlusion contact shadow directly under the bottle base */}
            <Stack
              aria-hidden="true"
              gap={0}
              className="animate-hero-shadow pointer-events-none absolute bottom-[16.85%] left-[38.8%] z-[18] h-[1.4%] w-[16.8%] rounded-full bg-[var(--phyto-shadow-ao)] blur-[2px]"
            />

            {/* Product Bottle settling onto the travertine pedestal */}
            <Stack
              gap={0}
              className="animate-hero-bottle absolute bottom-[15.35%] left-[33.8%] z-20 aspect-[3/4] w-[27%] overflow-hidden"
            >
              <Image
                src="/hero-product.png"
                alt="Phyto Signature Chandraprabha Vati Ayurvedic medicine bottle"
                fill
                priority
                sizes="(max-width: 768px) 52vw, 27vw"
                className="object-contain select-none [filter:drop-shadow(-10px_14px_18px_rgba(43,23,6,0.34))_drop-shadow(-3px_5px_8px_rgba(43,23,6,0.22))]"
              />

              {/* Subtle specular glass glint sweep after the bottle lands */}
              <Stack
                aria-hidden="true"
                gap={0}
                className="animate-hero-glint pointer-events-none absolute inset-y-[8%] left-0 w-[35%] bg-gradient-to-r from-transparent via-[var(--phyto-hero-ink)]/25 to-transparent blur-sm"
              />
            </Stack>
          </Stack>

          <StackItem size="fill" className="relative h-full overflow-hidden">
            <BgEdgeSlice viewBox="1654 0 18 941" className="scale-x-[-1]" />
          </StackItem>
        </HStack>
      </VStack>

      {/* Giant Editorial Serif Wordmark layered behind the bottle cap */}
      <HStack
        aria-hidden="true"
        justify="center"
        className="pointer-events-none absolute inset-x-0 top-[30%] z-10 px-3 sm:top-[25%] md:top-[22%]"
      >
        <Text
          as="span"
          type="display-1"
          className="animate-hero-wordmark select-none whitespace-nowrap font-heading text-[12cqw] font-normal uppercase leading-[0.88] tracking-[-0.03em] text-[var(--phyto-hero-ink)] sm:text-[12.2cqw]"
        >
          PHYTOATOMY
        </Text>
      </HStack>

      {/* Mobile bottom scrim for high-contrast readability */}
      <Stack
        aria-hidden="true"
        gap={0}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-60 bg-gradient-to-t from-[var(--phyto-hero-scrim-strong)] via-[var(--phyto-hero-scrim-soft)] to-transparent md:hidden"
      />

      {/* Seamless edge feather blending travertine base into the Medicines section */}
      <Stack
        aria-hidden="true"
        gap={0}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] h-20 bg-gradient-to-b from-transparent to-[var(--phyto-hero-bottom)] sm:h-24"
      />

      {/* Right-aligned Editorial Copy & Astryx Pill CTA */}
      <HStack
        vAlign="end"
        className="relative z-30 mx-auto h-full max-w-[1400px] px-5 pb-7 sm:px-8 sm:pb-9 md:items-center md:justify-end md:pb-0 md:pt-32 lg:px-12"
      >
        <MediaTheme mode="dark">
          <VStack
            gap={4}
            align="start"
            className="w-full max-w-[360px] md:w-[30%] md:max-w-[340px] lg:mr-4 lg:w-[31%] xl:mr-8"
          >
            <VisuallyHidden as="h1">
              Phytoatomy Botanical Formulations
            </VisuallyHidden>

            <HStack gap={2} vAlign="center" className="animate-hero-kicker">
              <Stack
                aria-hidden="true"
                gap={0}
                className="h-px w-6 bg-[var(--phyto-hero-ink)]/60"
              />
              <Text
                type="label"
                className="tracking-[0.16em] text-[var(--phyto-hero-ink-muted)] uppercase"
              >
                Phyto Signature · 50 Capsules
              </Text>
            </HStack>

            <Text
              as="p"
              type="body"
              className="animate-hero-copy text-[15px] leading-[1.6] text-[var(--phyto-hero-ink)] drop-shadow-[0_1px_12px_rgba(43,23,6,0.28)] sm:text-base"
            >
              Professionally formulated botanicals designed by practitioners
              and backed by tradition. Get what your body needs, delivered to
              your door.
            </Text>

            <HeroCta />
          </VStack>
        </MediaTheme>
      </HStack>
    </Section>
  );
};

export default Hero;
