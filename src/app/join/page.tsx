"use client";

import React, { useState } from "react";
import { OPEN_ROLES } from "@/data/oddghetto";
import { ArrowUpRightIcon, MapPinIcon } from "@/components/Icons";

export default function JoinOddghettoPage() {
  const [selectedRole, setSelectedRole] = useState(OPEN_ROLES[0].title);

  const mailtoHref = `mailto:sara.gonzalez@oddghetto.com?subject=${encodeURIComponent(
    `[Join Oddghetto] ${selectedRole}`
  )}`;

  return (
    <div className="bg-[#050505] pt-28 pb-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-white/15 pb-12">
          <span className="text-xs font-mono uppercase tracking-[0.24em] text-red-500">
            Careers, Demos &amp; Accelerator
          </span>
          <h1 className="mt-3 text-5xl font-black uppercase tracking-tight sm:text-7xl">
            Join Oddghetto<span className="text-red-600">.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
            We are always listening for fearless Afrobeat voices, producers,
            visual directors, and music business talent ready to build from
            Lagos to the world.
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          {/* Open Tracks */}
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-xs font-mono uppercase tracking-[0.22em] text-red-500">
              Open Tracks &amp; Opportunities
            </h2>
            {OPEN_ROLES.map((role) => {
              const active = selectedRole === role.title;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setSelectedRole(role.title)}
                  className={`w-full rounded-3xl border p-6 text-left transition-all ${
                    active
                      ? "border-red-600 bg-red-600/10"
                      : "border-white/15 bg-zinc-950 hover:border-white/40"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-red-600 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                      {role.track}
                    </span>
                    <span className="text-xs font-mono text-zinc-400">
                      {role.type}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-black uppercase tracking-tight text-white">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {role.summary}
                  </p>
                  <div className="mt-4 flex items-center justify-between text-xs font-mono text-zinc-500">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPinIcon className="w-3.5 h-3.5 text-red-500" />
                      {role.location}
                    </span>
                    <span className="text-red-400 font-bold uppercase">
                      {active ? "Selected ✓" : "Select Track →"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Direct Mailto Button */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-white/15 bg-zinc-950 p-7 sm:p-10 space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.22em] text-red-500">
                  Direct Submission
                </span>
                <h2 className="mt-2 text-2xl font-black uppercase tracking-tight">
                  Send Your Demo or Portfolio
                </h2>
                <p className="mt-2 text-xs text-zinc-400">
                  Selected track:{" "}
                  <strong className="text-white">{selectedRole}</strong>
                </p>
              </div>

              <p className="text-sm leading-relaxed text-zinc-300">
                Tap below to email your demo, portfolio, or introduction
                directly to{" "}
                <strong className="text-white">
                  sara.gonzalez@oddghetto.com
                </strong>
                .
              </p>

              <a
                href={mailtoHref}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-600 px-7 py-4 text-xs font-black uppercase tracking-[0.16em] text-white transition-all hover:bg-white hover:text-black"
              >
                <span>Email Sara Gonzalez</span>
                <ArrowUpRightIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
