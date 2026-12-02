"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { ArrowUpRightIcon, CheckIcon, MapPinIcon } from "./Icons";
import { SocialLinks } from "./SocialLinks";
import {
  BRAND,
  CREATIVES,
  DROPDOWN_CATEGORIES,
  HOME_CATEGORIES,
} from "@/data/oddghetto";

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to subscribe right now.");
      } else {
        setSubscribed(true);
        setEmail("");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="border-t border-white/15 bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo />
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              {BRAND.heroSubheadline}
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-300">
              <MapPinIcon className="w-4 h-4 text-red-500 shrink-0" />
              <span>{BRAND.location} • Afrobeat & Creative Powerhouse</span>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={`mailto:${BRAND.email}`}
                className="text-xs font-mono text-zinc-400 underline decoration-red-600/60 underline-offset-4 hover:text-white"
              >
                {BRAND.email}
              </a>
              <span className="text-zinc-600">•</span>
              <a
                href={`mailto:${BRAND.bookingsEmail}`}
                className="text-xs font-mono text-zinc-400 underline decoration-red-600/60 underline-offset-4 hover:text-white"
              >
                {BRAND.bookingsEmail}
              </a>
            </div>
            <div className="pt-2">
              <SocialLinks socials={CREATIVES[0].socials} />
            </div>
          </div>

          {/* Home Categories */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-red-500 mb-4">
              Home Showcase
            </h3>
            <ul className="space-y-3">
              {HOME_CATEGORIES.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.route}
                    className="text-sm font-semibold text-zinc-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Dropdown Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-red-500 mb-4">
              Directory
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
              {DROPDOWN_CATEGORIES.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 text-sm text-zinc-300 transition-colors hover:text-red-400"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-red-500 mb-4">
              Stay Updated
            </h3>
            <p className="text-xs leading-relaxed text-zinc-400 mb-4">
              Get first access to Singsqurade drops, Lagos live sessions, and
              Oddghetto label updates.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 rounded-xl border border-red-600/40 bg-red-600/10 px-4 py-3 text-xs text-white">
                <CheckIcon className="w-4 h-4 text-red-500 shrink-0" />
                <span>You&apos;re on the Oddghetto dispatch list.</span>
              </div>
            ) : (
              <div className="space-y-2">
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full rounded-full border border-white/20 bg-zinc-950 px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-red-600 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    aria-label="Subscribe"
                    className="inline-flex shrink-0 items-center justify-center rounded-full bg-red-600 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-black disabled:opacity-60"
                  >
                    <ArrowUpRightIcon className="w-4 h-4" />
                  </button>
                </form>
                {errorMsg && (
                  <p className="text-[11px] text-red-400">{errorMsg}</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 Oddghetto Global. All rights reserved. Black • Red • White.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/about" className="hover:text-white transition-colors">
              About us
            </Link>
            <Link
              href="/services"
              className="hover:text-white transition-colors"
            >
              Sync & Licensing
            </Link>
            <Link
              href="/contact"
              className="hover:text-white transition-colors"
            >
              Press & Bookings
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
