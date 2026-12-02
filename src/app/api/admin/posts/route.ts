import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { createAdminClient } from "@/utils/supabase/server";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createAdminClient();

  const [postsRes, contactsRes, joinsRes] = await Promise.all([
    supabase
      .from("blog_posts")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase
      .from("contact_inquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(25),
    supabase
      .from("join_submissions")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(25),
  ]);

  if (postsRes.error) {
    return NextResponse.json(
      {
        error:
          postsRes.error.code === "PGRST205" || postsRes.error.code === "42P01"
            ? "Table 'blog_posts' does not exist yet. Run supabase/schema.sql in Supabase SQL Editor."
            : postsRes.error.message,
        posts: [],
        contacts: [],
        joins: [],
      },
      { status: 503 }
    );
  }

  return NextResponse.json({
    posts: postsRes.data ?? [],
    contacts: contactsRes.data ?? [],
    joins: joinsRes.data ?? [],
  });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      title?: string;
      slug?: string;
      category?: string;
      author?: string;
      excerpt?: string;
      content?: string;
      featuredImage?: string;
      galleryImages?: string[];
      youtubeUrl?: string;
      published?: boolean;
    };

    const title = body.title?.trim();
    const content = body.content?.trim();

    if (!title || !content) {
      return NextResponse.json(
        { error: "Title and post content are required." },
        { status: 400 }
      );
    }

    const baseSlug = slugify(body.slug?.trim() || title) || `post-${Date.now()}`;
    const excerpt =
      body.excerpt?.trim() ||
      content.replace(/\s+/g, " ").slice(0, 175).trim() +
        (content.length > 175 ? "..." : "");

    const supabase = createAdminClient();
    const insertPayload = {
      slug: baseSlug,
      title,
      category: body.category?.trim() || "Music",
      author: body.author?.trim() || "Oddghetto Editorial",
      excerpt,
      content,
      featured_image:
        body.featuredImage?.trim() || "/images/singsqurade-portrait-side.jpeg",
      gallery_images: Array.isArray(body.galleryImages)
        ? body.galleryImages.map((u) => u.trim()).filter(Boolean)
        : [],
      youtube_url: body.youtubeUrl?.trim() || "",
      published: body.published ?? true,
    };

    let { data, error } = await supabase
      .from("blog_posts")
      .insert(insertPayload)
      .select()
      .single();

    // Retry once with unique suffix if slug already exists
    if (error?.code === "23505") {
      const retry = await supabase
        .from("blog_posts")
        .insert({
          ...insertPayload,
          slug: `${baseSlug}-${Date.now().toString().slice(-4)}`,
        })
        .select()
        .single();
      data = retry.data;
      error = retry.error;
    }

    if (error) {
      return NextResponse.json(
        {
          error:
            error.code === "PGRST205" || error.code === "42P01"
              ? "Table 'blog_posts' does not exist yet. Run supabase/schema.sql in Supabase SQL Editor."
              : error.message,
        },
        { status: 500 }
      );
    }

    revalidateTag("blog-posts", { expire: 0 });
    revalidatePath("/blog");

    return NextResponse.json({ success: true, post: data }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
