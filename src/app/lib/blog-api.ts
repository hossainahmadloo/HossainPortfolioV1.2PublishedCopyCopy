import { projectId, publicAnonKey } from "../../../utils/supabase/info";
import { getLocalAdminSession } from "./local-admin-auth";
import type {
  BlogMedia,
  BlogPost,
  BlogPostSummary,
  BlogSettings,
  PostStatus,
} from "./blog-types";

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-9cc30208`;

type ApiEnvelope<T> = {
  data: T | null;
  error: { code: string; message: string; field?: string } | null;
};

export class BlogApiError extends Error {
  status: number;
  code: string;
  field?: string;

  constructor(status: number, code: string, message: string, field?: string) {
    super(message);
    this.status = status;
    this.code = code;
    this.field = field;
  }
}

async function request<T>(
  path: string,
  init: RequestInit = {},
  requireAuth = false,
): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("apikey", publicAnonKey);
  headers.set("Authorization", `Bearer ${publicAnonKey}`);
  if (!(init.body instanceof FormData)) headers.set("Content-Type", "application/json");

  if (requireAuth) {
    const session = await getLocalAdminSession();
    if (!session) {
      throw new BlogApiError(401, "UNAUTHORIZED", "ورود به پنل مدیریت الزامی است.");
    }
  }

  const response = await fetch(`${API_BASE}${path}`, { ...init, headers });
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    if (!response.ok) {
      throw new BlogApiError(response.status, "HTTP_ERROR", "ارتباط با سرور ناموفق بود.");
    }
    return (await response.text()) as T;
  }

  const payload = (await response.json()) as ApiEnvelope<T>;
  if (!response.ok || payload.error) {
    const error = payload.error ?? {
      code: "HTTP_ERROR",
      message: "درخواست ناموفق بود.",
    };
    throw new BlogApiError(response.status, error.code, error.message, error.field);
  }
  return payload.data as T;
}

export type PublicPostPage = {
  items: BlogPostSummary[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};

export const blogApi = {
  listPublicPosts(params: {
    page?: number;
    pageSize?: number;
    query?: string;
    category?: string;
    tag?: string;
    featured?: boolean;
  } = {}) {
    const search = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== "") search.set(key, String(value));
    });
    return request<PublicPostPage>(`/blog/posts?${search.toString()}`);
  },

  getPublicPost(slug: string) {
    return request<BlogPost>(`/blog/posts/${encodeURIComponent(slug)}`);
  },

  listCategories() {
    return request<Array<{ name: string; count: number }>>("/blog/categories");
  },

  getAdmin() {
    return request<{ id: string; email: string }>("/cms/me", {}, true);
  },

  listAdminPosts() {
    return request<BlogPost[]>("/cms/posts", {}, true);
  },

  getAdminPost(id: string) {
    return request<BlogPost>(`/cms/posts/${id}`, {}, true);
  },

  createPost(post: Partial<BlogPost>) {
    return request<BlogPost>(
      "/cms/posts",
      { method: "POST", body: JSON.stringify(post) },
      true,
    );
  },

  updatePost(id: string, post: Partial<BlogPost> & { version: number; autosave?: boolean }) {
    return request<BlogPost>(
      `/cms/posts/${id}`,
      { method: "PUT", body: JSON.stringify(post) },
      true,
    );
  },

  transitionPost(id: string, action: PostStatus | "unpublish" | "restore", body: object = {}) {
    const routes: Record<PostStatus | "unpublish" | "restore", string> = {
      draft: "unpublish",
      published: "publish",
      scheduled: "schedule",
      archived: "archive",
      trashed: "trash",
      unpublish: "unpublish",
      restore: "restore",
    };
    return request<BlogPost>(
      `/cms/posts/${id}/${routes[action]}`,
      { method: "POST", body: JSON.stringify(body) },
      true,
    );
  },

  duplicatePost(id: string) {
    return request<BlogPost>(
      `/cms/posts/${id}/duplicate`,
      { method: "POST", body: "{}" },
      true,
    );
  },

  permanentlyDeletePost(id: string) {
    return request<{ deleted: boolean }>(
      `/cms/posts/${id}/permanent`,
      { method: "DELETE" },
      true,
    );
  },

  listRevisions(id: string) {
    return request<Array<BlogPost & { revisionId: string }>>(
      `/cms/posts/${id}/revisions`,
      {},
      true,
    );
  },

  restoreRevision(id: string, revisionId: string) {
    return request<BlogPost>(
      `/cms/posts/${id}/revisions/${revisionId}/restore`,
      { method: "POST", body: "{}" },
      true,
    );
  },

  listMedia() {
    return request<BlogMedia[]>("/cms/media", {}, true);
  },

  uploadMedia(file: File, alt: string) {
    const form = new FormData();
    form.set("file", file);
    form.set("alt", alt);
    return request<BlogMedia>(
      "/cms/media",
      { method: "POST", body: form },
      true,
    );
  },

  updateMedia(id: string, alt: string) {
    return request<BlogMedia>(
      `/cms/media/${id}`,
      { method: "PUT", body: JSON.stringify({ alt }) },
      true,
    );
  },

  deleteMedia(id: string) {
    return request<{ deleted: boolean }>(
      `/cms/media/${id}`,
      { method: "DELETE" },
      true,
    );
  },

  getSettings() {
    return request<BlogSettings>("/cms/settings", {}, true);
  },

  updateSettings(settings: BlogSettings) {
    return request<BlogSettings>(
      "/cms/settings",
      { method: "PUT", body: JSON.stringify(settings) },
      true,
    );
  },
};

export const blogFeedUrls = {
  rss: `${API_BASE}/blog/rss.xml`,
  json: `${API_BASE}/blog/feed.json`,
  sitemap: `${API_BASE}/blog/sitemap.xml`,
  llms: `${API_BASE}/blog/llms.txt`,
  llmsFull: `${API_BASE}/blog/llms-full.txt`,
};
