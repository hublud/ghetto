import React from "react";
import { BrandLogo } from "./BrandLogo";
import { SocialLinks } from "./SocialLinks";
import { BRAND, CREATIVES } from "@/data/oddghetto";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/15 bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-4">
            <BrandLogo />
            <div className="flex flex-wrap gap-3">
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
          </div>

          <SocialLinks socials={CREATIVES[0].socials} />
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-zinc-500">
          <p>© 2026 Oddghetto Global. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
