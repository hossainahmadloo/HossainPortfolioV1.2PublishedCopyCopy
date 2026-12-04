# Plan: افکت gradient hover روی کارت‌های case study صفحه اصلی

## Context

کارت‌های case study در صفحه اصلی (`PortfolioTemplate.tsx`) از یک scoped `<style>` block استفاده می‌کنند. hover فعلی فقط `border-color` و `box-shadow` تغییر می‌دهد — gradient واقعی وجود ندارد.

## فایل تغییریافته
`src/app/components/PortfolioTemplate.tsx` — فقط بخش `<style>` block

## تغییر
اضافه کردن `::after` pseudo-element به `.card-item` که یک `radial-gradient` نرم با رنگ `t.accent` از پایین کارت نمایش می‌دهد و با `opacity` transition محو می‌شود:

```css
.${sid} .card-item { position: relative; }
.${sid} .card-item::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 50% 110%, ${t.accent}22 0%, transparent 65%);
  opacity: 0;
  transition: opacity 0.5s ease;
  pointer-events: none;
  z-index: 1;
  border-radius: inherit;
}
.${sid} .card-item:hover::after { opacity: 1; }
```

چون کارت `overflow: hidden` دارد، gradient درون کارت می‌ماند و کلیپ می‌شود — این دقیقاً افکت نرم و ملو مورد نظر است.

## ریشه مشکل قبلی
خطای `Unexpected token '<', "<!doctype "... is not valid JSON` به این دلیل رخ می‌دهد که:
- در محیط Figma Make، پریویو از یک سرور اختصاصی سرو می‌شود، **نه** از Vite dev server معمولی
- بنابراین `configureServer` plugin در `vite.config.ts` اصلاً اجرا نمی‌شود
- وقتی فرانت‌اند به `/api/chat` درخواست می‌زند، سرور آن را نمی‌شناسد و SPA fallback یعنی `index.html` برمی‌گرداند
- فرانت‌اند تلاش می‌کند HTML را به‌عنوان JSON parse کند → خطا

## راه‌حل: فراخوانی مستقیم Anthropic API از مرورگر
Anthropic API از CORS پشتیبانی می‌کند. با اضافه کردن هدر `anthropic-dangerous-direct-browser-access: true` می‌توان مستقیم از مرورگر بدون backend فراخوانی کرد.

## فایل‌های تغییریافته

| فایل | تغییر |
|------|-------|
| `src/app/components/ChatBot.tsx` | حذف فراخوانی `/api/chat`، جایگزینی با مستقیم به `https://api.anthropic.com/v1/messages` |
| `vite.config.ts` | حذف `claudeProxyPlugin` که دیگر نیازی نیست |

## جزئیات پیاده‌سازی

### ChatBot.tsx — تابع sendMessage
```ts
async function sendMessage(messages: Message[]): Promise<string> {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages,
    }),
  });
  const data = await response.json();
  return data.content[0]?.text ?? 'پاسخی دریافت نشد';
}
```

### env variable
کاربر باید در Figma Make Environment Variables (یا فایل `.env`) این را تنظیم کند:
```
VITE_ANTHROPIC_API_KEY=sk-ant-api03-...
```

## روش تست
1. `VITE_ANTHROPIC_API_KEY` را در Environment Variables پروژه ست کن
2. پریویو را reload کن
3. دکمه چت (گوشه پایین-چپ) را بزن
4. یک سوال فارسی بپرس → باید پاسخ Claude بیاد
5. اگر خطای CORS آمد، بررسی کن هدر `anthropic-dangerous-direct-browser-access: true` درست ست شده
