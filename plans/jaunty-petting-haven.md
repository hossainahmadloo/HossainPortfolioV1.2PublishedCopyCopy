# Plan: تغییر کیس استادی "پرتال خدمات شهروندی" به "طراحی ایجنت برای فالو آپ"

## Context

کاربر می‌خواهد کیس استادی موجود با عنوان "پرتال خدمات شهروندی" را به کیس استادی جدید "طراحی ایجنت برای فالو آپ" تبدیل کند. این تغییر شامل موارد زیر است:

- تغییر نام، توضیحات و متریک در کارت پیش‌نمایش پورتفولیو
- اتصال به محتوای کامل کیس استادی Lead Follow-up Agent که قبلاً ایجاد شده (ID: 4)
- استفاده از کامپوننت دو ستونه‌ای اختصاصی `LeadFollowUpCaseStudy` هنگام کلیک

در حال حاضر:
- در `portfolio-data-fa.ts`، کیس استادی با ID: 3 عنوان "پرتال خدمات شهروندی" را دارد
- در `case-study-data-fa.ts`، کیس استادی با ID: 4 محتوای کامل "طراحی ایجنت برای فالو آپ" را دارد
- کامپوننت `LeadFollowUpCaseStudy.tsx` برای نمایش این کیس استادی با لی‌اوت دو ستونه ایجاد شده است

## Implementation Plan

### Step 1: تغییر داده‌های کارت پورتفولیو
**File:** `/workspaces/default/code/src/app/components/portfolio-data-fa.ts`

در آرایه `caseStudies`، آیتم با `id: 3` را به شرح زیر تغییر دهید:

```typescript
{
  id: 4,  // تغییر از 3 به 4 برای اتصال به کیس استادی درست
  projectName: "طراحی ایجنت برای فالو آپ",
  productType: "سیستم هوشمند مدیریت لید",
  description:
    "طراحی یک سیستم Agentic برای بهینه‌سازی فرآیند تبدیل لید به اپوینتمنت و فروش در دیلرشیپ‌ها با تمرکز بر timing، context و conversion optimization.",
  metric: "۶۵٪ افزایش Conversion Rate",
  tags: ["AI Agent Design", "Product Strategy", "CRM Optimization"],
}
```

**توجه:** تغییر اصلی در `id` است که باید از `3` به `4` تغییر کند تا با کیس استادی کامل در `case-study-data-fa.ts` مطابقت داشته باشد.

### Step 2: بررسی اتصال در App.tsx
**File:** `/workspaces/default/code/src/app/App.tsx`

کد فعلی قبلاً به درستی کانفیگ شده است:
- وقتی کاربر روی کیس استادی با ID: 4 کلیک می‌کند، کامپوننت `LeadFollowUpCaseStudy` نمایش داده می‌شود
- این کامپوننت لی‌اوت دو ستونه با navigation در سمت راست را ارائه می‌دهد

هیچ تغییری در این فایل لازم نیست.

### Step 3: بررسی محتوای کیس استادی
**File:** `/workspaces/default/code/src/app/components/case-study-data-fa.ts`

محتوای کامل کیس استادی با ID: 4 شامل موارد زیر است:
- نمای کلی (Overview)
- کشف مسئله (Problem Discovery) با 7 pain point
- KPIs شامل North Star Metric و KPIهای پشتیبان
- تحقیق و یافته‌ها (Research & Insights)
- فضای راه‌حل (Solution Space) با 3 مدل: Assist، Hybrid، Autonomous
- معماری سیستم (Architecture) با 3 لایه
- طراحی UX (UX Design)
- نتایج و تأثیر (Results & Impact)

این محتوا کامل است و نیازی به تغییر ندارد.

## Files to Modify

1. `/workspaces/default/code/src/app/components/portfolio-data-fa.ts`
   - تغییر object کیس استادی با id: 3 (تبدیل به id: 4)
   - به‌روزرسانی projectName، productType، description، metric، و tags

## Verification

بعد از اعمال تغییرات:

1. **بررسی کارت پورتفولیو:**
   - در صفحه اصلی پورتفولیو، کارت سوم باید عنوان "طراحی ایجنت برای فالو آپ" را نمایش دهد
   - توضیحات، متریک و تگ‌ها باید با محتوای جدید مطابقت داشته باشند

2. **تست کلیک:**
   - روی کارت "طراحی ایجنت برای فالو آپ" کلیک کنید
   - باید صفحه کیس استادی با لی‌اوت دو ستونه باز شود
   - سمت راست باید navigation با 8 بخش نمایش داده شود:
     - نمای کلی
     - کشف مسئله
     - KPI‌ها
     - تحقیق و کشف
     - فضای راه‌حل
     - معماری سیستم
     - طراحی UX
     - نتایج

3. **تست Navigation:**
   - روی هر بخش در navigation سمت راست کلیک کنید
   - صفحه باید به صورت smooth به آن بخش اسکرول شود
   - بخش فعال باید در navigation هایلایت شود

4. **بررسی محتوا:**
   - مطمئن شوید تمام بخش‌ها محتوای فارسی کامل دارند
   - بررسی کنید که Solution Space سه مدل (Assist، Hybrid، Autonomous) را نمایش می‌دهد
   - مطمئن شوید KPIs شامل North Star Metric و KPIهای پشتیبان است

## Notes

- این تغییر فقط یک کارت پورتفولیو را تغییر می‌دهد (از "پرتال خدمات شهروندی" به "طراحی ایجنت برای فالو آپ")
- کیس استادی‌های دیگر (Drivee.ai، سیستم آزمایشگاهی، اتوبوس‌رانی) تغییری نمی‌کنند
- کامپوننت `LeadFollowUpCaseStudy` از قبل ایجاد شده و آماده استفاده است
