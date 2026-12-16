"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";
import {
  ACCORDION_ITEMS,
  FIELD_LEFT_TRACTOR_IMAGE,
  FIELD_RIGHT_DARK_IMAGE,
} from "@/data/verdaago";

export function FieldToFutureSection() {
  const [openId, setOpenId] = useState<string>("higher-yields");

  return (
    <section
      id="field-to-future"
      className="grid grid-cols-1 lg:grid-cols-2 w-full overflow-hidden"
    >
      {/* Left 50%: Full-bleed Green Tractor in Golden Field */}
      <div className="relative min-h-[380px] sm:min-h-[480px] lg:min-h-[640px] w-full overflow-hidden bg-[#1b3318]">
        <img
          src={FIELD_LEFT_TRACTOR_IMAGE}
          alt="Green agricultural tractor driving through golden crop field"
          loading="lazy"
          width={1400}
          height={1000}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Right 50%: Dark Warm-Toned Farm Background + Accordion */}
      <div className="relative isolate flex flex-col justify-center bg-[#1b2216] px-6 py-16 text-white sm:px-12 sm:py-20 lg:px-16 lg:py-24">
        <img
          src={FIELD_RIGHT_DARK_IMAGE}
          alt="Warm sunset over agricultural harvest bales"
          loading="lazy"
          width={1400}
          height={1000}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#141a10]/85 via-[#141a10]/70 to-[#141a10]/50"
        />

        <div className="mx-auto w-full max-w-xl">
          <span className="inline-block rounded-full border border-white/30 px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-wider text-white/90">
            TRUSTED FARMING SOLUTIONS
          </span>

          <h2 className="mt-5 text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl">
            From Field to Future
          </h2>

          {/* Single-open accordion: buttons + aria-expanded, height animated via grid rows */}
          <div className="mt-10 divide-y divide-white/20 border-y border-white/20">
            {ACCORDION_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      id={`ftf-trigger-${item.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`ftf-panel-${item.id}`}
                      onClick={() => setOpenId(item.id)}
                      className={`group flex w-full items-center justify-between gap-4 py-5 text-left text-xl font-medium transition-colors sm:text-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e6e18b] ${
                        isOpen ? "text-[#e6e18b]" : "text-white hover:text-[#e6e18b]"
                      }`}
                    >
                      <span>{item.title}</span>
                      <span
                        aria-hidden="true"
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "border-[#e6e18b] bg-[#e6e18b] text-[#1a2418]"
                            : "border-white/40 text-white group-hover:border-[#e6e18b] group-hover:bg-white/10"
                        }`}
                      >
                        <ArrowDown
                          className={`h-4 w-4 transition-transform duration-300 ${
                            isOpen ? "-rotate-180" : ""
                          }`}
                        />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`ftf-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`ftf-trigger-${item.id}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-14 text-base leading-relaxed text-white/90">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
