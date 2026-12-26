"use client";

import React, { useState } from "react";
import { BRAND } from "@/data/oddghetto";
import { ArrowUpRightIcon, CheckIcon, MapPinIcon } from "@/components/Icons";

const DEPARTMENTS = [
  "Artiste Booking & Live Shows",
  "Brand Partnerships & Campaigns",
  "Music Sync & Licensing",
  "Press & Media Requests",
  "General Inquiries",
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccessMsg(null);
    setMailtoHref(null);
    setErrorMsg(null);

    const subject = encodeURIComponent(`[${department}] Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nDepartment: ${department}${
        organization ? `\nOrganization: ${organization}` : ""
      }\n\n${message}`
    );
    const mailtoUrl = `mailto:sara.gonzalez@oddghetto.com?cc=franklyn@oddghetto.com&subject=${subject}&body=${body}`;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          organization,
          department,
          message,
        }),
      });
      const data = (await res.json()) as {
        message?: string;
        error?: string;
      };
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to send inquiry.");
      } else {
        setSuccessMsg(
          data.message || "Thank you. Opening your email client to send to Sara (CC: Franklyn)."
        );
        setMailtoHref(mailtoUrl);
        window.location.href = mailtoUrl;
        setName("");
        setEmail("");
        setOrganization("");
        setMessage("");
      }
    } catch {
      setErrorMsg("Network error while sending inquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#050505] pt-28 pb-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-white/15 pb-12">
          <span className="text-xs font-mono uppercase tracking-[0.24em] text-red-500">
            Bookings, Press & Partnerships
          </span>
          <h1 className="mt-3 text-5xl font-black uppercase tracking-tight sm:text-7xl">
            Contacts<span className="text-red-600">.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
            Connect directly with Oddghetto&apos;s Lagos office for Singsqurade
            bookings, brand activations, licensing, and press.
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          {/* Contact Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-white/15 bg-zinc-950 p-7 space-y-6">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-red-500">
                  Headquarters
                </p>
                <div className="mt-2 flex items-center gap-2 text-lg font-bold">
                  <MapPinIcon className="w-5 h-5 text-red-500 shrink-0" />
                  <span>{BRAND.location}</span>
                </div>
                <p className="mt-1 text-xs text-zinc-400">
                  Operating across Lagos, West Africa & Global Markets.
                </p>
              </div>

              <div className="space-y-4 border-t border-white/10 pt-5">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
                    General & Management
                  </p>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="text-base font-bold text-white hover:text-red-500 transition-colors"
                  >
                    {BRAND.email}
                  </a>
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
                    Live Bookings & Appearances
                  </p>
                  <a
                    href={`mailto:${BRAND.bookingsEmail}`}
                    className="text-base font-bold text-white hover:text-red-500 transition-colors"
                  >
                    {BRAND.bookingsEmail}
                  </a>
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
                    Press & Sync Licensing
                  </p>
                  <a
                    href={`mailto:${BRAND.pressEmail}`}
                    className="text-base font-bold text-white hover:text-red-500 transition-colors"
                  >
                    {BRAND.pressEmail}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/15 bg-zinc-950 p-7 sm:p-10">
              <h2 className="text-2xl font-black uppercase tracking-tight">
                Send an Inquiry
              </h2>
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-red-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-red-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                      Department
                    </label>
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white focus:border-red-600 focus:outline-none"
                    >
                      {DEPARTMENTS.map((dep) => (
                        <option key={dep} value={dep}>
                          {dep}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                      Brand / Organization
                    </label>
                    <input
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Optional"
                      className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-red-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share event dates, campaign details, or licensing brief..."
                    className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-red-600 focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p className="rounded-xl border border-red-600/50 bg-red-600/15 px-4 py-3 text-xs text-red-300">
                    {errorMsg}
                  </p>
                )}

                {successMsg && (
                  <div className="space-y-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-xs text-white">
                    <div className="flex items-center gap-2">
                      <CheckIcon className="w-4 h-4 text-red-500 shrink-0" />
                      <span>{successMsg}</span>
                    </div>
                    {mailtoHref && (
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-red-400 underline underline-offset-4 hover:text-white"
                      >
                        <span>Also open in your email app (To: Sara, CC: Franklyn)</span>
                        <ArrowUpRightIcon className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-600 px-7 py-4 text-xs font-black uppercase tracking-[0.16em] text-white transition-all hover:bg-white hover:text-black disabled:opacity-60"
                >
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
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
