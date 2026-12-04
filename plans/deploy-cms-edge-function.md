# پلن استقرار Edge Function و رفع پیام «سرور مدیریت محتوا در دسترس نیست»

## وضعیت فعلی

- کد جدید CMS در مخزن آماده است و build فرانت‌اند موفق شده است.
- تست زنده فعلی نشان می‌دهد:
  - `/health` پاسخ `200` می‌دهد.
  - `/cms/me`، `/blog/posts`، `/blog/categories` و خروجی‌های feed پاسخ `404` می‌دهند.
- این الگو ثابت می‌کند نسخه زنده هنوز همان Edge Function قدیمیِ «فقط health» است.
- کاربر تأیید کرده که پس از تغییرات، Edge Function را Deploy نکرده است.
- بنابراین در این مرحله تغییر کد جدید لازم نیست؛ اقدام اصلی، Deploy کردن backend فعلی است.

## هدف و معیار موفقیت

- نسخه فعلی `supabase/functions/server/index.tsx` روی Function با نام `make-server-9cc30208` منتشر شود.
- endpointهای عمومی بلاگ دیگر 404 ندهند.
- `/cms/me` بدون نشست کاربر پاسخ auth استاندارد بدهد و با نشست مدیر پاسخ 200 بگیرد.
- ورود با ایمیل و رمز مدیر به `/admin` هدایت شود و پس از refresh نیز session حفظ شود.

## مراحل اجرا

### ۱. کنترل اتصال و Secret

1. وارد **Make Settings** شوید.
2. بخش **Supabase** را باز کنید و مطمئن شوید پروژه Supabase متصل است.
3. در **Secrets** وجود متغیر زیر را بررسی کنید:

   ```text
   CMS_ADMIN_EMAIL
   ```

4. مقدار آن باید دقیقاً ایمیل مدیر باشد:

   ```text
   hossain.ahmadloo@gmail.com
   ```

5. مقدار Secret نباید در سورس، چت، log یا screenshot عمومی نمایش داده شود.
6. متغیرهای `SUPABASE_URL` و `SUPABASE_SERVICE_ROLE_KEY` باید از اتصال مدیریت‌شده Supabase تأمین شوند و نباید در فایل‌های پروژه ذخیره شوند.

### ۲. Deploy کردن Edge Function

1. در همان بخش Supabase، گزینه **Deploy Edge Function** یا **Redeploy** را اجرا کنید.
2. این عملیات باید Function فعلی با نام `make-server-9cc30208` را از محتوای `supabase/functions/server/` منتشر کند.
3. تا پایان عملیات و نمایش وضعیت موفق صبر کنید.
4. Publish کردن سایت یا Refresh کردن preview جایگزین این مرحله نیست؛ frontend و Edge Function دو استقرار جدا هستند.
5. در صورت نمایش خطا، متن کامل خطای Deploy نگه داشته شود؛ بدون حدس‌زدن یا تکرار کورکورانه، رفع بعدی بر اساس همان transcript انجام می‌شود.

### ۳. تست مستقیم پس از Deploy

با URL همان Function و هدرهای `apikey` و `Authorization: Bearer <public-anon-key>` تست‌های زیر انجام شوند:

1. `GET /health`
   - انتظار: `200`
   - body: `{ "status": "ok" }`
2. `GET /blog/posts?page=1&pageSize=1`
   - انتظار: `200`
   - پاسخ envelope شامل `data.items`
3. `GET /blog/categories`
   - انتظار: `200`
4. `GET /blog/rss.xml`
   - انتظار: `200` با محتوای XML
5. `GET /cms/me` با anon token
   - انتظار: `401` JSON از منطق CMS، نه `404`

رسیدن `/cms/me` به 401 در این تست نشانه سالم بودن route است؛ چون anon token نشست مدیر نیست.

### ۴. تست ورود واقعی

1. صفحه `/admin/login` یک بار hard refresh شود.
2. ایمیل و رمز حساب مدیر Supabase وارد شوند.
3. انتظار:
   - `signInWithPassword` session معتبر بسازد.
   - درخواست `/cms/me` با access token کاربر ارسال شود.
   - ایمیل token با `CMS_ADMIN_EMAIL` تطبیق داده شود.
   - پاسخ `/cms/me` برابر 200 باشد.
   - کاربر به `/admin` هدایت شود.
4. صفحه dashboard refresh شود و session باقی بماند.
5. فهرست نوشته‌ها، رسانه‌ها و تنظیمات یک بار باز شوند تا endpointهای خصوصی smoke-test شوند.

## تشخیص خطاهای احتمالی

- **404 روی `/cms/me` یا `/blog/posts`:** نسخه جدید Edge Function منتشر نشده یا Function اشتباه Deploy شده است.
- **401 با پیام `Missing authorization header` روی مسیر عمومی:** درخواست تست بدون هدر Authorization ارسال شده است؛ کلاینت پروژه اکنون anon token را برای مسیرهای عمومی می‌فرستد.
- **401 پس از ورود:** session یا access token معتبر نیست؛ ابتدا credential و تنظیمات Supabase Auth بررسی شود.
- **403 روی `/cms/me`:** مقدار `CMS_ADMIN_EMAIL` وجود ندارد یا با ایمیل حساب واردشده تطبیق ندارد.
- **500:** تنظیمات مدیریت‌شده Supabase، KV store یا service-role environment بررسی شود و log همان درخواست خوانده شود.
- **پیام «سرور مدیریت محتوا در دسترس نیست»:** frontend نتوانسته `/cms/me` را با پاسخ معتبر تکمیل کند؛ status واقعی endpoint تعیین‌کننده مرحله بعد است.

## محدودیت و اقدام انسانی

- فشردن دکمه Deploy در Make Settings از داخل مخزن یا چت قابل انجام نیست و باید توسط کاربر انجام شود.
- پس از نمایش موفقیت Deploy، تست مستقیم endpointها دوباره اجرا می‌شود.
- تا قبل از Deploy موفق، تغییر بیشتر در فرم ورود یا auth flow مشکل 404 فعلی را حل نمی‌کند.

## خارج از محدوده

- تغییر ظاهر صفحه ورود.
- حذف ایمیل از فرم ورود.
- ساخت یا reset کردن حساب مدیر.
- تغییر اسکریپت انتشار سایت استاتیک.
- تغییر provider احراز هویت.
