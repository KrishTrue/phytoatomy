"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@astryxdesign/core/Button";
import { HStack } from "@astryxdesign/core/HStack";
import { Icon } from "@astryxdesign/core/Icon";
import { IconButton } from "@astryxdesign/core/IconButton";
import { List, ListItem } from "@astryxdesign/core/List";
import { Section } from "@astryxdesign/core/Section";
import { Stack } from "@astryxdesign/core/Stack";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";

interface NavDropdownItem {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  href: string;
  items?: NavDropdownItem[];
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "SHOP",
    href: "#shop",
    items: [
      { label: "All Products", href: "#shop" },
      { label: "Best Sellers", href: "#shop" },
      { label: "Bundles & Kits", href: "#shop" },
      { label: "New Arrivals", href: "#shop" },
    ],
  },
  {
    label: "PRODUCTS",
    href: "#products",
    items: [
      { label: "Botanical Extracts", href: "#products" },
      { label: "Daily Formulas", href: "#products" },
      { label: "Herbal Blends", href: "#products" },
      { label: "Gift Sets", href: "#products" },
    ],
  },
  { label: "LEARN", href: "#learn" },
  { label: "REVIEWS", href: "#reviews" },
];

function ChevronDownIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SearchIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <circle
        cx="9"
        cy="9"
        r="5.75"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M13.25 13.25L17 17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function UserIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle
        cx="12"
        cy="8.5"
        r="3.25"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M5.75 18.75c.95-2.75 3.4-4.25 6.25-4.25s5.3 1.5 6.25 4.25"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function BasketIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4.5 10.5h15l-1.35 7.2a1.5 1.5 0 0 1-1.47 1.22H7.32a1.5 1.5 0 0 1-1.47-1.22L4.5 10.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 10.5L10.75 6m4.75 4.5L13.25 6M9.5 13.5v2.5m2.5-2.5v2.5m2.5-2.5v2.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function OpenMenuIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseMenuIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

const Navbar = () => {
  const upperNavRef = useRef<HTMLElement>(null);
  const navContainerRef = useRef<HTMLElement>(null);
  const [isStuck, setIsStuck] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const upperEl = upperNavRef.current;
    if (!upperEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsStuck(!entry.isIntersecting);
      },
      { threshold: 0 }
    );

    observer.observe(upperEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <>
      {/* Upper Nav: scrolls away naturally */}
      <Section
        ref={upperNavRef}
        variant="transparent"
        padding={0}
        role="region"
        aria-label="Promotional announcement"
        className="flex h-10 w-full items-center justify-center bg-inverted px-4 text-center font-sans text-on-accent"
      >
        <Text
          as="p"
          type="supporting"
          className="mx-auto max-w-[1400px] truncate font-medium tracking-[0.02em] text-on-accent"
        >
          🎉 New customers save 25% + Free shipping over $50
        </Text>
      </Section>

      {/* Bottom Nav: sticks to top once upper nav scrolls out */}
      <Stack
        as="nav"
        ref={navContainerRef}
        aria-label="Primary navigation"
        gap={0}
        className={`sticky top-0 z-50 w-full border-b border-border bg-surface font-sans text-primary transition-shadow duration-[var(--duration-fast)] ease-[var(--ease-standard)] ${
          isStuck ? "shadow-[var(--phyto-nav-shadow)]" : ""
        }`}
      >
        <HStack
          vAlign="center"
          hAlign="between"
          gap={4}
          className="mx-auto h-[72px] w-full max-w-[1400px] px-5 sm:px-8 lg:px-12"
        >
          {/* Mobile menu toggle + Brand Wordmark */}
          <HStack vAlign="center" gap={3}>
            <IconButton
              variant="ghost"
              size="sm"
              label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              icon={<Icon icon={mobileMenuOpen ? CloseMenuIcon : OpenMenuIcon} size="md" />}
              className="lg:hidden"
            />

            <Link
              href="/"
              className="shrink-0 font-heading text-3xl leading-none tracking-[-0.02em] text-primary"
            >
              Phyto
              <Text as="span" type="inherit" className="italic">
                atomy
              </Text>
            </Link>
          </HStack>

          {/* Center Navigation Links (Desktop) */}
          <Stack
            as="ul"
            direction="horizontal"
            gap={6}
            vAlign="center"
            className="hidden lg:flex lg:gap-7 xl:gap-9"
          >
            {NAV_ITEMS.map((item) => {
              const hasDropdown = Boolean(item.items?.length);
              const isOpen = openDropdown === item.label;

              return (
                <Stack
                  as="li"
                  key={item.label}
                  gap={0}
                  className="relative"
                  onMouseEnter={() =>
                    hasDropdown ? setOpenDropdown(item.label) : undefined
                  }
                  onMouseLeave={() =>
                    hasDropdown ? setOpenDropdown(null) : undefined
                  }
                >
                  {hasDropdown ? (
                    <>
                      <Button
                        variant="ghost"
                        size="sm"
                        label={item.label}
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenDropdown((prev) =>
                            prev === item.label ? null : item.label
                          )
                        }
                        endContent={
                          <Icon
                            icon={ChevronDownIcon}
                            size="xsm"
                            color="secondary"
                            className={`transition-transform duration-[var(--duration-fast)] ease-[var(--ease-standard)] ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        }
                        className="text-xs font-semibold tracking-[0.1em] text-primary"
                      />

                      {isOpen && (
                        <Stack gap={0} className="absolute left-0 top-full pt-1">
                          <Stack
                            gap={0}
                            className="min-w-[200px] rounded-md border border-border bg-surface py-1 shadow-md"
                          >
                            <List density="compact">
                              {item.items?.map((subItem) => (
                                <ListItem
                                  key={subItem.label}
                                  label={subItem.label}
                                  href={subItem.href}
                                  onClick={() => setOpenDropdown(null)}
                                />
                              ))}
                            </List>
                          </Stack>
                        </Stack>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className="inline-flex items-center py-2 text-xs font-semibold tracking-[0.1em] text-primary transition-opacity duration-[var(--duration-fast)] hover:opacity-75"
                    >
                      {item.label}
                    </Link>
                  )}
                </Stack>
              );
            })}
          </Stack>

          {/* Right Search + Account & Basket Circular Icon Buttons */}
          <HStack vAlign="center" gap={3} className="sm:gap-4">
            <form
              onSubmit={handleSearchSubmit}
              className="hidden items-center gap-2 border-b border-primary/75 pb-1 transition-colors focus-within:border-primary md:flex md:w-44 lg:w-48 xl:w-56"
            >
              <Icon icon={SearchIcon} size="sm" color="secondary" className="shrink-0" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
                aria-label="Search products"
                className="w-full bg-transparent text-sm text-primary placeholder:text-secondary focus:outline-none"
              />
            </form>

            <HStack vAlign="center" gap={2}>
              <IconButton
                variant="primary"
                size="md"
                label="Account"
                icon={<Icon icon={UserIcon} size="sm" />}
              />
              <IconButton
                variant="primary"
                size="md"
                label="Shopping basket"
                icon={<Icon icon={BasketIcon} size="sm" />}
              />
            </HStack>
          </HStack>
        </HStack>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <VStack
            gap={3}
            className="border-t border-border bg-surface px-5 pb-5 pt-4 lg:hidden"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-2 border-b border-primary/75 pb-1.5 md:hidden"
            >
              <Icon icon={SearchIcon} size="sm" color="secondary" className="shrink-0" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
                aria-label="Search products"
                className="w-full bg-transparent text-sm text-primary placeholder:text-secondary focus:outline-none"
              />
            </form>

            <VStack as="ul" gap={1}>
              {NAV_ITEMS.map((item) => {
                const hasDropdown = Boolean(item.items?.length);
                const isExpanded = mobileExpanded === item.label;

                return (
                  <Stack as="li" key={item.label} gap={0}>
                    {hasDropdown ? (
                      <VStack gap={1}>
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() =>
                            setMobileExpanded((prev) =>
                              prev === item.label ? null : item.label
                            )
                          }
                          className="flex w-full items-center justify-between py-2.5 text-xs font-semibold tracking-[0.1em] text-primary"
                        >
                          <Text as="span" type="inherit">
                            {item.label}
                          </Text>
                          <ChevronDownIcon
                            className={`h-4 w-4 transition-transform duration-[var(--duration-fast)] ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isExpanded && (
                          <VStack
                            gap={1}
                            className="mb-2 border-l border-border pl-3"
                          >
                            {item.items?.map((subItem) => (
                              <Link
                                key={subItem.label}
                                href={subItem.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="block py-1.5 text-sm text-secondary hover:text-primary"
                              >
                                {subItem.label}
                              </Link>
                            ))}
                          </VStack>
                        )}
                      </VStack>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-2.5 text-xs font-semibold tracking-[0.1em] text-primary"
                      >
                        {item.label}
                      </Link>
                    )}
                  </Stack>
                );
              })}
            </VStack>
          </VStack>
        )}
      </Stack>
    </>
  );
};

export default Navbar;
