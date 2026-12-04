import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { blogApi } from "../../lib/blog-api";
import type { BlogPost } from "../../lib/blog-types";
import { BlogArticleView } from "../blog/BlogArticleView";

export function AdminPostPreviewPage() {
  const { id = "" } = useParams<{ id: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    blogApi.getAdminPost(id).then(setPost).catch((cause) => setError(cause instanceof Error ? cause.message : "پیش‌نمایش ناموفق بود."));
  }, [id]);

  if (error) return <div className="flex min-h-screen items-center justify-center bg-[#0d0d0d] text-red-300">{error}</div>;
  if (!post) return <div className="flex min-h-screen items-center justify-center bg-[#0d0d0d] text-[#777]">در حال آماده‌سازی پیش‌نمایش…</div>;
  return <BlogArticleView post={post} preview />;
}
