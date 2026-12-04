import { CalendarClock, FileCheck2, FileEdit, Plus, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { blogApi } from "../../lib/blog-api";
import type { BlogPost } from "../../lib/blog-types";
import { ADMIN, AdminCard, StatusBadge } from "./AdminPrimitives";

export function AdminDashboardPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    blogApi
      .listAdminPosts()
      .then(setPosts)
      .finally(() => setLoading(false));
  }, []);

  const stats = useMemo(
    () => [
      { label: "پیش‌نویس", value: posts.filter((post) => post.status === "draft").length, icon: FileEdit },
      { label: "منتشرشده", value: posts.filter((post) => post.status === "published").length, icon: FileCheck2 },
      { label: "زمان‌بندی‌شده", value: posts.filter((post) => post.status === "scheduled").length, icon: CalendarClock },
      { label: "زباله‌دان", value: posts.filter((post) => post.status === "trashed").length, icon: Trash2 },
    ],
    [posts],
  );

  return (
    <main className="mx-auto max-w-6xl p-5 md:p-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">داشبورد محتوا</h1>
          <p className="mt-2 text-sm" style={{ color: ADMIN.muted }}>
            وضعیت مقالات و آخرین تغییرات وبلاگ
          </p>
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

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <AdminCard key={stat.label} className="p-5">
              <Icon className="h-5 w-5" style={{ color: ADMIN.accent }} />
              <div className="mt-5 text-3xl font-bold">{loading ? "—" : stat.value}</div>
              <div className="mt-1 text-xs" style={{ color: ADMIN.muted }}>{stat.label}</div>
            </AdminCard>
          );
        })}
      </div>

      <AdminCard className="mt-7 overflow-hidden">
        <div className="flex items-center justify-between border-b p-5" style={{ borderColor: ADMIN.border }}>
          <h2 className="font-bold">آخرین مقاله‌ها</h2>
          <Link to="/admin/posts" className="text-xs" style={{ color: ADMIN.accent }}>مشاهده همه</Link>
        </div>
        {loading ? (
          <div className="p-8 text-center text-sm" style={{ color: ADMIN.muted }}>در حال دریافت اطلاعات…</div>
        ) : posts.length === 0 ? (
          <div className="p-10 text-center text-sm" style={{ color: ADMIN.muted }}>هنوز مقاله‌ای ساخته نشده است.</div>
        ) : (
          <div className="divide-y" style={{ borderColor: ADMIN.border }}>
            {posts.slice(0, 6).map((post) => (
              <Link
                key={post.id}
                to={`/admin/posts/${post.id}/edit`}
                className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-white/[0.02]"
                style={{ borderColor: ADMIN.border }}
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">{post.title || "بدون عنوان"}</div>
                  <div className="mt-1 text-[10px]" style={{ color: ADMIN.muted }}>
                    آخرین تغییر {new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeStyle: "short" }).format(new Date(post.updatedAt))}
                  </div>
                </div>
                <StatusBadge status={post.status} />
              </Link>
            ))}
          </div>
        )}
      </AdminCard>
    </main>
  );
}
