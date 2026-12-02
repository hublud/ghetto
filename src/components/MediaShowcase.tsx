"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MEDIA_RELEASES, MediaRelease } from "@/data/oddghetto";
import {
  ArrowUpRightIcon,
  CloseIcon,
  DiscIcon,
  PauseIcon,
  PlayIcon,
} from "./Icons";

const FILTERS = ["All", "Single", "Visual", "Editorial"] as const;

export function MediaShowcase({
  showHeader = true,
  releases = MEDIA_RELEASES,
}: {
  showHeader?: boolean;
  releases?: MediaRelease[];
}) {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>("All");
  const [selectedMedia, setSelectedMedia] = useState<MediaRelease | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (activeFilter === "All") return releases;
    return releases.filter((item) => item.type === activeFilter);
  }, [activeFilter, releases]);

  const togglePlay = (id: string) => {
    setPlayingId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="media"
      className="relative border-t border-black/10 bg-white py-20 text-black sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-red-600">
                <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                02 / Discography & Visuals
              </span>
              <h2 className="mt-3 text-4xl font-black tracking-tight text-black uppercase sm:text-6xl">
                Media<span className="text-red-600">.</span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base">
                Official releases, Lagos visual sessions, and studio editorials
                from Singsqurade and the Oddghetto roster.
              </p>
            </div>
            <Link
              href="/media"
              className="group inline-flex items-center gap-2 self-start rounded-full border border-black bg-black px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition-all hover:border-red-600 hover:bg-red-600 md:self-auto"
            >
              <span>Explore All Media</span>
              <ArrowUpRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        )}

        {/* Filter Bar */}
        <div className="mb-10 flex flex-wrap items-center gap-2.5">
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-[0.16em] transition-all ${
                  active
                    ? "bg-red-600 text-white shadow-sm"
                    : "border border-zinc-300 bg-white text-zinc-700 hover:border-black hover:text-black"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Media Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item) => {
            const isPlaying = playingId === item.id;
            const isExternal = item.streamingUrl.startsWith("http");
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50 transition-all duration-300 hover:-translate-y-1 hover:border-red-600 hover:shadow-xl"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-black">
                  {isExternal ? (
                    <a
                      href={item.streamingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Stream ${item.title} by ${item.artist}`}
                      className="block h-full w-full"
                    >
                      <Image
                        src={item.coverImage}
                        alt={`${item.title} by ${item.artist}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-80" />
                    </a>
                  ) : (
                    <>
                      <Image
                        src={item.coverImage}
                        alt={`${item.title} by ${item.artist}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-80" />
                    </>
                  )}

                  <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between">
                    <span className="rounded-full bg-black/85 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-white border border-white/15">
                      {item.type}
                    </span>
                    <span className="rounded-full bg-red-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      {item.year}
                    </span>
                  </div>

                  {/* Quick Play / Inspect Bar */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => togglePlay(item.id)}
                      aria-label={isPlaying ? `Pause ${item.title}` : `Preview ${item.title}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white shadow-lg transition-transform hover:scale-105"
                    >
                      {isPlaying ? (
                        <PauseIcon className="w-4 h-4" />
                      ) : (
                        <PlayIcon className="w-4 h-4 ml-0.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedMedia(item)}
                      className="rounded-full border border-white/30 bg-black/80 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-colors hover:border-red-500 hover:bg-red-600"
                    >
                      Details
                    </button>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
                      <span>{item.accentTag}</span>
                      <span>{item.duration}</span>
                    </div>
                    <h3 className="mt-1.5 text-xl font-black uppercase tracking-tight text-black group-hover:text-red-600 transition-colors">
                      {isExternal ? (
                        <a
                          href={item.streamingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          {item.title}
                        </a>
                      ) : (
                        item.title
                      )}
                    </h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-600">
                      {item.artist}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-zinc-600 line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  {isExternal && (
                    <a
                      href={item.streamingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-red-600 hover:text-black transition-colors"
                    >
                      <span>Stream Music</span>
                      <ArrowUpRightIcon className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {isPlaying && (
                    <div className="mt-4 rounded-xl bg-black px-3 py-2 text-white">
                      <div className="flex items-center justify-between text-[10px] font-mono text-red-400">
                        <span className="inline-flex items-center gap-1.5">
                          <DiscIcon className="w-3.5 h-3.5 animate-spin" />
                          PREVIEWING
                        </span>
                        <span>{item.duration}</span>
                      </div>
                      <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-zinc-800">
                        <div className="h-full w-2/3 animate-pulse rounded-full bg-red-600" />
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Media Detail Modal */}
      {selectedMedia && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-zinc-950 text-white shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedMedia(null)}
              aria-label="Close release modal"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/80 text-white hover:border-red-600 hover:bg-red-600"
            >
              <CloseIcon className="w-4 h-4" />
            </button>
            <div className="grid sm:grid-cols-12">
              <div className="relative aspect-square sm:col-span-5 bg-black">
                <Image
                  src={selectedMedia.coverImage}
                  alt={selectedMedia.title}
                  fill
                  sizes="300px"
                  className="object-cover"
                />
              </div>
              <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-red-500">
                    {selectedMedia.type} • {selectedMedia.year}
                  </span>
                  <h3 className="mt-2 text-3xl font-black uppercase tracking-tight">
                    {selectedMedia.title}
                  </h3>
                  <p className="text-sm font-semibold text-zinc-400">
                    {selectedMedia.artist}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    {selectedMedia.description}
                  </p>
                  <p className="mt-4 text-xs font-mono text-zinc-500">
                    {selectedMedia.credits}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 pt-4 border-t border-white/10">
                  {selectedMedia.streamingUrl.startsWith("http") ? (
                    <a
                      href={selectedMedia.streamingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setSelectedMedia(null)}
                      className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-black transition-colors"
                    >
                      <span>Stream Music</span>
                      <ArrowUpRightIcon className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <Link
                      href={selectedMedia.streamingUrl}
                      onClick={() => setSelectedMedia(null)}
                      className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-black transition-colors"
                    >
                      <span>Artiste Page</span>
                      <ArrowUpRightIcon className="w-3.5 h-3.5" />
                    </Link>
                  )}
                  <Link
                    href="/contact"
                    onClick={() => setSelectedMedia(null)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:border-red-600"
                  >
                    <span>Sync / License Track</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
