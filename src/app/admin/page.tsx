import React from "react";
import { BlogAdminClient } from "@/components/BlogAdminClient";

export default function AdminPage() {
  return (
    <div className="bg-[#050505] pt-28 pb-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 border-b border-white/15 pb-8">
          <span className="text-xs font-mono uppercase tracking-[0.24em] text-red-500">
            Oddghetto CMS & Studio Desk
          </span>
          <h1 className="mt-2 text-4xl font-black uppercase tracking-tight sm:text-6xl">
            Blog Admin<span className="text-red-600">.</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
            Publish stories with featured images, multi-photo galleries, and
            embedded YouTube videos directly to the Oddghetto Blog.
          </p>
        </div>

        <BlogAdminClient />
      </div>
    </div>
  );
}
