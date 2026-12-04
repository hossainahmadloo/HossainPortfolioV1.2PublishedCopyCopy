import * as kv from "./kv_store.tsx";
import {
  DEFAULT_SETTINGS,
  type BlogPost,
  type CmsSettings,
  type PostStatus,
} from "./cms_types.ts";

const POST_PREFIX = "cms:post:";
const REVISION_PREFIX = "cms:revision:";
const SLUG_PREFIX = "cms:slug:fa:";

export function normalizeSlug(value: string) {
  return value
    .normalize("NFC")
    .trim()
    .replace(/[/?#%\\\u0000-\u001F\u007F]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function textFromNode(node: any): string {
  const own = typeof node?.text === "string" ? node.text : "";
  const children = Array.isArray(node?.content) ? node.content.map(textFromNode).join(" ") : "";
  return `${own} ${children}`.trim();
}

function stats(content: Record<string, unknown>) {
  const text = textFromNode(content);
  const words = text.split(/\s+/).filter(Boolean).length;
  return { wordCount: words, readingMinutes: Math.max(1, Math.ceil(words / 180)) };
}

function isPublic(post: BlogPost, now = Date.now()) {
  if (post.status === "published") {
    return !post.publishedAt || new Date(post.publishedAt).getTime() <= now;
  }
  return post.status === "scheduled" && !!post.scheduledAt && new Date(post.scheduledAt).getTime() <= now;
}

export async function allPosts() {
  return (await kv.getByPrefix(POST_PREFIX)) as BlogPost[];
}

export async function getPost(id: string) {
  return (await kv.get(`${POST_PREFIX}${id}`)) as BlogPost | undefined;
}

export async function getPostBySlug(slug: string) {
  const normalized = normalizeSlug(slug);
  const id = await kv.get(`${SLUG_PREFIX}${encodeURIComponent(normalized)}`);
  return id ? getPost(String(id)) : undefined;
}

async function ensureUniqueSlug(slug: string, currentId?: string) {
  const existing = await kv.get(`${SLUG_PREFIX}${encodeURIComponent(slug)}`);
  if (existing && existing !== currentId) {
    throw Object.assign(new Error("این آدرس قبلاً استفاده شده است."), { code: "SLUG_CONFLICT", status: 409 });
  }
}

function cleanStrings(values: unknown) {
  return Array.isArray(values)
    ? [...new Set(values.map((value) => String(value).trim()).filter(Boolean))].slice(0, 20)
    : [];
}

function postFromInput(input: any, userId: string, previous?: BlogPost): BlogPost {
  const now = new Date().toISOString();
  const slug = normalizeSlug(String(input.slug ?? previous?.slug ?? ""));
  if (!String(input.title ?? previous?.title ?? "").trim()) {
    throw Object.assign(new Error("عنوان مقاله الزامی است."), { code: "VALIDATION", status: 400, field: "title" });
  }
  if (!slug) {
    throw Object.assign(new Error("آدرس مقاله الزامی است."), { code: "VALIDATION", status: 400, field: "slug" });
  }

  const content = (input.content ?? previous?.content ?? { type: "doc", content: [] }) as Record<string, unknown>;
  const calculated = stats(content);
  const status = (input.status ?? previous?.status ?? "draft") as PostStatus;

  return {
    id: previous?.id ?? crypto.randomUUID(),
    version: (previous?.version ?? 0) + 1,
    locale: "fa",
    translationGroupId: input.translationGroupId ?? previous?.translationGroupId ?? null,
    title: String(input.title ?? previous?.title ?? "").trim(),
    slug,
    excerpt: String(input.excerpt ?? previous?.excerpt ?? "").trim(),
    content,
    cover: input.cover === undefined ? previous?.cover ?? null : input.cover,
    category: String(input.category ?? previous?.category ?? "").trim(),
    tags: cleanStrings(input.tags ?? previous?.tags),
    featured: Boolean(input.featured ?? previous?.featured ?? false),
    status,
    publishedAt: input.publishedAt === undefined ? previous?.publishedAt ?? null : input.publishedAt,
    scheduledAt: input.scheduledAt === undefined ? previous?.scheduledAt ?? null : input.scheduledAt,
    trashedAt: input.trashedAt === undefined ? previous?.trashedAt ?? null : input.trashedAt,
    author: {
      name: String(input.author?.name ?? previous?.author.name ?? "حسین احمدلو"),
      title: String(input.author?.title ?? previous?.author.title ?? "سنیور AI پروداکت دیزاینر"),
    },
    seo: {
      title: String(input.seo?.title ?? previous?.seo.title ?? "").trim(),
      description: String(input.seo?.description ?? previous?.seo.description ?? "").trim(),
      canonicalUrl: input.seo?.canonicalUrl ?? previous?.seo.canonicalUrl ?? null,
      noIndex: Boolean(input.seo?.noIndex ?? previous?.seo.noIndex ?? false),
    },
    aiMetadata: {
      summary: String(input.aiMetadata?.summary ?? previous?.aiMetadata.summary ?? "").trim(),
      keyTakeaways: cleanStrings(input.aiMetadata?.keyTakeaways ?? previous?.aiMetadata.keyTakeaways),
      faq: Array.isArray(input.aiMetadata?.faq)
        ? input.aiMetadata.faq
            .map((item: any) => ({ question: String(item.question ?? "").trim(), answer: String(item.answer ?? "").trim() }))
            .filter((item: any) => item.question && item.answer)
            .slice(0, 20)
        : previous?.aiMetadata.faq ?? [],
      sources: Array.isArray(input.aiMetadata?.sources)
        ? input.aiMetadata.sources
            .map((item: any) => ({ title: String(item.title ?? "").trim(), url: String(item.url ?? "").trim() }))
            .filter((item: any) => item.title && /^https?:\/\//.test(item.url))
            .slice(0, 30)
        : previous?.aiMetadata.sources ?? [],
    },
    ...calculated,
    createdAt: previous?.createdAt ?? now,
    updatedAt: now,
    createdBy: previous?.createdBy ?? userId,
    updatedBy: userId,
  };
}

async function saveRevision(post: BlogPost) {
  const revisionId = crypto.randomUUID();
  const key = `${REVISION_PREFIX}${post.id}:${revisionId}`;
  await kv.set(key, { ...post, revisionId });
  const revisions = await kv.getByPrefix(`${REVISION_PREFIX}${post.id}:`);
  if (revisions.length > 20) {
    const sorted = revisions.sort((a: BlogPost, b: BlogPost) => new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime());
    // Revision values do not expose keys, so retaining extra historical entries is safer than deleting the wrong record.
    console.log(`Revision limit exceeded for ${post.id}: ${sorted.length}`);
  }
}

export async function createPost(input: any, userId: string) {
  const post = postFromInput(input, userId);
  await ensureUniqueSlug(post.slug);
  await kv.mset(
    [`${POST_PREFIX}${post.id}`, `${SLUG_PREFIX}${encodeURIComponent(post.slug)}`],
    [post, post.id],
  );
  return post;
}

export async function updatePost(id: string, input: any, userId: string) {
  const previous = await getPost(id);
  if (!previous) throw Object.assign(new Error("مقاله پیدا نشد."), { code: "NOT_FOUND", status: 404 });
  if (input.version && Number(input.version) !== previous.version) {
    throw Object.assign(new Error("نسخه مقاله تغییر کرده است. صفحه را تازه‌سازی کنید."), { code: "VERSION_CONFLICT", status: 409 });
  }

  const next = postFromInput(input, userId, previous);
  await ensureUniqueSlug(next.slug, id);
  if (input.createRevision) await saveRevision(previous);
  if (previous.slug !== next.slug) await kv.del(`${SLUG_PREFIX}${encodeURIComponent(previous.slug)}`);
  await kv.mset(
    [`${POST_PREFIX}${id}`, `${SLUG_PREFIX}${encodeURIComponent(next.slug)}`],
    [next, id],
  );
  return next;
}

export async function changePostStatus(id: string, action: string, input: any, userId: string) {
  const previous = await getPost(id);
  if (!previous) throw Object.assign(new Error("مقاله پیدا نشد."), { code: "NOT_FOUND", status: 404 });
  await saveRevision(previous);
  const now = new Date().toISOString();
  const patch: any = { ...input, createRevision: false, version: previous.version };

  if (action === "publish") Object.assign(patch, { status: "published", publishedAt: now, scheduledAt: null, trashedAt: null });
  if (action === "schedule") {
    const scheduledAt = String(input.scheduledAt ?? "");
    if (!scheduledAt || new Date(scheduledAt).getTime() <= Date.now()) {
      throw Object.assign(new Error("زمان انتشار باید در آینده باشد."), { code: "VALIDATION", status: 400, field: "scheduledAt" });
    }
    Object.assign(patch, { status: "scheduled", scheduledAt, trashedAt: null });
  }
  if (action === "unpublish") Object.assign(patch, { status: "draft", publishedAt: null, scheduledAt: null });
  if (action === "archive") Object.assign(patch, { status: "archived", scheduledAt: null });
  if (action === "trash") Object.assign(patch, { status: "trashed", trashedAt: now, scheduledAt: null });
  if (action === "restore") Object.assign(patch, { status: "draft", trashedAt: null });

  return updatePost(id, patch, userId);
}

export async function duplicatePost(id: string, userId: string) {
  const previous = await getPost(id);
  if (!previous) throw Object.assign(new Error("مقاله پیدا نشد."), { code: "NOT_FOUND", status: 404 });
  let candidate = `${previous.slug}-کپی`;
  let index = 2;
  while (await kv.get(`${SLUG_PREFIX}${encodeURIComponent(candidate)}`)) candidate = `${previous.slug}-کپی-${index++}`;
  return createPost(
    {
      ...previous,
      id: undefined,
      title: `${previous.title} — کپی`,
      slug: candidate,
      status: "draft",
      publishedAt: null,
      scheduledAt: null,
      trashedAt: null,
      featured: false,
    },
    userId,
  );
}

export async function permanentDelete(id: string) {
  const post = await getPost(id);
  if (!post) return;
  await kv.mdel([`${POST_PREFIX}${id}`, `${SLUG_PREFIX}${encodeURIComponent(post.slug)}`]);
}

export async function listRevisions(id: string) {
  return ((await kv.getByPrefix(`${REVISION_PREFIX}${id}:`)) as Array<BlogPost & { revisionId?: string }>)
    .sort((a: BlogPost, b: BlogPost) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
}

export async function restoreRevision(id: string, revisionId: string, userId: string) {
  const current = await getPost(id);
  if (!current) {
    throw Object.assign(new Error("مقاله پیدا نشد."), { code: "NOT_FOUND", status: 404 });
  }

  const revisions = await listRevisions(id);
  const revision = revisions.find((item) => item.revisionId === revisionId);
  if (!revision) {
    throw Object.assign(new Error("نسخه موردنظر پیدا نشد."), { code: "NOT_FOUND", status: 404 });
  }

  await saveRevision(current);
  return updatePost(
    id,
    {
      ...revision,
      version: current.version,
      createRevision: false,
    },
    userId,
  );
}

export async function publicPosts() {
  return (await allPosts()).filter((post) => isPublic(post) && !post.seo.noIndex);
}

export async function publicPostBySlug(slug: string) {
  const post = await getPostBySlug(slug);
  return post && isPublic(post) ? post : undefined;
}

export async function getSettings(): Promise<CmsSettings> {
  return { ...DEFAULT_SETTINGS, ...((await kv.get("cms:settings")) ?? {}) };
}

export async function saveSettings(input: Partial<CmsSettings>) {
  const settings = { ...(await getSettings()), ...input };
  settings.postsPerPage = Math.max(1, Math.min(Number(settings.postsPerPage) || 9, 50));
  await kv.set("cms:settings", settings);
  return settings;
}
