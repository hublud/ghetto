"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { getYouTubeEmbedUrl } from "@/lib/youtube";
import { ArrowUpRightIcon, CheckIcon, CloseIcon } from "./Icons";

interface AdminBlogPostRow {
  id: string;
  slug: string;
  title: string;
  category: string;
  author: string;
  excerpt: string;
  content: string;
  featured_image: string;
  gallery_images: string[];
  youtube_url: string;
  published: boolean;
  created_at: string;
  updated_at: string;
}

interface ContactInquiryRow {
  id: string;
  name: string;
  email: string;
  department: string;
  organization: string;
  message: string;
  created_at: string;
}

interface JoinSubmissionRow {
  id: string;
  full_name: string;
  email: string;
  track: string;
  portfolio_url: string;
  location: string;
  notes: string;
  created_at: string;
}

const BLOG_CATEGORIES = [
  "Music",
  "Creative Direction",
  "Culture",
  "Behind The Scenes",
  "Press",
  "Events",
];

const LOCAL_IMAGE_PRESETS = [
  { label: "Singsqurade Side", url: "/images/singsqurade-portrait-side.jpeg" },
  { label: "Singsqurade Front", url: "/images/singsqurade-portrait-front.jpeg" },
  { label: "Odd Cover", url: "/images/release-odd.jpeg" },
  { label: "Deliver Me Cover", url: "/images/release-deliver-me.jpeg" },
  { label: "Fever Cover", url: "/images/release-fever.jpeg" },
  { label: "OG. Logo", url: "/images/og-logo.jpeg" },
];

function toSlug(val: string) {
  return val
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function BlogAdminClient() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<"compose" | "posts" | "inbox">(
    "compose"
  );
  const [posts, setPosts] = useState<AdminBlogPostRow[]>([]);
  const [contacts, setContacts] = useState<ContactInquiryRow[]>([]);
  const [joins, setJoins] = useState<JoinSubmissionRow[]>([]);
  const [dbError, setDbError] = useState<string | null>(null);
  const [loadingData, setLoadingData] = useState(false);

  // Composer form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [category, setCategory] = useState(BLOG_CATEGORIES[0]);
  const [author, setAuthor] = useState("Oddghetto Editorial");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [featuredImage, setFeaturedImage] = useState(
    "/images/singsqurade-portrait-side.jpeg"
  );
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [galleryInput, setGalleryInput] = useState("");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [published, setPublished] = useState(true);

  const [uploadingFeatured, setUploadingFeatured] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [savingPost, setSavingPost] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const youtubeEmbed = useMemo(() => getYouTubeEmbedUrl(youtubeUrl), [youtubeUrl]);

  const loadAdminData = useCallback(async () => {
    setLoadingData(true);
    setDbError(null);
    try {
      const res = await fetch("/api/admin/posts");
      const data = (await res.json()) as {
        posts?: AdminBlogPostRow[];
        contacts?: ContactInquiryRow[];
        joins?: JoinSubmissionRow[];
        error?: string;
      };
      if (!res.ok) {
        setDbError(data.error || "Unable to fetch admin records.");
      }
      setPosts(data.posts ?? []);
      setContacts(data.contacts ?? []);
      setJoins(data.joins ?? []);
    } catch {
      setDbError("Network error loading Supabase data.");
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    fetch("/api/admin/auth")
      .then((r) => r.json())
      .then((d: { authenticated?: boolean }) => {
        const isAuthed = Boolean(d.authenticated);
        setAuthenticated(isAuthed);
        setAuthChecked(true);
        if (isAuthed) {
          void loadAdminData();
        }
      })
      .catch(() => setAuthChecked(true));
  }, [loadAdminData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setAuthError(data.error || "Incorrect passphrase.");
      } else {
        setAuthenticated(true);
        setPassword("");
        await loadAdminData();
      }
    } catch {
      setAuthError("Unable to reach authentication server.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setPosts([]);
  };

  const resetComposer = () => {
    setEditingId(null);
    setTitle("");
    setSlug("");
    setSlugTouched(false);
    setCategory(BLOG_CATEGORIES[0]);
    setAuthor("Oddghetto Editorial");
    setExcerpt("");
    setContent("");
    setFeaturedImage("/images/singsqurade-portrait-side.jpeg");
    setGalleryImages([]);
    setGalleryInput("");
    setYoutubeUrl("");
    setPublished(true);
  };

  const startEditPost = (post: AdminBlogPostRow) => {
    setEditingId(post.id);
    setTitle(post.title);
    setSlug(post.slug);
    setSlugTouched(true);
    setCategory(post.category);
    setAuthor(post.author);
    setExcerpt(post.excerpt);
    setContent(post.content);
    setFeaturedImage(post.featured_image);
    setGalleryImages(
      Array.isArray(post.gallery_images) ? post.gallery_images : []
    );
    setYoutubeUrl(post.youtube_url || "");
    setPublished(post.published);
    setFeedback(null);
    setActiveTab("compose");
  };

  const uploadSingleFile = async (file: File): Promise<string> => {
    const form = new FormData();
    form.append("file", file);
    const res = await fetch("/api/admin/upload", {
      method: "POST",
      body: form,
    });
    const data = (await res.json()) as { url?: string; error?: string };
    if (!res.ok || !data.url) {
      throw new Error(data.error || "Upload failed");
    }
    return data.url;
  };

  const handleFeaturedFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingFeatured(true);
    setFeedback(null);
    try {
      const url = await uploadSingleFile(file);
      setFeaturedImage(url);
      setFeedback({ type: "success", text: "Featured image uploaded." });
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Upload failed.",
      });
    } finally {
      setUploadingFeatured(false);
      e.target.value = "";
    }
  };

  const handleGalleryFilesChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setUploadingGallery(true);
    setFeedback(null);
    try {
      const uploadedUrls: string[] = [];
      for (const file of files) {
        const url = await uploadSingleFile(file);
        uploadedUrls.push(url);
      }
      setGalleryImages((prev) => [...prev, ...uploadedUrls]);
      setFeedback({
        type: "success",
        text: `Uploaded ${uploadedUrls.length} gallery image(s).`,
      });
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Gallery upload failed.",
      });
    } finally {
      setUploadingGallery(false);
      e.target.value = "";
    }
  };

  const addGalleryUrl = (urlToAdd?: string) => {
    const val = (urlToAdd ?? galleryInput).trim();
    if (!val) return;
    setGalleryImages((prev) => (prev.includes(val) ? prev : [...prev, val]));
    if (!urlToAdd) setGalleryInput("");
  };

  const moveGalleryItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= galleryImages.length) return;
    setGalleryImages((prev) => {
      const next = [...prev];
      const [item] = next.splice(index, 1);
      next.splice(target, 0, item);
      return next;
    });
  };

  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPost(true);
    setFeedback(null);

    const payload = {
      title,
      slug: slug || toSlug(title),
      category,
      author,
      excerpt,
      content,
      featuredImage,
      galleryImages,
      youtubeUrl,
      published,
    };

    try {
      const url = editingId
        ? `/api/admin/posts/${editingId}`
        : "/api/admin/posts";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        post?: AdminBlogPostRow;
        error?: string;
      };

      if (!res.ok) {
        setFeedback({
          type: "error",
          text: data.error || "Failed to save blog post.",
        });
      } else {
        setFeedback({
          type: "success",
          text: editingId
            ? "Post updated and published to /blog."
            : "New blog post published!",
        });
        resetComposer();
        await loadAdminData();
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Network error saving post.",
      });
    } finally {
      setSavingPost(false);
    }
  };

  const handleTogglePublished = async (post: AdminBlogPostRow) => {
    const res = await fetch(`/api/admin/posts/${post.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !post.published }),
    });
    if (res.ok) {
      await loadAdminData();
    }
  };

  const handleDeletePost = async (post: AdminBlogPostRow) => {
    const res = await fetch(`/api/admin/posts/${post.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      if (editingId === post.id) resetComposer();
      await loadAdminData();
    }
  };

  if (!authChecked) {
    return (
      <div className="mx-auto max-w-md py-24 text-center text-sm font-mono text-zinc-400">
        Checking Oddghetto Admin session...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-white/15 bg-zinc-950 p-8 sm:p-10 shadow-2xl">
        <span className="text-xs font-mono uppercase tracking-[0.22em] text-red-500">
          Restricted Editorial Desk
        </span>
        <h2 className="mt-2 text-3xl font-black uppercase tracking-tight text-white">
          Admin Sign In<span className="text-red-600">.</span>
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-zinc-400">
          Enter your Oddghetto Admin passphrase (configured in{" "}
          <code className="text-zinc-200">.env.local</code>) to publish blog
          stories, upload galleries, and embed YouTube sessions.
        </p>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
              Admin Passphrase
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter passphrase"
              className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-red-600 focus:outline-none"
            />
          </div>
          {authError && (
            <p className="rounded-xl border border-red-600/50 bg-red-600/15 px-4 py-3 text-xs text-red-300">
              {authError}
            </p>
          )}
          <button
            type="submit"
            disabled={authLoading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3.5 text-xs font-black uppercase tracking-[0.16em] text-white transition-all hover:bg-white hover:text-black disabled:opacity-60"
          >
            <span>{authLoading ? "Verifying..." : "Enter Admin Studio"}</span>
            <ArrowUpRightIcon className="w-4 h-4" />
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Top Admin Control Bar */}
      <div className="flex flex-col gap-4 rounded-3xl border border-white/15 bg-zinc-950 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("compose")}
            className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === "compose"
                ? "bg-red-600 text-white"
                : "border border-white/15 bg-black text-zinc-300 hover:border-white/40"
            }`}
          >
            {editingId ? "Editing Post" : "New Blog Post"}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("posts")}
            className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === "posts"
                ? "bg-red-600 text-white"
                : "border border-white/15 bg-black text-zinc-300 hover:border-white/40"
            }`}
          >
            All Posts ({posts.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("inbox")}
            className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === "inbox"
                ? "bg-red-600 text-white"
                : "border border-white/15 bg-black text-zinc-300 hover:border-white/40"
            }`}
          >
            Submissions ({contacts.length + joins.length})
          </button>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:border-red-600"
          >
            <span>View Live Blog</span>
            <ArrowUpRightIcon className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-full border border-white/15 bg-black px-4 py-2 text-xs font-mono text-zinc-400 hover:border-red-600 hover:text-white"
          >
            Sign Out
          </button>
        </div>
      </div>

      {dbError && (
        <div className="rounded-2xl border border-red-600/50 bg-red-600/10 p-4 text-xs text-red-200">
          {dbError}
        </div>
      )}

      {/* COMPOSE / EDIT TAB */}
      {activeTab === "compose" && (
        <form
          onSubmit={handleSavePost}
          className="grid gap-8 lg:grid-cols-12"
        >
          {/* Left Main Editor */}
          <div className="lg:col-span-7 space-y-5 rounded-3xl border border-white/15 bg-zinc-950 p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black uppercase tracking-tight">
                {editingId ? "Update Story" : "Compose Blog Story"}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={resetComposer}
                  className="text-xs font-mono text-red-400 hover:text-white"
                >
                  + Switch to New Post
                </button>
              )}
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                Post Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => {
                  const val = e.target.value;
                  setTitle(val);
                  if (!slugTouched) setSlug(toSlug(val));
                }}
                placeholder="e.g. Singsqurade Live Studio Session in Lagos"
                className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-red-600 focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="sm:col-span-1">
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black px-3 py-3 text-sm text-white focus:border-red-600 focus:outline-none"
                >
                  {BLOG_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-1">
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Author
                </label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black px-3 py-3 text-sm text-white focus:border-red-600 focus:outline-none"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  URL Slug
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(toSlug(e.target.value));
                  }}
                  placeholder="auto-generated"
                  className="w-full rounded-xl border border-white/15 bg-black px-3 py-3 text-sm font-mono text-zinc-300 focus:border-red-600 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                Short Excerpt
              </label>
              <textarea
                rows={2}
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Brief summary shown on the blog index cards (auto-generated if left blank)..."
                className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-red-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                Full Story Content *
              </label>
              <textarea
                rows={10}
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your full article here. Separate paragraphs with blank lines..."
                className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm leading-relaxed text-white placeholder-zinc-600 focus:border-red-600 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <label className="inline-flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={(e) => setPublished(e.target.checked)}
                  className="h-4 w-4 accent-red-600"
                />
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-200">
                  Publish immediately on /blog
                </span>
              </label>

              <button
                type="submit"
                disabled={savingPost}
                className="inline-flex items-center gap-2 rounded-full bg-red-600 px-8 py-3.5 text-xs font-black uppercase tracking-[0.16em] text-white transition-all hover:bg-white hover:text-black disabled:opacity-60"
              >
                <span>
                  {savingPost
                    ? "Saving..."
                    : editingId
                    ? "Save Changes"
                    : published
                    ? "Publish Post"
                    : "Save Draft"}
                </span>
                <ArrowUpRightIcon className="w-4 h-4" />
              </button>
            </div>

            {feedback && (
              <div
                className={`flex items-center gap-2 rounded-xl px-4 py-3 text-xs ${
                  feedback.type === "success"
                    ? "border border-white/20 bg-white/10 text-white"
                    : "border border-red-600/50 bg-red-600/15 text-red-200"
                }`}
              >
                {feedback.type === "success" && (
                  <CheckIcon className="w-4 h-4 text-red-500 shrink-0" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}
          </div>

          {/* Right Media Panel: Featured Image, Gallery, YouTube Embed */}
          <div className="lg:col-span-5 space-y-6">
            {/* Featured Image */}
            <div className="rounded-3xl border border-white/15 bg-zinc-950 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-red-500">
                  Featured Image
                </h3>
                <label className="cursor-pointer rounded-full bg-white px-3.5 py-1.5 text-[11px] font-black uppercase tracking-wider text-black hover:bg-red-600 hover:text-white transition-colors">
                  {uploadingFeatured ? "Uploading..." : "Upload File"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFeaturedFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              {featuredImage && (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-black">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={featuredImage}
                    alt="Featured preview"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <input
                type="text"
                value={featuredImage}
                onChange={(e) => setFeaturedImage(e.target.value)}
                placeholder="Paste image URL or /images/..."
                className="w-full rounded-xl border border-white/15 bg-black px-3 py-2.5 text-xs font-mono text-zinc-200 focus:border-red-600 focus:outline-none"
              />

              <div className="flex flex-wrap gap-1.5">
                {LOCAL_IMAGE_PRESETS.map((preset) => (
                  <button
                    key={preset.url}
                    type="button"
                    onClick={() => setFeaturedImage(preset.url)}
                    className="rounded-full border border-white/15 bg-black px-2.5 py-1 text-[10px] font-mono text-zinc-300 hover:border-red-600 hover:text-white"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Image Gallery */}
            <div className="rounded-3xl border border-white/15 bg-zinc-950 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-red-500">
                  Image Gallery ({galleryImages.length})
                </h3>
                <label className="cursor-pointer rounded-full bg-white px-3.5 py-1.5 text-[11px] font-black uppercase tracking-wider text-black hover:bg-red-600 hover:text-white transition-colors">
                  {uploadingGallery ? "Uploading..." : "+ Upload Photos"}
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleGalleryFilesChange}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={galleryInput}
                  onChange={(e) => setGalleryInput(e.target.value)}
                  placeholder="Paste gallery image URL..."
                  className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs font-mono text-white placeholder-zinc-600 focus:border-red-600 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => addGalleryUrl()}
                  className="shrink-0 rounded-xl bg-red-600 px-3.5 py-2 text-xs font-bold uppercase text-white hover:bg-white hover:text-black"
                >
                  Add
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {LOCAL_IMAGE_PRESETS.map((preset) => (
                  <button
                    key={`gal-${preset.url}`}
                    type="button"
                    onClick={() => addGalleryUrl(preset.url)}
                    className="rounded-full border border-white/15 bg-black px-2.5 py-1 text-[10px] font-mono text-zinc-400 hover:border-red-600 hover:text-white"
                  >
                    + {preset.label}
                  </button>
                ))}
              </div>

              {galleryImages.length > 0 && (
                <div className="grid grid-cols-3 gap-2.5 pt-1">
                  {galleryImages.map((imgUrl, idx) => (
                    <div
                      key={`${imgUrl}-${idx}`}
                      className="group relative aspect-square overflow-hidden rounded-xl border border-white/15 bg-black"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imgUrl}
                        alt={`Gallery item ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-x-1 bottom-1 flex items-center justify-between gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="flex gap-1">
                          <button
                            type="button"
                            onClick={() => moveGalleryItem(idx, -1)}
                            className="rounded bg-black/80 px-1.5 py-0.5 text-[10px] text-white"
                          >
                            ←
                          </button>
                          <button
                            type="button"
                            onClick={() => moveGalleryItem(idx, 1)}
                            className="rounded bg-black/80 px-1.5 py-0.5 text-[10px] text-white"
                          >
                            →
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setGalleryImages((prev) =>
                              prev.filter((_, i) => i !== idx)
                            )
                          }
                          aria-label="Remove gallery photo"
                          className="rounded bg-red-600 p-1 text-white"
                        >
                          <CloseIcon className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* YouTube Link Embed */}
            <div className="rounded-3xl border border-white/15 bg-zinc-950 p-6 space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-red-500">
                YouTube Embed Link
              </h3>
              <input
                type="url"
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
                placeholder="https://youtube.com/watch?v=... or https://youtu.be/..."
                className="w-full rounded-xl border border-white/15 bg-black px-3 py-2.5 text-xs font-mono text-white placeholder-zinc-600 focus:border-red-600 focus:outline-none"
              />
              {youtubeUrl && !youtubeEmbed && (
                <p className="text-[11px] text-red-400">
                  Enter a valid YouTube watch, youtu.be, or shorts URL to
                  preview.
                </p>
              )}
              {youtubeEmbed && (
                <div className="aspect-video w-full overflow-hidden rounded-2xl border border-white/15 bg-black">
                  <iframe
                    src={youtubeEmbed}
                    title="YouTube Preview"
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}
            </div>
          </div>
        </form>
      )}

      {/* ALL POSTS TAB */}
      {activeTab === "posts" && (
        <div className="space-y-4">
          {loadingData ? (
            <p className="py-12 text-center text-sm font-mono text-zinc-400">
              Loading posts from Supabase...
            </p>
          ) : posts.length === 0 ? (
            <div className="rounded-3xl border border-white/15 bg-zinc-950 p-10 text-center">
              <p className="text-sm text-zinc-400">
                No blog posts found in Supabase yet. Create one in the composer
                or run <code className="text-red-400">supabase/schema.sql</code>.
              </p>
            </div>
          ) : (
            posts.map((post) => (
              <div
                key={post.id}
                className="flex flex-col gap-4 rounded-3xl border border-white/15 bg-zinc-950 p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-black">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={post.featured_image}
                      alt={post.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase">
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-bold ${
                          post.published
                            ? "bg-red-600 text-white"
                            : "bg-zinc-800 text-zinc-400"
                        }`}
                      >
                        {post.published ? "Published" : "Draft"}
                      </span>
                      <span className="text-red-400">{post.category}</span>
                      {Array.isArray(post.gallery_images) &&
                        post.gallery_images.length > 0 && (
                          <span className="text-zinc-400">
                            • {post.gallery_images.length} Gallery Photos
                          </span>
                        )}
                      {post.youtube_url && (
                        <span className="text-zinc-400">• YouTube Video</span>
                      )}
                    </div>
                    <h3 className="mt-1 truncate text-base font-black text-white">
                      {post.title}
                    </h3>
                    <p className="truncate text-xs font-mono text-zinc-500">
                      /blog/{post.slug}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEditPost(post)}
                    className="rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:border-red-600"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTogglePublished(post)}
                    className="rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-zinc-300 hover:border-white"
                  >
                    {post.published ? "Unpublish" : "Publish"}
                  </button>
                  {post.published && (
                    <Link
                      href={`/blog/${post.slug}`}
                      className="rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-black hover:bg-red-600 hover:text-white"
                    >
                      Open
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDeletePost(post)}
                    className="rounded-full border border-red-600/40 px-4 py-2 text-xs font-bold uppercase tracking-wider text-red-400 hover:bg-red-600 hover:text-white"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* SUBMISSIONS INBOX TAB */}
      {activeTab === "inbox" && (
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/15 bg-zinc-950 p-6 space-y-4">
            <h3 className="text-sm font-mono uppercase tracking-[0.2em] text-red-500">
              Contact Inquiries ({contacts.length})
            </h3>
            {contacts.length === 0 ? (
              <p className="text-xs text-zinc-500">No contact inquiries yet.</p>
            ) : (
              <div className="space-y-3">
                {contacts.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-2xl border border-white/10 bg-black p-4 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-white">{c.name}</span>
                      <span className="text-[10px] font-mono text-red-400">
                        {c.department}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-zinc-400">{c.email}</p>
                    <p className="text-xs leading-relaxed text-zinc-300 pt-1">
                      {c.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-white/15 bg-zinc-950 p-6 space-y-4">
            <h3 className="text-sm font-mono uppercase tracking-[0.2em] text-red-500">
              Join Oddghetto Submissions ({joins.length})
            </h3>
            {joins.length === 0 ? (
              <p className="text-xs text-zinc-500">
                No talent or career submissions yet.
              </p>
            ) : (
              <div className="space-y-3">
                {joins.map((j) => (
                  <div
                    key={j.id}
                    className="rounded-2xl border border-white/10 bg-black p-4 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-white">
                        {j.full_name}
                      </span>
                      <span className="text-[10px] font-mono text-red-400">
                        {j.track}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-zinc-400">
                      {j.email} • {j.location}
                    </p>
                    {j.portfolio_url && (
                      <a
                        href={j.portfolio_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-xs text-red-400 underline"
                      >
                        {j.portfolio_url}
                      </a>
                    )}
                    {j.notes && (
                      <p className="text-xs leading-relaxed text-zinc-300 pt-1">
                        {j.notes}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
