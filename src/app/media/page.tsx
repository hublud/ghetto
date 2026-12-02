import React from "react";
import { MediaShowcase } from "@/components/MediaShowcase";
import { getMediaReleases } from "@/lib/oddghetto-db";

export default async function MediaPage() {
  const releases = await getMediaReleases();
  return (
    <div className="bg-black pt-24 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <span className="text-xs font-mono uppercase tracking-[0.24em] text-red-500">
          Catalog & Visual Archive
        </span>
        <h1 className="mt-3 text-5xl font-black uppercase tracking-tight sm:text-7xl">
          Media<span className="text-red-600">.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
          Stream previews, explore official cover art, and license Oddghetto
          masters including Singsqurade&apos;s Odd, Deliver Me, and Fever.
        </p>
      </div>
      <MediaShowcase showHeader={false} releases={releases} />
    </div>
  );
}
