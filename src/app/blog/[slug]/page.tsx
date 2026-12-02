import React, { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS, BRAND } from "@/data/oddghetto";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/oddghetto-db";
import { getYouTubeEmbedUrl } from "@/lib/youtube";
import { BlogPostGallery } from "@/components/BlogPostGallery";
import { ArrowUpRightIcon } from "@/components/Icons";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

function BlogPostSkeleton() {
  return (
    <div className="bg-[#050505] pt-28 pb-24 text-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 animate-pulse space-y-6">
        <div className="h-4 w-32 rounded bg-zinc-800" />
        <div className="h-12 w-3/4 rounded-xl bg-zinc-900" />
        <div className="aspect-[16/9] w-full rounded-3xl bg-zinc-900" />
        <div className="h-40 w-full rounded-2xl bg-zinc-900" />
      </div>
    </div>
  );
}

async function BlogPostContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([
    getBlogPostBySlug(slug),
    getBlogPosts(),
  ]);

  if (!post) {
    notFound();
  }

  const youtubeEmbedUrl = getYouTubeEmbedUrl(post.youtubeUrl);
  const paragraphs = post.content
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const related = allPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="bg-[#050505] pt-28 pb-24 text-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-zinc-400 hover:text-red-500"
        >
          ← Back to Blog
        </Link>

        {/* Header */}
        <header className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <span className="rounded-full bg-red-600 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
              {post.category}
            </span>
            <span className="text-zinc-400">{post.author}</span>
            <span className="text-zinc-600">•</span>
            <span className="text-zinc-400">{post.createdAt.slice(0, 10)}</span>
          </div>

          <h1 className="text-3xl font-black uppercase leading-tight tracking-tight sm:text-5xl">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
              {post.excerpt}
            </p>
          )}
        </header>

        {/* Featured Image */}
        {post.featuredImage && (
          <div className="mt-8 overflow-hidden rounded-3xl border border-white/15 bg-black">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.featuredImage}
              alt={post.title}
              className="max-h-[540px] w-full object-cover"
            />
          </div>
        )}

        {/* Body Content */}
        <div className="mt-10 space-y-6 text-base leading-relaxed text-zinc-200 sm:text-lg">
          {paragraphs.map((para, index) => (
            <p key={index} className="whitespace-pre-line">
              {para}
            </p>
          ))}
        </div>

        {/* Embedded YouTube Video */}
        {youtubeEmbedUrl && (
          <section className="mt-14 border-t border-white/15 pt-10">
            <div className="mb-5">
              <span className="text-xs font-mono uppercase tracking-[0.22em] text-red-500">
                Featured Video
              </span>
              <h2 className="mt-1 text-2xl font-black uppercase tracking-tight text-white">
                Watch Session<span className="text-red-600">.</span>
              </h2>
            </div>
            <div className="aspect-video w-full overflow-hidden rounded-3xl border border-white/15 bg-black shadow-2xl">
              <iframe
                src={youtubeEmbedUrl}
                title={`${post.title} YouTube Video`}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </section>
        )}

        {/* Gallery Images */}
        <BlogPostGallery images={post.galleryImages} title={post.title} />

        {/* Stream CTA */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 rounded-3xl border border-red-600/40 bg-zinc-950 p-7 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-red-500">
              Singsqurade • Oddghetto
            </p>
            <h3 className="mt-1 text-xl font-black uppercase tracking-tight text-white">
              Listen to Odd, Deliver Me & Fever
            </h3>
          </div>
          <a
            href={BRAND.musicHubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-xs font-black uppercase tracking-[0.16em] text-white hover:bg-white hover:text-black transition-colors"
          >
            <span>Stream Music</span>
            <ArrowUpRightIcon className="w-4 h-4" />
          </a>
        </div>

        {/* Related Posts */}
        {related.length > 0 && (
          <section className="mt-16 border-t border-white/15 pt-10">
            <h2 className="text-xs font-mono uppercase tracking-[0.22em] text-red-500 mb-6">
              More From Oddghetto Blog
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/blog/${item.slug}`}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-white/15 bg-zinc-950 hover:border-red-600 transition-colors"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-black">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.featuredImage}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-red-500">
                      {item.category}
                    </span>
                    <h3 className="mt-1.5 text-base font-black uppercase text-white group-hover:text-red-400">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}

export default function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<BlogPostSkeleton />}>
      <BlogPostContent params={params} />
    </Suspense>
  );
}
