"use client";

import { useState } from "react";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/verdaago";
import { ActionPillButton } from "./ActionPillButton";
import TiltedCard, { TiltedCardLayer } from "./TiltedCard";

type BlogPost = (typeof BLOG_POSTS)[number];

function NewsTiltedCard({ post, index }: { post: BlogPost; index: number }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/3] w-full md:aspect-square lg:aspect-[4/3]">
        <TiltedCard
          imageSrc={post.image}
          altText={post.alt}
          captionText={post.category}
          showTooltip={!isFlipped}
          flipped={isFlipped}
          onFlip={setIsFlipped}
          containerWidth="100%"
          containerHeight="100%"
          imageWidth="100%"
          imageHeight="100%"
          radius={16}
          rotateAmplitude={12}
          scaleOnHover={1.05}
          glare={0.45}
          shadow={0.35}
          introDelay={index * 100}
          backContent={
            <div
              className={`flex h-full w-full flex-col justify-between bg-[#1b3318] p-5 text-white md:p-4 lg:p-5 xl:p-6 ${
                isFlipped ? "pointer-events-auto" : "pointer-events-none"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-block rounded-full bg-[#e6e18b] px-3 py-1 text-xs font-semibold text-[#1a2418]">
                  {post.category}
                </span>
                <time
                  dateTime={post.date}
                  className="font-mono text-xs font-medium text-white/75"
                >
                  {post.date}
                </time>
              </div>

              <h3 className="text-lg font-semibold leading-snug text-white md:text-base lg:text-lg xl:text-xl">
                {post.title}
              </h3>

              <div>
                <Link
                  href="#contact"
                  tabIndex={isFlipped ? 0 : -1}
                  onClick={(event) => event.stopPropagation()}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#e6e18b] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e6e18b]"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#e6e18b]"
                  />
                  <span>Read More</span>
                </Link>
              </div>
            </div>
          }
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[#efefe9]"
          />

          <TiltedCardLayer depth={30} className="pointer-events-none p-4">
            <span className="inline-block rounded-full bg-[#e6e18b] px-3.5 py-1 text-xs font-semibold text-[#1a2418] shadow-xs">
              {post.category}
            </span>
          </TiltedCardLayer>
        </TiltedCard>
      </div>
    </article>
  );
}

export function LatestNewsSection() {
  return (
    <section id="blog" className="bg-[#f8f8f5] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-5">
            <span className="inline-block rounded-full border border-[#1a2418]/20 px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-wider text-[#3a4a38]">
              LATEST NEWS
            </span>
            <h2 className="text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-[#1a2418] sm:text-5xl">
              Explore Our Latest News &amp; Tips
            </h2>
          </div>

          <div className="shrink-0">
            <ActionPillButton href="#contact" label="Read More" variant="olive" />
          </div>
        </div>

        {/* 3-Column Blog Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BLOG_POSTS.map((post, index) => (
            <NewsTiltedCard key={post.title} post={post} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
