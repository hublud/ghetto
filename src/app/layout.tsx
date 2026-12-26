import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.oddghetto.com"),
  title: "ODDGHETTO | Creative & Entertainment Community",
  description: "Creative and entertainment community.",
  keywords: [
    "Oddghetto",
    "Singsqurade",
    "Creative and Entertainment Community",
    "Afrobeat",
    "Music",
    "Lagos",
  ],
  icons: {
    icon: "/images/og-logo.jpeg",
    shortcut: "/images/og-logo.jpeg",
    apple: "/images/og-logo.jpeg",
  },
  openGraph: {
    title: "ODDGHETTO | Creative & Entertainment Community",
    description: "Creative and entertainment community.",
    url: "https://www.oddghetto.com",
    siteName: "ODDGHETTO",
    images: [
      {
        url: "/images/og-logo.jpeg",
        width: 1200,
        height: 1200,
        alt: "ODDGHETTO Logo",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ODDGHETTO | Creative & Entertainment Community",
    description: "Creative and entertainment community.",
    images: ["/images/og-logo.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#050505] text-white">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
