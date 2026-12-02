import React from "react";
import { CreativesShowcase } from "@/components/CreativesShowcase";
import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/Icons";
import { getCreatives } from "@/lib/oddghetto-db";

export default async function CreativesPage() {
  const creatives = await getCreatives();
  return (
    <div className="bg-black pt-24 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <span className="text-xs font-mono uppercase tracking-[0.24em] text-red-500">
          Oddghetto Roster
        </span>
        <h1 className="mt-3 text-5xl font-black uppercase tracking-tight sm:text-7xl">
          Creatives<span className="text-red-600">.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
          Artistes, producers, and creative directors building authentic
          Afrobeat sound and visual culture out of Lagos, Nigeria.
        </p>
      </div>

      <CreativesShowcase showAllHeader={false} creatives={creatives} />

      <section className="border-t border-white/15 bg-zinc-950 py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tight">
              Think your sound belongs at Oddghetto?
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Submit demos, reels, or production packs directly to our A&R desk.
            </p>
          </div>
          <Link
            href="/join"
            className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3.5 text-xs font-black uppercase tracking-[0.16em] text-white hover:bg-white hover:text-black transition-colors"
          >
            <span>Join Oddghetto</span>
            <ArrowUpRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
