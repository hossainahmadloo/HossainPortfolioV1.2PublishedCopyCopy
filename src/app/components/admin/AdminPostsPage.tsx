import { Copy, Edit3, Eye, Plus, RotateCcw, Search, Trash2, XCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { blogApi } from "../../lib/blog-api";
import type { BlogPost } from "../../lib/blog-types";
import { ADMIN, AdminCard, StatusBadge, adminInputClass } from "./AdminPrimitives";

export function AdminPostsPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      setPosts(await blogApi.listAdminPosts());
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "دریافت مقاله‌ها ناموفق بود.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  const filtered = useMemo(
    () =>
      posts.filter((post) => {
        const matchesStatus = status === "all" || post.status === status;
        const needle = query.trim().toLocaleLowerCase("fa");
        const matchesQuery =
          !needle ||
          [post.title, post.slug, post.category, post.tags.join(" ")]
            .join(" ")
            .toLocaleLowerCase("fa")
            .includes(needle);
        return matchesStatus && matchesQuery;
      }),
    [posts, query, status],
  );

  async function moveToTrash(post: BlogPost) {
    if (!window.confirm(`مقاله «${post.title || "بدون عنوان"}» به زباله‌دان منتقل شود؟`)) return;
    await blogApi.transitionPost(post.id, "trashed", { version: post.version });
    await load();
  }

  async function duplicate(post: BlogPost) {
    await blogApi.duplicatePost(post.id);
    await load();
  }

  async function restore(post: BlogPost) {
    await blogApi.transitionPost(post.id, "restore", { version: post.version });
    await load();
  }

  async function permanentlyDelete(post: BlogPost) {
    if (!window.confirm(`مقاله «${post.title || "بدون عنوان"}» برای همیشه حذف شود؟ این عملیات قابل بازگشت نیست.`)) return;
    await blogApi.permanentlyDeletePost(post.id);
    await load();
  }

  return (
    <main className="mx-auto max-w-7xl p-5 md:p-8">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">مقالات</h1>
          <p className="mt-2 text-sm" style={{ color: ADMIN.muted }}>ساخت، انتشار و مدیریت محتوای وبلاگ</p>
        </div>
        <Link
          to="/admin/posts/new"
          className="inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-semibold"
          style={{ background: ADMIN.accent, color: "#fff" }}
        >
          <Plus className="h-4 w-4" />
          مقاله جدید
        </Link>
      </div>

      <AdminCard className="mb-5 grid gap-3 p-4 md:grid-cols-[1fr_220px]">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2" style={{ color: ADMIN.muted }} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="جستجو در عنوان، اسلاگ، دسته و تگ…"
            className={`${adminInputClass} pr-10`}
            style={{ borderColor: ADMIN.border }}
          />
        </div>
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className={adminInputClass}
          style={{ borderColor: ADMIN.border }}
        >
          <option value="all">همه وضعیت‌ها</option>
          <option value="draft">پیش‌نویس</option>
          <option value="published">منتشرشده</option>
          <option value="scheduled">زمان‌بندی‌شده</option>
          <option value="archived">آرشیو</option>
          <option value="trashed">زباله‌دان</option>
        </select>
      </AdminCard>

      <AdminCard className="overflow-hidden">
        {error ? (
          <div className="p-8 text-center text-sm" style={{ color: ADMIN.danger }}>{error}</div>
        ) : loading ? (
          <div className="p-8 text-center text-sm" style={{ color: ADMIN.muted }}>در حال دریافت مقاله‌ها…</div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center text-sm" style={{ color: ADMIN.muted }}>مقاله‌ای با این فیلتر پیدا نشد.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-right">
              <thead style={{ background: ADMIN.panelAlt }}>
                <tr className="text-[11px]" style={{ color: ADMIN.muted }}>
                  <th className="px-5 py-3 font-medium">مقاله</th>
                  <th className="px-4 py-3 font-medium">وضعیت</th>
                  <th className="px-4 py-3 font-medium">دسته‌بندی</th>
                  <th className="px-4 py-3 font-medium">آخرین تغییر</th>
                  <th className="px-5 py-3 font-medium">عملیات</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: ADMIN.border }}>
                {filtered.map((post) => (
                  <tr key={post.id}>
                    <td className="px-5 py-4">
                      <div className="max-w-sm truncate text-sm font-semibold">{post.title || "بدون عنوان"}</div>
                      <div className="mt-1 max-w-sm truncate text-[10px]" dir="ltr" style={{ color: ADMIN.muted }}>
                        /blog/{post.slug || "—"}
                      </div>
                    </td>
                    <td className="px-4 py-4"><StatusBadge status={post.status} /></td>
                    <td className="px-4 py-4 text-xs" style={{ color: ADMIN.muted }}>{post.category || "—"}</td>
                    <td className="px-4 py-4 text-xs" style={{ color: ADMIN.muted }}>
                      {new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" }).format(new Date(post.updatedAt))}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <Link to={`/admin/posts/${post.id}/edit`} className="rounded-md p-2 hover:bg-white/5" title="ویرایش">
                          <Edit3 className="h-4 w-4" />
                        </Link>
                        <Link to={`/admin/posts/${post.id}/preview`} className="rounded-md p-2 hover:bg-white/5" title="پیش‌نمایش">
                          <Eye className="h-4 w-4" />
                        </Link>
                        <button type="button" onClick={() => void duplicate(post)} className="rounded-md p-2 hover:bg-white/5" title="کپی">
                          <Copy className="h-4 w-4" />
                        </button>
                        {post.status !== "trashed" && (
                          <button type="button" onClick={() => void moveToTrash(post)} className="rounded-md p-2 hover:bg-white/5" title="زباله‌دان" style={{ color: ADMIN.danger }}>
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                        {post.status === "trashed" && (
                          <>
                            <button type="button" onClick={() => void restore(post)} className="rounded-md p-2 hover:bg-white/5" title="بازیابی" style={{ color: ADMIN.success }}>
                              <RotateCcw className="h-4 w-4" />
                            </button>
                            <button type="button" onClick={() => void permanentlyDelete(post)} className="rounded-md p-2 hover:bg-white/5" title="حذف دائمی" style={{ color: ADMIN.danger }}>
                              <XCircle className="h-4 w-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </AdminCard>
    </main>
  );
}
