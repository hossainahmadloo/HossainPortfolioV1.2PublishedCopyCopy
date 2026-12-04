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

export type CmsSettings = {
  blogTitle: string;
  blogDescription: string;
  authorName: string;
  authorTitle: string;
  siteUrl: string;
  postsPerPage: number;
  defaultSeoTitle: string;
  defaultSeoDescription: string;
};

export const DEFAULT_SETTINGS: CmsSettings = {
  blogTitle: "یادداشت‌های حسین احمدلو",
  blogDescription: "درباره طراحی محصول، سیستم‌های پیچیده، تجربه کاربری و محصولات مبتنی بر هوش مصنوعی.",
  authorName: "حسین احمدلو",
  authorTitle: "سنیور AI پروداکت دیزاینر",
  siteUrl: "",
  postsPerPage: 9,
  defaultSeoTitle: "بلاگ حسین احمدلو",
  defaultSeoDescription: "مقاله‌ها و تجربه‌های حسین احمدلو درباره طراحی محصول و هوش مصنوعی.",
};
