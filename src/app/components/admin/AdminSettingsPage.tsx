import { Save } from "lucide-react";
import { useEffect, useState } from "react";
import { blogApi } from "../../lib/blog-api";
import type { BlogSettings } from "../../lib/blog-types";
import { ADMIN, AdminCard, FieldLabel, adminInputClass, adminTextareaClass } from "./AdminPrimitives";

const DEFAULTS: BlogSettings = {
  authorName: "حسین احمدلو",
  authorTitle: "Product Designer",
  blogTitle: "یادداشت‌های طراحی محصول",
  blogDescription: "درباره طراحی محصول، سیستم‌های پیچیده و هوش مصنوعی",
  postsPerPage: 9,
  siteUrl: "",
};

export function AdminSettingsPage() {
  const [settings, setSettings] = useState(DEFAULTS);
  const [status, setStatus] = useState("");

  useEffect(() => {
    blogApi.getSettings().then(setSettings).catch(() => setSettings(DEFAULTS));
  }, []);

  async function save() {
    setStatus("saving");
    try {
      setSettings(await blogApi.updateSettings(settings));
      setStatus("saved");
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="mx-auto max-w-3xl p-5 md:p-8">
      <div className="mb-7">
        <h1 className="text-2xl font-bold">تنظیمات بلاگ</h1>
        <p className="mt-2 text-sm" style={{ color: ADMIN.muted }}>اطلاعات نویسنده، برند و SEO پایه</p>
      </div>
      <AdminCard className="space-y-5 p-6">
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <FieldLabel htmlFor="author-name">نام نویسنده</FieldLabel>
            <input id="author-name" value={settings.authorName} onChange={(event) => setSettings({ ...settings, authorName: event.target.value })} className={adminInputClass} style={{ borderColor: ADMIN.border }} />
          </div>
          <div>
            <FieldLabel htmlFor="author-title">عنوان نویسنده</FieldLabel>
            <input id="author-title" value={settings.authorTitle} onChange={(event) => setSettings({ ...settings, authorTitle: event.target.value })} className={adminInputClass} style={{ borderColor: ADMIN.border }} />
          </div>
        </div>
        <div>
          <FieldLabel htmlFor="blog-title">عنوان بلاگ</FieldLabel>
          <input id="blog-title" value={settings.blogTitle} onChange={(event) => setSettings({ ...settings, blogTitle: event.target.value })} className={adminInputClass} style={{ borderColor: ADMIN.border }} />
        </div>
        <div>
          <FieldLabel htmlFor="blog-description">توضیح بلاگ</FieldLabel>
          <textarea id="blog-description" value={settings.blogDescription} onChange={(event) => setSettings({ ...settings, blogDescription: event.target.value })} className={adminTextareaClass} style={{ borderColor: ADMIN.border }} />
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <FieldLabel htmlFor="site-url">آدرس اصلی سایت</FieldLabel>
            <input id="site-url" type="url" dir="ltr" value={settings.siteUrl} onChange={(event) => setSettings({ ...settings, siteUrl: event.target.value })} placeholder="https://example.com" className={adminInputClass} style={{ borderColor: ADMIN.border }} />
          </div>
          <div>
            <FieldLabel htmlFor="posts-per-page">تعداد مقاله در هر صفحه</FieldLabel>
            <input id="posts-per-page" type="number" min={3} max={24} value={settings.postsPerPage} onChange={(event) => setSettings({ ...settings, postsPerPage: Number(event.target.value) })} className={adminInputClass} style={{ borderColor: ADMIN.border }} />
          </div>
        </div>
        <div className="flex items-center justify-between border-t pt-5" style={{ borderColor: ADMIN.border }}>
          <span className="text-xs" style={{ color: status === "error" ? ADMIN.danger : ADMIN.muted }}>
            {status === "saving" ? "در حال ذخیره…" : status === "saved" ? "تنظیمات ذخیره شد." : status === "error" ? "ذخیره ناموفق بود." : ""}
          </span>
          <button type="button" onClick={() => void save()} className="inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-semibold" style={{ background: ADMIN.accent, color: "#fff" }}>
            <Save className="h-4 w-4" />
            ذخیره تنظیمات
          </button>
        </div>
      </AdminCard>
    </main>
  );
}
