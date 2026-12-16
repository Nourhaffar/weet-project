import { ABOUT_CATEGORIES, ABOUT_HARVESTER_IMAGE } from "@/data/verdaago";
import { ActionPillButton } from "./ActionPillButton";
import LogoLoop from "./LogoLoop";

export function AboutSection() {
  const categoryLogos = ABOUT_CATEGORIES.map((category) => ({
    node: (
      <div className="group flex items-center gap-3.5 rounded-2xl bg-[#efefe9]/75 p-2.5 transition-colors hover:bg-[#efefe9]">
        <div className="h-14 w-16 shrink-0 overflow-hidden rounded-xl">
          <img
            src={category.image}
            alt={category.alt}
            loading="lazy"
            width={160}
            height={140}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            className="transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <span className="inline-flex items-center whitespace-nowrap rounded-full bg-[#e6e18b] px-4 py-1.5 text-sm font-semibold text-[#1a2418]">
          {category.label}
        </span>
      </div>
    ),
    title: category.label,
    ariaLabel: category.label,
  }));

  return (
    <section id="about" className="bg-[#f8f8f5] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Top Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-5">
            <span className="inline-block rounded-full border border-[#1a2418]/20 px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-wider text-[#3a4a38]">
              ABOUT COMPANY
            </span>
            <h2 className="text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-[#1a2418] sm:text-5xl lg:text-[54px]">
              Modern Solutions for Traditional Challenges
            </h2>
          </div>

          <div className="shrink-0">
            <ActionPillButton href="#solutions" label="Read More" variant="accent" />
          </div>
        </div>

        {/* Center 16:9 Wide Photo */}
        <div className="group mt-10 overflow-hidden rounded-2xl bg-[#efefe9]">
          <div className="aspect-video w-full overflow-hidden">
            <img
              src={ABOUT_HARVESTER_IMAGE}
              alt="Red combine harvester working through a golden wheat field"
              loading="lazy"
              width={1600}
              height={900}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Bottom Two-Column Description */}
        <div className="mt-10 grid grid-cols-1 gap-6 text-base leading-relaxed text-[#3a4a38] md:grid-cols-2 md:gap-12">
          <p>
            At VerdaAgo, we bridge generations of agricultural stewardship with
            data-driven soil and crop science. By partnering closely with
            regional growers, we help transition arable land toward higher
            resilience without sacrificing seasonal harvest predictability.
          </p>
          <p>
            From pre-planting nutrient audits and certified seed selection to
            mechanized field services, our agronomists support every stage of
            cultivation—ensuring farms stay profitable, resource-efficient, and
            ecologically balanced year after year.
          </p>
        </div>

        {/* Bottom Horizontal Category Strip */}
        <div className="mt-10 border-t border-[#1a2418]/10 pt-8">
          <LogoLoop
            logos={categoryLogos}
            speed={60}
            direction="left"
            logoHeight={56}
            gap={16}
            hoverSpeed={0}
            fadeOut
            fadeOutWidth={0.08}
            ariaLabel="Agricultural service categories"
          />
        </div>
      </div>
    </section>
  );
}
