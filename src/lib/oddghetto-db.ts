import { cacheLife, cacheTag } from "next/cache";
import { createAdminClient } from "@/utils/supabase/server";
import {
  BLOG_POSTS,
  CREATIVES,
  EXECUTIVES,
  MEDIA_RELEASES,
  SERVICES,
  UPDATES,
  type BlogPost,
  type Creative,
  type Executive,
  type MediaRelease,
  type ServiceItem,
  type UpdatePost,
} from "@/data/oddghetto";

export async function getCreatives(): Promise<Creative[]> {
  "use cache";
  cacheLife("minutes");

  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("creatives")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return CREATIVES;
    }

    return data.map((row) => ({
      id: row.id as string,
      slug: row.slug as string,
      name: row.name as string,
      role: row.role as string,
      location: row.location as string,
      genre: row.genre as string,
      featured: Boolean(row.featured),
      primaryImage: row.primary_image as string,
      secondaryImage: row.secondary_image as string,
      bio: row.bio as string,
      creativeDirectionTitle: row.creative_direction_title as string,
      creativeDirection: row.creative_direction as string,
      highlights: Array.isArray(row.highlights)
        ? (row.highlights as string[])
        : [],
      socials:
        row.socials && typeof row.socials === "object"
          ? (row.socials as Creative["socials"])
          : {},
      status: row.status as Creative["status"],
    }));
  } catch {
    return CREATIVES;
  }
}

export async function getCreativeBySlug(
  slug: string
): Promise<Creative | undefined> {
  const list = await getCreatives();
  return list.find((c) => c.slug === slug);
}

export async function getMediaReleases(): Promise<MediaRelease[]> {
  "use cache";
  cacheLife("minutes");

  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("media_releases")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return MEDIA_RELEASES;
    }

    const filteredRows = data.filter(
      (row) => String(row.id) !== "studio-portraits"
    );
    if (filteredRows.length === 0) {
      return MEDIA_RELEASES;
    }

    return filteredRows.map((row) => ({
      id: row.id as string,
      title: row.title as string,
      artist: row.artist as string,
      artistSlug: row.artist_slug as string,
      type: row.type as MediaRelease["type"],
      year: row.year as string,
      duration: row.duration as string,
      coverImage: row.cover_image as string,
      description: row.description as string,
      credits: row.credits as string,
      featuredTrack: row.featured_track as string,
      accentTag: row.accent_tag as string,
      streamingUrl: row.streaming_url as string,
    }));
  } catch {
    return MEDIA_RELEASES;
  }
}

export async function getExecutives(): Promise<Executive[]> {
  "use cache";
  cacheLife("minutes");

  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("executives")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return EXECUTIVES;
    }

    const legacyDummyIds = new Set([
      "exec-founder",
      "exec-creative",
      "exec-ops",
      "exec-media",
    ]);
    const nonDummy = data.filter((row) => !legacyDummyIds.has(String(row.id)));
    if (nonDummy.length === 0) {
      return EXECUTIVES;
    }

    return nonDummy.map((row) => ({
      id: row.id as string,
      name: row.name as string,
      title: row.title as string,
      department: row.department as string,
      location: row.location as string,
      bio: row.bio as string,
      focusAreas: Array.isArray(row.focus_areas)
        ? (row.focus_areas as string[])
        : [],
      initials: row.initials as string,
      image: (row.image as string | null) ?? undefined,
      secondaryImage: (row.secondary_image as string | null) ?? undefined,
    }));
  } catch {
    return EXECUTIVES;
  }
}

export async function getUpdates(): Promise<UpdatePost[]> {
  "use cache";
  cacheLife("minutes");

  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("updates")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return UPDATES;
    }

    return data.map((row) => ({
      id: row.id as string,
      slug: row.slug as string,
      category: row.category as UpdatePost["category"],
      date: row.date as string,
      title: row.title as string,
      excerpt: row.excerpt as string,
      body: row.body as string,
      image: row.image as string,
      readTime: row.read_time as string,
    }));
  } catch {
    return UPDATES;
  }
}

export async function getServices(): Promise<ServiceItem[]> {
  "use cache";
  cacheLife("minutes");

  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return SERVICES;
    }

    return data.map((row) => ({
      id: row.id as string,
      number: row.number as string,
      title: row.title as string,
      tagline: row.tagline as string,
      description: row.description as string,
      deliverables: Array.isArray(row.deliverables)
        ? (row.deliverables as string[])
        : [],
    }));
  } catch {
    return SERVICES;
  }
}

function mapBlogRow(row: Record<string, unknown>): BlogPost {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    category: String(row.category ?? "Music"),
    author: String(row.author ?? "Oddghetto Editorial"),
    excerpt: String(row.excerpt ?? ""),
    content: String(row.content ?? ""),
    featuredImage: String(
      row.featured_image || "/images/singsqurade-portrait-side.jpeg"
    ),
    galleryImages: Array.isArray(row.gallery_images)
      ? (row.gallery_images as string[])
      : [],
    youtubeUrl: String(row.youtube_url ?? ""),
    published: Boolean(row.published ?? true),
    createdAt: String(row.created_at ?? new Date().toISOString()),
    updatedAt: String(row.updated_at ?? new Date().toISOString()),
  };
}

export async function getBlogPosts(options?: {
  includeDrafts?: boolean;
}): Promise<BlogPost[]> {
  "use cache";
  cacheTag("blog-posts");
  cacheLife("minutes");

  const includeDrafts = options?.includeDrafts ?? false;

  try {
    const supabase = createAdminClient();
    let query = supabase
      .from("blog_posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (!includeDrafts) {
      query = query.eq("published", true);
    }

    const { data, error } = await query;

    if (error || !data || data.length === 0) {
      return includeDrafts
        ? BLOG_POSTS
        : BLOG_POSTS.filter((post) => post.published);
    }

    return data.map((row) => mapBlogRow(row as Record<string, unknown>));
  } catch {
    return includeDrafts
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.published);
  }
}

export async function getBlogPostBySlug(
  slug: string
): Promise<BlogPost | undefined> {
  "use cache";
  cacheTag("blog-posts");
  cacheLife("minutes");

  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle();

    if (!error && data) {
      return mapBlogRow(data as Record<string, unknown>);
    }
  } catch {
    // Fallback below
  }

  return BLOG_POSTS.find((p) => p.slug === slug && p.published);
}
