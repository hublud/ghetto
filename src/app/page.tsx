import React from "react";
import Image from "next/image";
import { BRAND } from "@/data/oddghetto";
import {
  getCreatives,
  getExecutives,
  getMediaReleases,
} from "@/lib/oddghetto-db";
import { CreativesShowcase } from "@/components/CreativesShowcase";
import { ExecutivesGrid } from "@/components/ExecutivesGrid";
import { MediaShowcase } from "@/components/MediaShowcase";

export default async function HomePage() {
  const [creatives, executives, releases] = await Promise.all([
    getCreatives(),
    getExecutives(),
    getMediaReleases(),
  ]);

  return (
    <div className="bg-[#050505] text-white">
      {/* 1. HERO SECTION: Full-bleed Brand Logo Background + Grid + Red Glow + All-Red ODDGHETTO */}
      <section className="relative flex min-h-[88vh] items-end overflow-hidden bg-black pt-28 pb-14 sm:pb-20">
        <Image
          src={BRAND.logoImage}
          alt="OG. Oddghetto Brand Logo"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />
        <div className="pointer-events-none absolute inset-0 og-grid-bg" />
        <div className="pointer-events-none absolute inset-0 og-red-glow" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-[#050505]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex flex-col items-center text-center">
            <h1 className="text-5xl font-black uppercase leading-[0.92] tracking-tight text-red-600 drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] sm:text-7xl lg:text-[6.25rem]">
              ODDGHETTO
            </h1>
          </div>
        </div>
      </section>

      {/* 2. CREATIVES */}
      <CreativesShowcase creatives={creatives} showCollective={false} />

      {/* 3. EXECUTIVES */}
      <ExecutivesGrid executives={executives} />

      {/* 4. MEDIA */}
      <MediaShowcase releases={releases} />
    </div>
  );
}
