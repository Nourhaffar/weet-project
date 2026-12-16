"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, MessageCircle, Send, X } from "lucide-react";
import { FOOTER_BG_IMAGE } from "@/data/verdaago";
import FoldText from "./FoldText";

const USEFUL_LINKS = [
  { label: "Company", href: "#about" },
  { label: "Services", href: "#solutions" },
  { label: "Features", href: "#support" },
  { label: "FAQs", href: "#field-to-future" },
  { label: "Getting Started", href: "#contact" },
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Twitter", href: "https://x.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
];

export function FooterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      id="contact"
      className="relative isolate overflow-hidden bg-[#1b2216] pt-16 pb-10 text-white sm:pt-20 lg:pt-24"
    >
      {/* Full-width Dark Agricultural Background */}
      <img
        src={FOOTER_BG_IMAGE}
        alt="Golden sunset glow over green agricultural farmland"
        loading="lazy"
        width={1920}
        height={1080}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#1b2216]/90 via-[#1b2216]/85 to-[#141a10]/95"
      />

      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Giant Centered Brand Title */}
        <div className="text-center">
          <FoldText
            text="VerdaAgo"
            foldStyle="paper"
            splitBy="char"
            hinge="top"
            trigger="scroll"
            foldAngle={92}
            duration={0.65}
            stagger={0.045}
            staggerFrom="start"
            ease="power3.out"
            hoverRefold={true}
            refoldRadius={140}
            refoldAngle={45}
            perspective={700}
            creaseShading={0.55}
            fontSize="clamp(3.75rem, 10vw, 130px)"
            fontWeight={600}
            color="#e6e18b"
            style={{ letterSpacing: "-0.03em", lineHeight: 1, userSelect: "none" }}
          />
        </div>

        {/* 3-Column Glassmorphism Card */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-black/35 p-7 backdrop-blur-md sm:p-10 lg:mt-12 lg:p-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Col 1: Tagline, Contact & Socials */}
            <div className="space-y-6 md:col-span-5">
              <p className="max-w-sm text-base leading-relaxed text-white/90">
                Cultivating resilient harvests through science-backed soil
                stewardship, smart mechanization, and sustainable seed networks.
              </p>

              <div className="space-y-1.5 text-sm">
                <a
                  href="mailto:verda@mail.com"
                  className="block font-medium text-[#e6e18b] hover:underline"
                >
                  verda@mail.com
                </a>
                <a
                  href="tel:+18001234657"
                  className="block font-mono text-white/90 hover:text-white"
                >
                  +1 800 123 46 57
                </a>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-medium text-white/85 transition-colors hover:border-[#e6e18b] hover:text-[#e6e18b]"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Col 2: Useful Links */}
            <div className="md:col-span-3">
              <h3 className="text-base font-semibold text-white">
                Useful Links
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                {USEFUL_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-[#e6e18b]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Subscribe */}
            <div className="md:col-span-4">
              <h3 className="text-base font-semibold text-white">Subscribe</h3>
              <p className="mt-2 text-sm text-white/75">Get news &amp; updates</p>

              <form onSubmit={handleSubscribe} className="mt-4">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address for news and updates
                </label>
                <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 p-1.5 focus-within:border-[#e6e18b]">
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (subscribed) setSubscribed(false);
                    }}
                    placeholder="Enter your email address"
                    className="w-full bg-transparent px-3 py-2 text-sm text-white placeholder:text-white/55 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e6e18b] text-[#1a2418] transition-colors hover:bg-[#ded874] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>

              {subscribed ? (
                <p className="mt-3 text-xs font-medium text-[#e6e18b]">
                  Thank you! You&apos;re subscribed to VerdaAgo field dispatches.
                </p>
              ) : (
                <p className="mt-3 text-xs leading-relaxed text-white/60">
                  By subscribing you agree to receive seasonal agronomy reports
                  and can unsubscribe anytime.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center text-xs text-white/65 sm:flex-row sm:text-left">
          <p>© 2025 VerdAgo by WebGeniusLab. All Rights Reserved</p>
          <div className="flex items-center gap-5">
            <Link href="#top" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="#top" className="hover:text-white">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>

      {/* Floating Bottom-Right Chat & Scroll-to-Top Controls */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
        {chatOpen && (
          <div className="mb-1 w-72 rounded-2xl border border-[#1a2418]/10 bg-white p-4 text-[#1a2418] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#1a2418]/10 pb-2.5">
              <span className="text-sm font-semibold">VerdaAgo Field Desk</span>
              <button
                type="button"
                aria-label="Close chat"
                onClick={() => setChatOpen(false)}
                className="rounded-full p-1 text-[#5a6858] hover:bg-[#efefe9]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#3a4a38]">
              Need advice on seed selection, soil sampling, or precision drone
              mapping? Reach us at{" "}
              <a
                href="mailto:verda@mail.com"
                className="font-semibold text-[#1b3318] underline"
              >
                verda@mail.com
              </a>
              .
            </p>
          </div>
        )}

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            aria-label="Open support chat"
            aria-expanded={chatOpen}
            onClick={() => setChatOpen((prev) => !prev)}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ec4899] text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#db2777] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label="Scroll to top"
            data-visible={showTop ? "true" : "false"}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="scroll-top-btn flex h-12 w-12 items-center justify-center rounded-full bg-[#e6e18b] text-[#1a2418] shadow-lg hover:scale-105 hover:bg-[#ded874] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b3318]"
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
