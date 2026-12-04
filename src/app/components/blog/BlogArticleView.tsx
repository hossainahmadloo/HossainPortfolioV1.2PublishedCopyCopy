import { ArrowRight, Clock3, Copy, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import type { BlogPost } from "../../lib/blog-types";
import { ArticleRenderer } from "./ArticleRenderer";
import { BlogSeo } from "./BlogSeo";

const dateFormatter = new Intl.DateTimeFormat("fa-IR", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export function BlogArticleView({
  post,
  preview = false,
}: {
  post: BlogPost;
  preview?: boolean;
}) {
  return (
    <article dir="rtl" className="min-h-screen bg-[#0d0d0d] text-[#f0f0f0]" style={{ fontFamily: "'Vazirmatn', sans-serif" }}>
      {!preview && <BlogSeo post={post} />}
      {preview && (
        <div className="sticky top-0 z-50 flex items-center justify-center bg-[#e5bd75] px-4 py-2 text-xs font-bold text-[#17120a]">
          پیش‌نمایش خصوصی — این نسخه برای عموم منتشر نشده است
        </div>
      )}
      <header className="border-b border-[#222] bg-[#101010]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-5">
          <Link to={preview ? `/admin/posts/${post.id}/edit` : "/blog"} className="inline-flex items-center gap-2 text-sm text-[#aaa] hover:text-white">
            <ArrowRight className="h-4 w-4" />
            {preview ? "بازگشت به ویرایش" : "همه مقالات"}
          </Link>
          <Link to="/" className="text-sm font-bold">حسین احمدلو</Link>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-[960px] px-6 pb-12 pt-16 text-center">
          {post.category && <div className="mb-5 text-xs font-bold text-[#7792ff]">{post.category}</div>}
          <h1 className="text-3xl font-bold leading-[1.55] md:text-5xl">{post.title}</h1>
          <p className="mx-auto mt-6 max-w-[720px] text-base leading-8 text-[#999]">{post.excerpt}</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4 text-xs text-[#777]">
            <span>{post.author.name}</span>
            <span>·</span>
            <time dateTime={post.publishedAt ?? post.updatedAt}>
              {dateFormatter.format(new Date(post.publishedAt ?? post.updatedAt))}
            </time>
            <span>·</span>
            <span className="inline-flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5" />{post.readingMinutes} دقیقه مطالعه</span>
          </div>
        </section>

        {post.cover && (
          <div className="mx-auto max-w-[1120px] px-6">
            <img src={post.cover.url} alt={post.cover.alt} className="aspect-[16/8] w-full rounded-2xl object-cover" />
          </div>
        )}

        <div className="mx-auto max-w-[760px] px-6 py-16">
          {post.aiMetadata.keyTakeaways.length > 0 && (
            <section className="mb-12 rounded-2xl border border-[#2d3150] bg-[#141626] p-6">
              <h2 className="text-base font-bold text-[#b8c5ff]">نکات کلیدی</h2>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-[#c8c8c8]">
                {post.aiMetadata.keyTakeaways.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7792ff]" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <ArticleRenderer content={post.content} />

          {post.aiMetadata.faq.length > 0 && (
            <section className="mt-16">
              <h2 className="text-2xl font-bold">سوالات متداول</h2>
              <div className="mt-6 space-y-3">
                {post.aiMetadata.faq.map((item) => (
                  <details key={item.question} className="rounded-xl border border-[#282828] bg-[#121212] p-5">
                    <summary className="cursor-pointer font-semibold">{item.question}</summary>
                    <p className="mt-4 text-sm leading-8 text-[#999]">{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {post.aiMetadata.sources.length > 0 && (
            <section className="mt-16 border-t border-[#282828] pt-10">
              <h2 className="text-xl font-bold">منابع</h2>
              <ol className="mt-5 space-y-3">
                {post.aiMetadata.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-[#91a6ff] hover:underline">
                      <ExternalLink className="h-3.5 w-3.5" />
                      {source.title}
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <footer className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#282828] pt-8">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-[#303030] px-3 py-1.5 text-[11px] text-[#999]">#{tag}</span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => void navigator.clipboard.writeText(window.location.href)}
              className="inline-flex items-center gap-2 text-xs text-[#999] hover:text-white"
            >
              <Copy className="h-4 w-4" />
              کپی لینک
            </button>
          </footer>
        </div>

        {!preview && post.related && post.related.length > 0 && (
          <section className="border-t border-[#222] bg-[#101010] py-16">
            <div className="mx-auto max-w-[1120px] px-6">
              <h2 className="text-2xl font-bold">مطالب مرتبط</h2>
              <div className="mt-7 grid gap-5 md:grid-cols-3">
                {post.related.map((item) => (
                  <Link key={item.id} to={`/blog/${encodeURIComponent(item.slug)}`} className="rounded-xl border border-[#282828] bg-[#151515] p-5 hover:border-[#455172]">
                    <div className="text-[10px] text-[#7792ff]">{item.category}</div>
                    <h3 className="mt-3 font-bold leading-7">{item.title}</h3>
                    <p className="mt-3 line-clamp-2 text-xs leading-6 text-[#888]">{item.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </article>
  );
}
