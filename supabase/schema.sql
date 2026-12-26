-- ============================================================
-- ODDGHETTO (OG.) SUPABASE DATABASE SCHEMA & SEED DATA
-- Run this script in your Supabase Dashboard -> SQL Editor
-- ============================================================

-- 1. CREATIVES (Artistes, Producers, Visual Directors)
CREATE TABLE IF NOT EXISTS public.creatives (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  location TEXT NOT NULL,
  genre TEXT NOT NULL,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  primary_image TEXT NOT NULL,
  secondary_image TEXT NOT NULL,1
  bio TEXT NOT NULL,
  creative_direction_title TEXT NOT NULL,
  creative_direction TEXT NOT NULL,
  highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
  socials JSONB NOT NULL DEFAULT '{}'::jsonb,
  status TEXT NOT NULL DEFAULT 'Flagship Artiste',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. MEDIA RELEASES (Singles, EPs, Visuals, Editorials)
CREATE TABLE IF NOT EXISTS public.media_releases (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  artist TEXT NOT NULL,
  artist_slug TEXT NOT NULL,
  type TEXT NOT NULL,
  year TEXT NOT NULL,
  duration TEXT NOT NULL,
  cover_image TEXT NOT NULL,
  description TEXT NOT NULL,
  credits TEXT NOT NULL,
  featured_track TEXT NOT NULL,
  accent_tag TEXT NOT NULL,
  streaming_url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. EXECUTIVES (Label Leadership)
CREATE TABLE IF NOT EXISTS public.executives (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  title TEXT NOT NULL,
  department TEXT NOT NULL,
  location TEXT NOT NULL,
  bio TEXT NOT NULL,
  focus_areas JSONB NOT NULL DEFAULT '[]'::jsonb,
  initials TEXT NOT NULL,
  image TEXT,
  secondary_image TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.executives ADD COLUMN IF NOT EXISTS secondary_image TEXT;

-- 4. UPDATES (News, Releases, Press)
CREATE TABLE IF NOT EXISTS public.updates (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL,
  date TEXT NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  body TEXT NOT NULL,
  image TEXT NOT NULL,
  read_time TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. SERVICES (Our Services)
CREATE TABLE IF NOT EXISTS public.services (
  id TEXT PRIMARY KEY,
  number TEXT NOT NULL,
  title TEXT NOT NULL,
  tagline TEXT NOT NULL,
  description TEXT NOT NULL,
  deliverables JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. CONTACT INQUIRIES (/contact form submissions)
CREATE TABLE IF NOT EXISTS public.contact_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  department TEXT NOT NULL,
  organization TEXT DEFAULT '',
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. JOIN ODDGHETTO SUBMISSIONS (/join form submissions)
CREATE TABLE IF NOT EXISTS public.join_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  track TEXT NOT NULL,
  portfolio_url TEXT DEFAULT '',
  location TEXT DEFAULT 'Lagos, Nigeria',
  notes TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. NEWSLETTER SUBSCRIBERS (Footer signup)
CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- Public read for catalog tables; server-only/private for forms
-- ============================================================
ALTER TABLE public.creatives ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_releases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.executives ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.updates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.join_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read creatives" ON public.creatives;
CREATE POLICY "Public read creatives" ON public.creatives FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read media_releases" ON public.media_releases;
CREATE POLICY "Public read media_releases" ON public.media_releases FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read executives" ON public.executives;
CREATE POLICY "Public read executives" ON public.executives FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read updates" ON public.updates;
CREATE POLICY "Public read updates" ON public.updates FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read services" ON public.services;
CREATE POLICY "Public read services" ON public.services FOR SELECT USING (true);

-- ============================================================
-- SEED DATA
-- ============================================================
INSERT INTO public.creatives (
  id, slug, name, role, location, genre, featured,
  primary_image, secondary_image, bio,
  creative_direction_title, creative_direction, highlights, socials, status, sort_order
) VALUES
(
  'singsqurade',
  'singsqurade',
  'Singsqurade',
  'Music Artist',
  'Lagos, Nigeria',
  'Afrobeat • Soul • Alté',
  TRUE,
  '/images/singsqurade-portrait-side.jpeg',
  '/images/singsqurade-portrait-front.jpeg',
  'Singsqurade is a Lagos-based Afrobeat working artiste carving a distinct sound from the vibrant heart of Lagos, Nigeria. Rooted in the rich rhythms of Afrobeat, his music blends soulful melodies with deeply crafted lyrics that speak straight from within.',
  'Music & Creative Direction',
  'Known for expressing pain, love, and pure vibes in their rawest forms, Singsqurade transforms personal experiences into relatable anthems. His sound carries emotion and authenticity, creating a powerful connection with listeners who find pieces of their own stories in his songs.',
  '["Flagship Artiste at Oddghetto", "Singles: Odd, Deliver Me, Fever", "Lagos Street-to-Studio Storytelling"]'::jsonb,
  '{"x":"https://x.com/singsqurade?s=11","facebook":"https://www.facebook.com/profile.php?id=100091946546755&mibextid=wwXIfr&mibextid=wwXIfr","youtube":"https://youtube.com/@singsqurade?si=4CeqXrqbSAC5xgBM","tiktok":"https://www.tiktok.com/@singsqurade?_r=1&_t=ZS-9BpaKxxciPe","instagram":"https://www.instagram.com/singsqurade?cnvx=MWgxbjVjeHZmZmdwOA=="}'::jsonb,
  'Flagship Artiste',
  1
),
(
  'oddghetto-sonic-lab',
  'oddghetto-sonic-lab',
  'Oddghetto Sonic Lab',
  'In-House Production & Songwriting',
  'Lagos, Nigeria',
  'Afrobeats • Afro-Soul • Percussion',
  FALSE,
  '/images/release-odd.jpeg',
  '/images/og-logo.jpeg',
  'The beatmakers, vocal arrangers, and live session instrumentalists shaping Oddghetto''s signature drum pockets, warm guitar textures, and late-night Lagos studio energy.',
  'Sonic Identity',
  'Every Oddghetto record starts with truth—live percussion layered against minimal sub-bass and unfiltered vocal takes crafted for global stages.',
  '["Executive Sound Architecture", "Mixing, Mastering & Vocal Direction", "Database Slot Ready for Producer Profiles"]'::jsonb,
  '{}'::jsonb,
  'Producer',
  2
),
(
  'oddghetto-visual-unit',
  'oddghetto-visual-unit',
  'OG Visual Collective',
  'Creative Direction & Art',
  'Lagos • London',
  'Cover Art • Film • Stage Design',
  FALSE,
  '/images/release-fever.jpeg',
  '/images/release-deliver-me.jpeg',
  'The directors, stylists, and photographers translating Oddghetto''s Black, Red, and White visual language into iconic artwork, motion visuals, and editorial campaigns.',
  'Visual Direction',
  'Bridging raw Lagos street realism with high-contrast monochrome and crimson studio portraiture.',
  '["Album & Single Art Direction", "Music Video Production", "Database Slot Ready for Creative Directors"]'::jsonb,
  '{}'::jsonb,
  'Visual Director',
  3
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.media_releases (
  id, title, artist, artist_slug, type, year, duration,
  cover_image, description, credits, featured_track, accent_tag, streaming_url, sort_order
) VALUES
(
  'odd', 'Odd', 'Singsqurade', 'singsqurade', 'Audio', '2025', '02:58',
  '/images/release-odd.jpeg',
  'An unfiltered monochrome confession rooted in Lagos grit and soulful cadence. Singsqurade strips away the noise to deliver pure emotion over hypnotic Afrobeat percussion.',
  'Performed by Singsqurade • Released via Oddghetto',
  'Odd (Main Mix)', 'Lead Release', 'https://ffm.to/odd-1mli', 1
),
(
  'deliver-me', 'Deliver Me', 'Singsqurade', 'singsqurade', 'Audio', '2025', '03:14',
  '/images/release-deliver-me.jpeg',
  'A melodic prayer and late-evening anthem balancing vulnerability, hope, and infectious Afrobeat groove that resonates across borders.',
  'Performed by Singsqurade • Music & Creative Direction by Oddghetto',
  'Deliver Me', 'Fan Favorite', 'https://ffm.to/odd-1mli', 2
),
(
  'fever', 'Fever', 'Singsqurade', 'singsqurade', 'Audio', '2025', '03:06',
  '/images/release-fever.jpeg',
  'Captured on the warm streets of Lagos, Fever channels raw romantic tension and unmistakable rhythm—where street realism meets soulful Afrobeat warmth.',
  'Performed by Singsqurade • Visual Direction by Oddghetto',
  'Fever (Lagos Session)', 'Music & Visual', 'https://ffm.to/odd-1mli', 3
),
(
  'yt-visual-1', 'Deliver me (visualizer)', 'Singsqurade', 'singsqurade', 'Visual', '2025', 'YouTube',
  'https://img.youtube.com/vi/7tMaoqVNVPs/hqdefault.jpg',
  'Official Singsqurade visual release on YouTube.',
  'Performed by Singsqurade • Oddghetto',
  'Deliver me (visualizer)', 'YouTube', 'https://youtu.be/7tMaoqVNVPs?si=wJB6Wpw316VohiFt', 4
),
(
  'yt-visual-2', 'Fever (visualizer)', 'Singsqurade', 'singsqurade', 'Visual', '2025', 'YouTube',
  'https://img.youtube.com/vi/L445treqpLE/hqdefault.jpg',
  'Official Singsqurade visual release on YouTube.',
  'Performed by Singsqurade • Oddghetto',
  'Fever (visualizer)', 'YouTube', 'https://youtu.be/L445treqpLE?si=so6_tiRXSCAaaRTq', 5
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.executives (
  id, name, title, department, location, bio, focus_areas, initials, image, secondary_image, sort_order
) VALUES
(
  'sara-gonzalez', 'Sara Ayala Gonzalez', 'International Business Development & Creative Management',
  'Partner & Management', 'Belgium • Global',
  E'A Colombian-born creative entrepreneur based in Belgium, Sara is driven by passion, purpose and the power of human connection.\n\nWith experience in event management, communications, artist development and community building, she is dedicated to breaking cultural barriers and creating meaningful opportunities for creatives across the globe.\n\nThrough Odd Ghetto, she aims to build bridges between Africa, Europe and beyond, giving emerging talents a voice while celebrating established creatives across all forms of art.\n\nShe believes that talent has no borders, creativity has no limits, and opportunities should never be defined by someone''s background.\n\nFor Sara, it is more than business, it is about purpose, empowerment, authenticity and creating a lasting impact.',
  '["Event Management", "Artist Development", "Community Building"]'::jsonb,
  'SG', '/images/sara-gonzalez-1.jpg', '/images/sara-gonzalez-2.jpg', 1
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.updates (
  id, slug, category, date, title, excerpt, body, image, read_time, sort_order
) VALUES
(
  'update-1', 'singsqurade-oddghetto-new-era', 'Announcement', '2026',
  'Oddghetto Unveils Flagship Visual Era With Singsqurade',
  'Carving a distinct Afrobeat sound from the vibrant heart of Lagos, Singsqurade steps into a bold new chapter of raw storytelling and global releases.',
  'Rooted in the rich rhythms of Afrobeat, Singsqurade continues to bridge soulful melodies with deeply crafted lyrics that speak straight from within. Under Oddghetto''s creative direction, the upcoming slate pairs monochrome minimalism with high-voltage crimson studio aesthetics.',
  '/images/singsqurade-portrait-side.jpeg', '3 min read', 1
),
(
  'update-2', 'deliver-me-resonates-across-lagos', 'Release', '2025',
  'Deliver Me & Fever Continue Connecting Listeners Across Stories',
  'From intimate late-night headphones to Lagos street playlists, Singsqurade''s double catalog highlights continue drawing organic listener loyalty.',
  'Known for expressing pain, love, and pure vibes in their rawest forms, Singsqurade transforms personal experiences into relatable anthems. Both ''Deliver Me'' and ''Fever'' showcase different sides of his emotional range.',
  '/images/release-deliver-me.jpeg', '2 min read', 2
),
(
  'update-3', 'oddghetto-opens-creative-collaborations', 'Culture', '2026',
  'Oddghetto Opens Submissions for Producers, Visual Directors & Talent',
  'Through Join Oddghetto, we are expanding our Lagos creative collective across sound design, visual direction, and music business leadership.',
  'Inspired by Africa''s leading entertainment powerhouses, Oddghetto is building an agile home for fearless creatives who want to shape the next wave of Afrobeat culture.',
  '/images/release-odd.jpeg', '2 min read', 3
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.services (
  id, number, title, tagline, description, deliverables, sort_order
) VALUES
(
  'music-creative-direction', '01', 'Music & Creative Direction',
  'Sonic architecture, visual identity & authentic storytelling',
  'End-to-end artistic positioning from studio recording and A&R curation to photography, single artwork, and cohesive rollout narratives.',
  '["A&R & Executive Production", "Visual & Editorial Art Direction", "Campaign Storytelling"]'::jsonb, 1
),
(
  'brand-partnerships', '02', 'Brand Partnerships & Activations',
  'Culture-first collaborations that move audiences',
  'We connect forward-thinking global and African brands with Oddghetto talent for custom campaigns, capsules, and experiential culture activations.',
  '["Talent Endorsements", "Experiential Pop-Ups", "Bespoke Brand Soundtracks"]'::jsonb, 2
),
(
  'sync-licensing', '03', 'Music Sync & Licensing',
  'Clear, curated Afrobeat catalog for screen & sport',
  'Fast-track master and publishing clearances for film, television, streaming originals, commercials, and video games.',
  '["Film & Series Placements", "Commercial Ad Licensing", "Custom Score & Composition"]'::jsonb, 3
),
(
  'live-appearances', '04', 'Performances & Live Curation',
  'High-emotion live experiences from Lagos to global stages',
  'Booking management, festival curation, intimate listening sessions, and bespoke live band arrangements.',
  '["Festival & Concert Bookings", "Private Listening Showcases", "Tour & Stage Direction"]'::jsonb, 4
)
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- 9. BLOG POSTS & MEDIA STORAGE BUCKET
-- ============================================================
CREATE TABLE IF NOT EXISTS public.blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Music',
  author TEXT NOT NULL DEFAULT 'Oddghetto Editorial',
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  featured_image TEXT NOT NULL DEFAULT '/images/singsqurade-portrait-side.jpeg',
  gallery_images JSONB NOT NULL DEFAULT '[]'::jsonb,
  youtube_url TEXT DEFAULT '',
  published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read published blog_posts" ON public.blog_posts;
CREATE POLICY "Public read published blog_posts"
  ON public.blog_posts
  FOR SELECT
  USING (published = true);

-- Create public storage bucket for blog featured & gallery images
INSERT INTO storage.buckets (id, name, public)
VALUES ('blog-media', 'blog-media', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read blog-media" ON storage.objects;
CREATE POLICY "Public read blog-media"
  ON storage.objects
  FOR SELECT
  USING (bucket_id = 'blog-media');

-- Seed initial Oddghetto blog posts
INSERT INTO public.blog_posts (
  slug, title, category, author, excerpt, content,
  featured_image, gallery_images, youtube_url, published
) VALUES
(
  'inside-singsqurade-lagos-afrobeat-sound',
  'Inside Singsqurade''s Lagos Sound: Pain, Love & Pure Vibes',
  'Music',
  'Oddghetto Editorial',
  'Singsqurade is a Lagos-based Afrobeat working artiste carving a distinct sound from the vibrant heart of Lagos, Nigeria.',
  E'Singsqurade is a Lagos-based Afrobeat working artiste carving a distinct sound from the vibrant heart of Lagos, Nigeria. Rooted in the rich rhythms of Afrobeat, his music blends soulful melodies with deeply crafted lyrics that speak straight from within.\n\nKnown for expressing pain, love, and pure vibes in their rawest forms, Singsqurade transforms personal experiences into relatable anthems. His sound carries emotion and authenticity, creating a powerful connection with listeners who find pieces of their own stories in his songs.\n\nFrom late-night vocal sessions to visual storytelling across Lagos streets and crimson studio frames, Oddghetto''s creative direction frames every release—including Odd, Deliver Me, and Fever—with unmistakable honesty.',
  '/images/singsqurade-portrait-side.jpeg',
  '["/images/singsqurade-portrait-front.jpeg", "/images/release-odd.jpeg", "/images/release-deliver-me.jpeg", "/images/release-fever.jpeg"]'::jsonb,
  '',
  TRUE
),
(
  'deliver-me-and-fever-visual-breakdown',
  'Behind The Artwork: Odd, Deliver Me & Fever',
  'Creative Direction',
  'OG Visual Collective',
  'A closer look at the visual contrast—from monochrome minimalism on Odd to Lagos street realism on Fever.',
  E'Every single artwork at Oddghetto tells a distinct chapter of Singsqurade''s journey.\n\nOn Odd, high-contrast monochrome silhouette framing removes every distraction so the listener focuses on raw introspection. Deliver Me introduces surreal sunset hues and golden warmth, while Fever brings Singsqurade straight back to the concrete textures and architecture of Lagos.\n\nExplore the full release links on our Media hub or stream directly through our official smart link.',
  '/images/release-fever.jpeg',
  '["/images/release-odd.jpeg", "/images/release-deliver-me.jpeg", "/images/og-logo.jpeg"]'::jsonb,
  '',
  TRUE
)
ON CONFLICT (slug) DO NOTHING;
