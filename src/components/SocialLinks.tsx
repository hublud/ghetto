import React from "react";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  XIcon,
  YouTubeIcon,
} from "./Icons";
import { Creative } from "@/data/oddghetto";

interface SocialLinksProps {
  socials: Creative["socials"];
  showLabels?: boolean;
  className?: string;
}

export function SocialLinks({
  socials,
  showLabels = false,
  className = "",
}: SocialLinksProps) {
  const items = [
    {
      key: "x",
      label: "X",
      href: socials.x,
      icon: <XIcon className="w-4 h-4" />,
    },
    {
      key: "facebook",
      label: "Facebook",
      href: socials.facebook,
      icon: <FacebookIcon className="w-4 h-4" />,
    },
    {
      key: "youtube",
      label: "YouTube",
      href: socials.youtube,
      icon: <YouTubeIcon className="w-4 h-4" />,
    },
    {
      key: "tiktok",
      label: "TikTok",
      href: socials.tiktok,
      icon: <TikTokIcon className="w-4 h-4" />,
    },
    {
      key: "instagram",
      label: "Instagram",
      href: socials.instagram,
      icon: <InstagramIcon className="w-4 h-4" />,
    },
  ].filter(
    (
      item
    ): item is {
      key: string;
      label: string;
      href: string;
      icon: React.JSX.Element;
    } => Boolean(item.href)
  );

  if (items.length === 0) return null;

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {items.map((item) => (
        <a
          key={item.key}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Singsqurade on ${item.label}`}
          title={item.label}
          className={`inline-flex items-center justify-center rounded-full border border-white/20 bg-black text-white transition-all hover:border-red-600 hover:bg-red-600 hover:text-white ${
            showLabels ? "gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider" : "h-10 w-10"
          }`}
        >
          {item.icon}
          {showLabels && <span>{item.label}</span>}
        </a>
      ))}
    </div>
  );
}
