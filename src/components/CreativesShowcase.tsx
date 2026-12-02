"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CREATIVES, type Creative } from "@/data/oddghetto";
import { ArrowUpRightIcon, MapPinIcon } from "./Icons";
import { SocialLinks } from "./SocialLinks";

export function CreativesShowcase({
  showAllHeader = true,
  showCollective = true,
  creatives = CREATIVES,
}: {
  showAllHeader?: boolean;
  showCollective?: boolean;
  creatives?: Creative[];
}) {
  const flagship = creatives[0] ?? CREATIVES[0];
  const collective = creatives.slice(1);
  const [activePortrait, setActivePortrait] = useState<"primary" | "secondary">("primary");

  return (
    <section
      id="creatives"
      className="relative border-t border-white/15 bg-black py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showAllHeader && (
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-red-500">
                <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                01 / Roster & Talent
              </span>
              <h2 className="mt-3 text-4xl font-black tracking-tight text-white uppercase sm:text-6xl">
                Creatives<span className="text-red-600">.</span>
              </h2>
            </div>
            <Link
              href="/creatives"
              className="group inline-flex items-center gap-2 self-start rounded-full border border-white/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition-all hover:border-red-600 hover:bg-red-600 md:self-auto"
            >
              <span>View Full Roster</span>
              <ArrowUpRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        )}

        {/* Flagship Spotlight: Singsqurade */}
        <div className="grid gap-10 rounded-3xl border border-white/15 bg-zinc-950 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
          {/* Portrait Showcase */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/15 bg-black">
              <Image
                src={
                  activePortrait === "primary"
                    ? flagship.primaryImage
                    : flagship.secondaryImage
                }
                alt={`${flagship.name} studio portrait`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center rounded-full bg-red-600 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
                  {flagship.status}
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-200">
                  <MapPinIcon className="w-3.5 h-3.5 text-red-500" />
                  {flagship.location}
                </span>
                <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-300">
                  {flagship.genre}
                </span>
              </div>
            </div>

            {/* Portrait Switcher */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setActivePortrait("primary")}
                className={`rounded-xl border px-3 py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
                  activePortrait === "primary"
                    ? "border-red-600 bg-red-600/15 text-white"
                    : "border-white/15 bg-black text-zinc-400 hover:border-white/40 hover:text-white"
                }`}
              >
                01 • Profile Angle
              </button>
              <button
                type="button"
                onClick={() => setActivePortrait("secondary")}
                className={`rounded-xl border px-3 py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
                  activePortrait === "secondary"
                    ? "border-red-600 bg-red-600/15 text-white"
                    : "border-white/15 bg-black text-zinc-400 hover:border-white/40 hover:text-white"
                }`}
              >
                02 • Studio Front
              </button>
            </div>
          </div>

          {/* Singsqurade Bio & Music & Creative Direction */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-red-500">
                {flagship.role}
              </p>
              <h3 className="mt-2 text-4xl font-black tracking-tight text-white uppercase sm:text-5xl">
                {flagship.name}
              </h3>
            </div>

            <div className="space-y-4">
              <p className="text-base leading-relaxed text-zinc-200 sm:text-lg">
                {flagship.bio}
              </p>
            </div>

            {/* Music & Creative Direction Callout */}
            <div className="rounded-2xl border-l-4 border-red-600 bg-black/90 p-6 ring-1 ring-white/10">
              <h4 className="text-xs font-mono uppercase tracking-[0.22em] text-red-500">
                {flagship.creativeDirectionTitle}
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {flagship.creativeDirection}
              </p>
            </div>

            {/* Highlights */}
            <div className="flex flex-wrap gap-2.5">
              {flagship.highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/15 bg-black px-4 py-1.5 text-xs font-medium text-zinc-200"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={`/creatives/${flagship.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-red-600 px-8 py-4 text-xs font-black uppercase tracking-[0.16em] text-white transition-all hover:bg-white hover:text-black"
              >
                <span>See More</span>
                <ArrowUpRightIcon className="w-4 h-4" />
              </Link>
              <a
                href="https://ffm.to/odd-1mli"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-all hover:border-red-600 hover:text-red-400"
              >
                <span>Listen to Releases</span>
                <ArrowUpRightIcon className="w-4 h-4" />
              </a>
            </div>

            {/* Singsqurade Official Social Channels */}
            <div className="border-t border-white/10 pt-5">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400 mb-3">
                Connect With {flagship.name}
              </p>
              <SocialLinks socials={flagship.socials} />
            </div>
          </div>
        </div>

        {/* Collective & Producer Roster Slots */}
        {showCollective && (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
          {collective.map((member) => (
            <Link
              key={member.id}
              href={`/creatives/${member.slug}`}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-zinc-950 p-7 transition-all duration-300 hover:border-red-600"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block rounded-full border border-red-600/40 bg-red-600/10 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.2em] text-red-400">
                    {member.status}
                  </span>
                  <h4 className="mt-4 text-2xl font-black uppercase tracking-tight text-white group-hover:text-red-500 transition-colors">
                    {member.name}
                  </h4>
                  <p className="mt-1 text-xs font-mono text-zinc-400">
                    {member.role} • {member.location}
                  </p>
                </div>
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-black">
                  <Image
                    src={member.primaryImage}
                    alt={member.name}
                    fill
                    sizes="80px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-zinc-400">
                {member.bio}
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-bold uppercase tracking-[0.16em] text-white">
                <span>Explore Unit</span>
                <ArrowUpRightIcon className="w-4 h-4 text-red-500 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </Link>
          ))}
          </div>
        )}
      </div>
    </section>
  );
}
