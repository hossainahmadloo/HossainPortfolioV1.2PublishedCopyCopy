import { CalendarClock, Eye, History, ImagePlus, RotateCcw, Save, Send, Undo2 } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Editor } from "@tiptap/react";
import { blogApi, BlogApiError } from "../../lib/blog-api";
import {
  createEmptyPost,
  type BlogMedia,
  type BlogPost,
} from "../../lib/blog-types";
import {
  ADMIN,
  AdminCard,
  FieldLabel,
  StatusBadge,
  adminInputClass,
  adminTextareaClass,
} from "./AdminPrimitives";
import { RichTextEditor } from "./editor/RichTextEditor";
import { MediaPickerDialog } from "./editor/MediaPickerDialog";

type DraftPost = Partial<BlogPost> &
  ReturnType<typeof createEmptyPost> & {
    id?: string;
    version?: number;
  };

function normalizeSlugClient(value: string) {
  return value
    .normalize("NFC")
    .trim()
    .toLocaleLowerCase("fa")
    .replace(/[/?#%\\]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function parseLines(value: string) {
  return value.split("\n").map((item) => item.trim()).filter(Boolean);
}

export function AdminPostEditorPage() {
  const { id } = useParams<{ id: string }>();
  const isNew = !id;
  const navigate = useNavigate();
  const [post, setPost] = useState<DraftPost>(createEmptyPost());
  const [loading, setLoading] = useState(!isNew);
  const [saveState, setSaveState] = useState<"idle" | "dirty" | "saving" | "saved" | "error">("idle");
  const [error, setError] = useState("");
  const [mediaMode, setMediaMode] = useState<"cover" | "editor" | null>(null);
  const [scheduleAt, setScheduleAt] = useState("");
  const [revisions, setRevisions] = useState<Array<BlogPost & { revisionId: string }>>([]);
  const [showRevisions, setShowRevisions] = useState(false);
  const [slugTouched, setSlugTouched] = useState(false);
  const editorRef = useRef<Editor | null>(null);
  const autosaveReady = useRef(false);

  useEffect(() => {
    if (!id) return;
    blogApi
      .getAdminPost(id)
      .then((data) => {
        setPost(data);
        setScheduleAt(data.scheduledAt?.slice(0, 16) ?? "");
        window.setTimeout(() => {
          autosaveReady.current = true;
        }, 100);
      })
      .catch((cause) => setError(cause instanceof Error ? cause.message : "دریافت مقاله ناموفق بود."))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (isNew) autosaveReady.current = true;
  }, [isNew]);

  const mark = useCallback((changes: Partial<DraftPost>) => {
    setPost((current) => ({ ...current, ...changes }));
    if (autosaveReady.current) setSaveState("dirty");
  }, []);

  const save = useCallback(
    async (manual = true) => {
      setSaveState("saving");
      setError("");
      try {
        const payload = {
          ...post,
          slug: normalizeSlugClient(post.slug),
          autosave: !manual,
        };
        const saved =
          post.id && post.version !== undefined
            ? await blogApi.updatePost(post.id, {
                ...payload,
                version: post.version,
              })
            : await blogApi.createPost(payload);
        setPost(saved as DraftPost);
        setSaveState("saved");
        if (!post.id) navigate(`/admin/posts/${saved.id}/edit`, { replace: true });
        return saved;
      } catch (cause) {
        const message = cause instanceof Error ? cause.message : "ذخیره مقاله ناموفق بود.";
        setError(message);
        setSaveState("error");
        throw cause;
      }
    },
    [navigate, post],
  );

  useEffect(() => {
    if (saveState !== "dirty" || !post.id) return;
    const timer = window.setTimeout(() => {
      void save(false).catch(() => undefined);
    }, 1800);
    return () => window.clearTimeout(timer);
  }, [post, post.id, save, saveState]);

  useEffect(() => {
    const beforeUnload = (event: BeforeUnloadEvent) => {
      if (saveState !== "dirty" && saveState !== "saving") return;
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", beforeUnload);
    return () => window.removeEventListener("beforeunload", beforeUnload);
  }, [saveState]);

  const tagsText = useMemo(() => post.tags.join("، "), [post.tags]);
  const takeawaysText = useMemo(() => post.aiMetadata.keyTakeaways.join("\n"), [post.aiMetadata.keyTakeaways]);
  const faqText = useMemo(
    () => post.aiMetadata.faq.map((item) => `${item.question} | ${item.answer}`).join("\n"),
    [post.aiMetadata.faq],
  );
  const sourcesText = useMemo(
    () => post.aiMetadata.sources.map((item) => `${item.title} | ${item.url}`).join("\n"),
    [post.aiMetadata.sources],
  );

  async function publish() {
    try {
      const saved = await save(true);
      const published = await blogApi.transitionPost(saved.id, "published", { version: saved.version });
      setPost(published as DraftPost);
    } catch (cause) {
      if (cause instanceof BlogApiError) setError(cause.message);
    }
  }

  async function schedule() {
    if (!scheduleAt) {
      setError("زمان انتشار را انتخاب کنید.");
      return;
    }
    try {
      const saved = await save(true);
      const scheduled = await blogApi.transitionPost(saved.id, "scheduled", {
        version: saved.version,
        scheduledAt: new Date(scheduleAt).toISOString(),
      });
      setPost(scheduled as DraftPost);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "زمان‌بندی ناموفق بود.");
    }
  }

  function selectMedia(media: BlogMedia) {
    if (mediaMode === "cover") {
      mark({
        cover: {
          mediaId: media.id,
          url: media.publicUrl,
          path: media.path,
          alt: media.alt || media.fileName,
          width: media.width,
          height: media.height,
        },
      });
    } else {
      editorRef.current?.chain().focus().setImage({
        src: media.publicUrl,
        alt: media.alt || media.fileName,
        title: media.alt || media.fileName,
      }).run();
    }
  }

  async function toggleRevisions() {
    const next = !showRevisions;
    setShowRevisions(next);
    if (next && post.id) {
      setRevisions(await blogApi.listRevisions(post.id));
    }
  }

  async function restoreRevision(revisionId: string) {
    if (!post.id || !window.confirm("این نسخه بازیابی شود؟ وضعیت فعلی ابتدا در تاریخچه ذخیره خواهد شد.")) return;
    const restored = await blogApi.restoreRevision(post.id, revisionId);
    setPost(restored as DraftPost);
    setShowRevisions(false);
    setSaveState("saved");
  }

  if (loading) {
    return <div className="p-10 text-center text-sm" style={{ color: ADMIN.muted }}>در حال دریافت مقاله…</div>;
  }

  return (
    <>
      <main className="mx-auto max-w-[1500px] p-4 md:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div>
              <h1 className="text-xl font-bold">{isNew ? "مقاله جدید" : post.title || "ویرایش مقاله"}</h1>
              <div className="mt-1 flex items-center gap-2">
                <StatusBadge status={post.status} />
                <span className="text-[10px]" style={{ color: saveState === "error" ? ADMIN.danger : ADMIN.muted }}>
                  {saveState === "dirty" ? "ذخیره‌نشده" : saveState === "saving" ? "در حال ذخیره…" : saveState === "saved" ? "ذخیره شد" : ""}
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {post.id && (
              <button type="button" onClick={() => window.open(`/admin/posts/${post.id}/preview`, "_blank")} className="inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-xs" style={{ borderColor: ADMIN.border }}>
                <Eye className="h-4 w-4" /> پیش‌نمایش
              </button>
            )}
            <button type="button" onClick={() => void save(true)} className="inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-xs" style={{ borderColor: ADMIN.border }}>
              <Save className="h-4 w-4" /> ذخیره
            </button>
            <button type="button" onClick={() => void publish()} className="inline-flex h-9 items-center gap-2 rounded-lg px-4 text-xs font-semibold" style={{ background: ADMIN.accent, color: "#fff" }}>
              <Send className="h-4 w-4" /> انتشار
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-5 rounded-lg px-4 py-3 text-xs" style={{ background: "rgba(239,119,119,.1)", color: ADMIN.danger }}>
            {error}
          </div>
        )}

        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-5">
            <AdminCard className="p-5">
              <FieldLabel htmlFor="post-title">عنوان مقاله</FieldLabel>
              <input
                id="post-title"
                value={post.title}
                onChange={(event) => {
                  const title = event.target.value;
                  mark({
                    title,
                    ...(!slugTouched ? { slug: normalizeSlugClient(title) } : {}),
                    ...(!post.seo.title ? { seo: { ...post.seo, title } } : {}),
                  });
                }}
                className="w-full bg-transparent text-3xl font-bold leading-relaxed outline-none placeholder:text-[#444]"
                placeholder="عنوان مقاله…"
              />
            </AdminCard>

            {post.id && (
              <AdminCard className="p-5">
                <button type="button" onClick={() => void toggleRevisions()} className="flex w-full items-center justify-between text-sm font-bold">
                  <span className="inline-flex items-center gap-2"><History className="h-4 w-4" /> تاریخچه نسخه‌ها</span>
                  <span style={{ color: ADMIN.muted }}>{showRevisions ? "−" : "+"}</span>
                </button>
                {showRevisions && (
                  <div className="mt-4 max-h-72 space-y-2 overflow-y-auto">
                    {revisions.length === 0 ? (
                      <div className="py-5 text-center text-xs" style={{ color: ADMIN.muted }}>هنوز نسخه‌ای ثبت نشده است.</div>
                    ) : (
                      revisions.map((revision) => (
                        <div key={revision.revisionId} className="flex items-center justify-between gap-3 rounded-lg p-3" style={{ background: ADMIN.panelAlt, border: `1px solid ${ADMIN.border}` }}>
                          <div>
                            <div className="text-[11px] font-semibold">{revision.title || "بدون عنوان"}</div>
                            <div className="mt-1 text-[9px]" style={{ color: ADMIN.muted }}>
                              {new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeStyle: "short" }).format(new Date(revision.updatedAt))}
                            </div>
                          </div>
                          <button type="button" onClick={() => void restoreRevision(revision.revisionId)} className="inline-flex items-center gap-1 text-[10px]" style={{ color: ADMIN.accent }}>
                            <RotateCcw className="h-3.5 w-3.5" /> بازیابی
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </AdminCard>
            )}
            <RichTextEditor
              content={post.content}
              onChange={(content) => mark({ content })}
              onOpenMedia={() => setMediaMode("editor")}
              onReady={(editor) => {
                editorRef.current = editor;
              }}
            />
            <AdminCard className="p-5">
              <FieldLabel htmlFor="post-excerpt">خلاصه مقاله</FieldLabel>
              <textarea id="post-excerpt" value={post.excerpt} onChange={(event) => mark({ excerpt: event.target.value })} className={adminTextareaClass} style={{ borderColor: ADMIN.border }} placeholder="خلاصه‌ای که در کارت مقاله و نتایج جستجو نمایش داده می‌شود…" />
            </AdminCard>
          </div>

          <div className="space-y-4">
            <AdminCard className="p-5">
              <h2 className="mb-4 text-sm font-bold">انتشار</h2>
              <div>
                <FieldLabel htmlFor="schedule">زمان انتشار</FieldLabel>
                <input id="schedule" type="datetime-local" value={scheduleAt} onChange={(event) => setScheduleAt(event.target.value)} className={adminInputClass} style={{ borderColor: ADMIN.border }} />
              </div>
              <button type="button" onClick={() => void schedule()} className="mt-3 inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg border text-xs" style={{ borderColor: ADMIN.border }}>
                <CalendarClock className="h-4 w-4" /> زمان‌بندی
              </button>
              {post.id && post.status !== "draft" && (
                <button type="button" onClick={() => void blogApi.transitionPost(post.id!, "unpublish", { version: post.version }).then((data) => setPost(data as DraftPost))} className="mt-2 inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg text-xs" style={{ color: ADMIN.danger }}>
                  <Undo2 className="h-4 w-4" /> بازگرداندن به پیش‌نویس
                </button>
              )}
            </AdminCard>

            <AdminCard className="p-5">
              <h2 className="mb-4 text-sm font-bold">مشخصات</h2>
              <div className="space-y-4">
                <div>
                  <FieldLabel htmlFor="post-slug">اسلاگ فارسی</FieldLabel>
                  <input id="post-slug" dir="ltr" value={post.slug} onChange={(event) => { setSlugTouched(true); mark({ slug: normalizeSlugClient(event.target.value) }); }} className={adminInputClass} style={{ borderColor: ADMIN.border }} />
                </div>
                <div>
                  <FieldLabel htmlFor="post-category">دسته‌بندی</FieldLabel>
                  <input id="post-category" value={post.category} onChange={(event) => mark({ category: event.target.value })} className={adminInputClass} style={{ borderColor: ADMIN.border }} />
                </div>
                <div>
                  <FieldLabel htmlFor="post-tags">تگ‌ها با ویرگول</FieldLabel>
                  <input id="post-tags" value={tagsText} onChange={(event) => mark({ tags: event.target.value.split(/[،,]/).map((item) => item.trim()).filter(Boolean) })} className={adminInputClass} style={{ borderColor: ADMIN.border }} />
                </div>
                <label className="flex items-center gap-2 text-xs">
                  <input type="checkbox" checked={post.featured} onChange={(event) => mark({ featured: event.target.checked })} />
                  مقاله ویژه
                </label>
              </div>
            </AdminCard>

            <AdminCard className="p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-sm font-bold">تصویر کاور</h2>
                <button type="button" onClick={() => setMediaMode("cover")} className="inline-flex items-center gap-1 text-[10px]" style={{ color: ADMIN.accent }}>
                  <ImagePlus className="h-3.5 w-3.5" /> انتخاب تصویر
                </button>
              </div>
              {post.cover ? (
                <div>
                  <img src={post.cover.url} alt={post.cover.alt} className="aspect-video w-full rounded-lg object-cover" />
                  <input value={post.cover.alt} onChange={(event) => mark({ cover: post.cover ? { ...post.cover, alt: event.target.value } : null })} className={`${adminInputClass} mt-3`} style={{ borderColor: ADMIN.border }} placeholder="متن جایگزین" />
                </div>
              ) : (
                <button type="button" onClick={() => setMediaMode("cover")} className="flex aspect-video w-full items-center justify-center rounded-lg border border-dashed" style={{ borderColor: ADMIN.border, color: ADMIN.muted }}>
                  انتخاب کاور
                </button>
              )}
            </AdminCard>

            <AdminCard className="p-5">
              <h2 className="mb-4 text-sm font-bold">SEO</h2>
              <div className="space-y-4">
                <div>
                  <FieldLabel htmlFor="seo-title">عنوان SEO</FieldLabel>
                  <input id="seo-title" value={post.seo.title} onChange={(event) => mark({ seo: { ...post.seo, title: event.target.value } })} className={adminInputClass} style={{ borderColor: ADMIN.border }} />
                </div>
                <div>
                  <FieldLabel htmlFor="seo-description">توضیحات SEO</FieldLabel>
                  <textarea id="seo-description" value={post.seo.description} onChange={(event) => mark({ seo: { ...post.seo, description: event.target.value } })} className={adminTextareaClass} style={{ borderColor: ADMIN.border }} />
                </div>
                <label className="flex items-center gap-2 text-xs">
                  <input type="checkbox" checked={post.seo.noIndex} onChange={(event) => mark({ seo: { ...post.seo, noIndex: event.target.checked } })} />
                  عدم ایندکس
                </label>
              </div>
            </AdminCard>

            <AdminCard className="p-5">
              <h2 className="mb-4 text-sm font-bold">بهینه‌سازی موتورهای AI</h2>
              <div className="space-y-4">
                <div>
                  <FieldLabel htmlFor="ai-summary">خلاصه AI</FieldLabel>
                  <textarea id="ai-summary" value={post.aiMetadata.summary} onChange={(event) => mark({ aiMetadata: { ...post.aiMetadata, summary: event.target.value } })} className={adminTextareaClass} style={{ borderColor: ADMIN.border }} />
                </div>
                <div>
                  <FieldLabel htmlFor="ai-takeaways">نکات کلیدی، هر خط یک مورد</FieldLabel>
                  <textarea id="ai-takeaways" value={takeawaysText} onChange={(event) => mark({ aiMetadata: { ...post.aiMetadata, keyTakeaways: parseLines(event.target.value) } })} className={adminTextareaClass} style={{ borderColor: ADMIN.border }} />
                </div>
                <div>
                  <FieldLabel htmlFor="ai-faq">FAQ، فرمت: سوال | پاسخ</FieldLabel>
                  <textarea id="ai-faq" value={faqText} onChange={(event) => mark({ aiMetadata: { ...post.aiMetadata, faq: parseLines(event.target.value).map((line) => { const [question, ...answer] = line.split("|"); return { question: question.trim(), answer: answer.join("|").trim() }; }).filter((item) => item.question && item.answer) } })} className={adminTextareaClass} style={{ borderColor: ADMIN.border }} />
                </div>
                <div>
                  <FieldLabel htmlFor="ai-sources">منابع، فرمت: عنوان | URL</FieldLabel>
                  <textarea id="ai-sources" value={sourcesText} onChange={(event) => mark({ aiMetadata: { ...post.aiMetadata, sources: parseLines(event.target.value).map((line) => { const [title, ...url] = line.split("|"); return { title: title.trim(), url: url.join("|").trim() }; }).filter((item) => item.title && item.url) } })} className={adminTextareaClass} style={{ borderColor: ADMIN.border }} />
                </div>
              </div>
            </AdminCard>
          </div>
        </div>
      </main>

      <MediaPickerDialog
        open={mediaMode !== null}
        onClose={() => setMediaMode(null)}
        onSelect={selectMedia}
      />
    </>
  );
}
