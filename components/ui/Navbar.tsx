"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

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

function ChevronDownIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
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

function SearchIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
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

function UserIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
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

function BasketIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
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

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-5 w-5"
    >
      {open ? (
        <path
          d="M6 6l12 12M18 6L6 18"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M4 7h16M4 12h16M4 17h16"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

const Navbar = () => {
  const upperNavRef = useRef<HTMLDivElement>(null);
  const navContainerRef = useRef<HTMLElement>(null);
  const [isStuck, setIsStuck] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Detect when the upper announcement bar scrolls out of the viewport
  // so the sticky bottom nav can add an elevation border/shadow.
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

  // Close open dropdowns on outside click or Escape.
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
      <div
        ref={upperNavRef}
        role="region"
        aria-label="Promotional announcement"
        className="flex h-10 w-full items-center justify-center bg-[#3B240B] px-4 text-center font-sans text-[13px] font-medium tracking-[0.02em] text-[#FFFDF4]"
      >
        <p className="mx-auto max-w-[1400px] truncate">
          🎉 New customers save 25% + Free shipping over $50
        </p>
      </div>

      {/* Bottom Nav: sticks/fixes to the top once the upper nav scrolls out */}
      <nav
        ref={navContainerRef}
        aria-label="Primary navigation"
        className={`sticky top-0 z-50 w-full bg-[#FCF8D9] font-sans text-[#3B240B] transition-shadow duration-200 ${
          isStuck
            ? "border-b border-[#3B240B]/15 shadow-[0_4px_20px_-4px_rgba(59,36,11,0.12)]"
            : "border-b border-[#3B240B]/10"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          {/* Mobile menu toggle + Brand Wordmark */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#3B240B] transition-colors hover:bg-[#3B240B]/10 lg:hidden"
            >
              <MenuIcon open={mobileMenuOpen} />
            </button>

            <Link
              href="/"
              className="shrink-0 font-serif text-[26px] leading-none tracking-[-0.02em] text-[#3B240B] sm:text-[30px]"
            >
              Phyto<span className="italic">atomy</span>
            </Link>
          </div>

          {/* Center Navigation Links (Desktop) */}
          <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
            {NAV_ITEMS.map((item) => {
              const hasDropdown = Boolean(item.items?.length);
              const isOpen = openDropdown === item.label;

              return (
                <li
                  key={item.label}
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
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenDropdown((prev) =>
                            prev === item.label ? null : item.label
                          )
                        }
                        className="inline-flex items-center gap-1.5 py-2 text-[12.5px] font-semibold tracking-[0.1em] text-[#3B240B] transition-opacity hover:opacity-75"
                      >
                        <span>{item.label}</span>
                        <ChevronDownIcon
                          className={`h-3.5 w-3.5 text-[#3B240B]/70 transition-transform duration-150 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="absolute left-0 top-full pt-1">
                          <div className="min-w-[190px] rounded-md border border-[#3B240B]/15 bg-[#FCF8D9] py-2 shadow-lg">
                            {item.items?.map((subItem) => (
                              <Link
                                key={subItem.label}
                                href={subItem.href}
                                onClick={() => setOpenDropdown(null)}
                                className="block px-4 py-2 text-[13px] text-[#3B240B] transition-colors hover:bg-[#3B240B]/10"
                              >
                                {subItem.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className="inline-flex items-center py-2 text-[12.5px] font-semibold tracking-[0.1em] text-[#3B240B] transition-opacity hover:opacity-75"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Right Search + Account & Basket Buttons */}
          <div className="flex items-center gap-3 sm:gap-4">
            <form
              onSubmit={handleSearchSubmit}
              className="hidden items-center gap-2 border-b border-[#3B240B]/75 pb-1 transition-colors focus-within:border-[#3B240B] md:flex md:w-44 lg:w-48 xl:w-56"
            >
              <SearchIcon className="h-4 w-4 shrink-0 text-[#3B240B]/75" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
                aria-label="Search products"
                className="w-full bg-transparent text-[13px] text-[#3B240B] placeholder:text-[#3B240B]/70 focus:outline-none"
              />
            </form>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Account"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3B240B] text-[#FCF8D9] transition-colors hover:bg-[#291806]"
              >
                <UserIcon className="h-[18px] w-[18px]" />
              </button>

              <button
                type="button"
                aria-label="Shopping basket"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3B240B] text-[#FCF8D9] transition-colors hover:bg-[#291806]"
              >
                <BasketIcon className="h-[18px] w-[18px]" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#3B240B]/15 bg-[#FCF8D9] px-5 pb-5 pt-4 lg:hidden">
            <form
              onSubmit={handleSearchSubmit}
              className="mb-4 flex items-center gap-2 border-b border-[#3B240B]/75 pb-1.5 md:hidden"
            >
              <SearchIcon className="h-4 w-4 shrink-0 text-[#3B240B]/75" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
                aria-label="Search products"
                className="w-full bg-transparent text-sm text-[#3B240B] placeholder:text-[#3B240B]/70 focus:outline-none"
              />
            </form>

            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const hasDropdown = Boolean(item.items?.length);
                const isExpanded = mobileExpanded === item.label;

                return (
                  <li key={item.label}>
                    {hasDropdown ? (
                      <div>
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() =>
                            setMobileExpanded((prev) =>
                              prev === item.label ? null : item.label
                            )
                          }
                          className="flex w-full items-center justify-between py-2.5 text-[13px] font-medium tracking-[0.06em] text-[#3B240B]"
                        >
                          <span>{item.label}</span>
                          <ChevronDownIcon
                            className={`h-4 w-4 transition-transform ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isExpanded && (
                          <div className="mb-2 space-y-1 border-l border-[#3B240B]/20 pl-3">
                            {item.items?.map((subItem) => (
                              <Link
                                key={subItem.label}
                                href={subItem.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="block py-1.5 text-[13px] text-[#3B240B]/85 hover:text-[#3B240B]"
                              >
                                {subItem.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-2.5 text-[13px] font-medium tracking-[0.06em] text-[#3B240B]"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
