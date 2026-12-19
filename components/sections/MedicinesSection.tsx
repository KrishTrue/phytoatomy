"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image, { getImageProps } from "next/image";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { Divider } from "@astryxdesign/core/Divider";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack } from "@astryxdesign/core/HStack";
import { Icon } from "@astryxdesign/core/Icon";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Link } from "@astryxdesign/core/Link";
import { List, ListItem } from "@astryxdesign/core/List";
import { Section } from "@astryxdesign/core/Section";
import { Stack, StackItem } from "@astryxdesign/core/Stack";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import RollingButtonLabel from "@/components/ui/RollingButtonLabel";
import {
  MEDICINE_CATEGORIES,
  MEDICINES,
  type Medicine,
  type MedicineCategory,
} from "@/lib/medicines";

function ArrowRightIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 10h12m0 0l-4-4m4 4l-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowLeftIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M16 10H4m0 0l4-4m-4 4l4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HeartIcon({
  filled = false,
  ...props
}: React.SVGProps<SVGSVGElement> & { filled?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 20.25s-7.25-4.35-9.25-9.15C1.35 7.75 3.6 4.5 7.1 4.5c2.05 0 3.75 1.1 4.9 2.75C13.15 5.6 14.85 4.5 16.9 4.5c3.5 0 5.75 3.25 4.35 6.6-2 4.8-9.25 9.15-9.25 9.15Z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HeartOutlineIcon(props: React.SVGProps<SVGSVGElement>) {
  return <HeartIcon filled={false} {...props} />;
}

function HeartFilledIcon(props: React.SVGProps<SVGSVGElement>) {
  return <HeartIcon filled {...props} />;
}

const FEATURED_COUNT = 4;
const CARD_STAGGER_CLASSES = [
  "medicine-card-stagger-0",
  "medicine-card-stagger-1",
  "medicine-card-stagger-2",
  "medicine-card-stagger-3",
] as const;

export interface MedicinesSectionProps {
  mode?: "featured" | "catalog";
}

export default function MedicinesSection({
  mode = "featured",
}: MedicinesSectionProps) {
  const isCatalog = mode === "catalog";
  const sectionRef = useRef<HTMLElement>(null);
  const [isRevealed, setIsRevealed] = useState(isCatalog);
  const [selectedCategory, setSelectedCategory] =
    useState<MedicineCategory>("All");
  const [activeMedicine, setActiveMedicine] = useState<Medicine | null>(null);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      const id = window.requestAnimationFrame(() => setIsRevealed(true));
      return () => window.cancelAnimationFrame(id);
    }

    let isVisible = isCatalog;
    let rafId = 0;
    let currentP = 0;
    let targetP = 0;
    let sectionTop = 0;
    let sectionHeight = el.offsetHeight || 800;
    let viewportHeight = window.innerHeight || 800;

    const measureSection = () => {
      const rect = el.getBoundingClientRect();
      sectionTop = rect.top + window.scrollY;
      sectionHeight = rect.height || el.offsetHeight || 800;
      viewportHeight = window.innerHeight || 800;
    };

    const readTarget = () => {
      const scrollCenter = window.scrollY + viewportHeight * 0.5;
      const sectionCenter = sectionTop + sectionHeight * 0.5;
      const raw = (scrollCenter - sectionCenter) / Math.max(viewportHeight, 1);
      return raw <= -1 ? -1 : raw >= 1 ? 1 : raw;
    };

    const tick = () => {
      rafId = 0;
      if (!isVisible) return;
      const diff = targetP - currentP;
      if (Math.abs(diff) <= 0.0005) {
        currentP = targetP;
        el.style.setProperty("--med-p", currentP.toFixed(4));
        return;
      }
      currentP += diff * 0.08;
      el.style.setProperty("--med-p", currentP.toFixed(4));
      rafId = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      targetP = readTarget();
      if (!rafId && isVisible) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const revealObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          revealObserver.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    if (!isCatalog) {
      revealObserver.observe(el);
    }

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          measureSection();
          scheduleTick();
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0 }
    );
    visibilityObserver.observe(el);

    const resizeObserver = new ResizeObserver(() => {
      measureSection();
      scheduleTick();
    });
    resizeObserver.observe(el);

    measureSection();
    targetP = readTarget();
    currentP = targetP;
    el.style.setProperty("--med-p", currentP.toFixed(4));

    window.addEventListener("scroll", scheduleTick, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleTick);
      if (rafId) window.cancelAnimationFrame(rafId);
      revealObserver.disconnect();
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
    };
  }, [isCatalog]);

  const toggleLiked = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const visibleMedicines = useMemo(() => {
    if (!isCatalog) {
      return MEDICINES.slice(0, FEATURED_COUNT);
    }
    if (selectedCategory === "All") {
      return MEDICINES;
    }
    return MEDICINES.filter((item) => item.category === selectedCategory);
  }, [isCatalog, selectedCategory]);

  const commonBg = {
    alt: "",
    sizes: "100vw",
    quality: 80,
  };

  const {
    props: { srcSet: desktopBgSrcSet },
  } = getImageProps({
    ...commonBg,
    src: "/medicine.png",
    width: 1672,
    height: 941,
  });

  const {
    props: { srcSet: mobileBgSrcSet, ...mobileBgProps },
  } = getImageProps({
    ...commonBg,
    src: "/medicines-bg.jpg",
    width: 736,
    height: 1308,
  });

  return (
    <Section
      ref={sectionRef}
      id="shop"
      variant="transparent"
      padding={0}
      aria-labelledby="medicines-heading"
      data-revealed={isRevealed ? "true" : "false"}
      className="relative w-full overflow-hidden bg-body text-primary contain-layout"
    >
      {/* Full-bleed serene botanical watercolor backdrop (medicines-bg.jpg on mobile, medicine.png on md+) */}
      <picture className="medicine-parallax-bg pointer-events-none absolute inset-0 z-0 block h-full w-full select-none">
        <source media="(min-width: 768px)" srcSet={desktopBgSrcSet} />
        <source media="(max-width: 767px)" srcSet={mobileBgSrcSet} />
        <img
          {...mobileBgProps}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-bottom opacity-60 md:opacity-65"
        />
      </picture>

      {/* Seamless vertical wash bridging Hero travertine (#E8CFBC) into serene linen & lotus hills */}
      <Stack
        aria-hidden="true"
        gap={0}
        className={
          isCatalog
            ? "pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-surface via-[var(--phyto-medicine-scrim-mid)] to-[var(--phyto-medicine-scrim-bottom)]"
            : "pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[var(--phyto-medicine-scrim-top)] via-[var(--phyto-medicine-scrim-mid)] to-[var(--phyto-medicine-scrim-bottom)]"
        }
      />

      {/* Extra gentle top feather so the Hero seam dissolves smoothly on wide viewports */}
      {!isCatalog && (
        <Stack
          aria-hidden="true"
          gap={0}
          className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-36 bg-gradient-to-b from-[var(--phyto-hero-bottom)] via-[var(--phyto-hero-bottom)]/55 to-transparent"
        />
      )}

      {/* Foreground Content */}
      <VStack
        gap={8}
        maxWidth={1400}
        className="relative z-10 mx-auto w-full px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
      >
        {isCatalog && (
          <HStack vAlign="center">
            <Link
              href="/"
              color="primary"
              type="label"
              className="inline-flex items-center gap-1.5 hover:opacity-75"
            >
              <Icon icon={ArrowLeftIcon} size="sm" />
              <Text as="span" type="inherit" color="inherit">
                Back to Home
              </Text>
            </Link>
          </HStack>
        )}

        {/* Editorial Section Header */}
        <VStack gap={6} className="w-full">
          <Stack
            direction="vertical"
            gap={6}
            className="w-full md:flex-row md:items-end md:justify-between"
          >
            <VStack gap={3} maxWidth={600} align="start">
              <HStack gap={2} vAlign="center" className="medicine-reveal">
                <Stack
                  aria-hidden="true"
                  gap={0}
                  className="medicine-line-draw h-px w-7 bg-primary/45"
                />
                <Text
                  type="label"
                  color="secondary"
                  className="text-xs font-semibold tracking-[0.18em] uppercase"
                >
                  Phyto Signature Apothecary
                </Text>
              </HStack>

              <Heading
                id="medicines-heading"
                level={isCatalog ? 1 : 2}
                type="display-1"
                weight="normal"
                color="primary"
                textWrap="balance"
                className="medicine-reveal medicine-delay-1 font-heading text-3xl leading-[1.12] tracking-[-0.02em] sm:text-4xl lg:text-[44px]"
              >
                {isCatalog ? (
                  <>
                    All Ayurvedic{" "}
                    <Text as="span" type="inherit" className="italic">
                      formulations.
                    </Text>
                  </>
                ) : (
                  <>
                    Whole body health starts with{" "}
                    <Text as="span" type="inherit" className="italic">
                      pure herbs.
                    </Text>
                  </>
                )}
              </Heading>
            </VStack>

          </Stack>

          <Divider variant="subtle" className="medicine-line-draw medicine-delay-1" />

          <HStack
            hAlign="between"
            vAlign="center"
            gap={4}
            wrap="wrap"
            className="medicine-reveal medicine-delay-2 w-full"
          >
            <HStack gap={3} vAlign="center" wrap="wrap">
              <Text
                type="supporting"
                color="primary"
                weight="medium"
                className="tracking-[0.06em] uppercase"
              >
                100% Ayurvedic
              </Text>
              <Divider orientation="vertical" className="h-3" />
              <Text
                type="supporting"
                color="secondary"
                className="tracking-[0.06em] uppercase"
              >
                Classical Texts
              </Text>
              <Divider orientation="vertical" className="h-3" />
              <Text
                type="supporting"
                color="secondary"
                className="tracking-[0.06em] uppercase"
              >
                Made in Bharat
              </Text>
            </HStack>

            <Text
              type="supporting"
              color="secondary"
              hasTabularNumbers
              className="tracking-[0.04em]"
            >
              {isCatalog
                ? `${visibleMedicines.length} Formulations`
                : `Featured · ${visibleMedicines.length} of ${MEDICINES.length}`}
            </Text>
          </HStack>
        </VStack>

        {/* Category Filter Bar (full catalog page only) */}
        {isCatalog && (
          <HStack
            gap={2}
            vAlign="center"
            role="group"
            aria-label="Filter formulations by wellness need"
            className="flex-wrap"
          >
            {MEDICINE_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              const count =
                category === "All"
                  ? MEDICINES.length
                  : MEDICINES.filter((item) => item.category === category)
                    .length;

              return (
                <Button
                  key={category}
                  variant={isActive ? "espresso" : "espresso-outline"}
                  size="sm"
                  aria-pressed={isActive}
                  label={`${category} (${count})`}
                  onClick={() => setSelectedCategory(category)}
                />
              );
            })}
          </HStack>
        )}

        {/* Responsive Product Card Grid */}
        <Stack id="products" gap={0} className="w-full">
          <Grid
            columns={{ minWidth: 260, max: 4 }}
            gap={4}
            align="stretch"
            width="100%"
          >
            {visibleMedicines.map((medicine, idx) => {
              const isLiked = Boolean(likedIds[medicine.id]);

              return (
                <Stack
                  key={medicine.id}
                  gap={0}
                  className={`medicine-card-reveal ${
                    !isCatalog
                      ? CARD_STAGGER_CLASSES[idx % CARD_STAGGER_CLASSES.length]
                      : ""
                  } h-full`}
                >
                  <Card
                    variant="apothecary"
                    padding={3}
                    className="group/card h-full rounded-3xl hover:-translate-y-1.5"
                  >
                  <VStack gap={3} className="h-full justify-between">
                    {/* Rounded Product Image + Top-Right Wishlist Heart */}
                    <Stack
                      gap={0}
                      className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[var(--phyto-medicine-media-bg)]"
                    >
                      <Image
                        src={medicine.image}
                        alt={medicine.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        onClick={() => setActiveMedicine(medicine)}
                        className="cursor-pointer object-cover transition-transform duration-[var(--duration-medium)] ease-[var(--ease-standard)] group-hover/card:scale-[1.03]"
                      />

                      <Stack
                        gap={0}
                        className="absolute right-2.5 top-2.5 z-10 rounded-full bg-popover/80 shadow-sm backdrop-blur-xs"
                      >
                        <IconButton
                          variant="ghost"
                          size="sm"
                          label={
                            isLiked
                              ? `Remove ${medicine.name} from favorites`
                              : `Save ${medicine.name} to favorites`
                          }
                          aria-pressed={isLiked}
                          onClick={() => toggleLiked(medicine.id)}
                          icon={
                            <Icon
                              icon={isLiked ? HeartFilledIcon : HeartOutlineIcon}
                              size="sm"
                              color={isLiked ? "accent" : "secondary"}
                              className={isLiked ? "animate-heart-pop" : ""}
                            />
                          }
                        />
                      </Stack>
                    </Stack>

                    {/* Title + 2-Line Description */}
                    <StackItem size="fill" className="w-full px-1.5">
                      <VStack gap={1} align="start" className="w-full">
                        <Heading
                          level={3}
                          color="primary"
                          maxLines={1}
                          onClick={() => setActiveMedicine(medicine)}
                          className="cursor-pointer font-sans text-lg font-semibold tracking-[-0.01em]"
                        >
                          {medicine.name}
                        </Heading>
                        <Text
                          as="p"
                          type="supporting"
                          color="secondary"
                          maxLines={2}
                          className="leading-[1.45]"
                        >
                          {medicine.summary}
                        </Text>
                      </VStack>
                    </StackItem>

                    {/* Price & Pill Buy CTA */}
                    <HStack
                      hAlign="between"
                      vAlign="center"
                      gap={3}
                      className="w-full px-1.5 pb-1 pt-1"
                    >
                      <Text
                        type="large"
                        weight="semibold"
                        color="primary"
                        hasTabularNumbers
                        className="text-xl tracking-[-0.02em]"
                      >
                        ${medicine.price}
                      </Text>

                      <Button
                        variant="espresso"
                        size="md"
                        label="Buy"
                        className="group px-7"
                        onClick={() => setActiveMedicine(medicine)}
                      >
                        <RollingButtonLabel text="Buy" />
                      </Button>
                    </HStack>
                  </VStack>
                  </Card>
                </Stack>
              );
            })}
          </Grid>
        </Stack>

        {/* Bottom See All CTA (home page only) */}
        {!isCatalog && (
          <HStack
            justify="center"
            className="medicine-reveal medicine-delay-cta w-full pt-2"
          >
            <Button
              variant="espresso-outline"
              size="lg"
              href="/medicines"
              label={`See All ${MEDICINES.length} Formulations`}
              className="group"
              endContent={
                <Icon
                  icon={ArrowRightIcon}
                  size="sm"
                  className="transition-transform duration-[var(--duration-fast)] ease-[var(--ease-move)] group-hover:translate-x-1"
                />
              }
            >
              <RollingButtonLabel
                text={`See All ${MEDICINES.length} Formulations`}
              />
            </Button>
          </HStack>
        )}
      </VStack>

      {/* Formulation Detail Dialog */}
      <Dialog
        isOpen={Boolean(activeMedicine)}
        onOpenChange={(open) => {
          if (!open) setActiveMedicine(null);
        }}
        width={760}
        padding={6}
      >
        {activeMedicine && (
          <VStack gap={5}>
            <DialogHeader
              title={activeMedicine.name}
              subtitle={`${activeMedicine.code} · ${activeMedicine.focus} · ${activeMedicine.packSize} · $${activeMedicine.price}`}
              onOpenChange={(open) => {
                if (!open) setActiveMedicine(null);
              }}
              hasDivider
            />

            <Grid columns={{ minWidth: 260, max: 2 }} gap={6} align="start">
              <Stack
                gap={0}
                className="relative aspect-square w-full overflow-hidden rounded-xl border border-border bg-muted"
              >
                <Image
                  src={activeMedicine.image}
                  alt={activeMedicine.imageAlt}
                  fill
                  sizes="(max-width: 768px) 92vw, 340px"
                  className="object-cover"
                />
              </Stack>

              <VStack gap={4} align="start">
                <HStack gap={2} vAlign="center" className="flex-wrap">
                  <Badge variant="neutral" label={activeMedicine.category} />
                  {activeMedicine.status && activeMedicine.statusLabel && (
                    <Badge
                      variant={activeMedicine.status}
                      label={activeMedicine.statusLabel}
                    />
                  )}
                </HStack>

                <Text as="p">{activeMedicine.summary}</Text>

                <Divider />

                <VStack gap={1} className="w-full">
                  <Text type="label">Suggested Dosage</Text>
                  <Text type="supporting" color="secondary">
                    {activeMedicine.dosage}
                  </Text>
                </VStack>

                <Divider />

                <VStack gap={2} className="w-full">
                  <Text type="label">
                    Key Ingredients ({activeMedicine.ingredients.length})
                  </Text>
                  <Stack
                    gap={0}
                    className="max-h-56 w-full overflow-y-auto rounded-lg border border-border"
                  >
                    <List density="compact" hasDividers edge="padded">
                      {activeMedicine.ingredients.map((ingredient) => (
                        <ListItem
                          key={`${activeMedicine.id}-${ingredient.name}`}
                          label={ingredient.name}
                          endContent={
                            <Text type="supporting" color="secondary">
                              {ingredient.amount}
                            </Text>
                          }
                        />
                      ))}
                    </List>
                  </Stack>
                </VStack>
              </VStack>
            </Grid>
          </VStack>
        )}
      </Dialog>
    </Section>
  );
}
