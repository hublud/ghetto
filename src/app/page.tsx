import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BRAND,
  HOME_CATEGORIES,
  PARTNER_BRANDS,
} from "@/data/oddghetto";
import {
  getCreatives,
  getExecutives,
  getMediaReleases,
  getServices,
  getUpdates,
} from "@/lib/oddghetto-db";
import { ArrowUpRightIcon, MapPinIcon } from "@/components/Icons";
import { CreativesShowcase } from "@/components/CreativesShowcase";
import { MediaShowcase } from "@/components/MediaShowcase";
import { ExecutivesGrid } from "@/components/ExecutivesGrid";

export default async function HomePage() {
  const [creatives, releases, executives, services, updates] =
    await Promise.all([
      getCreatives(),
      getMediaReleases(),
      getExecutives(),
      getServices(),
      getUpdates(),
    ]);
  return (
    <div className="bg-[#050505] text-white">
      {/* HERO SECTION (Mavin-inspired full-bleed dark editorial showcase) */}
      <section className="relative min-h-[92vh] overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 og-grid-bg">
        <div className="pointer-events-none absolute inset-0 og-red-glow" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy & Manifesto */}
            <div className="lg:col-span-7 space-y-8">
              <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-black/80 px-4 py-2 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-red-600 animate-pulse" />
                <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-zinc-200">
                  Oddghetto Global • Lagos, Nigeria
                </span>
              </div>

              <h1 className="text-5xl font-black uppercase leading-[0.94] tracking-tight text-white sm:text-7xl lg:text-[5.25rem]">
                GOOD SOUND
                <span className="block text-red-600">PURE VIBES</span>
                <span className="block">TO THE WORLD.</span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                {BRAND.heroSubheadline} Featuring Lagos Afrobeat working artiste{" "}
                <strong className="text-white font-bold">Singsqurade</strong> —
                expressing pain, love, and pure vibes in their rawest forms.
              </p>

              {/* Home Page Categories Quick Pill Nav */}
              <div className="flex flex-wrap items-center gap-3">
                {HOME_CATEGORIES.map((cat, idx) => (
                  <Link
                    key={cat.label}
                    href={cat.href}
                    className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-xs font-black uppercase tracking-[0.16em] transition-all ${
                      idx === 0
                        ? "bg-red-600 text-white hover:bg-white hover:text-black"
                        : "border border-white/25 bg-black/70 text-white hover:border-red-600 hover:bg-red-600"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>

              {/* Editorial Stats Row */}
              <div className="grid grid-cols-3 gap-4 border-t border-white/15 pt-8 sm:max-w-lg">
                <div>
                  <p className="text-2xl font-black text-white sm:text-3xl">
                    OG<span className="text-red-600">.</span>
                  </p>
                  <p className="mt-1 text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    Label Identity
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-black text-white sm:text-3xl">
                    LAGOS
                  </p>
                  <p className="mt-1 text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    Afrobeat Origin
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-black text-white sm:text-3xl">
                    03<span className="text-red-600">+</span>
                  </p>
                  <p className="mt-1 text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    Featured Releases
                  </p>
                </div>
              </div>
            </div>

            {/* Right Featured Visual Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md">
                {/* Crimson Accent Frame */}
                <div className="absolute -inset-3 rounded-[2rem] border border-red-600/40 bg-red-600/5 blur-[1px]" />

                <div className="relative overflow-hidden rounded-[1.75rem] border border-white/20 bg-black shadow-2xl">
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src="/images/singsqurade-portrait-side.jpeg"
                      alt="Singsqurade — Lagos Afrobeat Working Artiste"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 440px"
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                    {/* Top OG Badge */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-black/85 px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-white border border-white/15">
                        <MapPinIcon className="w-3 h-3 text-red-500" />
                        Lagos, NG
                      </span>
                      <span className="rounded-full bg-red-600 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white">
                        Flagship
                      </span>
                    </div>

                    {/* Bottom Card Info */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-red-400">
                        Music & Creative Direction
                      </p>
                      <h2 className="mt-1 text-3xl font-black uppercase tracking-tight text-white">
                        Singsqurade
                      </h2>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-300 line-clamp-2">
                        Soulful melodies & deeply crafted Afrobeat lyrics
                        speaking straight from within.
                      </p>
                      <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-4">
                        <Link
                          href="/creatives/singsqurade"
                          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-white hover:text-red-400"
                        >
                          <span>Explore Profile</span>
                          <ArrowUpRightIcon className="w-4 h-4 text-red-500" />
                        </Link>
                        <a
                          href={BRAND.musicHubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono text-zinc-400 hover:text-white"
                        >
                          Odd • Deliver Me • Fever
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <div className="overflow-hidden border-y border-white/15 bg-red-600 py-3.5 text-white">
        <div className="animate-marquee flex items-center gap-8 text-xs font-black uppercase tracking-[0.26em]">
          {[...PARTNER_BRANDS, ...PARTNER_BRANDS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-black" />
            </span>
          ))}
        </div>
      </div>

      {/* SECTION 1: CREATIVES. */}
      <CreativesShowcase creatives={creatives} />

      {/* SECTION 2: MEDIA. */}
      <MediaShowcase releases={releases} />

      {/* SECTION 3: OUR SERVICES (Mavin B2B & Creative Direction Pillars) */}
      <section className="border-t border-white/15 bg-zinc-950 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-red-500">
                <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                Music & Creative Direction
              </span>
              <h2 className="mt-3 text-4xl font-black tracking-tight text-white uppercase sm:text-6xl">
                Our Services<span className="text-red-600">.</span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                Partner with Oddghetto for sonic production, creative direction,
                brand campaigns, sync licensing, and live performances.
              </p>
            </div>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 self-start rounded-full bg-red-600 px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition-all hover:bg-white hover:text-black md:self-auto"
            >
              <span>Start Collaborating</span>
              <ArrowUpRightIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <div
                key={service.id}
                className="group flex flex-col justify-between rounded-3xl border border-white/15 bg-black p-7 transition-all duration-300 hover:border-red-600"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-mono font-bold text-red-500">
                      {service.number}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-white/20 group-hover:bg-red-600 transition-colors" />
                  </div>
                  <h3 className="mt-5 text-2xl font-black uppercase tracking-tight text-white">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-xs font-mono text-red-400">
                    {service.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                  {service.deliverables.map((del) => (
                    <span
                      key={del}
                      className="rounded-full border border-white/15 bg-zinc-950 px-3 py-1 text-[11px] font-medium text-zinc-300"
                    >
                      {del}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: EXECUTIVES. */}
      <ExecutivesGrid executives={executives} />

      {/* SECTION 5: UPDATES */}
      <section className="border-t border-black/10 bg-white py-20 text-black sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-red-600">
                <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                Press & Label Wire
              </span>
              <h2 className="mt-3 text-4xl font-black tracking-tight text-black uppercase sm:text-6xl">
                Updates<span className="text-red-600">.</span>
              </h2>
            </div>
            <Link
              href="/updates"
              className="group inline-flex items-center gap-2 self-start rounded-full border border-black px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-black transition-all hover:bg-black hover:text-white md:self-auto"
            >
              <span>All Updates</span>
              <ArrowUpRightIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {updates.map((post) => (
              <Link
                key={post.id}
                href="/updates"
                className="group flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50 transition-all hover:-translate-y-1 hover:border-red-600"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-red-600 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-500">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="mt-2 text-lg font-black leading-snug text-black group-hover:text-red-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-zinc-600">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-black">
                    <span>Read Story</span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5 text-red-600" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: JOIN ODDGHETTO + CONTACTS CTA */}
      <section className="relative overflow-hidden border-t border-white/15 bg-black py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-red-600/20 via-transparent to-red-600/10" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-red-600/40 bg-zinc-950/90 p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-[0.24em] text-red-500">
                Build With Us
              </span>
              <h2 className="mt-3 text-3xl font-black uppercase tracking-tight text-white sm:text-5xl">
                Ready to shape the next wave of Afrobeat?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Whether you&apos;re an artiste, producer, visual director, or
                brand partner — connect with Oddghetto in Lagos today.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/join"
                className="inline-flex items-center gap-2 rounded-full bg-red-600 px-7 py-4 text-xs font-black uppercase tracking-[0.16em] text-white transition-all hover:bg-white hover:text-black"
              >
                <span>Join Oddghetto</span>
                <ArrowUpRightIcon className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-all hover:border-red-600"
              >
                <span>Contacts</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
