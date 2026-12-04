import * as kv from "./kv_store.tsx";
import { adminClient } from "./cms_auth.ts";
import type { BlogPost, MediaItem } from "./cms_types.ts";

const BUCKET = "blog-media";
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const MAX_SIZE = 8 * 1024 * 1024;

async function ensureBucket() {
  const client = adminClient();
  const { data } = await client.storage.getBucket(BUCKET);
  if (!data) {
    const { error } = await client.storage.createBucket(BUCKET, {
      public: true,
      fileSizeLimit: MAX_SIZE,
      allowedMimeTypes: [...ALLOWED_TYPES],
    });
    if (error && !error.message.toLowerCase().includes("already")) throw error;
  }
}

function safeFileName(value: string) {
  const extension = value.includes(".") ? `.${value.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "")}` : "";
  return `${crypto.randomUUID()}${extension}`;
}

export async function uploadMedia(file: File, alt: string, userId: string) {
  if (!ALLOWED_TYPES.has(file.type)) {
    throw Object.assign(new Error("فرمت تصویر پشتیبانی نمی‌شود."), { code: "INVALID_MEDIA_TYPE", status: 415 });
  }
  if (file.size > MAX_SIZE) {
    throw Object.assign(new Error("حجم تصویر باید کمتر از ۸ مگابایت باشد."), { code: "MEDIA_TOO_LARGE", status: 413 });
  }

  await ensureBucket();
  const now = new Date();
  const path = `blog/${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}/${safeFileName(file.name)}`;
  const client = adminClient();
  const { error } = await client.storage.from(BUCKET).upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw error;
  const publicUrl = client.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
  const item: MediaItem = {
    id: crypto.randomUUID(),
    path,
    publicUrl,
    fileName: file.name,
    mimeType: file.type,
    size: file.size,
    alt: alt.trim(),
    createdAt: now.toISOString(),
    createdBy: userId,
    deletedAt: null,
  };
  await kv.set(`cms:media:${item.id}`, item);
  return item;
}

export async function listMedia() {
  return ((await kv.getByPrefix("cms:media:")) as MediaItem[])
    .filter((item) => !item.deletedAt)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function updateMedia(id: string, input: Partial<MediaItem>) {
  const item = (await kv.get(`cms:media:${id}`)) as MediaItem | undefined;
  if (!item) throw Object.assign(new Error("تصویر پیدا نشد."), { code: "NOT_FOUND", status: 404 });
  const next = { ...item, alt: input.alt === undefined ? item.alt : String(input.alt).trim() };
  await kv.set(`cms:media:${id}`, next);
  return next;
}

export async function deleteMedia(id: string) {
  const item = (await kv.get(`cms:media:${id}`)) as MediaItem | undefined;
  if (!item) return;
  const posts = (await kv.getByPrefix("cms:post:")) as BlogPost[];
  const referenced = posts.some((post) => JSON.stringify(post).includes(id) || JSON.stringify(post).includes(item.path));
  if (referenced) {
    throw Object.assign(new Error("این تصویر در یک مقاله استفاده شده و قابل حذف نیست."), { code: "MEDIA_IN_USE", status: 409 });
  }
  await kv.set(`cms:media:${id}`, { ...item, deletedAt: new Date().toISOString() });
}
