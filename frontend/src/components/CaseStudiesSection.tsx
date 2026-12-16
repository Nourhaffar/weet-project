import Link from "next/link";
import { CASE_STUDIES } from "@/data/verdaago";
import { ActionPillButton } from "./ActionPillButton";
import TiltedCard, { TiltedCardLayer } from "./TiltedCard";

export function CaseStudiesSection() {
  return (
    <section
      id="cases"
      className="bg-[#7b8468] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <h2 className="text-5xl font-medium leading-[0.98] tracking-[-0.03em] sm:text-7xl lg:text-[80px]">
            <span className="block text-white">From Seed</span>
            <span className="mt-1 block text-[#e6e18b] sm:pl-16 md:pl-24">
              to Harvest
            </span>
          </h2>

          <p className="max-w-sm text-sm leading-relaxed text-white/90 sm:text-base lg:text-right">
            Every parcel carries unique soil history and seasonal pressure.
            Explore how our regional farm partnerships deliver measurable
            ecological and commercial gains.
          </p>
        </div>

        {/* 3-Column Image Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CASE_STUDIES.map((study, index) => (
            <article key={study.title} className="group flex flex-col">
              <Link
                href="#contact"
                className="relative block aspect-[4/3] w-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e6e18b]"
              >
                <TiltedCard
                  imageSrc={study.image}
                  altText={study.alt}
                  captionText={study.title}
                  containerWidth="100%"
                  containerHeight="100%"
                  imageWidth="100%"
                  imageHeight="100%"
                  radius={16}
                  rotateAmplitude={12}
                  scaleOnHover={1.05}
                  glare={0.45}
                  shadow={0.5}
                  introDelay={index * 100}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 bg-[#1b3318]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1b2216]/85 via-[#1b2216]/25 to-transparent"
                  />

                  <TiltedCardLayer
                    depth={30}
                    className="pointer-events-none flex flex-col justify-end p-6"
                  >
                    <div className="flex flex-wrap gap-2">
                      {study.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/45 bg-black/20 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-white backdrop-blur-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="mt-3 text-2xl font-semibold text-white transition-colors group-hover:text-[#e6e18b]">
                      {study.title}
                    </h3>
                  </TiltedCardLayer>
                </TiltedCard>
              </Link>
            </article>
          ))}
        </div>

        {/* Centered Yellow Button */}
        <div className="mt-12 flex justify-center">
          <ActionPillButton
            href="#blog"
            label="View All Cases"
            variant="accent"
          />
        </div>
      </div>
    </section>
  );
}
