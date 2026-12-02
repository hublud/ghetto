import React from "react";
import Link from "next/link";
import { PARTNER_BRANDS } from "@/data/oddghetto";
import { getServices } from "@/lib/oddghetto-db";
import { ArrowUpRightIcon, CheckIcon } from "@/components/Icons";

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <div className="bg-[#050505] pt-28 pb-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-white/15 pb-12">
          <span className="text-xs font-mono uppercase tracking-[0.24em] text-red-500">
            Commercial & Creative Capabilities
          </span>
          <h1 className="mt-3 text-5xl font-black uppercase tracking-tight sm:text-7xl">
            Our Services<span className="text-red-600">.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
            Beyond recording and artist development, Oddghetto partners with
            brands, agencies, filmmakers, and event curators across the globe.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.id}
              className="flex flex-col justify-between rounded-3xl border border-white/15 bg-zinc-950 p-8 transition-colors hover:border-red-600"
            >
              <div>
                <span className="text-sm font-mono font-bold text-red-500">
                  {service.number}
                </span>
                <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-white">
                  {service.title}
                </h2>
                <p className="mt-1.5 text-xs font-mono uppercase tracking-wider text-red-400">
                  {service.tagline}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-zinc-300">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                  {service.deliverables.map((del) => (
                    <li
                      key={del}
                      className="flex items-center gap-2.5 text-sm text-zinc-200"
                    >
                      <CheckIcon className="w-4 h-4 text-red-500 shrink-0" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-xs font-black uppercase tracking-[0.16em] text-white hover:bg-white hover:text-black transition-colors"
                >
                  <span>Request Proposal</span>
                  <ArrowUpRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Ecosystem & Platforms */}
        <div className="mt-16 rounded-3xl border border-white/15 bg-white p-8 text-black sm:p-12">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-red-600">
            Distribution & Ecosystem
          </p>
          <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-4xl">
            Built for global platforms & brand activations.
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {PARTNER_BRANDS.map((brand) => (
              <div
                key={brand}
                className="flex items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-5 text-center text-xs font-black tracking-widest text-black"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
