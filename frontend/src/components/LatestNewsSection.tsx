import Link from "next/link";
import { BLOG_POSTS } from "@/data/verdaago";
import { ActionPillButton } from "./ActionPillButton";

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
          {BLOG_POSTS.map((post) => (
            <article key={post.title} className="group flex flex-col">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#efefe9]">
                <img
                  src={post.image}
                  alt={post.alt}
                  loading="lazy"
                  width={900}
                  height={675}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#e6e18b] px-3.5 py-1 text-xs font-semibold text-[#1a2418] shadow-xs">
                  {post.category}
                </span>
              </div>

              <div className="mt-4 flex flex-1 flex-col">
                <time
                  dateTime={post.date}
                  className="font-mono text-xs font-medium text-[#5a6858]"
                >
                  {post.date}
                </time>

                <h3 className="mt-2 text-xl font-semibold leading-snug text-[#1a2418] transition-colors group-hover:text-[#3a4a38]">
                  <Link
                    href="#contact"
                    className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b3318]"
                  >
                    {post.title}
                  </Link>
                </h3>

                <div className="mt-4 pt-1">
                  <Link
                    href="#contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#1a2418] transition-colors hover:text-[#3a4a38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b3318]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#1a2418]"
                    />
                    <span>Read More</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
