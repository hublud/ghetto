import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BRAND } from "@/data/oddghetto";

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ compact = false, className = "" }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 focus:outline-none ${className}`}
      aria-label="Oddghetto Home"
    >
      <div className="relative h-10 w-10 overflow-hidden rounded-full border border-white/20 bg-black transition-transform duration-300 group-hover:scale-105 group-hover:border-red-600">
        <Image
          src={BRAND.logoImage}
          alt="OG. Oddghetto Logo"
          fill
          sizes="40px"
          className="object-cover object-center scale-150"
          priority
        />
      </div>
      {!compact && (
        <div className="inline-flex w-fit flex-col leading-none">
          <span className="text-lg font-black tracking-[0.18em] text-white uppercase">
            ODD<span className="text-red-600">GHETTO</span>
          </span>
          <span className="mt-1 text-[8px] font-mono tracking-[0.04em] text-zinc-400 uppercase whitespace-nowrap">
            Entertainment Community
          </span>
        </div>
      )}
    </Link>
  );
}
