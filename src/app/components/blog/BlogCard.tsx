import { ArrowUpLeft, Clock3 } from "lucide-react";
import type { BlogPostSummary } from "../../lib/blog-types";

const FA = "'Vazirmatn', sans-serif";

export function BlogCard({
  post,
  onClick,
}: {
  post: BlogPostSummary;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group overflow-hidden rounded-2xl text-right transition-transform hover:-translate-y-1"
      style={{ background: "#141414", border: "1px solid #242424", color: "#fff" }}
    >
      <div className="aspect-[16/9] overflow-hidden" style={{ background: "#0a0a0a" }}>
        {post.cover ? (
          <img
            src={post.cover.url}
            alt={post.cover.alt}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="h-full w-full" style={{ background: "radial-gradient(circle at 30% 30%, #344469, #101010 70%)" }} />
        )}
      </div>
      <div className="p-5">
        <div className="mb-3 flex items-center justify-between">
          <span style={{ color: "#8fa8ff", fontFamily: FA, fontSize: "11px" }}>{post.category || "یادداشت"}</span>
          <span className="flex items-center gap-1.5" style={{ color: "#666", fontFamily: FA, fontSize: "10px" }}>
            <Clock3 className="h-3 w-3" />
            {post.readingMinutes} دقیقه
          </span>
        </div>
        <h2 style={{ fontFamily: FA, fontSize: "18px", fontWeight: 700, lineHeight: 1.7 }}>{post.title}</h2>
        <p className="mt-3 line-clamp-3" style={{ color: "#8a8a8a", fontFamily: FA, fontSize: "13px", lineHeight: 1.9 }}>
          {post.excerpt}
        </p>
        <div className="mt-5 flex items-center justify-between" style={{ color: "#777", fontFamily: FA, fontSize: "10px" }}>
          <span>{new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" }).format(new Date(post.publishedAt ?? post.updatedAt))}</span>
          <ArrowUpLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1" />
        </div>
      </div>
    </button>
  );
}
