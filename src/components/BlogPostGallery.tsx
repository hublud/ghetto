"use client";

import React, { useEffect, useState } from "react";
import { CloseIcon } from "./Icons";

export function BlogPostGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % images.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + images.length) % images.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, images.length]);

  if (images.length === 0) return null;

  return (
    <section className="mt-14 border-t border-white/15 pt-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.22em] text-red-500">
            Visual Archive
          </span>
          <h2 className="mt-1 text-2xl font-black uppercase tracking-tight text-white">
            Photo Gallery<span className="text-red-600">.</span>
          </h2>
        </div>
        <span className="text-xs font-mono text-zinc-400">
          {images.length} {images.length === 1 ? "Photo" : "Photos"}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((src, idx) => (
          <button
            key={`${src}-${idx}`}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 bg-black text-left transition-all hover:border-red-600"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={`${title} gallery photo ${idx + 1}`}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute bottom-3 right-3 rounded-full bg-black/80 px-3 py-1 text-[10px] font-mono text-white border border-white/15 opacity-0 group-hover:opacity-100 transition-opacity">
              Expand 0{idx + 1}
            </span>
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close gallery lightbox"
            className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black text-white hover:border-red-600 hover:bg-red-600"
          >
            <CloseIcon className="w-5 h-5" />
          </button>

          <div className="relative max-h-[85vh] max-w-5xl w-full flex flex-col items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[activeIndex]}
              alt={`${title} gallery frame ${activeIndex + 1}`}
              className="max-h-[75vh] w-auto rounded-2xl border border-white/15 object-contain"
            />
            <div className="mt-4 flex items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + images.length) % images.length
                  )
                }
                className="rounded-full border border-white/25 px-4 py-2 text-xs font-bold uppercase text-white hover:border-red-600"
              >
                ← Prev
              </button>
              <span className="text-xs font-mono text-zinc-400">
                {activeIndex + 1} / {images.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % images.length)
                }
                className="rounded-full border border-white/25 px-4 py-2 text-xs font-bold uppercase text-white hover:border-red-600"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
