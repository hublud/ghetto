import React from "react";

const MEDIA_TEAM_SLOTS = [
  {
    id: "media-team-1",
    name: "Media Lead 01",
    role: "Photography & Visuals",
    image: "/images/media-team-placeholder.svg",
  },
  {
    id: "media-team-2",
    name: "Media Lead 02",
    role: "Content & Digital PR",
    image: "/images/media-team-placeholder.svg",
  },
];

export function MediaTeamSection() {
  return (
    <section
      id="media-team"
      className="relative bg-[#050505] py-10 text-white sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 sm:mb-10">
          <h2 className="text-2xl font-black tracking-tight text-white uppercase sm:text-4xl">
            Media Team<span className="text-red-600">.</span>
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 max-w-3xl">
          {MEDIA_TEAM_SLOTS.map((member) => (
            <div
              key={member.id}
              className="group overflow-hidden rounded-3xl border border-white/15 bg-zinc-950 transition-all duration-300 hover:border-red-600"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-black">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5">
                  <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-red-400">
                    {member.role}
                  </p>
                  <h3 className="mt-1 text-xl font-black uppercase tracking-tight text-white sm:text-2xl">
                    {member.name}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
