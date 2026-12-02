import React from "react";
import { ExecutivesGrid } from "@/components/ExecutivesGrid";
import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/Icons";
import { getExecutives } from "@/lib/oddghetto-db";

export default async function ExecutivesPage() {
  const executives = await getExecutives();
  return (
    <div className="bg-black pt-24 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <span className="text-xs font-mono uppercase tracking-[0.24em] text-red-500">
          Leadership & Operations
        </span>
        <h1 className="mt-3 text-5xl font-black uppercase tracking-tight sm:text-7xl">
          Executives<span className="text-red-600">.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
          Meet the strategy, A&R, operations, and media leadership powering
          Oddghetto from Lagos to the global music ecosystem.
        </p>
      </div>

      <ExecutivesGrid showHeader={false} executives={executives} />

      <section className="border-t border-white/15 bg-zinc-950 py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tight">
              Corporate & Executive Inquiries
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Reach our executive desk for partnerships, publishing, and board
              communications.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3.5 text-xs font-black uppercase tracking-[0.16em] text-white hover:bg-white hover:text-black transition-colors"
          >
            <span>Contacts</span>
            <ArrowUpRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
