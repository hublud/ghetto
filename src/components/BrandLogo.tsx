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
        <span className="text-lg font-black tracking-[0.18em] text-white uppercase leading-none">
          ODD<span className="text-red-600">GHETTO</span>
        </span>
      )}
    </Link>
  );
}
