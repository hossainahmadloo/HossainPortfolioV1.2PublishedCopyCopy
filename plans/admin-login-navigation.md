# برنامه افزودن ورود مدیر به منوهای عمومی

## هدف

افزودن یک مسیر واضح و یکپارچه با عنوان «ورود مدیر» به تمام منوهای عمومی سایت که کاربر را در همان تب به `/admin/login` هدایت کند، بدون نمایش عمومی یا پیش‌پرکردن ایمیل مدیر.

ایمیل مجاز مدیر:

```text
hossain.ahmadloo@gmail.com
```

این ایمیل فقط باید از طریق Secret سمت سرور با نام `CMS_ADMIN_EMAIL` کنترل شود و نباید در کد Frontend، منوی عمومی یا فرم ورود hardcode شود.

## محدوده تغییرات

### ۱. Navbar مشترک

فایل `src/app/components/SharedNavbar.tsx`:

- افزودن لینک semantic از نوع `<a href="/admin/login">` با عنوان «ورود مدیر».
- هماهنگ‌کردن تایپوگرافی، رنگ، hover و فاصله لینک با سایر آیتم‌های Navbar.
- قرار دادن لینک پیش از دکمه رزومه تا دکمه رزومه همچنان CTA انتهایی باقی بماند.
- حذف لینک تکراری «بلاگ» که هم‌اکنون دو بار در Navbar رندر می‌شود.
- عدم افزودن active state جدید؛ صفحه ورود از Navbar عمومی استفاده نمی‌کند.
- حفظ رفتار responsive فعلی SharedNavbar؛ این تغییر یک Mobile Drawer جدید ایجاد نمی‌کند.

این Navbar در بلاگ، صفحه آثار، درباره و Case Studyهایی که از SharedNavbar استفاده می‌کنند پوشش داده می‌شود.

### ۲. منوی صفحه اصلی استاندارد

فایل `src/app/components/PortfolioTemplate.tsx`:

- افزودن لینک «ورود مدیر» به `/admin/login` در منوی اصلی.
- استفاده از همان style و interaction سایر لینک‌های متنی منو.
- قرار دادن لینک پیش از دکمه رزومه.
- حذف لینک تکراری «بلاگ» موجود در همین منو.

### ۳. منوهای قالب‌های مستقل

افزودن لینک مستقیم «ورود مدیر» به `/admin/login` در تمام قالب‌هایی که Navbar مستقل دارند:

- `src/app/components/templates/HandwritingTemplate.tsx`
- `src/app/components/templates/NotebookTemplate.tsx`
- `src/app/components/templates/BauhausTemplate.tsx`
- `src/app/components/templates/EditorialTemplate.tsx`

در هر قالب:

- از `<a href="/admin/login">` استفاده شود تا مسیر بدون نیاز به callback والد قابل دسترس باشد.
- ظاهر لینک مطابق زبان بصری همان قالب باشد.
- در قالب‌های Sidebar، لینک در بخش actionهای پایین کنار «بلاگ» و پیش از رزومه قرار گیرد.
- در قالب Bauhaus، لینک در ردیف Navbar و پیش از رزومه قرار گیرد.
- لینک در همان تب باز شود و `target="_blank"` نداشته باشد.

## تنظیم حساب مدیر

- بررسی شود Backend همچنان مقدار `CMS_ADMIN_EMAIL` را از Environment دریافت می‌کند و مقایسه ایمیل به‌صورت trim‌شده و lowercase انجام می‌شود.
- مقدار Secret در Supabase/Figma Make باید برابر `hossain.ahmadloo@gmail.com` باشد.
- ایمیل در bundle کلاینت یا متن UI قرار نگیرد.
- اگر Secret فعلی قابل مشاهده نیست، مقدار آن از Settings بخش Supabase Edge Functions مجدداً روی ایمیل فوق تنظیم و Function redeploy شود.

## رفتار و حالت‌های مهم

- انتخاب «ورود مدیر» همیشه به `/admin/login` می‌رود.
- اگر مدیر از قبل session معتبر داشته باشد، منطق موجود `AdminLoginPage` او را به `/admin` منتقل می‌کند.
- اگر کاربر عادی وارد شود، کنترل موجود Backend/Auth Context دسترسی را رد می‌کند؛ وجود لینک عمومی به معنی دسترسی عمومی به CMS نیست.
- بازگشت و redirect بعد از login بر اساس منطق موجود route محافظت‌شده حفظ می‌شود.
- هیچ آدرس ایمیل یا اطلاعات حساس در Navigation نمایش داده نمی‌شود.

## راستی‌آزمایی

1. جستجوی ساختاری انجام شود تا همه Navbarهای عمومی دقیقاً یک لینک «ورود مدیر» داشته باشند و لینک تکراری «بلاگ» در `SharedNavbar` و `PortfolioTemplate` حذف شده باشد.
2. در Preview مسیرهای صفحه اصلی، `/blog` و یک صفحه عمومی دارای SharedNavbar بررسی شوند:
   - لینک دیده و قابل فوکوس با کیبورد باشد.
   - کلیک روی آن به `/admin/login` برسد.
   - استایل hover و فاصله‌ها با منوی میزبان سازگار باشد.
3. قالب‌های Handwriting، Notebook، Bauhaus و Editorial از نظر وجود لینک و حفظ layout بررسی شوند.
4. `git diff --check` اجرا شود.
5. با توجه به تغییر چند Navbar، `pnpm build` اجرا و موفقیت Build تأیید شود.
6. TypeScript فقط برای کنترل regression اجرا شود؛ خطاهای شناخته‌شده قدیمی جداگانه گزارش شوند و نباید خطای جدیدی از تغییر Navigation ایجاد شود.
7. پس از تنظیم Secret و Deploy شدن Edge Function، ورود با `hossain.ahmadloo@gmail.com` و یک حساب غیرمجاز تست شود تا اولی وارد `/admin` و دومی رد شود.

## معیار پذیرش

- همه منوهای عمومی موجود یک لینک قابل مشاهده با عنوان «ورود مدیر» دارند.
- لینک در همان تب به `/admin/login` می‌رود.
- لینک «بلاگ» در Navbarهای دارای تکرار فقط یک بار نمایش داده می‌شود.
- ایمیل مدیر در Frontend نمایش داده یا hardcode نشده است.
- دسترسی CMS همچنان فقط برای ایمیل تنظیم‌شده در `CMS_ADMIN_EMAIL` ممکن است.
- Build تولیدی بدون خطای جدید تکمیل می‌شود.
