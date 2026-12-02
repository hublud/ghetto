import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/data/oddghetto";
import { getCreatives } from "@/lib/oddghetto-db";
import { ArrowUpRightIcon, MapPinIcon } from "@/components/Icons";

export default async function AboutPage() {
  const creatives = await getCreatives();
  const singsqurade = creatives[0];

  return (
    <div className="bg-[#050505] pt-28 pb-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-red-500">
              <MapPinIcon className="w-3.5 h-3.5" />
              Lagos, Nigeria • Black, Red & White
            </span>
            <h1 className="text-5xl font-black uppercase tracking-tight sm:text-7xl">
              About Oddghetto<span className="text-red-600">.</span>
            </h1>
            <p className="text-lg leading-relaxed text-zinc-200">
              {BRAND.heroSubheadline}
            </p>
            <p className="text-base leading-relaxed text-zinc-400">
              Born from the hustle and unmistakable pulse of Lagos, Oddghetto
              exists to champion fearless African creatives without watering down
              their raw truth. Our Black, Red, and White visual identity
              represents grit, passion, and clarity.
            </p>

            {/* Flagship Artiste Feature */}
            <div className="rounded-3xl border-l-4 border-red-600 bg-zinc-950 p-7 ring-1 ring-white/10 space-y-4">
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-red-500">
                Flagship Spotlight • Singsqurade
              </p>
              <p className="text-sm leading-relaxed text-zinc-200 sm:text-base">
                {singsqurade.bio}
              </p>
              <p className="text-sm leading-relaxed text-zinc-400">
                {singsqurade.creativeDirection}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/creatives/singsqurade"
                className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3.5 text-xs font-black uppercase tracking-[0.16em] text-white hover:bg-white hover:text-black transition-colors"
              >
                <span>Meet Singsqurade</span>
                <ArrowUpRightIcon className="w-4 h-4" />
              </Link>
              <Link
                href="/join"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white hover:border-red-600"
              >
                <span>Join Oddghetto</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/15 bg-black">
              <Image
                src={BRAND.logoImage}
                alt="Oddghetto OG. Emblem"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl border border-white/15 bg-black p-4">
                <div className="mx-auto h-6 w-6 rounded-full bg-black border border-white/30" />
                <p className="mt-2 text-xs font-bold uppercase">Black</p>
                <p className="text-[10px] font-mono text-zinc-500">Grit</p>
              </div>
              <div className="rounded-2xl border border-red-600/40 bg-zinc-950 p-4">
                <div className="mx-auto h-6 w-6 rounded-full bg-red-600" />
                <p className="mt-2 text-xs font-bold uppercase text-red-500">
                  Red
                </p>
                <p className="text-[10px] font-mono text-zinc-500">Passion</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white p-4 text-black">
                <div className="mx-auto h-6 w-6 rounded-full bg-white border border-black" />
                <p className="mt-2 text-xs font-bold uppercase">White</p>
                <p className="text-[10px] font-mono text-zinc-600">Truth</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
