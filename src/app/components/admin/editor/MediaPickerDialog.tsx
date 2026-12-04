import { ImagePlus, Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { blogApi } from "../../../lib/blog-api";
import type { BlogMedia } from "../../../lib/blog-types";
import { ADMIN, adminInputClass } from "../AdminPrimitives";

export function MediaPickerDialog({
  open,
  onClose,
  onSelect,
}: {
  open: boolean;
  onClose: () => void;
  onSelect: (media: BlogMedia) => void;
}) {
  const [items, setItems] = useState<BlogMedia[]>([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (open) void blogApi.listMedia().then(setItems);
  }, [open]);

  const filtered = useMemo(() => {
    const needle = query.toLocaleLowerCase("fa").trim();
    return items.filter((item) => !needle || `${item.fileName} ${item.alt}`.toLocaleLowerCase("fa").includes(needle));
  }, [items, query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4" dir="rtl">
      <button type="button" aria-label="بستن" onClick={onClose} className="absolute inset-0 bg-black/80" />
      <div className="relative z-10 flex max-h-[82vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl" style={{ background: ADMIN.panel, border: `1px solid ${ADMIN.border}` }}>
        <div className="flex items-center justify-between border-b p-5" style={{ borderColor: ADMIN.border }}>
          <div>
            <h2 className="font-bold">انتخاب تصویر</h2>
            <p className="mt-1 text-[10px]" style={{ color: ADMIN.muted }}>تصویر را از Media Library انتخاب کنید.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="بستن"><X className="h-5 w-5" /></button>
        </div>
        <div className="relative m-4 max-w-md">
          <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2" style={{ color: ADMIN.muted }} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} className={`${adminInputClass} pr-10`} style={{ borderColor: ADMIN.border }} placeholder="جستجو…" />
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-4 pt-0">
          {filtered.length === 0 ? (
            <div className="flex min-h-72 flex-col items-center justify-center text-center">
              <ImagePlus className="h-8 w-8" style={{ color: ADMIN.muted }} />
              <p className="mt-3 text-sm" style={{ color: ADMIN.muted }}>تصویری در کتابخانه وجود ندارد.</p>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelect(item);
                    onClose();
                  }}
                  className="overflow-hidden rounded-xl text-right hover:ring-2 hover:ring-[#7792ff]"
                  style={{ background: ADMIN.panelAlt, border: `1px solid ${ADMIN.border}` }}
                >
                  <div className="aspect-[4/3]"><img src={item.publicUrl} alt={item.alt || item.fileName} className="h-full w-full object-cover" /></div>
                  <div className="truncate p-3 text-[10px]">{item.alt || item.fileName}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
