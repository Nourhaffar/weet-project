"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FARM_SOLUTIONS } from "@/data/verdaago";
import { ActionPillButton } from "./ActionPillButton";
import BounceCards from "./BounceCards";

function PartnerLogos() {
  return (
    <div className="mt-14 border-t border-white/15 pt-10">
      <div className="grid grid-cols-2 items-center justify-items-center gap-8 sm:grid-cols-3 lg:grid-cols-5">
        {/* SmartSeed */}
        <div className="flex items-center gap-2.5 text-white/85 transition-opacity hover:text-white">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 3C7.5 7 6 11.5 6 14.5C6 18.09 8.69 21 12 21C15.31 21 18 18.09 18 14.5C18 11.5 16.5 7 12 3Z"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="M12 8V18"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-lg font-semibold tracking-tight">SmartSeed</span>
        </div>

        {/* HARVEST */}
        <div className="flex items-center gap-2.5 text-white/85 transition-opacity hover:text-white">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 4V20M12 7L8 4M12 7L16 4M12 12L7 9M12 12L17 9M12 17L8 14M12 17L16 14"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-base font-bold uppercase tracking-[0.2em]">
            HARVEST
          </span>
        </div>

        {/* farmburst */}
        <div className="flex items-center gap-2.5 text-white/85 transition-opacity hover:text-white">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="12"
              cy="12"
              r="4"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="M12 2V5M12 19V22M2 12H5M19 12H22M4.9 4.9L7.1 7.1M16.9 16.9L19.1 19.1M19.1 4.9L16.9 7.1M7.1 16.9L4.9 19.1"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-lg font-medium lowercase tracking-tight">
            farmburst
          </span>
        </div>

        {/* THE ORGANIC FARM */}
        <div className="flex items-center gap-2.5 text-white/85 transition-opacity hover:text-white">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="4"
              y="4"
              width="16"
              height="16"
              rx="5"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="M8 14C9.5 10.5 13 9 16 9C15.5 12.5 13.5 15.5 8 14Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-xs font-bold uppercase tracking-[0.14em] leading-tight">
            THE ORGANIC FARM
          </span>
        </div>

        {/* AgriTech */}
        <div className="col-span-2 flex items-center gap-2.5 text-white/85 transition-opacity hover:text-white sm:col-span-1">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <polygon
              points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="12" r="2.5" fill="currentColor" />
          </svg>
          <span className="text-lg font-semibold tracking-tight">AgriTech</span>
        </div>
      </div>
    </div>
  );
}

const SOLUTION_IMAGES = FARM_SOLUTIONS.map((item) => ({
  src: item.image,
  alt: `${item.number} ${item.title} — ${item.alt}`,
}));

const DESKTOP_LAYOUT = {
  containerWidth: 820,
  containerHeight: 340,
  cardSize: 230,
  spread: 115,
  pushDistance: 140,
};

function getResponsiveLayout(width: number) {
  if (width < 520) {
    const cardSize = Math.max(115, Math.round(width * 0.34));
    const spread = Math.max(46, Math.round(width * 0.14));
    return {
      containerWidth: Math.max(280, Math.round(width)),
      containerHeight: Math.round(cardSize * 1.55),
      cardSize,
      spread,
      pushDistance: Math.round(spread * 1.25),
    };
  }
  if (width < 840) {
    return {
      containerWidth: Math.round(width),
      containerHeight: 290,
      cardSize: 185,
      spread: 92,
      pushDistance: 115,
    };
  }
  return DESKTOP_LAYOUT;
}

export function FarmSolutionsSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState(DESKTOP_LAYOUT);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return undefined;

    const update = () => {
      const next = getResponsiveLayout(node.clientWidth);
      setLayout((prev) =>
        prev.containerWidth === next.containerWidth &&
        prev.containerHeight === next.containerHeight &&
        prev.cardSize === next.cardSize
          ? prev
          : next
      );
    };

    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="solutions"
      className="bg-[#7b8468] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Top Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-5">
            <span className="inline-block rounded-full border border-white/35 px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-wider text-white">
              FARM SOLUTIONS
            </span>
            <h2 className="text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl lg:text-[52px]">
              What Our an Agricultural Company Offers
            </h2>
          </div>

          <div className="shrink-0">
            <ActionPillButton href="#support" label="Read More" variant="accent" />
          </div>
        </div>

        {/* Interactive BounceCards Showcase */}
        <div ref={stageRef} className="mt-12 flex flex-col items-center">
          <BounceCards
            images={SOLUTION_IMAGES}
            containerWidth={layout.containerWidth}
            containerHeight={layout.containerHeight}
            cardSize={layout.cardSize}
            spread={layout.spread}
            rotation={10}
            arc={14}
            pushDistance={layout.pushDistance}
            hoverScale={1.08}
            bounciness={0.6}
            animationDelay={0.3}
            animationStagger={0.07}
            borderWidth={5}
            borderColor="#f8f8f5"
            radius={24}
            shadow
            enableHover
            onCardClick={setActiveIndex}
          />

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {FARM_SOLUTIONS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <Link
                  key={item.number}
                  href="#support"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6e18b] ${
                    isActive
                      ? "border-[#e6e18b] bg-[#e6e18b] text-[#1a2418]"
                      : "border-white/25 bg-[#1b3318]/35 text-white/90 hover:border-white/50 hover:bg-[#1b3318]/55"
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-semibold ${
                      isActive ? "text-[#1a2418]/80" : "text-[#e6e18b]"
                    }`}
                  >
                    {item.number}
                  </span>
                  <span>{item.title}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </div>

        <PartnerLogos />
      </div>
    </section>
  );
}
