import React, { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CREATIVES } from "@/data/oddghetto";
import { getCreativeBySlug, getMediaReleases } from "@/lib/oddghetto-db";
import { ArrowUpRightIcon, MapPinIcon } from "@/components/Icons";
import { SocialLinks } from "@/components/SocialLinks";

export function generateStaticParams() {
  return CREATIVES.map((creative) => ({ slug: creative.slug }));
}

function CreativeProfileSkeleton() {
  return (
    <div className="bg-[#050505] pt-28 pb-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 animate-pulse">
        <div className="h-4 w-36 rounded bg-zinc-800" />
        <div className="mt-8 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] rounded-3xl bg-zinc-900 border border-white/10" />
          </div>
          <div className="lg:col-span-7 space-y-6">
            <div className="h-6 w-32 rounded-full bg-red-600/30" />
            <div className="h-14 w-3/4 rounded-xl bg-zinc-900" />
            <div className="h-24 w-full rounded-xl bg-zinc-900" />
            <div className="h-36 w-full rounded-3xl bg-zinc-900 border-l-4 border-red-600/50" />
          </div>
        </div>
      </div>
    </div>
  );
}

async function CreativeProfileContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [creative, allReleases] = await Promise.all([
    getCreativeBySlug(slug),
    getMediaReleases(),
  ]);

  if (!creative) {
    notFound();
  }

  const releases = allReleases.filter((m) => m.artistSlug === creative.slug);

  return (
    <div className="bg-[#050505] pt-28 pb-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/creatives"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-zinc-400 hover:text-red-500"
        >
          ← Back to Creatives
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/15 bg-black">
              <Image
                src={creative.primaryImage}
                alt={creative.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top"
              />
            </div>
            {creative.secondaryImage !== creative.primaryImage && (
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 bg-black">
                <Image
                  src={creative.secondaryImage}
                  alt={`${creative.name} alternate studio frame`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
            )}
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-red-600 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
                  {creative.status}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400">
                  <MapPinIcon className="w-3.5 h-3.5 text-red-500" />
                  {creative.location}
                </span>
              </div>

              <h1 className="mt-4 text-4xl font-black uppercase tracking-tight sm:text-6xl">
                {creative.name}
              </h1>
              <p className="mt-2 text-sm font-mono uppercase tracking-[0.2em] text-red-500">
                {creative.role} • {creative.genre}
              </p>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-zinc-200 sm:text-lg">
              <p>{creative.bio}</p>
            </div>

            <div className="rounded-3xl border-l-4 border-red-600 bg-zinc-950 p-7 ring-1 ring-white/10">
              <h2 className="text-xs font-mono uppercase tracking-[0.22em] text-red-500">
                {creative.creativeDirectionTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-zinc-300">
                {creative.creativeDirection}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400 mb-3">
                Key Highlights
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {creative.highlights.map((h) => (
                  <span
                    key={h}
                    className="rounded-full border border-white/15 bg-zinc-950 px-4 py-2 text-xs font-medium text-white"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>

            {releases.length > 0 && (
              <div className="pt-4">
                <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-red-500 mb-4">
                  Featured Discography & Visuals
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  {releases.map((rel) => {
                    const isExternal = rel.streamingUrl.startsWith("http");
                    const cardInner = (
                      <>
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-black">
                          <Image
                            src={rel.coverImage}
                            alt={rel.title}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-black uppercase text-white group-hover:text-red-400 truncate">
                            {rel.title}
                          </p>
                          <p className="text-xs font-mono text-zinc-400">
                            {rel.type} • {rel.year}
                          </p>
                        </div>
                        <ArrowUpRightIcon className="w-4 h-4 text-zinc-400 group-hover:text-red-500 shrink-0" />
                      </>
                    );

                    return isExternal ? (
                      <a
                        key={rel.id}
                        href={rel.streamingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-zinc-950 p-3 hover:border-red-600 transition-colors"
                      >
                        {cardInner}
                      </a>
                    ) : (
                      <Link
                        key={rel.id}
                        href={rel.streamingUrl}
                        className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-zinc-950 p-3 hover:border-red-600 transition-colors"
                      >
                        {cardInner}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3.5 text-xs font-black uppercase tracking-[0.16em] text-white hover:bg-white hover:text-black transition-colors"
              >
                <span>Book {creative.name}</span>
                <ArrowUpRightIcon className="w-4 h-4" />
              </Link>
              <Link
                href="/media"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white hover:border-red-600"
              >
                <span>View Media Archive</span>
              </Link>
            </div>

            {Object.keys(creative.socials).length > 0 && (
              <div className="border-t border-white/10 pt-5">
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400 mb-3">
                  Official Social Channels
                </p>
                <SocialLinks socials={creative.socials} showLabels />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CreativeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<CreativeProfileSkeleton />}>
      <CreativeProfileContent params={params} />
    </Suspense>
  );
}
