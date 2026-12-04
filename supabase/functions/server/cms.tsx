import { createClient } from "jsr:@supabase/supabase-js@2.49.8";
import * as kv from "./kv_store.tsx";

export type PostStatus = "draft" | "scheduled" | "published" | "archived" | "trashed";

export type BlogPost = {
  id: string;
  version: number;
  locale: "fa";
  translationGroupId: string | null;
  title: string;
  slug: string;
  excerpt: string;
  content: Record<string, unknown>;
  cover: {
    mediaId: string;
    url: string;
    path: string;
    alt: string;
    width?: number;
    height?: number;
  } | null;
  category: string;
  tags: string[];
  featured: boolean;
  status: PostStatus;
  publishedAt: string | null;
  scheduledAt: string | null;
  trashedAt: string | null;
  author: { name: string; title: string };
  seo: {
    title: string;
    description: string;
    canonicalUrl: string | null;
    noIndex: boolean;
  };
  aiMetadata: {
    summary: string;
    keyTakeaways: string[];
    faq: Array<{ question: string; answer: string }>;
    sources: Array<{ title: string; url: string }>;
  };
  readingMinutes: number;
  wordCount: number;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
};

export type MediaItem = {
  id: string;
  path: string;
  publicUrl: string;
  fileName: string;
  mimeType: string;
  size: number;
  width?: number;
  height?: number;
  alt: string;
  createdAt: string;
  createdBy: string;
  deletedAt: string | null;
};

export const POSTS_PREFIX = "cms:post:";
export const MEDIA_PREFIX = "cms:media:";
export const SETTINGS_KEY = "cms:settings";
export const BUCKET = "blog-media";

export const supabaseAdmin = () =>
  createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
  );

export function normalizeSlug(input: string) {
  return input
    .normalize("NFC")
    .trim()
    .toLocaleLowerCase("fa")
    .replace(/[/?#%\\\u0000-\u001F\u007F]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export const slugKey = (slug: string) =>
  `cms:slug:fa:${encodeURIComponent(normalizeSlug(slug))}`;

export function extractText(node: unknown): string {
  if (!node || typeof node !== "object") return "";
  const value = node as { text?: unknown; content?: unknown };
  const own = typeof value.text === "string" ? value.text : "";
  const children = Array.isArray(value.content)
    ? value.content.map(extractText).join(" ")
    : "";
  return `${own} ${children}`.trim();
}

export function calculateReading(content: unknown) {
  const text = extractText(content);
  const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
  return {
    wordCount: words,
    readingMinutes: Math.max(1, Math.ceil(words / 180)),
  };
}

export async function listPosts(): Promise<BlogPost[]> {
  const posts = (await kv.getByPrefix(POSTS_PREFIX)) as BlogPost[];
  return posts.sort(
    (a, b) =>
      new Date(b.updatedAt ?? b.createdAt).getTime() -
      new Date(a.updatedAt ?? a.createdAt).getTime(),
  );
}

export async function getPost(id: string): Promise<BlogPost | null> {
  return (await kv.get(`${POSTS_PREFIX}${id}`)) ?? null;
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const id = await kv.get(slugKey(slug));
  return typeof id === "string" ? getPost(id) : null;
}

export function isPublicPost(post: BlogPost, now = new Date()) {
  if (post.status === "published" && post.publishedAt) {
    return new Date(post.publishedAt) <= now;
  }
  if (post.status === "scheduled" && post.scheduledAt) {
    return new Date(post.scheduledAt) <= now;
  }
  return false;
}

export function publicSummary(post: BlogPost) {
  return {
    id: post.id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    cover: post.cover,
    category: post.category,
    tags: post.tags,
    featured: post.featured,
    publishedAt: post.publishedAt ?? post.scheduledAt,
    updatedAt: post.updatedAt,
    readingMinutes: post.readingMinutes,
    author: post.author,
    aiSummary: post.aiMetadata.summary,
  };
}

export async function ensureSlugAvailable(slug: string, currentId?: string) {
  const normalized = normalizeSlug(slug);
  if (!normalized) throw new Error("INVALID_SLUG");
  const existing = await kv.get(slugKey(normalized));
  if (existing && existing !== currentId) throw new Error("SLUG_EXISTS");
  return normalized;
}

export async function savePost(post: BlogPost, previousSlug?: string) {
  if (previousSlug && normalizeSlug(previousSlug) !== post.slug) {
    await kv.del(slugKey(previousSlug));
  }
  await kv.mset(
    [`${POSTS_PREFIX}${post.id}`, slugKey(post.slug)],
    [post, post.id],
  );
}

export async function createRevision(post: BlogPost) {
  const key = `cms:revision:${post.id}:${Date.now()}`;
  await kv.set(key, { ...post, revisionId: key.split(":").pop() });
  const revisions = await kv.getByPrefix(`cms:revision:${post.id}:`);
  if (revisions.length > 20) {
    const sorted = revisions.sort(
      (a, b) =>
        new Date(a.updatedAt ?? a.createdAt).getTime() -
        new Date(b.updatedAt ?? b.createdAt).getTime(),
    );
    const excess = sorted.slice(0, revisions.length - 20);
    await Promise.all(
      excess.map((revision) =>
        kv.del(`cms:revision:${post.id}:${revision.revisionId}`),
      ),
    );
  }
}

export async function listMedia(): Promise<MediaItem[]> {
  const items = (await kv.getByPrefix(MEDIA_PREFIX)) as MediaItem[];
  return items
    .filter((item) => !item.deletedAt)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
}

export async function ensureMediaBucket() {
  const client = supabaseAdmin();
  const { data } = await client.storage.getBucket(BUCKET);
  if (!data) {
    const { error } = await client.storage.createBucket(BUCKET, {
      public: true,
      fileSizeLimit: 8 * 1024 * 1024,
      allowedMimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif"],
    });
    if (error && !error.message.toLowerCase().includes("already exists")) {
      throw error;
    }
  }
}

export function safeFileName(name: string) {
  const extension = name.split(".").pop()?.toLowerCase() ?? "bin";
  const stem =
    name
      .replace(/\.[^.]+$/, "")
      .normalize("NFKD")
      .replace(/[^\p{L}\p{N}-]+/gu, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 60) || "image";
  return `${stem}.${extension}`;
}

export function xmlEscape(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
