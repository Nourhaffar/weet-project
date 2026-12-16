import { ShieldCheck, Sprout } from "lucide-react";
import { HERO_BG_IMAGE } from "@/data/verdaago";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[calc(100dvh-4.25rem)] w-full flex-col justify-between overflow-hidden bg-[#1b3318] text-white sm:min-h-[calc(100dvh-4.5rem)] lg:min-h-[calc(100dvh-4.875rem)]"
    >
      {/* Full-bleed LCP Hero Image */}
      <img
        src={HERO_BG_IMAGE}
        alt="Sunlit terraced deep-green wheat fields stretching toward misty hills"
        fetchPriority="high"
        width={1920}
        height={1080}
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      {/* Directional Dark Forest Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#142212]/80 via-[#1b3318]/45 to-[#142212]/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#141d12]/85 via-transparent to-[#141d12]/45"
      />

      <div className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-between gap-8 px-4 py-[clamp(2rem,4.5dvh,4rem)] sm:px-6 lg:gap-10 lg:px-8">
        {/* Top Row: Left Huge Yellow Heading & Right Stat Block */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <h1 className="max-w-3xl text-5xl font-medium leading-[0.98] tracking-[-0.03em] text-[#e6e18b] sm:text-7xl lg:text-8xl">
            Rooted in
            <br />
            the Land
          </h1>

          <div className="flex flex-col items-start md:items-end md:text-right">
            <span className="font-medium leading-none tracking-[-0.03em] text-[#e6e18b] text-5xl sm:text-7xl lg:text-[78px] tabular-nums">
              20K
            </span>
            <p className="mt-2 max-w-[210px] text-sm font-normal leading-snug text-white/90 sm:text-base">
              Hectares under sustainable cultivation
            </p>
          </div>
        </div>

        {/* Bottom Row: Left Mission + Glass Badges & Right Huge White Heading */}
        <div className="flex flex-col-reverse justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-xl space-y-6">
            <p className="max-w-md text-sm leading-relaxed text-white/90 sm:text-base">
              We empower modern growers with regenerative agronomy, resilient
              seed genetics, and precision field intelligence designed for
              lasting harvests.
            </p>

            <div className="flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e6e18b]/15 text-[#e6e18b]">
                  <Sprout className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium leading-tight text-white">
                  Seed Supply &amp; Crop Planning
                </span>
              </div>

              <div className="inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e6e18b]/15 text-[#e6e18b]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium leading-tight text-white">
                  Crop Protection Services
                </span>
              </div>
            </div>
          </div>

          <h2 className="text-5xl font-medium leading-[0.98] tracking-[-0.03em] text-white sm:text-7xl lg:text-right lg:text-8xl">
            Driven by
            <br />
            Innovation
          </h2>
        </div>
      </div>
    </section>
  );
}
