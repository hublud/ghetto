import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BRAND,
  HOME_CATEGORIES,
  MEDIA_PLACEHOLDERS,
  PARTNER_BRANDS,
} from "@/data/oddghetto";
import { getCreatives, getExecutives } from "@/lib/oddghetto-db";
import { ArrowUpRightIcon } from "@/components/Icons";
import { CreativesShowcase } from "@/components/CreativesShowcase";
import { ExecutivesGrid } from "@/components/ExecutivesGrid";
import { MediaShowcase } from "@/components/MediaShowcase";

export default async function HomePage() {
  const [creatives, executives] = await Promise.all([
    getCreatives(),
    getExecutives(),
  ]);

  return (
    <div className="bg-[#050505] text-white">
      {/* 1. HERO SECTION: Brand Logo + Brand Name */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 og-grid-bg">
        <div className="pointer-events-none absolute inset-0 og-red-glow" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex flex-col items-center text-center">
            {/* Brand Emblem */}
            <div className="relative mb-8">
              <div className="absolute -inset-4 rounded-full bg-red-600/20 blur-2xl" />
              <div className="relative h-36 w-36 overflow-hidden rounded-full border-2 border-white/20 bg-black shadow-2xl sm:h-44 sm:w-44">
                <Image
                  src={BRAND.logoImage}
                  alt="OG. Oddghetto Brand Logo"
                  fill
                  priority
                  sizes="176px"
                  className="object-cover object-center scale-125"
                />
              </div>
            </div>

            {/* Brand Name */}
            <h1 className="text-5xl font-black uppercase leading-[0.92] tracking-tight text-white sm:text-7xl lg:text-[6.25rem]">
              ODD<span className="text-red-600">GHETTO</span>
              <span className="text-red-600">.</span>
            </h1>

            {/* Section Anchor Links */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              {HOME_CATEGORIES.map((cat, idx) => (
                <Link
                  key={cat.label}
                  href={cat.href}
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-xs font-black uppercase tracking-[0.16em] transition-all ${
                    idx === 0
                      ? "bg-red-600 text-white hover:bg-white hover:text-black"
                      : "border border-white/25 bg-black/75 text-white hover:border-red-600 hover:bg-red-600"
                  }`}
                >
                  <span>{cat.label}</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <div className="overflow-hidden border-y border-white/15 bg-red-600 py-3.5 text-white">
        <div className="animate-marquee flex items-center gap-8 text-xs font-black uppercase tracking-[0.26em]">
          {[...PARTNER_BRANDS, ...PARTNER_BRANDS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-8"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-black" />
            </span>
          ))}
        </div>
      </div>

      {/* 2. CREATIVES (Artist image, write-up, See More -> main artist profile) */}
      <CreativesShowcase creatives={creatives} showCollective={false} />

      {/* 3. EXECUTIVES (Placeholder profiles) */}
      <ExecutivesGrid executives={executives} usePlaceholders />

      {/* 4. MEDIA (Placeholder images) */}
      <MediaShowcase releases={MEDIA_PLACEHOLDERS} />
    </div>
  );
}
