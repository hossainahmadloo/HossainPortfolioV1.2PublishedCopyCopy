import { ArrowLeft, Clock3, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { themes } from "../style-themes";
import { SharedNavbar } from "../SharedNavbar";
import { blogApi, blogFeedUrls, type PublicPostPage } from "../../lib/blog-api";
import { BlogSeo } from "./BlogSeo";

const EMPTY: PublicPostPage = {
  items: [],
  page: 1,
  pageSize: 9,
  total: 0,
  totalPages: 1,
};

export function BlogIndexPage() {
  const navigate = useNavigate();
  const [data, setData] = useState(EMPTY);
  const [categories, setCategories] = useState<Array<{ name: string; count: number }>>([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    blogApi.listCategories().then(setCategories).catch(() => undefined);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(true);
      setError("");
      blogApi
        .listPublicPosts({ page, query, category })
        .then(setData)
        .catch((cause) => setError(cause instanceof Error ? cause.message : "دریافت مقالات ناموفق بود."))
        .finally(() => setLoading(false));
    }, 250);
    return () => window.clearTimeout(timer);
  }, [category, page, query]);

  const featured = data.items.find((item) => item.featured);
  const items = featured ? data.items.filter((item) => item.id !== featured.id) : data.items;

  return (
    <div dir="rtl" className="min-h-screen bg-[#0d0d0d] text-[#f0f0f0]" style={{ fontFamily: "'Vazirmatn', sans-serif" }}>
      <BlogSeo listing />
      <SharedNavbar
        theme={themes[0]}
        activePage="blog"
        onHomeClick={() => navigate("/")}
        onWorksClick={() => navigate("/works")}
        onAboutClick={() => navigate("/about")}
        onBlogClick={() => navigate("/blog")}
      />
      <main>
        <section className="border-b border-[#222] bg-[#101010]">
          <div className="mx-auto max-w-[1120px] px-6 py-20 text-center">
            <div className="text-xs font-bold uppercase tracking-[.18em] text-[#7792ff]">Blog / Notes</div>
            <h1 className="mt-5 text-4xl font-bold md:text-5xl">یادداشت‌های طراحی محصول</h1>
            <p className="mx-auto mt-5 max-w-[620px] text-base leading-8 text-[#888]">
              درباره طراحی سیستم‌های پیچیده، تجربه کاربری، تصمیم‌های محصول و ساخت محصولات مبتنی بر هوش مصنوعی.
            </p>
            <div className="relative mx-auto mt-9 max-w-xl">
              <Search className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666]" />
              <input
                value={query}
                onChange={(event) => {
                  setPage(1);
                  setQuery(event.target.value);
                }}
                placeholder="جستجو در مقالات…"
                className="h-12 w-full rounded-xl border border-[#2a2a2a] bg-[#151515] pr-11 pl-4 text-sm outline-none focus:border-[#7792ff]"
              />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1120px] px-6 py-14">
          <div className="mb-9 flex flex-wrap gap-2">
            <button type="button" onClick={() => { setCategory(""); setPage(1); }} className="rounded-full px-4 py-2 text-xs" style={{ background: !category ? "#7792ff" : "#161616", color: !category ? "#fff" : "#888", border: "1px solid #2b2b2b" }}>همه</button>
            {categories.map((item) => (
              <button key={item.name} type="button" onClick={() => { setCategory(item.name); setPage(1); }} className="rounded-full px-4 py-2 text-xs" style={{ background: category === item.name ? "#7792ff" : "#161616", color: category === item.name ? "#fff" : "#888", border: "1px solid #2b2b2b" }}>
                {item.name} · {item.count}
              </button>
            ))}
          </div>

          {error ? (
            <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-8 text-center text-sm text-red-300">{error}</div>
          ) : loading ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => <div key={index} className="h-80 animate-pulse rounded-2xl bg-white/[0.04]" />)}
            </div>
          ) : data.items.length === 0 ? (
            <div className="rounded-xl border border-[#282828] p-12 text-center text-sm text-[#777]">هنوز مقاله‌ای منتشر نشده یا نتیجه‌ای پیدا نشد.</div>
          ) : (
            <>
              {featured && page === 1 && !query && !category && (
                <Link to={`/blog/${encodeURIComponent(featured.slug)}`} className="mb-7 grid overflow-hidden rounded-2xl border border-[#2d3150] bg-[#14151c] lg:grid-cols-2">
                  <div className="min-h-72 bg-[#111]">
                    {featured.cover && <img src={featured.cover.url} alt={featured.cover.alt} className="h-full w-full object-cover" />}
                  </div>
                  <div className="flex flex-col justify-center p-8">
                    <div className="text-[10px] font-bold text-[#7792ff]">مقاله ویژه · {featured.category}</div>
                    <h2 className="mt-4 text-2xl font-bold leading-10">{featured.title}</h2>
                    <p className="mt-4 line-clamp-3 text-sm leading-8 text-[#888]">{featured.excerpt}</p>
                    <div className="mt-7 inline-flex items-center gap-2 text-xs text-[#b8c5ff]">مطالعه مقاله <ArrowLeft className="h-4 w-4" /></div>
                  </div>
                </Link>
              )}
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <Link key={item.id} to={`/blog/${encodeURIComponent(item.slug)}`} className="group overflow-hidden rounded-2xl border border-[#282828] bg-[#151515] transition hover:-translate-y-1 hover:border-[#3c4766]">
                    <div className="aspect-[16/10] bg-[#111]">
                      {item.cover && <img src={item.cover.url} alt={item.cover.alt} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />}
                    </div>
                    <div className="p-5">
                      <div className="text-[10px] font-bold text-[#7792ff]">{item.category}</div>
                      <h2 className="mt-3 text-lg font-bold leading-8">{item.title}</h2>
                      <p className="mt-3 line-clamp-3 text-xs leading-7 text-[#888]">{item.excerpt}</p>
                      <div className="mt-5 flex items-center justify-between text-[10px] text-[#666]">
                        <span>{new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" }).format(new Date(item.publishedAt ?? item.updatedAt))}</span>
                        <span className="inline-flex items-center gap-1"><Clock3 className="h-3 w-3" />{item.readingMinutes} دقیقه</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              {data.totalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-3">
                  <button type="button" disabled={page === 1} onClick={() => setPage((value) => value - 1)} className="rounded-lg border border-[#282828] px-4 py-2 text-xs disabled:opacity-30">قبلی</button>
                  <span className="text-xs text-[#777]">{page} از {data.totalPages}</span>
                  <button type="button" disabled={page === data.totalPages} onClick={() => setPage((value) => value + 1)} className="rounded-lg border border-[#282828] px-4 py-2 text-xs disabled:opacity-30">بعدی</button>
                </div>
              )}
            </>
          )}
        </section>
      </main>
      <footer className="border-t border-[#222] bg-[#090909]">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 px-6 py-7 text-[10px] text-[#666]">
          <span>© حسین احمدلو — یادداشت‌های طراحی محصول</span>
          <div className="flex items-center gap-4">
            <a href={blogFeedUrls.rss} target="_blank" rel="noopener noreferrer" className="hover:text-white">RSS</a>
            <a href={blogFeedUrls.json} target="_blank" rel="noopener noreferrer" className="hover:text-white">JSON Feed</a>
            <a href={blogFeedUrls.llms} target="_blank" rel="noopener noreferrer" className="hover:text-white">LLMs</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
