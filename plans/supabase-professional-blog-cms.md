# برنامهٔ ساخت CMS حرفه‌ای و بلاگ متصل به Supabase

## 1. هدف

افزودن یک سیستم کامل وبلاگ به پورتفولیوی فعلی با سه خروجی اصلی:

1. پنل CMS حرفه‌ای برای ورود مدیر، ساخت، ویرایش، پیش‌نمایش، زمان‌بندی و انتشار مقاله.
2. صفحات عمومی بلاگ با قالب تیره و زبان بصری هماهنگ با پروژه.
3. اتصال کامل Auth، محتوا و تصاویر به Supabase و Edge Function موجود.

نسخهٔ اول فارسی و راست‌چین است، اما مدل داده برای اضافه‌شدن زبان انگلیسی در آینده آماده می‌ماند.

## 2. تصمیم‌های قطعی محصول

- معماری: CMS اختصاصی داخل همین React/Vite app.
- Backend: Supabase Edge Function + KV Store موجود.
- Auth: ایمیل و رمز عبور، فقط یک مدیر، بدون ثبت‌نام عمومی.
- Editor: Rich Text حرفه‌ای مبتنی بر TipTap.
- انتشار: Draft، Autosave، Preview خصوصی، Publish، Schedule، Unpublish و Trash.
- رسانه: Supabase Storage با Media Library و قابلیت استفاده مجدد از تصاویر.
- قالب عمومی: تم اصلی تیرهٔ پروژه.
- قالب CMS: تم تیره، حرفه‌ای و هم‌خانواده با طراحی پروژه؛ نه کپی مستقیم صفحات عمومی.
- زبان نسخه اول: فارسی.
- Slug: فارسی، قابل ویرایش و یکتا.
- بلاگ عمومی: کاور، خلاصه، دسته‌بندی، تگ، جستجو، مقاله ویژه، زمان مطالعه، مطالب مرتبط، SEO و Open Graph.
- دیدگاه و خبرنامه در نسخه اول وجود ندارند.
- SEO: کامل در محدودیت SPA فعلی.
- GEO/AEO: خروجی مخصوص موتورهای AI، `llms.txt`، Feedهای ساخت‌یافته، FAQ، نکات کلیدی، منابع و JSON-LD.
- متادیتای AI به‌صورت دستی و اختیاری در CMS وارد می‌شود؛ هیچ API هوش مصنوعی خارجی در نسخه اول لازم نیست.

## 3. وضعیت فعلی پروژه

- React 18 + Vite 6 + React Router 6.
- صفحات فعلی:
  - `/`
  - `/case/:slug`
  - `/about`
  - `/works`
- Backend قبلی وجود نداشت، اما Supabase اکنون متصل است.
- فایل‌های ایجادشده:
  - `supabase/functions/server/index.tsx`
  - `supabase/functions/server/kv_store.tsx`
  - `utils/supabase/info.tsx`
- Prefix فعلی Edge Function:
  - `/make-server-9cc30208`
- `kv_store.tsx` خودکار است و نباید تغییر کند.
- جدول KV موجود:
  - `kv_store_9cc30208`
- UI primitives موجود شامل Button، Input، Textarea، Dialog، Select، Table، Tabs، Sheet، Dropdown، Tooltip، Skeleton و Form است.
- Supabase JS در Frontend نصب نیست و باید اضافه شود.
- هیچ Rich Text Editor فعلی وجود ندارد.

## 4. محدودیت‌ها و مرزهای نسخه اول

- Make و این CMS برای نگهداری اطلاعات بسیار حساس یا PII گسترده طراحی نمی‌شوند.
- تنها اطلاعات شخصی مورد نیاز، ایمیل مدیر Supabase Auth است.
- محتوای بلاگ و تصاویر، داده عمومی محسوب می‌شوند.
- SSR در معماری فعلی وجود ندارد؛ بنابراین Social Preview بعضی پلتفرم‌ها ممکن است متادیتای Client-side را کامل نخواند.
- برای کاهش این محدودیت، Feed، Sitemap، JSON API و `llms.txt` از Edge Function ارائه می‌شوند.
- تضمین کامل Social Preview نیازمند معماری SSR/Prerender جداست و خارج از محدوده نسخه اول است.

## 5. معماری کلان

```text
Public Blog / CMS UI
        ↓
Frontend Supabase Client
  ├─ Supabase Auth: login/session/logout
  └─ Bearer access token
        ↓
Supabase Edge Function (Hono)
  ├─ Public Blog API
  ├─ Protected CMS API
  ├─ Validation & authorization
  ├─ KV Store access
  └─ Supabase Storage access
        ↓
KV Store + blog-media bucket
```

### مرز امنیتی

- Frontend فقط `projectId` و `publicAnonKey` را استفاده می‌کند.
- `SUPABASE_SERVICE_ROLE_KEY` فقط داخل Edge Function باقی می‌ماند.
- همه endpointهای `/cms/*` باید Bearer token را verify کنند.
- پس از verify، ایمیل کاربر باید با متغیر امن `CMS_ADMIN_EMAIL` برابر باشد.
- endpointهای عمومی فقط مقالات قابل انتشار را برمی‌گردانند.
- Frontend نباید مستقیماً جدول KV یا Storage write API را با anon key فراخوانی کند.

## 6. راه‌اندازی Auth و مدیر

### تنظیمات Supabase

1. در Supabase Authentication یک کاربر مدیر با ایمیل و رمز ساخته شود.
2. ثبت‌نام عمومی غیرفعال بماند.
3. `CMS_ADMIN_EMAIL` از طریق Make Environment/Secrets تنظیم شود؛ مقدار در کد Hardcode نشود.
4. CMS هیچ صفحه Sign-up یا Forgot Password عمومی در نسخه اول ندارد.
5. Login خطاهای عمومی نمایش دهد و مشخص نکند یک ایمیل در سیستم وجود دارد یا نه.

### رفتار Session

- Frontend client با `@supabase/supabase-js` ساخته شود.
- AuthProvider وضعیت session را مدیریت کند.
- session در refresh بازیابی شود.
- routeهای Admin با `ProtectedAdminRoute` محافظت شوند.
- انقضای session یا پاسخ 401 باعث خروج امن و انتقال به `/admin/login` شود.
- Logout session را پاک و کاربر را به Login منتقل کند.

## 7. وابستگی‌های جدید

### Frontend

- `@supabase/supabase-js`
- `@tiptap/react`
- `@tiptap/starter-kit`
- `@tiptap/extension-link`
- `@tiptap/extension-image`
- `@tiptap/extension-placeholder`
- `@tiptap/extension-text-align`
- `dompurify`

در صورت نیاز به TypeScript typings:

- `@types/dompurify` فقط اگر نسخه نصب‌شده typings داخلی نداشته باشد.

### Edge Function

- `jsr:@supabase/supabase-js` یا نسخه موجود سازگار با `kv_store.tsx`
- `npm:zod` برای validation درخواست‌ها

وابستگی Editor دیگری اضافه نشود.

## 8. مدل داده

### 8.1 Post

هر مقاله در کلید زیر ذخیره می‌شود:

```text
cms:post:{postId}
```

ساختار:

```ts
type PostStatus =
  | "draft"
  | "scheduled"
  | "published"
  | "archived"
  | "trashed";

type BlogPost = {
  id: string;
  version: number;

  locale: "fa";
  translationGroupId: string | null;

  title: string;
  slug: string;
  excerpt: string;
  content: TiptapDocument;

  cover: {
    mediaId: string;
    url: string;
    path: string;
    alt: string;
    width?: number;
    height?: number;
  } | null;

  category: string;
  tags: string[];
  featured: boolean;

  status: PostStatus;
  publishedAt: string | null;
  scheduledAt: string | null;
  trashedAt: string | null;

  author: {
    name: string;
    title: string;
  };

  seo: {
    title: string;
    description: string;
    canonicalUrl: string | null;
    noIndex: boolean;
  };

  aiMetadata: {
    summary: string;
    keyTakeaways: string[];
    faq: Array<{ question: string; answer: string }>;
    sources: Array<{ title: string; url: string }>;
  };

  readingMinutes: number;
  wordCount: number;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
};
```

### 8.2 Slug index

```text
cms:slug:fa:{encodedNormalizedSlug} → postId
```

قواعد Slug فارسی:

- Unicode با NFC normalize شود.
- فاصله و چند Dash متوالی به یک `-` تبدیل شوند.
- ابتدا و انتهای Dash حذف شود.
- `/`, `?`, `#`, `%` و کاراکترهای کنترل رد شوند.
- Slug خالی پذیرفته نشود.
- یکتایی در Create و Update سمت سرور بررسی شود.
- تغییر Slug، index قبلی را حذف و index جدید را ثبت کند.
- URL در Router با `decodeURIComponent` و در API با encoding امن مدیریت شود.

### 8.3 Revision

```text
cms:revision:{postId}:{timestamp}
```

- قبل از Publish، Unpublish، Restore و Manual Save snapshot ایجاد شود.
- Autosave هر بار Revision نسازد.
- حداکثر 20 Revision برای هر مقاله نگه داشته شود.
- Restore یک Revision باید ابتدا از وضعیت فعلی snapshot بگیرد.

### 8.4 Media

```text
cms:media:{mediaId}
```

```ts
type MediaItem = {
  id: string;
  path: string;
  publicUrl: string;
  fileName: string;
  mimeType: string;
  size: number;
  width?: number;
  height?: number;
  alt: string;
  createdAt: string;
  createdBy: string;
  deletedAt: string | null;
};
```

### 8.5 Settings

```text
cms:settings
```

شامل:

- نام نویسنده
- عنوان نویسنده
- عنوان بلاگ
- توضیح بلاگ
- تعداد مقاله در هر صفحه
- تنظیمات پیش‌فرض SEO
- URL اصلی سایت

## 9. وضعیت انتشار و قوانین Public

مقاله Public است اگر یکی از شرایط زیر برقرار باشد:

1. `status === "published"` و `publishedAt <= now`
2. `status === "scheduled"` و `scheduledAt <= now`

نیازی به Cron Job برای انتشار زمان‌بندی‌شده نیست؛ Public API وضعیت مؤثر را با زمان فعلی محاسبه می‌کند.

### عملیات CMS

- Save draft
- Autosave draft
- Preview
- Publish now
- Schedule
- Reschedule
- Unpublish → Draft
- Archive
- Move to trash
- Restore from trash
- Delete permanently با Confirmation صریح
- Duplicate post با Slug جدید و وضعیت Draft

## 10. API قرارداد Edge Function

همه مسیرها زیر Prefix فعلی باشند:

```text
/make-server-9cc30208
```

### 10.1 Public API

#### فهرست مقالات

```http
GET /blog/posts?page=1&pageSize=9&category=&tag=&query=&featured=
```

Response:

```ts
{
  items: PostSummary[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}
```

فقط مقاله‌های Public، بدون `content` کامل.

#### دریافت مقاله با Slug

```http
GET /blog/posts/:encodedSlug
```

- 404 برای Draft، Trash، آینده یا Slug ناموجود.
- شامل Content کامل، FAQ، Sources و Related Posts.

#### Taxonomy

```http
GET /blog/categories
GET /blog/tags
```

#### خروجی‌های ماشین‌خوان

```http
GET /blog/rss.xml
GET /blog/feed.json
GET /blog/sitemap.xml
GET /blog/llms.txt
GET /blog/llms-full.txt
```

### 10.2 Authenticated CMS API

تمام مسیرهای زیر Authorization Bearer می‌خواهند:

```http
GET    /cms/me
GET    /cms/posts
GET    /cms/posts/:id
POST   /cms/posts
PUT    /cms/posts/:id
POST   /cms/posts/:id/publish
POST   /cms/posts/:id/schedule
POST   /cms/posts/:id/unpublish
POST   /cms/posts/:id/archive
POST   /cms/posts/:id/trash
POST   /cms/posts/:id/restore
POST   /cms/posts/:id/duplicate
DELETE /cms/posts/:id/permanent
GET    /cms/posts/:id/revisions
POST   /cms/posts/:id/revisions/:revisionId/restore

GET    /cms/media
POST   /cms/media
PUT    /cms/media/:id
DELETE /cms/media/:id

GET    /cms/settings
PUT    /cms/settings
```

### API conventions

- موفق: `{ data, error: null }`
- خطا: `{ data: null, error: { code, message, field? } }`
- 400 برای validation
- 401 برای token نامعتبر/منقضی
- 403 برای کاربر غیرمجاز
- 404 برای منبع ناموجود
- 409 برای Slug تکراری یا Version conflict
- 413 برای فایل بزرگ
- 415 برای MIME نامعتبر
- Admin responseها `Cache-Control: no-store`
- Public list/detail:
  - `Cache-Control: public, max-age=60, stale-while-revalidate=300`

## 11. پیاده‌سازی Edge Function

فایل:

```text
supabase/functions/server/index.tsx
```

مسئولیت‌ها:

1. حفظ Health endpoint فعلی.
2. نگه‌داشتن CORS برای درخواست‌های Bearer-based.
3. ایجاد helperهای زیر داخل فایل‌های جدید مجاور، بدون تغییر `kv_store.tsx`:
   - `auth.ts`
   - `posts.ts`
   - `media.ts`
   - `validation.ts`
   - `feeds.ts`
4. verify کردن token با Supabase Auth.
5. مقایسه email با `CMS_ADMIN_EMAIL`.
6. validation تمام payloadها با Zod.
7. نگهداری Slug index.
8. محاسبه word count و reading time سمت سرور.
9. Sanitization دفاعی URLها، filename و taxonomy.
10. ایجاد feedها فقط از مقالات Public.

بعد از تغییر Edge Function، Deploy مجدد از Make Settings الزامی است.

## 12. Storage و Media Library

### Bucket

- Bucket: `blog-media`
- نوع: Public
- ساخت Lazy و idempotent در Edge Function یا setup endpoint محافظت‌شده.

### مسیر فایل

```text
blog/{year}/{month}/{uuid}-{safe-file-name}
```

### فایل‌های مجاز

- JPEG
- PNG
- WebP
- AVIF

SVG برای جلوگیری از XSS در نسخه اول پذیرفته نشود.

### محدودیت

- حداکثر 8MB برای هر تصویر.
- Alt text در زمان استفاده به‌عنوان Cover یا Image block الزامی باشد.
- Media Library قابلیت‌های زیر را داشته باشد:
  - Grid
  - Search by filename/alt
  - Upload
  - انتخاب تصویر
  - ویرایش Alt
  - Copy URL
  - Soft delete
- حذف دائمی فایل فقط وقتی مجاز باشد که هیچ Post به آن reference ندهد.

## 13. ساختار Frontend

### فایل‌های پایه

```text
src/app/lib/supabase.ts
src/app/lib/blog-api.ts
src/app/lib/blog-types.ts
src/app/lib/slug.ts
src/app/contexts/AdminAuthContext.tsx
src/app/components/admin/ProtectedAdminRoute.tsx
```

### صفحات عمومی

```text
src/app/components/blog/BlogIndexPage.tsx
src/app/components/blog/BlogPostPage.tsx
src/app/components/blog/BlogCard.tsx
src/app/components/blog/BlogFilters.tsx
src/app/components/blog/BlogSeo.tsx
src/app/components/blog/ArticleRenderer.tsx
src/app/components/blog/RelatedPosts.tsx
```

### صفحات CMS

```text
src/app/components/admin/AdminLoginPage.tsx
src/app/components/admin/AdminLayout.tsx
src/app/components/admin/AdminDashboardPage.tsx
src/app/components/admin/AdminPostsPage.tsx
src/app/components/admin/AdminPostEditorPage.tsx
src/app/components/admin/AdminPostPreviewPage.tsx
src/app/components/admin/AdminMediaPage.tsx
src/app/components/admin/AdminSettingsPage.tsx
```

### Editor

```text
src/app/components/admin/editor/RichTextEditor.tsx
src/app/components/admin/editor/EditorToolbar.tsx
src/app/components/admin/editor/EditorBubbleMenu.tsx
src/app/components/admin/editor/ImagePickerDialog.tsx
src/app/components/admin/editor/SeoPanel.tsx
src/app/components/admin/editor/AiMetadataPanel.tsx
src/app/components/admin/editor/PublishPanel.tsx
```

## 14. Routeها

### Public

```text
/blog
/blog/:slug
```

### Admin

```text
/admin/login
/admin
/admin/posts
/admin/posts/new
/admin/posts/:id/edit
/admin/posts/:id/preview
/admin/media
/admin/settings
```

### Route behavior

- `/admin/login` در صورت session معتبر به `/admin` redirect شود.
- سایر Admin routeها با `ProtectedAdminRoute` محافظت شوند.
- Preview فقط با session مدیر در دسترس باشد.
- Slug فارسی با URL encoding امن خوانده شود.
- route wildcard فعلی نباید مسیرهای Blog/Admin را به Home redirect کند.

## 15. CMS UI و تجربه کاربری

### 15.1 Login

- فرم ایمیل و رمز
- نمایش/مخفی‌کردن رمز
- Loading state
- خطای عمومی
- بدون Sign-up
- بدون Social login

### 15.2 Admin Layout

- Sidebar تیره با:
  - داشبورد
  - مقالات
  - رسانه
  - تنظیمات
  - مشاهده سایت
  - خروج
- Header شامل Breadcrumb و وضعیت Autosave.
- Responsive:
  - Desktop sidebar
  - Mobile drawer

### 15.3 Dashboard

- تعداد Draft
- Published
- Scheduled
- Trash
- آخرین مقالات ویرایش‌شده
- CTA ساخت مقاله

آمار بازدید در نسخه اول وجود ندارد چون Analytics backend تعریف نشده است.

### 15.4 Posts list

- Search
- فیلتر وضعیت
- فیلتر دسته‌بندی
- Sort بر اساس Updated/Published/Title
- Pagination
- Quick actions:
  - Edit
  - Preview
  - Duplicate
  - Publish/Unpublish
  - Trash

### 15.5 Post editor

چیدمان Desktop:

- ستون اصلی:
  - عنوان
  - Editor
  - خلاصه
- Sidebar:
  - وضعیت انتشار
  - Slug
  - Cover
  - Category/Tags
  - SEO
  - AI metadata

Mobile:

- Sidebar به Accordion/Sheet تبدیل شود.

### TipTap قابلیت‌ها

- Paragraph
- H2/H3/H4
- Bold
- Italic
- Strike
- Inline code
- Code block
- Ordered/unordered list
- Blockquote
- Link
- Divider
- Undo/redo
- Text alignment
- Image block
- Callout
- Keyboard shortcuts
- Placeholder

Raw HTML node فعال نشود.

### Image block

- انتخاب از Media Library
- Alt
- Caption
- Alignment
- عرض محدود
- حذف

### Autosave

- Debounce حدود 2 ثانیه بعد از آخرین تغییر.
- فقط برای Post دارای ID.
- Stateها:
  - Unsaved
  - Saving
  - Saved
  - Error
- `version` برای Optimistic Concurrency.
- پاسخ 409 باید Conflict UI نمایش دهد و خودکار overwrite نکند.
- قبل از خروج با تغییر ذخیره‌نشده Warning نمایش داده شود.

## 16. قالب عمومی بلاگ

### 16.1 Blog Index

- SharedNavbar یا Navbar هماهنگ با تم اصلی.
- Hero کوچک با عنوان و توضیح بلاگ.
- Featured article.
- Search input.
- Category chips.
- Post grid.
- Pagination.
- Loading skeleton.
- Empty state.
- Error retry.

### 16.2 Blog Card

- Cover
- Category
- Title
- Excerpt
- تاریخ فارسی با `Intl.DateTimeFormat("fa-IR")`
- زمان مطالعه
- Tags محدود

### 16.3 Blog Post

- Breadcrumb
- Category
- H1
- Excerpt
- تاریخ انتشار/به‌روزرسانی
- زمان مطالعه
- Cover
- Table of contents از Headingهای محتوا
- Article body
- Key Takeaways در صورت وجود
- FAQ در صورت وجود
- Sources در صورت وجود
- Tags
- Copy link
- Related posts
- CTA بازگشت به بلاگ

### Responsive و خوانایی

- عرض متن مقاله حدود 680 تا 760px.
- line-height مناسب فارسی.
- Heading hierarchy صحیح.
- تصاویر responsive.
- Code block قابل scroll افقی.
- Sticky TOC فقط در Desktop و بدون مسدودکردن محتوا.

## 17. ادغام با کل پروژه

لینک «بلاگ» باید در مسیرهای اصلی پروژه اضافه شود:

- `SharedNavbar`
- Navbar تم اصلی در `PortfolioTemplate`
- Handwriting template
- Notebook template
- Bauhaus template
- Editorial template
- About
- Works
- Case study pages از طریق SharedNavbar

برای جلوگیری از تکرار callback، route navigation به Blog در props مشترک یا wrapper مناسب استاندارد شود.

CMS در Navbar عمومی نمایش داده نشود.

## 18. SEO در SPA

کامپوننت `BlogSeo` در mount/update:

- `document.title`
- Meta description
- Canonical link
- Open Graph:
  - `og:type=article`
  - `og:title`
  - `og:description`
  - `og:image`
  - `og:url`
- Twitter card
- `article:published_time`
- `article:modified_time`
- `article:tag`
- Robots noindex برای Preview و Admin

در unmount باید tagهای داینامیک متعلق به صفحه پاک یا reset شوند.

### JSON-LD

- `Blog`
- `BlogPosting`
- `BreadcrumbList`
- `Person`
- `FAQPage` در صورت وجود FAQ

مقادیر JSON-LD فقط از فیلدهای sanitize‌شده ساخته شوند.

## 19. GEO/AEO و دیده‌شدن در موتورهای AI

### محتوای ساخت‌یافته

CMS فیلدهای اختیاری زیر را ارائه دهد:

- AI Summary
- Key Takeaways
- FAQ
- Sources

### خروجی‌ها

- `/blog/llms.txt`
  - معرفی سایت و نویسنده
  - لینک Feed و Sitemap
  - فهرست مقالات مهم
- `/blog/llms-full.txt`
  - عنوان، URL، خلاصه AI و نکات کلیدی تمام مقالات Public
- `/blog/feed.json`
  - JSON Feed کامل
- `/blog/rss.xml`
- `/blog/sitemap.xml`

### فایل ثابت اصلی

در `public/llms.txt` یک فایل کوچک ثابت قرار گیرد که به endpointهای داینامیک Edge Function اشاره کند. با این روش انتشار مقاله جدید نیازمند Deploy مجدد فایل ثابت نیست.

### اصول محتوایی

- HTML semantic: `article`, `header`, `nav`, `section`, `time`.
- فقط یک H1 در صفحه مقاله.
- Headingها ترتیب منطقی داشته باشند.
- FAQ قابل مشاهده در خود صفحه باشد، نه فقط JSON-LD.
- Sources به‌صورت لینک واقعی و قابل مشاهده نمایش داده شوند.
- Summary و Key Takeaways در API و صفحه عمومی قابل دسترسی باشند.
- API عمومی پاسخ JSON تمیز و بدون markup مدیریتی بدهد.

## 20. Render امن محتوای مقاله

- منبع اصلی محتوا TipTap JSON است.
- Public renderer فقط nodeهای allowlist‌شده را رندر کند.
- Raw HTML پشتیبانی نشود.
- URLهای Link فقط پروتکل‌های امن `https`, `http`, `mailto` داشته باشند.
- اگر HTML تولید می‌شود، قبل از render با DOMPurify sanitize شود.
- `dangerouslySetInnerHTML` بدون Sanitization ممنوع است.
- تصاویر فقط از URLهای معتبر Storage یا URLهای امن پذیرفته شوند.

## 21. Failure Modes و رفتار خطا

### Auth

- Token منقضی → logout و redirect.
- کاربر Auth شده ولی email غیرمجاز → 403 و logout.
- Login اشتباه → خطای عمومی.

### Editor

- Autosave شکست خورد → متن در UI باقی بماند، Error state و Retry.
- Conflict نسخه → overwrite ممنوع؛ انتخاب Reload یا Duplicate.
- Refresh هنگام Draft ذخیره‌نشده → browser warning.

### Slug

- Slug تکراری → خطای inline.
- Slug تغییرکرده → index قدیمی پاک شود.
- Slug نامعتبر → 400.

### Media

- MIME/Size نامعتبر → پیش از Upload و سمت سرور رد شود.
- Upload ناقص → Media record ساخته نشود.
- حذف فایل referenced → 409.
- تصویر Load نشد → fallback بصری.

### Publish

- مقاله بدون عنوان، Slug، Excerpt، Cover alt یا Content قابل انتشار نباشد.
- Scheduled بدون زمان آینده رد شود.
- Public API مقاله Draft را هرگز برنگرداند.

### Feed

- XML escape صحیح.
- مقاله بدون Cover همچنان Feed معتبر داشته باشد.
- Slug فارسی در URLها encode شود.

## 22. ترتیب اجرای پیشنهادی

### فاز 1 — Foundation و Backend

1. نصب dependencyها.
2. ساخت Supabase client.
3. تنظیم `CMS_ADMIN_EMAIL`.
4. ساخت Auth helper.
5. تعریف Typeها و Validation.
6. پیاده‌سازی Post/Slug/Revision KV operations.
7. پیاده‌سازی Storage و Media API.
8. پیاده‌سازی Public و CMS routes.
9. Deploy Edge Function.

### فاز 2 — CMS

1. AuthProvider و Protected routes.
2. Login.
3. Admin layout.
4. Dashboard.
5. Posts list.
6. TipTap Editor.
7. Publish workflow.
8. Media Library.
9. Preview.
10. Revisions، Trash و Settings.

### فاز 3 — Public Blog

1. Blog routes.
2. Blog index.
3. Post detail.
4. Article renderer.
5. Filters/search/pagination.
6. Related posts.
7. Navigation integration در تمام Templateها.

### فاز 4 — SEO/GEO

1. Meta/Canonical/OG.
2. JSON-LD.
3. Sitemap/RSS/JSON Feed.
4. `llms.txt` و `llms-full.txt`.
5. FAQ/Takeaways/Sources rendering.

### فاز 5 — Polish

1. Responsive.
2. Loading/error/empty states.
3. Reduced motion.
4. Keyboard navigation.
5. Focus management.
6. Content readability.

## 23. معیارهای پذیرش

### CMS

- فقط مدیر Allowlist‌شده می‌تواند وارد شود.
- هیچ Sign-up عمومی وجود ندارد.
- مدیر می‌تواند مقاله جدید بسازد.
- Autosave کار می‌کند.
- Rich Text، لینک، لیست، Quote، Code، Callout و Image قابل استفاده‌اند.
- Cover و تصاویر از Media Library انتخاب می‌شوند.
- Draft قابل Preview است.
- Publish، Schedule و Unpublish کار می‌کنند.
- Slug فارسی یکتا است.
- Trash، Restore و Permanent delete کار می‌کنند.
- Revision قابل مشاهده و Restore است.

### Public Blog

- `/blog` مقالات Public را نمایش می‌دهد.
- Search، Category، Tag، Featured و Pagination کار می‌کنند.
- `/blog/:slug` مقاله صحیح را نمایش می‌دهد.
- Draft/Scheduled آینده قابل مشاهده عمومی نیست.
- مقاله زمان‌بندی‌شده پس از رسیدن زمان، بدون Deploy قابل مشاهده است.
- صفحات با ظاهر تیره و هماهنگ با پروژه هستند.
- لینک Blog در تمام Navbarهای عمومی وجود دارد.

### SEO/GEO

- Metaهای هر مقاله تغییر می‌کنند.
- Canonical درست است.
- JSON-LD معتبر است.
- Sitemap، RSS و JSON Feed معتبرند.
- `llms.txt` و `llms-full.txt` فقط مقالات Public را فهرست می‌کنند.
- FAQ و Sources هم در صفحه و هم Structured Data موجودند.

### Security

- درخواست ناشناس به `/cms/*` برابر 401.
- کاربر غیر Allowlist برابر 403.
- Service role در Frontend وجود ندارد.
- Raw HTML اجرا نمی‌شود.
- SVG upload رد می‌شود.
- فایل بزرگ رد می‌شود.
- Public API اطلاعات Draft یا metadata داخلی را نشت نمی‌دهد.

## 24. برنامهٔ Verification

### Backend

1. Health endpoint.
2. Unauthorized CMS request → 401.
3. Authenticated non-admin → 403.
4. Admin authorized → 200.
5. Create/update/get/list post.
6. Slug duplication → 409.
7. Version conflict → 409.
8. Upload MIME/size tests.
9. Publish/unpublish/schedule/trash/restore.
10. Public API visibility matrix.
11. RSS/XML/JSON validity.

### Frontend

1. Login success/failure/logout/session restore.
2. Protected route redirects.
3. Editor toolbar and keyboard shortcuts.
4. Autosave states.
5. Unsaved changes warning.
6. Media upload/select/reuse.
7. Preview draft.
8. Blog list filters/search/pagination.
9. Blog detail and related posts.
10. Persian slug direct navigation and refresh.
11. Mobile/tablet/desktop layouts.
12. Keyboard and focus navigation.
13. Reduced motion.

### Build و Runtime

- اجرای `pnpm build`.
- اجرای `git diff --check`.
- بررسی Preview status.
- بررسی Console فقط در صورت خطای مشاهده‌شده.
- تست دستی مسیرهای Public و Admin.
- بعد از تغییر Edge Function، Deploy از Make Settings و تست مجدد endpointها.

## 25. اقدامات مورد نیاز کاربر در زمان اجرا

1. ایجاد حساب مدیر در Supabase Authentication.
2. غیرفعال نگه‌داشتن ثبت‌نام عمومی.
3. تنظیم `CMS_ADMIN_EMAIL` در Make Settings/Environment.
4. Deploy مجدد Edge Function بعد از تکمیل Backend.
5. واردکردن تنظیمات پایه نویسنده و URL سایت در صفحه Settings CMS.

## 26. خارج از محدوده نسخه اول

- دیدگاه کاربران
- خبرنامه
- چند نویسنده و Role management
- Analytics بازدید مقاله
- تولید خودکار محتوا با AI خارجی
- Import مستقیم از Notion یا Obsidian
- SSR یا معماری جدا برای Social Preview تضمین‌شده
- اپلیکیشن موبایل CMS
- ویرایش هم‌زمان چند کاربر
