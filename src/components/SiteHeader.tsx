"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "./BrandLogo";
import {
  ArrowUpRightIcon,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
} from "./Icons";
import {
  CREATIVES,
  DROPDOWN_CATEGORIES,
  EXECUTIVES,
  MEDIA_RELEASES,
  SERVICES,
  UPDATES,
} from "@/data/oddghetto";

export function SiteHeader() {
  const pathname = usePathname();
  const [dropdownPath, setDropdownPath] = useState<string | null>(null);
  const [mobilePath, setMobilePath] = useState<string | null>(null);
  const [searchPath, setSearchPath] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const dropdownOpen = dropdownPath === pathname;
  const mobileOpen = mobilePath === pathname;
  const searchOpen = searchPath === pathname;

  const closeAllMenus = () => {
    setDropdownPath(null);
    setMobilePath(null);
    setSearchPath(null);
    setQuery("");
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownPath(null);
        setMobilePath(null);
        setSearchPath(null);
        setQuery("");
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchPath((prev) => {
          const next = prev === pathname ? null : pathname;
          if (!next) setQuery("");
          return next;
        });
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownPath(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      const timer = setTimeout(() => searchInputRef.current?.focus(), 40);
      return () => clearTimeout(timer);
    }
  }, [searchOpen]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return DROPDOWN_CATEGORIES.map((item) => ({
        type: "Menu",
        title: item.label,
        subtitle: item.subtitle,
        href: item.href,
      }));
    }

    const items: Array<{
      type: string;
      title: string;
      subtitle: string;
      href: string;
    }> = [];

    for (const c of CREATIVES) {
      if (
        c.name.toLowerCase().includes(q) ||
        c.role.toLowerCase().includes(q) ||
        c.bio.toLowerCase().includes(q)
      ) {
        items.push({
          type: "Creative",
          title: c.name,
          subtitle: c.role,
          href: `/creatives/${c.slug}`,
        });
      }
    }

    for (const m of MEDIA_RELEASES) {
      if (
        m.title.toLowerCase().includes(q) ||
        m.artist.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q)
      ) {
        items.push({
          type: "Media",
          title: `${m.title} — ${m.artist}`,
          subtitle: `${m.type} • ${m.year}`,
          href: "/media",
        });
      }
    }

    for (const e of EXECUTIVES) {
      if (
        e.name.toLowerCase().includes(q) ||
        e.title.toLowerCase().includes(q) ||
        e.department.toLowerCase().includes(q)
      ) {
        items.push({
          type: "Executive",
          title: e.name,
          subtitle: e.title,
          href: "/executives",
        });
      }
    }

    for (const u of UPDATES) {
      if (
        u.title.toLowerCase().includes(q) ||
        u.excerpt.toLowerCase().includes(q)
      ) {
        items.push({
          type: "Update",
          title: u.title,
          subtitle: `${u.category} • ${u.date}`,
          href: "/updates",
        });
      }
    }

    for (const s of SERVICES) {
      if (
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
      ) {
        items.push({
          type: "Service",
          title: s.title,
          subtitle: s.tagline,
          href: "/services",
        });
      }
    }

    return items.slice(0, 8);
  }, [query]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-black/95 backdrop-blur-md border-b border-white/15 py-3"
            : "bg-gradient-to-b from-black/90 via-black/60 to-transparent py-4"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandLogo />

          {/* Navbar Right: Search + Drop-down Category ONLY */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSearchPath(pathname)}
              aria-label="Search Oddghetto"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:border-red-600 hover:text-red-500"
            >
              <SearchIcon className="w-4 h-4" />
            </button>

            {/* Desktop Drop-down Category (Strictly the 6 requested items) */}
            <div ref={dropdownRef} className="relative hidden lg:block">
              <button
                type="button"
                onClick={() =>
                  setDropdownPath((prev) =>
                    prev === pathname ? null : pathname
                  )
                }
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold tracking-[0.16em] uppercase transition-all ${
                  dropdownOpen
                    ? "border-red-600 bg-red-600 text-white"
                    : "border-white/25 bg-black/75 text-white hover:border-red-600 hover:text-red-400"
                }`}
              >
                <span>Menu</span>
                <ChevronDownIcon
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-3 w-[360px] rounded-2xl border border-white/15 bg-zinc-950/98 p-3 shadow-2xl shadow-black/90 backdrop-blur-xl">
                  <div className="flex items-center justify-between px-3 pb-2 mb-2 border-b border-white/10">
                    <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-red-500">
                      Menu
                    </span>
                    <span className="text-[11px] font-mono text-zinc-500">
                      06 Categories
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    {DROPDOWN_CATEGORIES.map((item, idx) => {
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={closeAllMenus}
                          className={`group flex items-start justify-between rounded-xl px-3 py-2.5 transition-colors ${
                            active
                              ? "bg-red-600/15 border border-red-600/40"
                              : "hover:bg-white/5 border border-transparent"
                          }`}
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-mono text-red-500">
                                0{idx + 1}
                              </span>
                              <span className="text-sm font-bold tracking-wide text-white group-hover:text-red-400 transition-colors">
                                {item.label}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs text-zinc-400 pl-5">
                              {item.subtitle}
                            </p>
                          </div>
                          <ArrowUpRightIcon className="w-4 h-4 text-zinc-500 group-hover:text-red-500 mt-0.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() =>
                setMobilePath((prev) => (prev === pathname ? null : pathname))
              }
              aria-label="Toggle Menu"
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/80 text-white hover:border-red-600"
            >
              {mobileOpen ? (
                <CloseIcon className="w-5 h-5" />
              ) : (
                <MenuIcon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drop-down Drawer (Strictly the 6 requested items) */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/15 bg-black/98 backdrop-blur-xl px-4 py-6 max-h-[85vh] overflow-y-auto">
            <div className="mx-auto max-w-2xl">
              <p className="text-[11px] font-mono tracking-[0.2em] text-red-500 uppercase mb-3">
                Menu
              </p>
              <div className="divide-y divide-white/10 rounded-2xl border border-white/15 bg-zinc-950">
                {DROPDOWN_CATEGORIES.map((item, idx) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeAllMenus}
                    className="flex items-center justify-between px-4 py-3.5 hover:bg-white/5"
                  >
                    <div>
                      <span className="text-xs font-mono text-red-500 mr-2">
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-bold text-white">
                        {item.label}
                      </span>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                    <ArrowUpRightIcon className="w-4 h-4 text-zinc-400" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Global Search Overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/90 px-4 pt-24 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Search Oddghetto"
        >
          <div className="w-full max-w-2xl rounded-2xl border border-white/20 bg-zinc-950 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div className="flex items-center gap-3 flex-1">
                <SearchIcon className="w-5 h-5 text-red-500 shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Singsqurade, services, updates, contacts..."
                  className="w-full bg-transparent text-base text-white placeholder-zinc-500 focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={closeAllMenus}
                className="rounded-lg border border-white/15 px-2.5 py-1 text-xs font-mono text-zinc-400 hover:border-red-600 hover:text-white"
              >
                ESC
              </button>
            </div>

            <div className="mt-4">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-3">
                {query ? "Matching Results" : "Menu"}
              </p>
              {searchResults.length === 0 ? (
                <p className="py-6 text-center text-sm text-zinc-400">
                  No matches found for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <div className="space-y-2 max-h-[55vh] overflow-y-auto">
                  {searchResults.map((res, i) => (
                    <Link
                      key={`${res.href}-${i}`}
                      href={res.href}
                      onClick={closeAllMenus}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-black/60 px-4 py-3 transition-colors hover:border-red-600 hover:bg-red-600/10"
                    >
                      <div>
                        <span className="inline-block text-[10px] font-mono uppercase tracking-widest text-red-500">
                          {res.type}
                        </span>
                        <h4 className="text-sm font-bold text-white">
                          {res.title}
                        </h4>
                        <p className="text-xs text-zinc-400">{res.subtitle}</p>
                      </div>
                      <ArrowUpRightIcon className="w-4 h-4 text-zinc-400" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
