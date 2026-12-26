export interface Creative {
  id: string;
  slug: string;
  name: string;
  role: string;
  location: string;
  genre: string;
  featured?: boolean;
  primaryImage: string;
  secondaryImage: string;
  bio: string;
  creativeDirectionTitle: string;
  creativeDirection: string;
  highlights: string[];
  socials: {
    x?: string;
    facebook?: string;
    youtube?: string;
    tiktok?: string;
    instagram?: string;
    spotify?: string;
    appleMusic?: string;
  };
  status: "Flagship Artiste" | "Producer" | "Visual Director" | "Roster Slot";
}

export interface MediaRelease {
  id: string;
  title: string;
  artist: string;
  artistSlug: string;
  type: "Audio" | "Single" | "EP" | "Visual" | "Editorial";
  year: string;
  duration: string;
  coverImage: string;
  description: string;
  credits: string;
  featuredTrack: string;
  accentTag: string;
  streamingUrl: string;
}

export interface Executive {
  id: string;
  name: string;
  title: string;
  modalTitle?: string;
  department: string;
  location: string;
  bio: string;
  focusAreas: string[];
  initials: string;
  image?: string;
  secondaryImage?: string;
}

export interface UpdatePost {
  id: string;
  slug: string;
  category: "Release" | "Announcement" | "Culture" | "Live";
  date: string;
  title: string;
  excerpt: string;
  body: string;
  image: string;
  readTime: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
}

export interface OpenRole {
  id: string;
  title: string;
  track: "Creative" | "Business & Executive" | "Production" | "Internship";
  location: string;
  type: string;
  summary: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  author: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  galleryImages: string[];
  youtubeUrl: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export const BRAND = {
  name: "Oddghetto",
  shortMark: "OG.",
  tagline: "Raw Sound. Lagos Soul. Global Culture.",
  heroHeadline: "RAW SOUND FROM LAGOS TO THE WORLD",
  heroSubheadline:
    "Oddghetto is an independent Afrobeat music & creative direction powerhouse amplifying authentic voices from the heart of Lagos, Nigeria.",
  location: "Lagos, Nigeria",
  email: "franklyn@oddghetto.com",
  bookingsEmail: "sara.gonzalez@oddghetto.com",
  pressEmail: "sara.gonzalez@oddghetto.com",
  logoImage: "/images/og-logo.jpeg",
  musicHubUrl: "https://ffm.to/odd-1mli",
  socials: {
    x: "https://x.com/oddghetto?s=11",
    facebook:
      "https://www.facebook.com/oddghetto?mibextid=wwXIfr&rdid=e6jRFbJRODhXUwi1&share_url=https%253A%252F%252Fwww.facebook.com%252Fshare%252F1ALuppUkYP%252F%253Fmibextid%253DwwXIfr&checkpoint_src=any#",
    tiktok: "https://www.tiktok.com/@oddghetto?_r=1&_t=ZS-9BwV2bxdbqm",
    instagram:
      "https://www.instagram.com/oddghetto?hvrq=OWN6ZndpcTltNDh1",
  },
};

export const HOME_CATEGORIES = [
  { label: "Creatives.", href: "/#creatives", route: "/creatives" },
  { label: "Executives.", href: "/#executives", route: "/executives" },
  { label: "Media.", href: "/#media", route: "/media" },
] as const;

export const DROPDOWN_CATEGORIES = [
  {
    label: "Updates",
    href: "/updates",
    subtitle: "Latest drops, label announcements & Lagos press",
  },
  {
    label: "Our services",
    href: "/services",
    subtitle: "Music & creative direction, brand partnerships & sync",
  },
  {
    label: "Creatives",
    href: "/creatives",
    subtitle: "Singsqurade and the Oddghetto talent roster",
  },
  {
    label: "Join Oddghetto",
    href: "/join",
    subtitle: "Submit demos, creative portfolios & open roles",
  },
  {
    label: "About us",
    href: "/about",
    subtitle: "Our Lagos roots, mission & Black-Red-White ethos",
  },
  {
    label: "Contacts",
    href: "/contact",
    subtitle: "Bookings, sync licensing, press & general inquiries",
  },
] as const;

export const CREATIVES: Creative[] = [
  {
    id: "singsqurade",
    slug: "singsqurade",
    name: "Singsqurade",
    role: "Music Artist",
    location: "Lagos, Nigeria",
    genre: "Afrobeat • Soul • Alté",
    featured: true,
    primaryImage: "/images/singsqurade-portrait-side.jpeg",
    secondaryImage: "/images/singsqurade-portrait-front.jpeg",
    bio: "Singsqurade is a Lagos-based Afrobeat working artiste carving a distinct sound from the vibrant heart of Lagos, Nigeria. Rooted in the rich rhythms of Afrobeat, his music blends soulful melodies with deeply crafted lyrics that speak straight from within.",
    creativeDirectionTitle: "Music & Creative Direction",
    creativeDirection:
      "Known for expressing pain, love, and pure vibes in their rawest forms, Singsqurade transforms personal experiences into relatable anthems. His sound carries emotion and authenticity, creating a powerful connection with listeners who find pieces of their own stories in his songs.",
    highlights: [
      "Flagship Artiste at Oddghetto",
      "Singles: Odd, Deliver Me, Fever",
      "Lagos Street-to-Studio Storytelling",
    ],
    socials: {
      x: "https://x.com/singsqurade?s=11",
      facebook:
        "https://www.facebook.com/profile.php?id=100091946546755&mibextid=wwXIfr&mibextid=wwXIfr",
      youtube: "https://youtube.com/@singsqurade?si=4CeqXrqbSAC5xgBM",
      tiktok: "https://www.tiktok.com/@singsqurade?_r=1&_t=ZS-9BpaKxxciPe",
      instagram:
        "https://www.instagram.com/singsqurade?cnvx=MWgxbjVjeHZmZmdwOA==",
    },
    status: "Flagship Artiste",
  },
  {
    id: "oddghetto-sonic-lab",
    slug: "oddghetto-sonic-lab",
    name: "Oddghetto Sonic Lab",
    role: "In-House Production & Songwriting",
    location: "Lagos, Nigeria",
    genre: "Afrobeats • Afro-Soul • Percussion",
    featured: false,
    primaryImage: "/images/release-odd.jpeg",
    secondaryImage: "/images/og-logo.jpeg",
    bio: "The beatmakers, vocal arrangers, and live session instrumentalists shaping Oddghetto's signature drum pockets, warm guitar textures, and late-night Lagos studio energy.",
    creativeDirectionTitle: "Sonic Identity",
    creativeDirection:
      "Every Oddghetto record starts with truth—live percussion layered against minimal sub-bass and unfiltered vocal takes crafted for global stages.",
    highlights: [
      "Executive Sound Architecture",
      "Mixing, Mastering & Vocal Direction",
      "Database Slot Ready for Producer Profiles",
    ],
    socials: {},
    status: "Producer",
  },
  {
    id: "oddghetto-visual-unit",
    slug: "oddghetto-visual-unit",
    name: "OG Visual Collective",
    role: "Creative Direction & Art",
    location: "Lagos • London",
    genre: "Cover Art • Film • Stage Design",
    featured: false,
    primaryImage: "/images/release-fever.jpeg",
    secondaryImage: "/images/release-deliver-me.jpeg",
    bio: "The directors, stylists, and photographers translating Oddghetto's Black, Red, and White visual language into iconic artwork, motion visuals, and editorial campaigns.",
    creativeDirectionTitle: "Visual Direction",
    creativeDirection:
      "Bridging raw Lagos street realism with high-contrast monochrome and crimson studio portraiture.",
    highlights: [
      "Album & Single Art Direction",
      "Music Video Production",
      "Database Slot Ready for Creative Directors",
    ],
    socials: {},
    status: "Visual Director",
  },
];

export const MEDIA_RELEASES: MediaRelease[] = [
  {
    id: "odd",
    title: "Odd",
    artist: "Singsqurade",
    artistSlug: "singsqurade",
    type: "Audio",
    year: "2025",
    duration: "02:58",
    coverImage: "/images/release-odd.jpeg",
    description:
      "An unfiltered monochrome confession rooted in Lagos grit and soulful cadence. Singsqurade strips away the noise to deliver pure emotion over hypnotic Afrobeat percussion.",
    credits: "Performed by Singsqurade • Released via Oddghetto",
    featuredTrack: "Odd (Main Mix)",
    accentTag: "Lead Release",
    streamingUrl: "https://ffm.to/odd-1mli",
  },
  {
    id: "deliver-me",
    title: "Deliver Me",
    artist: "Singsqurade",
    artistSlug: "singsqurade",
    type: "Audio",
    year: "2025",
    duration: "03:14",
    coverImage: "/images/release-deliver-me.jpeg",
    description:
      "A melodic prayer and late-evening anthem balancing vulnerability, hope, and infectious Afrobeat groove that resonates across borders.",
    credits: "Performed by Singsqurade • Music & Creative Direction by Oddghetto",
    featuredTrack: "Deliver Me",
    accentTag: "Fan Favorite",
    streamingUrl: "https://ffm.to/odd-1mli",
  },
  {
    id: "fever",
    title: "Fever",
    artist: "Singsqurade",
    artistSlug: "singsqurade",
    type: "Audio",
    year: "2025",
    duration: "03:06",
    coverImage: "/images/release-fever.jpeg",
    description:
      "Captured on the warm streets of Lagos, Fever channels raw romantic tension and unmistakable rhythm—where street realism meets soulful Afrobeat warmth.",
    credits: "Performed by Singsqurade • Visual Direction by Oddghetto",
    featuredTrack: "Fever (Lagos Session)",
    accentTag: "Music & Visual",
    streamingUrl: "https://ffm.to/odd-1mli",
  },
  {
    id: "yt-visual-1",
    title: "Deliver me (visualizer)",
    artist: "Singsqurade",
    artistSlug: "singsqurade",
    type: "Visual",
    year: "2025",
    duration: "YouTube",
    coverImage: "https://img.youtube.com/vi/7tMaoqVNVPs/hqdefault.jpg",
    description: "Official Singsqurade visual release on YouTube.",
    credits: "Performed by Singsqurade • Oddghetto",
    featuredTrack: "Deliver me (visualizer)",
    accentTag: "YouTube",
    streamingUrl: "https://youtu.be/7tMaoqVNVPs?si=wJB6Wpw316VohiFt",
  },
  {
    id: "yt-visual-2",
    title: "Fever (visualizer)",
    artist: "Singsqurade",
    artistSlug: "singsqurade",
    type: "Visual",
    year: "2025",
    duration: "YouTube",
    coverImage: "https://img.youtube.com/vi/L445treqpLE/hqdefault.jpg",
    description: "Official Singsqurade visual release on YouTube.",
    credits: "Performed by Singsqurade • Oddghetto",
    featuredTrack: "Fever (visualizer)",
    accentTag: "YouTube",
    streamingUrl: "https://youtu.be/L445treqpLE?si=so6_tiRXSCAaaRTq",
  },
];

export const EXECUTIVES: Executive[] = [
  {
    id: "sara-gonzalez",
    name: "Sara Ayala Gonzalez",
    title: "Partner & Mgt",
    modalTitle: "International Business Development & Creative Management",
    department: "Partner & Management",
    location: "Belgium • Global",
    bio: "A Colombian-born creative entrepreneur based in Belgium, Sara is driven by passion, purpose and the power of human connection.\n\nWith experience in event management, communications, artist development and community building, she is dedicated to breaking cultural barriers and creating meaningful opportunities for creatives across the globe.\n\nThrough Odd Ghetto, she aims to build bridges between Africa, Europe and beyond, giving emerging talents a voice while celebrating established creatives across all forms of art.\n\nShe believes that talent has no borders, creativity has no limits, and opportunities should never be defined by someone's background.\n\nFor Sara, it is more than business, it is about purpose, empowerment, authenticity and creating a lasting impact.",
    focusAreas: [
      "Event Management",
      "Artist Development",
      "Community Building",
    ],
    initials: "SG",
    image: "/images/sara-gonzalez-1.jpg",
    secondaryImage: "/images/sara-gonzalez-2.jpg",
  },
];

export const UPDATES: UpdatePost[] = [
  {
    id: "update-1",
    slug: "singsqurade-oddghetto-new-era",
    category: "Announcement",
    date: "2026",
    title: "Oddghetto Unveils Flagship Visual Era With Singsqurade",
    excerpt:
      "Carving a distinct Afrobeat sound from the vibrant heart of Lagos, Singsqurade steps into a bold new chapter of raw storytelling and global releases.",
    body: "Rooted in the rich rhythms of Afrobeat, Singsqurade continues to bridge soulful melodies with deeply crafted lyrics that speak straight from within. Under Oddghetto's creative direction, the upcoming slate pairs monochrome minimalism with high-voltage crimson studio aesthetics.",
    image: "/images/singsqurade-portrait-side.jpeg",
    readTime: "3 min read",
  },
  {
    id: "update-2",
    slug: "deliver-me-resonates-across-lagos",
    category: "Release",
    date: "2025",
    title: "Deliver Me & Fever Continue Connecting Listeners Across Stories",
    excerpt:
      "From intimate late-night headphones to Lagos street playlists, Singsqurade's double catalog highlights continue drawing organic listener loyalty.",
    body: "Known for expressing pain, love, and pure vibes in their rawest forms, Singsqurade transforms personal experiences into relatable anthems. Both 'Deliver Me' and 'Fever' showcase different sides of his emotional range.",
    image: "/images/release-deliver-me.jpeg",
    readTime: "2 min read",
  },
  {
    id: "update-3",
    slug: "oddghetto-opens-creative-collaborations",
    category: "Culture",
    date: "2026",
    title: "Oddghetto Opens Submissions for Producers, Visual Directors & Talent",
    excerpt:
      "Through Join Oddghetto, we are expanding our Lagos creative collective across sound design, visual direction, and music business leadership.",
    body: "Inspired by Africa's leading entertainment powerhouses, Oddghetto is building an agile home for fearless creatives who want to shape the next wave of Afrobeat culture.",
    image: "/images/release-odd.jpeg",
    readTime: "2 min read",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "music-creative-direction",
    number: "01",
    title: "Music & Creative Direction",
    tagline: "Sonic architecture, visual identity & authentic storytelling",
    description:
      "End-to-end artistic positioning from studio recording and A&R curation to photography, single artwork, and cohesive rollout narratives.",
    deliverables: [
      "A&R & Executive Production",
      "Visual & Editorial Art Direction",
      "Campaign Storytelling",
    ],
  },
  {
    id: "brand-partnerships",
    number: "02",
    title: "Brand Partnerships & Activations",
    tagline: "Culture-first collaborations that move audiences",
    description:
      "We connect forward-thinking global and African brands with Oddghetto talent for custom campaigns, capsules, and experiential culture activations.",
    deliverables: [
      "Talent Endorsements",
      "Experiential Pop-Ups",
      "Bespoke Brand Soundtracks",
    ],
  },
  {
    id: "sync-licensing",
    number: "03",
    title: "Music Sync & Licensing",
    tagline: "Clear, curated Afrobeat catalog for screen & sport",
    description:
      "Fast-track master and publishing clearances for film, television, streaming originals, commercials, and video games.",
    deliverables: [
      "Film & Series Placements",
      "Commercial Ad Licensing",
      "Custom Score & Composition",
    ],
  },
  {
    id: "live-appearances",
    number: "04",
    title: "Performances & Live Curation",
    tagline: "High-emotion live experiences from Lagos to global stages",
    description:
      "Booking management, festival curation, intimate listening sessions, and bespoke live band arrangements.",
    deliverables: [
      "Festival & Concert Bookings",
      "Private Listening Showcases",
      "Tour & Stage Direction",
    ],
  },
];

export const OPEN_ROLES: OpenRole[] = [
  {
    id: "artiste-demo",
    title: "Recording Artiste / Vocalist Submission",
    track: "Creative",
    location: "Lagos / Remote",
    type: "Roster Consideration",
    summary:
      "Share unreleased demos, live performance clips, and your story with the Oddghetto A&R desk.",
  },
  {
    id: "producer-beatmaker",
    title: "Afrobeat Producer & Sound Designer",
    track: "Production",
    location: "Lagos, Nigeria",
    type: "Project / In-House",
    summary:
      "Craft forward-leaning Afrobeat, Afro-soul, and percussion-driven records in our Lagos sessions.",
  },
  {
    id: "visual-director",
    title: "Visual Director / Photographer / Editor",
    track: "Creative",
    location: "Lagos, Nigeria",
    type: "Freelance / Retainer",
    summary:
      "Help shape Oddghetto's Black, Red, and White visual universe across music videos, reels, and press shoots.",
  },
  {
    id: "exec-fellow",
    title: "Oddghetto Creative Business & A&R Fellow",
    track: "Business & Executive",
    location: "Lagos, Nigeria",
    type: "Fellowship / Internship",
    summary:
      "An executive accelerator track for emerging music managers, digital marketers, and label strategists.",
  },
];

export const PARTNER_BRANDS = [
  "LAGOS SOUND SYSTEM",
  "SPOTIFY AFRICA",
  "APPLE MUSIC",
  "YOUTUBE MUSIC",
  "AUDIOMACK",
  "BOOMPLAY",
  "TIDAL",
  "ODDGHETTO STUDIOS",
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "seed-blog-1",
    slug: "inside-singsqurade-lagos-afrobeat-sound",
    title: "Inside Singsqurade's Lagos Sound: Pain, Love & Pure Vibes",
    category: "Music",
    author: "Oddghetto Editorial",
    excerpt:
      "Singsqurade is a Lagos-based Afrobeat working artiste carving a distinct sound from the vibrant heart of Lagos, Nigeria.",
    content:
      "Singsqurade is a Lagos-based Afrobeat working artiste carving a distinct sound from the vibrant heart of Lagos, Nigeria. Rooted in the rich rhythms of Afrobeat, his music blends soulful melodies with deeply crafted lyrics that speak straight from within.\n\nKnown for expressing pain, love, and pure vibes in their rawest forms, Singsqurade transforms personal experiences into relatable anthems. His sound carries emotion and authenticity, creating a powerful connection with listeners who find pieces of their own stories in his songs.\n\nFrom late-night vocal sessions to visual storytelling across Lagos streets and crimson studio frames, Oddghetto's creative direction frames every release—including Odd, Deliver Me, and Fever—with unmistakable honesty.",
    featuredImage: "/images/singsqurade-portrait-side.jpeg",
    galleryImages: [
      "/images/singsqurade-portrait-front.jpeg",
      "/images/release-odd.jpeg",
      "/images/release-deliver-me.jpeg",
      "/images/release-fever.jpeg",
    ],
    youtubeUrl: "",
    published: true,
    createdAt: "2026-12-01T10:00:00.000Z",
    updatedAt: "2026-12-01T10:00:00.000Z",
  },
  {
    id: "seed-blog-2",
    slug: "deliver-me-and-fever-visual-breakdown",
    title: "Behind The Artwork: Odd, Deliver Me & Fever",
    category: "Creative Direction",
    author: "OG Visual Collective",
    excerpt:
      "A closer look at the visual contrast—from monochrome minimalism on Odd to Lagos street realism on Fever.",
    content:
      "Every single artwork at Oddghetto tells a distinct chapter of Singsqurade's journey.\n\nOn Odd, high-contrast monochrome silhouette framing removes every distraction so the listener focuses on raw introspection. Deliver Me introduces surreal sunset hues and golden warmth, while Fever brings Singsqurade straight back to the concrete textures and architecture of Lagos.\n\nExplore the full release links on our Media hub or stream directly through our official smart link.",
    featuredImage: "/images/release-fever.jpeg",
    galleryImages: [
      "/images/release-odd.jpeg",
      "/images/release-deliver-me.jpeg",
      "/images/og-logo.jpeg",
    ],
    youtubeUrl: "",
    published: true,
    createdAt: "2026-11-20T10:00:00.000Z",
    updatedAt: "2026-11-20T10:00:00.000Z",
  },
];
