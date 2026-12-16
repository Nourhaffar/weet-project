"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Leaf,
  Menu,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { NAV_ITEMS } from "@/data/verdaago";

export function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
        setSearchOpen(false);
        setBagOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setBagOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? "bg-[#f8f8f5]/95 shadow-sm backdrop-blur-md border-b border-[#1a2418]/8"
          : "bg-[#f8f8f5]"
      }`}
    >
      <div className="mx-auto flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="#top"
          className="inline-flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b3318]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1b3318] text-[#e6e18b] shadow-xs">
            <Leaf className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-xl font-bold tracking-tight text-[#1a2418]">
            VerdaAgo
          </span>
        </Link>

        {/* Single Semantic Navigation Landmark */}
        <nav aria-label="Primary" className="flex items-center">
          {/* Desktop Pill Bar */}
          <ul className="hidden lg:flex items-center gap-1 rounded-full bg-[#efefe9] p-1.5 border border-[#1a2418]/6">
            {NAV_ITEMS.map((item) => {
              const isOpen = openDropdown === item.label;
              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-current={item.active ? "page" : undefined}
                    onClick={() =>
                      setOpenDropdown((prev) =>
                        prev === item.label ? null : item.label
                      )
                    }
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b3318] ${
                      item.active
                        ? "bg-white text-[#1a2418] shadow-xs font-semibold"
                        : "text-[#1a2418]/85 hover:bg-white/60 hover:text-[#1a2418]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full pt-2 w-64 z-50">
                      <ul className="rounded-2xl bg-white p-2 shadow-lg ring-1 ring-[#1a2418]/10">
                        {item.children.map((sub) => (
                          <li key={sub.label}>
                            <Link
                              href={sub.href}
                              onClick={() => setOpenDropdown(null)}
                              className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#efefe9] focus-visible:outline-2 focus-visible:outline-[#1b3318]"
                            >
                              <div className="text-sm font-semibold text-[#1a2418]">
                                {sub.label}
                              </div>
                              <div className="text-xs text-[#5a6858]">
                                {sub.description}
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            aria-label="Search site"
            aria-expanded={searchOpen}
            onClick={() => {
              setSearchOpen((prev) => !prev);
              setBagOpen(false);
            }}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1a2418]/15 bg-[#efefe9]/70 text-[#1a2418] transition-colors hover:bg-[#efefe9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b3318]"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="relative">
            <button
              type="button"
              aria-label="Shopping bag"
              aria-expanded={bagOpen}
              onClick={() => {
                setBagOpen((prev) => !prev);
                setSearchOpen(false);
              }}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#1a2418]/15 bg-[#efefe9]/70 text-[#1a2418] transition-colors hover:bg-[#efefe9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b3318]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#1b3318] text-[10px] font-semibold text-[#e6e18b]">
                0
              </span>
            </button>

            {bagOpen && (
              <div className="absolute right-0 top-full mt-2 w-72 rounded-2xl bg-white p-4 shadow-xl ring-1 ring-[#1a2418]/10 z-50">
                <div className="flex items-center justify-between pb-2 border-b border-[#1a2418]/10">
                  <span className="text-sm font-semibold text-[#1a2418]">
                    Agronomy Cart
                  </span>
                  <button
                    type="button"
                    aria-label="Close bag"
                    onClick={() => setBagOpen(false)}
                    className="rounded-full p-1 text-[#5a6858] hover:bg-[#efefe9]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                <p className="py-4 text-sm text-[#5a6858]">
                  Your supply bag is currently empty. Explore certified seed
                  packs and soil kits in Farm Solutions.
                </p>
                <Link
                  href="#solutions"
                  onClick={() => setBagOpen(false)}
                  className="inline-flex w-full items-center justify-center rounded-full bg-[#e6e18b] px-4 py-2 text-xs font-semibold text-[#1a2418] hover:bg-[#ded874]"
                >
                  Browse Solutions
                </Link>
              </div>
            )}
          </div>

          <Link
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#e6e18b] px-5 py-2.5 text-sm font-semibold text-[#1a2418] transition-colors duration-200 hover:bg-[#ded874] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b3318]"
          >
            Get In Touch
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1b3318] text-white lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b3318]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-[#1a2418]/10 bg-[#efefe9] px-4 py-3 sm:px-6 lg:px-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSearchOpen(false);
            }}
            className="mx-auto flex max-w-[720px] items-center gap-2"
          >
            <label htmlFor="site-search-input" className="sr-only">
              Search VerdaAgo solutions and articles
            </label>
            <input
              ref={searchInputRef}
              id="site-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search planting material, soil diagnostics, or case studies..."
              className="w-full rounded-xl border border-[#1a2418]/15 bg-white px-4 py-2.5 text-sm text-[#1a2418] placeholder:text-[#5a6858] focus:border-[#1b3318] focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-[#1b3318] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#274623]"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#1a2418]/10 bg-[#f8f8f5] px-4 py-4 shadow-lg lg:hidden">
          <ul className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const expanded = mobileExpanded === item.label;
              return (
                <li key={item.label} className="rounded-2xl bg-[#efefe9]/70">
                  <div className="flex items-center justify-between px-4 py-2.5">
                    <Link
                      href={item.href}
                      aria-current={item.active ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={`text-sm font-semibold ${
                        item.active ? "text-[#1b3318]" : "text-[#1a2418]"
                      }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-label={`Toggle ${item.label} submenu`}
                      onClick={() =>
                        setMobileExpanded((prev) =>
                          prev === item.label ? null : item.label
                        )
                      }
                      className="rounded-full p-1 text-[#3a4a38]"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          expanded ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                  {expanded && (
                    <ul className="space-y-1 px-4 pb-3">
                      {item.children.map((sub) => (
                        <li key={sub.label}>
                          <Link
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-xl px-3 py-1.5 text-sm text-[#3a4a38] hover:bg-white"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mt-4">
            <Link
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center rounded-full bg-[#e6e18b] px-5 py-3 text-sm font-semibold text-[#1a2418]"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
