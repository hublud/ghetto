import React from "react";
import Link from "next/link";
import { getBlogPosts } from "@/lib/oddghetto-db";
import { BlogIndexClient } from "@/components/BlogIndexClient";
import { ArrowUpRightIcon } from "@/components/Icons";

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <div className="bg-[#050505] pt-28 pb-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-6 border-b border-white/15 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.24em] text-red-500">
              Editorial, Galleries & Video Sessions
            </span>
            <h1 className="mt-3 text-5xl font-black uppercase tracking-tight sm:text-7xl">
              Blog<span className="text-red-600">.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
              Stories, behind-the-scenes photo galleries, creative direction
              breakdowns, and YouTube live sessions from Oddghetto &
              Singsqurade.
            </p>
          </div>

          <Link
            href="/admin"
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition-all hover:border-red-600 hover:bg-red-600 md:self-auto"
          >
            <span>Blog Admin</span>
            <ArrowUpRightIcon className="w-4 h-4" />
          </Link>
        </div>

        <BlogIndexClient posts={posts} />
      </div>
    </div>
  );
}
