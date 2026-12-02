"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { type BlogPost } from "@/data/oddghetto";
import { extractYouTubeId } from "@/lib/youtube";
import { ArrowUpRightIcon, SearchIcon } from "./Icons";

export function BlogIndexClient({ posts }: { posts: BlogPost[] }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category)));
    return ["All", ...unique];
  }, [posts]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCat =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [posts, selectedCategory, search]);

  const heroPost = filtered[0];
  const restPosts = filtered.slice(1);

  return (
    <div className="space-y-12">
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-all ${
                  active
                    ? "bg-red-600 text-white"
                    : "border border-white/20 bg-zinc-950 text-zinc-300 hover:border-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search blog stories..."
            className="w-full rounded-full border border-white/20 bg-zinc-950 pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-red-600 focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-white/15 bg-zinc-950 p-12 text-center">
          <p className="text-sm text-zinc-400">
            No blog stories matched your filter.
          </p>
        </div>
      ) : (
        <>
          {/* Lead Featured Story */}
          {heroPost && (
            <Link
              href={`/blog/${heroPost.slug}`}
              className="group grid overflow-hidden rounded-3xl border border-white/15 bg-zinc-950 transition-all hover:border-red-600 lg:grid-cols-12"
            >
              <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] lg:col-span-7 overflow-hidden bg-black">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={heroPost.featuredImage}
                  alt={heroPost.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-red-600 px-3.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                    Featured • {heroPost.category}
                  </span>
                  {extractYouTubeId(heroPost.youtubeUrl) && (
                    <span className="rounded-full bg-black/85 px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-white border border-white/20">
                      ▶ Video Included
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
                <div>
                  <p className="text-xs font-mono text-zinc-400">
                    {heroPost.author} •{" "}
                    {heroPost.createdAt.slice(0, 10)}
                  </p>
                  <h2 className="mt-3 text-2xl font-black uppercase tracking-tight text-white group-hover:text-red-500 transition-colors sm:text-3xl">
                    {heroPost.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    {heroPost.excerpt}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-xs font-bold uppercase tracking-wider text-white">
                  <span>
                    Read Story
                    {heroPost.galleryImages.length > 0
                      ? ` • ${heroPost.galleryImages.length} Photos`
                      : ""}
                  </span>
                  <ArrowUpRightIcon className="w-4 h-4 text-red-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </Link>
          )}

          {/* Remaining Stories Grid */}
          {restPosts.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {restPosts.map((post) => {
                const hasVideo = Boolean(extractYouTubeId(post.youtubeUrl));
                return (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-white/15 bg-zinc-950 transition-all hover:-translate-y-1 hover:border-red-600"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={post.featuredImage}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        <span className="rounded-full bg-red-600 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                          {post.category}
                        </span>
                        {hasVideo && (
                          <span className="rounded-full bg-black/85 px-2.5 py-1 text-[10px] font-mono text-white border border-white/15">
                            ▶ YouTube
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-[11px] font-mono text-zinc-500">
                          {post.author} • {post.createdAt.slice(0, 10)}
                        </p>
                        <h3 className="mt-2 text-lg font-black uppercase leading-snug text-white group-hover:text-red-500 transition-colors">
                          {post.title}
                        </h3>
                        <p className="mt-2.5 text-xs leading-relaxed text-zinc-400 line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-bold uppercase tracking-wider text-white">
                        <span>
                          {post.galleryImages.length > 0
                            ? `${post.galleryImages.length} Gallery Photos`
                            : "Read Article"}
                        </span>
                        <ArrowUpRightIcon className="w-4 h-4 text-red-500" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
