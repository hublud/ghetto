"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { EXECUTIVES, type Executive } from "@/data/oddghetto";
import { ArrowUpRightIcon, CloseIcon, MapPinIcon } from "./Icons";

export function ExecutivesGrid({
  showHeader = true,
  executives = EXECUTIVES,
}: {
  showHeader?: boolean;
  executives?: Executive[];
}) {
  const [selectedExec, setSelectedExec] = useState<Executive | null>(null);
  const [activePhoto, setActivePhoto] = useState<"primary" | "secondary">(
    "primary"
  );

  useEffect(() => {
    if (!selectedExec) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedExec(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedExec]);

  const openModal = (exec: Executive) => {
    setActivePhoto("primary");
    setSelectedExec(exec);
  };

  return (
    <section
      id="executives"
      className="relative bg-[#050505] py-10 text-white sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <div className="mb-6 sm:mb-10">
            <h2 className="text-2xl font-black tracking-tight text-white uppercase sm:text-4xl">
              Executives<span className="text-red-600">.</span>
            </h2>
          </div>
        )}

        {/* Executive Portrait Card(s) — Tap image to open modal */}
        <div
          className={
            executives.length === 1
              ? "mx-auto max-w-lg"
              : "grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          }
        >
          {executives.map((exec) => (
            <button
              key={exec.id}
              type="button"
              onClick={() => openModal(exec)}
              aria-label={`View ${exec.name} — ${exec.title}`}
              className="group relative block w-full overflow-hidden rounded-3xl border border-white/15 bg-zinc-950 text-left transition-all duration-300 hover:-translate-y-1 hover:border-red-600 hover:shadow-2xl hover:shadow-red-950/30 focus:outline-none"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-black">
                {exec.image && (
                  <Image
                    src={exec.image}
                    alt={`${exec.name} — ${exec.title}`}
                    fill
                    sizes={
                      executives.length === 1
                        ? "(max-width: 640px) 100vw, 512px"
                        : "(max-width: 768px) 100vw, 33vw"
                    }
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />

                <div className="absolute top-4 right-4 flex items-center justify-end">
                  <span className="rounded-full border border-white/25 bg-black/75 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-zinc-200 backdrop-blur-sm">
                    Tap Image
                  </span>
                </div>

                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-red-400">
                      {exec.title}
                    </p>
                    <h3 className="mt-1 text-xl font-black uppercase tracking-tight text-white group-hover:text-red-500 transition-colors sm:text-2xl">
                      {exec.name}
                    </h3>
                    <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300">
                      <MapPinIcon className="w-3.5 h-3.5 text-red-500" />
                      {exec.location}
                    </span>
                  </div>

                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-600 text-white transition-transform duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-black">
                    <ArrowUpRightIcon className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Executive Bio Modal Box */}
      {selectedExec && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedExec.name} profile`}
          onClick={() => setSelectedExec(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl sm:border sm:border-white/15 bg-zinc-950 p-6 text-white shadow-2xl sm:p-10"
          >
            <button
              type="button"
              onClick={() => setSelectedExec(null)}
              aria-label="Close executive bio modal"
              className="sticky top-0 float-right z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/90 text-white transition-colors hover:border-red-600 hover:bg-red-600"
            >
              <CloseIcon className="w-4 h-4" />
            </button>

            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              {/* Portrait Column with Navigation Arrows */}
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/15 bg-black">
                  {selectedExec.image && (
                    <Image
                      src={
                        activePhoto === "primary" || !selectedExec.secondaryImage
                          ? selectedExec.image
                          : selectedExec.secondaryImage
                      }
                      alt={`${selectedExec.name} portrait`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 360px"
                      className="object-cover object-top"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                  {selectedExec.secondaryImage &&
                    selectedExec.secondaryImage !== selectedExec.image && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setActivePhoto((prev) =>
                              prev === "primary" ? "secondary" : "primary"
                            )
                          }
                          aria-label="Previous executive photo"
                          className="absolute left-3 top-1/2 -translate-y-1/2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white backdrop-blur-sm transition-all hover:border-red-600 hover:bg-red-600"
                        >
                          ←
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActivePhoto((prev) =>
                              prev === "primary" ? "secondary" : "primary"
                            )
                          }
                          aria-label="Next executive photo"
                          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white backdrop-blur-sm transition-all hover:border-red-600 hover:bg-red-600"
                        >
                          →
                        </button>
                        <span className="absolute top-3.5 right-3.5 rounded-full border border-white/20 bg-black/75 px-2.5 py-1 text-[10px] font-mono text-zinc-200">
                          {activePhoto === "primary" ? "1 / 2" : "2 / 2"}
                        </span>
                      </>
                    )}

                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-[11px] font-mono text-zinc-200">
                    <span className="inline-flex items-center gap-1">
                      <MapPinIcon className="w-3.5 h-3.5 text-red-500" />
                      {selectedExec.location}
                    </span>
                    <span>{selectedExec.department}</span>
                  </div>
                </div>
              </div>

              {/* Bio & Mandate Column */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.22em] text-red-500">
                    {selectedExec.modalTitle ?? selectedExec.title}
                  </p>
                  <h3 className="mt-1.5 text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
                    {selectedExec.name}
                  </h3>
                </div>

                <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-200 sm:text-base">
                  {selectedExec.bio}
                </p>

                <div className="rounded-2xl border-l-4 border-red-600 bg-black/90 p-5 ring-1 ring-white/10">
                  <h4 className="text-xs font-mono uppercase tracking-[0.22em] text-red-500">
                    Core Mandate
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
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

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/contact"
                    onClick={() => setSelectedExec(null)}
                    className="inline-flex items-center gap-2 rounded-full bg-red-600 px-7 py-3.5 text-xs font-black uppercase tracking-[0.16em] text-white transition-all hover:bg-white hover:text-black"
                  >
                    <span>Connect With Office</span>
                    <ArrowUpRightIcon className="w-4 h-4" />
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
