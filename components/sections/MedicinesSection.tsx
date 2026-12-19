"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { Divider } from "@astryxdesign/core/Divider";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack } from "@astryxdesign/core/HStack";
import { Icon } from "@astryxdesign/core/Icon";
import { Link } from "@astryxdesign/core/Link";
import { List, ListItem } from "@astryxdesign/core/List";
import { Section } from "@astryxdesign/core/Section";
import { Stack, StackItem } from "@astryxdesign/core/Stack";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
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

const FEATURED_COUNT = 4;

export interface MedicinesSectionProps {
  mode?: "featured" | "catalog";
}

export default function MedicinesSection({
  mode = "featured",
}: MedicinesSectionProps) {
  const isCatalog = mode === "catalog";
  const [selectedCategory, setSelectedCategory] =
    useState<MedicineCategory>("All");
  const [activeMedicine, setActiveMedicine] = useState<Medicine | null>(null);

  const visibleMedicines = useMemo(() => {
    if (!isCatalog) {
      return MEDICINES.slice(0, FEATURED_COUNT);
    }
    if (selectedCategory === "All") {
      return MEDICINES;
    }
    return MEDICINES.filter((item) => item.category === selectedCategory);
  }, [isCatalog, selectedCategory]);

  return (
    <Section
      id="shop"
      variant="transparent"
      padding={0}
      aria-labelledby="medicines-heading"
      className="relative w-full overflow-hidden bg-body text-primary"
    >
      {/* Full-bleed serene botanical watercolor backdrop */}
      <Image
        src="/medicines-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none z-0 object-cover object-bottom select-none"
      />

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
        <HStack
          align="end"
          justify="between"
          gap={6}
          className="flex-col md:flex-row"
        >
          <VStack gap={2} maxWidth={540}>
            <HStack gap={2} vAlign="center">
              <Stack
                aria-hidden="true"
                gap={0}
                className="h-px w-6 bg-primary/40"
              />
              <Text
                type="label"
                color="secondary"
                className="tracking-[0.16em] uppercase"
              >
                Phyto Signature Apothecary
              </Text>
            </HStack>
            <Heading
              id="medicines-heading"
              level={isCatalog ? 1 : 2}
              type="display-2"
              color="primary"
              textWrap="balance"
              className="font-heading"
            >
              {isCatalog
                ? "All Ayurvedic formulations."
                : "Whole body health starts with pure herbs."}
            </Heading>
          </VStack>

          <VStack
            gap={3}
            align="start"
            maxWidth={400}
            className="md:items-end"
          >
            <Text as="p" color="secondary" className="md:text-right">
              {isCatalog
                ? `Explore all ${MEDICINES.length} traditional Phyto Signature formulations crafted for daily balance across digestion, immunity, circulation, and hormonal health.`
                : "Traditional Ayurvedic formulations crafted for sustained support using time-tested herbs and classical botanical blends."}
            </Text>

            {!isCatalog && (
              <Link
                href="/medicines"
                color="primary"
                hasUnderline
                type="label"
                className="inline-flex items-center gap-1.5 hover:opacity-75"
              >
                <Text as="span" type="inherit" color="inherit">
                  See All {MEDICINES.length}
                </Text>
                <Icon icon={ArrowRightIcon} size="sm" />
              </Link>
            )}
          </VStack>
        </HStack>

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
            {visibleMedicines.map((medicine) => (
              <Card
                key={medicine.id}
                variant="apothecary"
                padding={5}
                className="group h-full hover:-translate-y-1"
              >
                <VStack
                  gap={4}
                  align="center"
                  className="h-full justify-between"
                >
                  {/* Top Meta & Formula Identity */}
                  <VStack gap={2} align="center" className="w-full">
                    <HStack
                      hAlign="between"
                      vAlign="center"
                      className="min-h-6 w-full"
                    >
                      {medicine.status && medicine.statusLabel ? (
                        <Badge
                          variant={medicine.status}
                          label={medicine.statusLabel}
                        />
                      ) : (
                        <Stack gap={0} aria-hidden="true" className="h-5" />
                      )}
                      <Text type="supporting" color="secondary">
                        {medicine.packSize}
                      </Text>
                    </HStack>

                    <Badge variant="formula" label={medicine.code} />

                    <VStack gap={0.5} align="center" className="w-full pt-1">
                      <Heading
                        level={3}
                        color="primary"
                        justify="center"
                        textWrap="balance"
                        className="font-heading text-xl font-normal"
                      >
                        {medicine.name}
                      </Heading>
                      <Text
                        type="supporting"
                        color="secondary"
                        justify="center"
                      >
                        {medicine.focus}
                      </Text>
                    </VStack>
                  </VStack>

                  {/* Product Poster Frame */}
                  <StackItem size="fill" className="flex w-full items-center">
                    <Stack
                      gap={0}
                      className="relative aspect-square w-full overflow-hidden rounded-xl border border-border bg-[var(--phyto-medicine-media-bg)]"
                    >
                      <Image
                        src={medicine.image}
                        alt={medicine.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-[var(--duration-medium)] ease-[var(--ease-standard)] group-hover:scale-[1.03]"
                      />
                    </Stack>
                  </StackItem>

                  {/* Actions */}
                  <VStack gap={2} align="center" className="w-full pt-1">
                    <Button
                      variant="espresso"
                      size="md"
                      label="Shop Now"
                      onClick={() => setActiveMedicine(medicine)}
                    />
                    <Link
                      type="supporting"
                      color="secondary"
                      hasUnderline
                      onClick={() => setActiveMedicine(medicine)}
                      className="hover:text-primary"
                    >
                      Learn More
                    </Link>
                  </VStack>
                </VStack>
              </Card>
            ))}
          </Grid>
        </Stack>

        {/* Bottom See All CTA (home page only) */}
        {!isCatalog && (
          <HStack justify="center" className="w-full pt-2">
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
            />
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
              subtitle={`${activeMedicine.code} · ${activeMedicine.focus} · ${activeMedicine.packSize}`}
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
