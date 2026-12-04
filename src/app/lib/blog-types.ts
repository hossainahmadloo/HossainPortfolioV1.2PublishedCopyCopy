import type { JSONContent } from "@tiptap/react";

export type PostStatus = "draft" | "scheduled" | "published" | "archived" | "trashed";

export type BlogMedia = {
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

export type BlogCover = {
  mediaId: string;
  url: string;
  path: string;
  alt: string;
  width?: number;
  height?: number;
};

export type BlogPost = {
  id: string;
  version: number;
  locale: "fa";
  translationGroupId: string | null;
  title: string;
  slug: string;
  excerpt: string;
  content: JSONContent;
  cover: BlogCover | null;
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
  related?: BlogPostSummary[];
};

export type BlogPostSummary = Pick<
  BlogPost,
  | "id"
  | "title"
  | "slug"
  | "excerpt"
  | "cover"
  | "category"
  | "tags"
  | "featured"
  | "publishedAt"
  | "updatedAt"
  | "readingMinutes"
  | "author"
> & { aiSummary?: string };

export type BlogSettings = {
  authorName: string;
  authorTitle: string;
  blogTitle: string;
  blogDescription: string;
  postsPerPage: number;
  siteUrl: string;
};

export const EMPTY_CONTENT: JSONContent = {
  type: "doc",
  content: [{ type: "paragraph" }],
};

export const createEmptyPost = (): Omit<
  BlogPost,
  | "id"
  | "version"
  | "createdAt"
  | "updatedAt"
  | "createdBy"
  | "updatedBy"
  | "readingMinutes"
  | "wordCount"
> => ({
  locale: "fa",
  translationGroupId: null,
  title: "",
  slug: "",
  excerpt: "",
  content: EMPTY_CONTENT,
  cover: null,
  category: "",
  tags: [],
  featured: false,
  status: "draft",
  publishedAt: null,
  scheduledAt: null,
  trashedAt: null,
  author: { name: "حسین احمدلو", title: "Product Designer" },
  seo: { title: "", description: "", canonicalUrl: null, noIndex: false },
  aiMetadata: { summary: "", keyTakeaways: [], faq: [], sources: [] },
});
