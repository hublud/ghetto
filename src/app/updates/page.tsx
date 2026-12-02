import React from "react";
import Image from "next/image";
import Link from "next/link";
import { getUpdates } from "@/lib/oddghetto-db";
import { ArrowUpRightIcon } from "@/components/Icons";

export default async function UpdatesPage() {
  const updates = await getUpdates();
  return (
    <div className="bg-[#050505] pt-28 pb-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-white/15 pb-12">
          <span className="text-xs font-mono uppercase tracking-[0.24em] text-red-500">
            News, Drops & Press
          </span>
          <h1 className="mt-3 text-5xl font-black uppercase tracking-tight sm:text-7xl">
            Updates<span className="text-red-600">.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
            Official dispatches, release milestones, and cultural dispatches
            from Oddghetto and Singsqurade.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {updates.map((post) => (
            <article
              key={post.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-white/15 bg-zinc-950 transition-colors hover:border-red-600"
            >
              <div className="relative aspect-[16/10] w-full bg-black">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-red-600 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                  {post.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="mt-3 text-xl font-black leading-snug text-white">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {post.excerpt}
                  </p>
                  <p className="mt-4 border-t border-white/10 pt-4 text-xs leading-relaxed text-zinc-300">
                    {post.body}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <Link
                    href="/creatives/singsqurade"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-500 hover:text-white"
                  >
                    <span>Singsqurade Profile</span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
