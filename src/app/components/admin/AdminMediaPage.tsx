import { ImagePlus, Pencil, Search, Trash2, Upload } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { blogApi } from "../../lib/blog-api";
import type { BlogMedia } from "../../lib/blog-types";
import { ADMIN, AdminCard, FieldLabel, adminInputClass } from "./AdminPrimitives";

export function AdminMediaPage() {
  const [items, setItems] = useState<BlogMedia[]>([]);
  const [query, setQuery] = useState("");
  const [alt, setAlt] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  async function load() {
    try {
      setItems(await blogApi.listMedia());
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "دریافت تصاویر ناموفق بود.");
    }
  }

  useEffect(() => {
    void load();
  }, []);

  const filtered = useMemo(() => {
    const needle = query.toLocaleLowerCase("fa").trim();
    return items.filter((item) => !needle || `${item.fileName} ${item.alt}`.toLocaleLowerCase("fa").includes(needle));
  }, [items, query]);

  async function upload() {
    const file = inputRef.current?.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      await blogApi.uploadMedia(file, alt);
      setAlt("");
      if (inputRef.current) inputRef.current.value = "";
      await load();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "آپلود ناموفق بود.");
    } finally {
      setUploading(false);
    }
  }

  async function remove(item: BlogMedia) {
    if (!window.confirm(`تصویر «${item.fileName}» حذف شود؟`)) return;
    try {
      await blogApi.deleteMedia(item.id);
      await load();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "حذف تصویر ناموفق بود.");
    }
  }

  async function editAlt(item: BlogMedia) {
    const next = window.prompt("متن جایگزین تصویر:", item.alt);
    if (next === null) return;
    try {
      await blogApi.updateMedia(item.id, next.trim());
      await load();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "ویرایش متن جایگزین ناموفق بود.");
    }
  }

  return (
    <main className="mx-auto max-w-7xl p-5 md:p-8">
      <div className="mb-7">
        <h1 className="text-2xl font-bold">کتابخانه رسانه</h1>
        <p className="mt-2 text-sm" style={{ color: ADMIN.muted }}>آپلود و استفاده مجدد از تصاویر مقاله‌ها</p>
      </div>

      <AdminCard className="mb-5 grid gap-4 p-5 lg:grid-cols-[1fr_1fr_auto] lg:items-end">
        <div>
          <FieldLabel htmlFor="media-file">فایل تصویر</FieldLabel>
          <input
            id="media-file"
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            className={`${adminInputClass} file:ml-3 file:rounded file:border-0 file:bg-white/10 file:px-3 file:py-1 file:text-[#f0f0f0]`}
            style={{ borderColor: ADMIN.border }}
          />
        </div>
        <div>
          <FieldLabel htmlFor="media-alt">متن جایگزین</FieldLabel>
          <input
            id="media-alt"
            value={alt}
            onChange={(event) => setAlt(event.target.value)}
            className={adminInputClass}
            style={{ borderColor: ADMIN.border }}
            placeholder="توضیح کوتاه تصویر"
          />
        </div>
        <button
          type="button"
          onClick={() => void upload()}
          disabled={uploading}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold disabled:opacity-50"
          style={{ background: ADMIN.accent, color: "#fff" }}
        >
          <Upload className="h-4 w-4" />
          {uploading ? "در حال آپلود…" : "آپلود"}
        </button>
      </AdminCard>

      <div className="relative mb-5 max-w-md">
        <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2" style={{ color: ADMIN.muted }} />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="جستجو در تصاویر…"
          className={`${adminInputClass} pr-10`}
          style={{ borderColor: ADMIN.border }}
        />
      </div>

      {error && <div className="mb-5 rounded-lg p-3 text-xs" style={{ background: "rgba(239,119,119,.1)", color: ADMIN.danger }}>{error}</div>}

      {filtered.length === 0 ? (
        <AdminCard className="flex flex-col items-center p-14 text-center">
          <ImagePlus className="h-8 w-8" style={{ color: ADMIN.muted }} />
          <p className="mt-4 text-sm" style={{ color: ADMIN.muted }}>هنوز تصویری در کتابخانه وجود ندارد.</p>
        </AdminCard>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((item) => (
            <AdminCard key={item.id} className="group overflow-hidden">
              <div className="aspect-[4/3] bg-[#0b0b0b]">
                <img src={item.publicUrl} alt={item.alt || item.fileName} className="h-full w-full object-cover" />
              </div>
              <div className="p-4">
                <div className="truncate text-xs font-semibold" dir="ltr">{item.fileName}</div>
                <div className="mt-2 line-clamp-2 min-h-9 text-[10px] leading-5" style={{ color: ADMIN.muted }}>
                  {item.alt || "بدون متن جایگزین"}
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[9px]" style={{ color: ADMIN.muted }}>
                    {(item.size / 1024 / 1024).toFixed(2)} MB
                  </span>
                  <div className="flex items-center gap-3">
                    <button type="button" onClick={() => void editAlt(item)} aria-label="ویرایش متن جایگزین" style={{ color: ADMIN.accent }}>
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => void remove(item)} aria-label="حذف تصویر" style={{ color: ADMIN.danger }}>
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </AdminCard>
          ))}
        </div>
      )}
    </main>
  );
}
