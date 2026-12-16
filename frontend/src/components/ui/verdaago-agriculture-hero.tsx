"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, ShieldCheck, Sprout, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HERO_BG_IMAGE } from "@/data/verdaago";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export interface VerdaAgoImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface VerdaAgoFarmerAsset extends VerdaAgoImageAsset {
  hoverSrc?: string;
}

export interface VerdaAgoNavLink {
  label: string;
  href: string;
}

export interface VerdaAgoCta {
  label: string;
  href: string;
}

export interface VerdaAgoProps {
  brand: string;
  logo: VerdaAgoImageAsset;
  farmer?: VerdaAgoFarmerAsset;
  navLinks: VerdaAgoNavLink[];
  copy: {
    headline: string[];
    description: string[];
    navCta: VerdaAgoCta;
    primaryCta: VerdaAgoCta;
    secondaryCta: VerdaAgoCta;
  };
  children?: React.ReactNode;
  footer?: React.ReactNode;
}

export function VerdaAgo({
  brand,
  logo,
  navLinks,
  copy,
  children,
  footer,
}: VerdaAgoProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState(navLinks[0]?.href ?? "#top");

  const headerRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const mobileMenuId = useId();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      // Active link = last anchor whose target has crossed 35% of the viewport.
      const line = window.innerHeight * 0.35;
      let current = navLinks[0]?.href ?? "#top";
      for (const { href } of navLinks) {
        const el = document.getElementById(href.slice(1));
        if (el && el.getBoundingClientRect().top <= line) current = href;
      }
      setActiveHref(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [navLinks]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    const onPointerDown = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  // One orchestrated entrance + a slow scroll drift on the photo.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const wipe = (open: string) => ({
          clipPath: open,
        });
        const closedL = "inset(0% 100% 0% 0% round 999px)";
        const openL = "inset(0% 0% 0% 0% round 999px)";

        const tl = gsap.timeline({
          defaults: { ease: "power4.out" },
          onComplete: () =>
            gsap.set("[data-hero-cta],[data-hero-badge]", { clearProps: "clipPath" }),
        });
        tl.fromTo("[data-hero-img]", { scale: 1.18 }, { scale: 1, duration: 2.4, ease: "power3.out" }, 0)
          .fromTo("[data-hero-line]", { yPercent: 110 }, { yPercent: 0, duration: 1.2, stagger: 0.14 }, 0.25)
          .fromTo("[data-hero-copy]", { opacity: 0 }, { opacity: 1, duration: 1, ease: "power2.out" }, 0.8)
          .fromTo("[data-hero-cta]", wipe(closedL), { ...wipe(openL), duration: 1, stagger: 0.12 }, 0.95)
          .fromTo("[data-hero-rule]", { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "expo.out" }, 1.1)
          .fromTo("[data-hero-badge]", { clipPath: "inset(0% 100% 0% 0% round 16px)" }, { clipPath: "inset(0% 0% 0% 0% round 16px)", duration: 1, stagger: 0.12 }, 1.2)
          .fromTo("[data-hero-tag]", { yPercent: 110 }, { yPercent: 0, duration: 1.1 }, 1.3)
          .set("[data-hero]", { visibility: "visible" }, 0);

        gsap.to("[data-hero-drift]", {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: heroRef },
  );

  return (
    <div className="flex min-h-dvh flex-col bg-[#f8f8f5]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#e6e18b] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#1a2418] focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-[#1b3318]"
      >
        Skip to main content
      </a>

      <header
        ref={headerRef}
        className={`sticky top-0 z-50 w-full motion-safe:transition-colors motion-safe:duration-200 ${
          scrolled
            ? "border-b border-[#1a2418]/10 bg-[#f8f8f5]/95 shadow-sm backdrop-blur-md"
            : "bg-[#f8f8f5]"
        }`}
      >
        <div className="mx-auto flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link
            href="#top"
            onClick={() => setActiveHref("#top")}
            aria-label={`${brand} home`}
            className="inline-flex shrink-0 items-center rounded-xl py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1b3318]"
          >
            <Image
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              loading="eager"
              className="h-8 w-auto sm:h-9"
            />
          </Link>

          <nav aria-label="Primary" className="flex items-center">
            <ul className="hidden items-center gap-1 rounded-full border border-[#1a2418]/8 bg-[#efefe9] p-1.5 lg:flex">
              {navLinks.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <li key={`${item.label}-${item.href}`}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setActiveHref(item.href)}
                      className={`inline-flex items-center rounded-full px-4 py-2 text-sm motion-safe:transition-colors motion-safe:duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b3318] ${
                        isActive
                          ? "bg-white font-semibold text-[#1a2418] shadow-xs"
                          : "font-medium text-[#1a2418]/85 hover:bg-white/65 hover:text-[#1a2418]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href={copy.navCta.href}
              className="hidden items-center justify-center rounded-full bg-[#e6e18b] px-5 py-2.5 text-sm font-semibold text-[#1a2418] motion-safe:transition-colors motion-safe:duration-200 hover:bg-[#ded874] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b3318] sm:inline-flex"
            >
              {copy.navCta.label}
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls={mobileMenuId}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1b3318] text-white motion-safe:transition-colors motion-safe:duration-200 hover:bg-[#264622] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b3318] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div
          id={mobileMenuId}
          inert={!mobileOpen}
          className={`grid bg-[#f8f8f5] shadow-lg motion-safe:transition-[grid-template-rows] motion-safe:duration-300 motion-safe:ease-out lg:hidden ${
            mobileOpen
              ? "grid-rows-[1fr] border-t border-[#1a2418]/10"
              : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <nav aria-label="Mobile" className="px-4 py-4">
              <ul className="space-y-1.5">
                {navLinks.map((item) => {
                  const isActive = activeHref === item.href;
                  return (
                    <li key={`mobile-${item.label}-${item.href}`}>
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => {
                          setActiveHref(item.href);
                          setMobileOpen(false);
                        }}
                        className={`block rounded-2xl px-4 py-3 text-sm font-semibold motion-safe:transition-colors motion-safe:duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b3318] ${
                          isActive
                            ? "bg-white text-[#1b3318] shadow-xs"
                            : "bg-[#efefe9]/75 text-[#1a2418] hover:bg-[#efefe9]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4">
                <Link
                  href={copy.navCta.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center rounded-full bg-[#e6e18b] px-5 py-3 text-sm font-semibold text-[#1a2418] hover:bg-[#ded874] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b3318]"
                >
                  {copy.navCta.label}
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        <section
          ref={heroRef}
          id="top"
          className="relative isolate flex min-h-[calc(100dvh-4.25rem)] w-full flex-col justify-between overflow-hidden bg-[#1b3318] text-white sm:min-h-[calc(100dvh-4.5rem)] lg:min-h-[calc(100dvh-4.875rem)]"
        >
        <div data-hero-drift className="absolute inset-x-0 -top-[12%] bottom-0 -z-20">
          <Image
            data-hero-img
            src={HERO_BG_IMAGE}
            alt=""
            aria-hidden="true"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#142212]/80 via-[#1b3318]/45 to-[#142212]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-[#141d12]/85 via-transparent to-[#141d12]/45"
        />

        <div className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-between gap-8 px-4 py-[clamp(2rem,4.5dvh,4rem)] sm:px-6 lg:gap-10 lg:px-8">
          <div className="my-auto grid grid-cols-1 items-center gap-10">
            {/* Primary Editorial Copy & CTAs */}
            <div className="mx-auto flex max-w-3xl flex-col items-center space-y-5 text-center lg:space-y-6">

              <h1 className="text-[clamp(3rem,2.25rem+3.8vw,6.25rem)] font-medium leading-[0.95] tracking-[-0.03em] text-[#e6e18b]">
                {copy.headline.map((line, index) => (
                  <span
                    key={`${line}-${index}`}
                    className="-mb-[0.1em] block overflow-hidden pb-[0.1em]"
                  >
                    <span data-hero data-hero-line className="block">
                      {line}
                    </span>
                  </span>
                ))}
              </h1>

              <div data-hero data-hero-copy className="max-w-xl space-y-1.5 text-base leading-relaxed text-white/95 sm:text-lg lg:text-[19px]">
                {copy.description.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <Link
                  data-hero
                  data-hero-cta
                  href={copy.primaryCta.href}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#e6e18b] px-7 py-3.5 text-sm font-semibold text-[#1a2418] motion-safe:transition-[color,background-color,transform] motion-safe:duration-200 hover:bg-[#f0ec9d] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6e18b] sm:py-4 sm:text-[15px]"
                >
                  <span>{copy.primaryCta.label}</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1a2418] text-[#e6e18b] motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>

                <Link
                  data-hero
                  data-hero-cta
                  href={copy.secondaryCta.href}
                  className="inline-flex items-center justify-center rounded-full border border-white/30 bg-[#142212]/45 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md motion-safe:transition-[color,background-color,transform] motion-safe:duration-200 hover:bg-white/20 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6e18b] sm:py-4 sm:text-[15px]"
                >
                  {copy.secondaryCta.label}
                </Link>
              </div>
            </div>

            {/* Right Column: Agronomy Impact Snapshot
            <aside
              aria-label="Field impact highlights"
              className="w-full max-w-[360px] rounded-3xl border border-white/20 bg-[#142212]/55 p-6 shadow-2xl backdrop-blur-md sm:p-7 lg:w-[340px] xl:w-[360px]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-white/75">
                    Active Reach
                  </span>
                  <div className="mt-1.5 text-[clamp(3.25rem,2.5rem+2.2vw,4.75rem)] font-medium leading-none tracking-[-0.03em] text-[#e6e18b] tabular-nums">
                    20K
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e6e18b]/30 bg-[#e6e18b]/15 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#e6e18b]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e6e18b]" aria-hidden="true" />
                  Verified
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-white/90 sm:text-[15px]">
                Hectares under sustainable cultivation across regional partner farms.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/15 pt-5">
                <div>
                  <div className="text-2xl font-medium tracking-tight text-white tabular-nums sm:text-3xl">
                    28%
                  </div>
                  <p className="mt-1 text-xs leading-snug text-white/80">
                    Less fertilizer waste via drone mapping
                  </p>
                </div>
                <div>
                  <div className="text-2xl font-medium tracking-tight text-white tabular-nums sm:text-3xl">
                    4 Pillars
                  </div>
                  <p className="mt-1 text-xs leading-snug text-white/80">
                    Seed, soil, protection &amp; agri-tech
                  </p>
                </div>
              </div>
            </aside> */}
          </div>

          {/* Bottom Row: Agricultural Feature Badges & Secondary Statement */}
          <div className="relative flex flex-col-reverse justify-between gap-6 pt-6 lg:flex-row lg:items-end lg:gap-8 lg:pt-7">
            <div
              aria-hidden="true"
              data-hero
              data-hero-rule
              className="absolute inset-x-0 top-0 h-px origin-left bg-white/20"
            />
            <div className="flex flex-wrap gap-3.5">
              <div data-hero data-hero-badge className="inline-flex items-center gap-3.5 rounded-2xl border border-white/20 bg-[#142212]/45 px-5 py-3.5 backdrop-blur-md">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e6e18b]/15 text-[#e6e18b]">
                  <Sprout className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium leading-tight text-white sm:text-[15px]">
                  Seed Supply &amp; Crop Planning
                </span>
              </div>

              <div data-hero data-hero-badge className="inline-flex items-center gap-3.5 rounded-2xl border border-white/20 bg-[#142212]/45 px-5 py-3.5 backdrop-blur-md">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e6e18b]/15 text-[#e6e18b]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium leading-tight text-white sm:text-[15px]">
                  Crop Protection Services
                </span>
              </div>
            </div>

            <p className="-mb-[0.1em] overflow-hidden pb-[0.1em] text-[clamp(2rem,1.4rem+2.2vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.025em] text-white lg:text-right">
              <span data-hero data-hero-tag className="block">
                Driven by Innovation
              </span>
            </p>
          </div>
        </div>
        </section>
        {children}
      </main>
      {footer}
    </div>
  );
}

export default VerdaAgo;
