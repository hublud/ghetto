"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { EXECUTIVES, Executive } from "@/data/oddghetto";
import { ArrowUpRightIcon, CloseIcon, MapPinIcon } from "./Icons";

export function ExecutivesGrid({
  showHeader = true,
  executives = EXECUTIVES,
}: {
  showHeader?: boolean;
  executives?: Executive[];
}) {
  const [selectedExec, setSelectedExec] = useState<Executive | null>(null);

  return (
    <section
      id="executives"
      className="relative border-t border-white/15 bg-[#050505] py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-red-500">
                <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                03 / Label Leadership
              </span>
              <h2 className="mt-3 text-4xl font-black tracking-tight text-white uppercase sm:text-6xl">
                Executives<span className="text-red-600">.</span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                The leadership desk guiding Oddghetto&apos;s music strategy, A&R
                curation, publishing, and global expansion from Lagos.
              </p>
            </div>
            <Link
              href="/executives"
              className="group inline-flex items-center gap-2 self-start rounded-full border border-white/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition-all hover:border-red-600 hover:bg-red-600 md:self-auto"
            >
              <span>Leadership Directory</span>
              <ArrowUpRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {executives.map((exec, index) => (
            <button
              key={exec.id}
              type="button"
              onClick={() => setSelectedExec(exec)}
              className="group flex flex-col justify-between rounded-3xl border border-white/15 bg-zinc-950 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-red-600"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-red-500">
                    0{index + 1}
                  </span>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                    {exec.department}
                  </span>
                </div>

                {/* Portrait / Monogram Frame */}
                <div className="relative mt-6 flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-900 via-black to-red-950/40">
                  {exec.image ? (
                    <Image
                      src={exec.image}
                      alt={exec.name}
                      fill
                      sizes="280px"
                      className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex flex-col items-center">
                      <span className="text-5xl font-black tracking-tighter text-white/90 group-hover:text-red-500 transition-colors">
                        {exec.initials}
                        <span className="text-red-600">.</span>
                      </span>
                      <span className="mt-2 text-[10px] font-mono uppercase tracking-[0.22em] text-zinc-500">
                        Executive Profile
                      </span>
                    </div>
                  )}
                </div>

                <h3 className="mt-5 text-lg font-black uppercase tracking-tight text-white group-hover:text-red-400 transition-colors">
                  {exec.name}
                </h3>
                <p className="mt-1 text-xs font-mono text-zinc-400">
                  {exec.title}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-bold uppercase tracking-wider text-zinc-300">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-400">
                  <MapPinIcon className="w-3.5 h-3.5 text-red-500" />
                  {exec.location}
                </span>
                <ArrowUpRightIcon className="w-4 h-4 text-red-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Executive Bio Modal */}
      {selectedExec && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-lg rounded-3xl border border-white/20 bg-zinc-950 p-7 text-white shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedExec(null)}
              aria-label="Close executive bio"
              className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black text-white hover:border-red-600 hover:bg-red-600"
            >
              <CloseIcon className="w-4 h-4" />
            </button>

            <span className="text-xs font-mono uppercase tracking-[0.22em] text-red-500">
              {selectedExec.department}
            </span>
            <h3 className="mt-2 text-2xl font-black uppercase tracking-tight">
              {selectedExec.name}
            </h3>
            <p className="text-sm font-mono text-zinc-400">
              {selectedExec.title} • {selectedExec.location}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-zinc-300">
              {selectedExec.bio}
            </p>

            <div className="mt-6">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-2.5">
                Core Mandate
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedExec.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-red-600/40 bg-red-600/10 px-3.5 py-1 text-xs font-semibold text-red-300"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex gap-3 border-t border-white/10 pt-5">
              <Link
                href="/contact"
                onClick={() => setSelectedExec(null)}
                className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-black transition-colors"
              >
                <span>Connect With Office</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
