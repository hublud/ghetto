import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { createAdminClient } from "@/utils/supabase/server";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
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

    const updates: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    };

    if (body.title !== undefined) updates.title = body.title.trim();
    if (body.slug !== undefined) updates.slug = body.slug.trim();
    if (body.category !== undefined) updates.category = body.category.trim();
    if (body.author !== undefined) updates.author = body.author.trim();
    if (body.excerpt !== undefined) updates.excerpt = body.excerpt.trim();
    if (body.content !== undefined) updates.content = body.content.trim();
    if (body.featuredImage !== undefined) {
      updates.featured_image = body.featuredImage.trim();
    }
    if (body.galleryImages !== undefined) {
      updates.gallery_images = body.galleryImages
        .map((u) => u.trim())
        .filter(Boolean);
    }
    if (body.youtubeUrl !== undefined) {
      updates.youtube_url = body.youtubeUrl.trim();
    }
    if (body.published !== undefined) updates.published = body.published;

    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("blog_posts")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    revalidateTag("blog-posts", { expire: 0 });
    revalidatePath("/blog");
    if (data?.slug) {
      revalidatePath(`/blog/${data.slug}`);
    }

    return NextResponse.json({ success: true, post: data });
  } catch {
    return NextResponse.json(
      { error: "Invalid update payload." },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const supabase = createAdminClient();
  const { error } = await supabase.from("blog_posts").delete().eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  revalidateTag("blog-posts", { expire: 0 });
  revalidatePath("/blog");

  return NextResponse.json({ success: true });
}
