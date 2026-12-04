import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { blogApi } from "../../lib/blog-api";
import type { BlogPost } from "../../lib/blog-types";
import { BlogArticleView } from "./BlogArticleView";

export function BlogPostPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setPost(null);
    setError("");
    blogApi
      .getPublicPost(decodeURIComponent(slug))
      .then(setPost)
      .catch((cause) => setError(cause instanceof Error ? cause.message : "مقاله پیدا نشد."));
  }, [slug]);

  if (error) {
    return <div dir="rtl" className="flex min-h-screen items-center justify-center bg-[#0d0d0d] px-6 text-center text-sm text-[#999]">{error}</div>;
  }
  if (!post) {
    return <div dir="rtl" className="flex min-h-screen items-center justify-center bg-[#0d0d0d] text-sm text-[#777]">در حال دریافت مقاله…</div>;
  }
  return <BlogArticleView post={post} />;
}
