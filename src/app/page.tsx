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
import { MediaTeamSection } from "@/components/MediaTeamSection";

export default async function HomePage() {
  const [creatives, executives, releases] = await Promise.all([
    getCreatives(),
    getExecutives(),
    getMediaReleases(),
  ]);

  return (
    <div className="bg-[#050505] text-white">
      {/* 1. HERO SECTION: Full-bleed Brand Logo Background (1:1 on mobile) */}
      <section className="relative aspect-square w-full overflow-hidden bg-black sm:aspect-auto sm:min-h-[82vh]">
        <Image
          src={BRAND.logoImage}
          alt="OG. Oddghetto Brand Logo"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-[#050505]" />
      </section>

      {/* 2. CREATIVES */}
      <CreativesShowcase creatives={creatives} showCollective={false} />

      {/* 3. EXECUTIVES */}
      <ExecutivesGrid executives={executives} />

      {/* 4. RELEASES */}
      <MediaShowcase releases={releases} />

      {/* 5. MEDIA TEAM */}
      <MediaTeamSection />
    </div>
  );
}
