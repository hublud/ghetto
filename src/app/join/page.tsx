"use client";

import React, { useState } from "react";
import { OPEN_ROLES } from "@/data/oddghetto";
import { ArrowUpRightIcon, CheckIcon, MapPinIcon } from "@/components/Icons";

export default function JoinOddghettoPage() {
  const [selectedRole, setSelectedRole] = useState(OPEN_ROLES[0].title);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMessage(null);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          track: selectedRole,
          portfolioUrl,
          location,
          notes,
        }),
      });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setErrorMessage(data.error || "Unable to submit application.");
      } else {
        setStatusMessage(
          data.message || "Your submission has been logged with Oddghetto."
        );
        setFullName("");
        setEmail("");
        setLocation("");
        setPortfolioUrl("");
        setNotes("");
      }
    } catch {
      setErrorMessage("Network error while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#050505] pt-28 pb-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-white/15 pb-12">
          <span className="text-xs font-mono uppercase tracking-[0.24em] text-red-500">
            Careers, Demos & Accelerator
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
              Open Tracks & Opportunities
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

          {/* Application Form */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-white/15 bg-zinc-950 p-7 sm:p-10">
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

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                    Full Name / Stage Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Adebayo Ade"
                    className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-red-600 focus:outline-none"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-red-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                      City / Location
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Lagos, Nigeria"
                      className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-red-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                    Demo / Portfolio / Social Link
                  </label>
                  <input
                    type="url"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    placeholder="https://soundcloud.com/... or Google Drive / IG link"
                    className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-red-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                    Tell Us About Your Craft
                  </label>
                  <textarea
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share your sound, experience, or why you want to build with Oddghetto..."
                    className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-red-600 focus:outline-none"
                  />
                </div>

                {errorMessage && (
                  <p className="rounded-xl border border-red-600/50 bg-red-600/15 px-4 py-3 text-xs text-red-300">
                    {errorMessage}
                  </p>
                )}

                {statusMessage && (
                  <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-xs text-white">
                    <CheckIcon className="w-4 h-4 text-red-500 shrink-0" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-600 px-7 py-4 text-xs font-black uppercase tracking-[0.16em] text-white transition-all hover:bg-white hover:text-black disabled:opacity-60"
                >
                  <span>
                    {submitting ? "Submitting..." : "Submit to Oddghetto"}
                  </span>
                  <ArrowUpRightIcon className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
