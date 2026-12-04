import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

/* ─────────────────────────────────────────────
   FULL KNOWLEDGE BASE — built from all pages
   ───────────────────────────────────────────── */
const KB: Array<{ keys: string[]; answer: string }> = [
  /* ── معرفی کلی ── */
  {
    keys: ["کی هستی", "کی هست", "خودت رو معرفی", "درباره", "about", "حسین کیه", "حسین کی", "معرفی کن", "چه کسی"],
    answer:
      "حسین احمدلو سنیور AI پروداکت دیزاینر با بیش از ۶ سال تجربه‌ست. تخصصش طراحی محصولات مبتنی بر هوش مصنوعی، سیستم‌های پیچیده Enterprise و B2B SaaS‌ه. در دو سال اخیر عمیقاً روی AI تمرکز داشته — از رابط‌های مکالمه‌ای تا داشبوردهای پیش‌بینی‌کننده.\n\n📊 آمار:\n• ۶+ سال تجربه\n• ۲۵+ محصول عرضه‌شده\n• ۱۲M+ کاربر تحت‌تأثیر\n• ۲ سال تمرکز ویژه بر AI",
  },

  /* ── مهارت‌ها ── */
  {
    keys: ["مهارت", "skill", "بلدی", "بلده", "تخصص", "چی بلدی", "چیکار", "چی کار میکنه", "خدمات", "service"],
    answer:
      "مهارت‌های اصلی حسین:\n\n🧠 تفکر محصولی\n• چارچوب‌بندی مسئله و نقشه‌برداری فرصت\n• همسوسازی استراتژی محصول\n• تصمیم‌گیری ذی‌نفعان\n\n🔧 UX پیچیده\n• معماری اطلاعات در مقیاس\n• جریان‌های کاری چندمرحله‌ای\n• سیستم‌های چندنقشی و مبتنی بر مجوز\n\n🎨 سیستم‌های UI\n• Design Systems و Component Libraries\n• UI داده‌محور و داشبورد\n• یکپارچگی بین‌پلتفرمی",
  },

  /* ── ابزارها ── */
  {
    keys: ["ابزار", "tool", "figma", "نرم‌افزار", "نرم افزار", "software", "استفاده میکنه", "استفاده می‌کنه"],
    answer:
      "ابزارهای حسین:\n\n✏️ طراحی: Figma، FigJam، Framer، Principle، ProtoPie، Adobe Suite\n\n🤖 AI و داده: ChatGPT/Claude، Midjourney، Python (مبانی)، SQL، Tableau، Looker\n\n💻 توسعه: HTML/CSS، React (مبانی)، Git، Storybook\n\n🔍 تحقیق: Dovetail، Maze، UserTesting، Notion، Linear",
  },

  /* ── پروژه‌ها ── */
  {
    keys: ["پروژه", "کار کردی", "نمونه کار", "portfolio", "کارها", "case study", "کیس استادی", "چه پروژه"],
    answer:
      "پروژه‌های شاخص حسین:\n\n1️⃣ داشبورد Drivee.ai\nبازطراحی داشبورد مانیتورینگ خودروهای خودران. نتیجه: ۶۵٪ بهبود تشخیص ناهنجاری، ۷۰٪ کاهش زمان پردازش\n\n2️⃣ LIMS دانشگاه شریف\nسیستم اطلاعات آزمایشگاهی برای ۲۰۰+ تکنسین. نتیجه: ۴۰٪ کاهش خطاهای عملیاتی، ۴ برابر بهبود عملکرد ثبت‌نام\n\n3️⃣ AI Agent فالو آپ لید\nسیستم Agentic برای تبدیل لید به فروش. نتیجه: ۶۵٪ افزایش Conversion Rate",
  },

  /* ── Drivee ── */
  {
    keys: ["drivee", "درایوی", "داشبورد", "خودران", "خودرو", "ناوگان"],
    answer:
      "پروژه Drivee.ai:\n\nبازطراحی داشبورد مانیتورینگ سیستم راننده‌گی خودکار.\n\n🎯 چالش: اپراتورها ۸ دقیقه طول می‌کشید تا ناهنجاری پیدا کنند. ۵۰+ معیار بدون اولویت‌بندی نمایش داده می‌شد.\n\n💡 راه‌حل: داشبورد بلادرنگ با AI، اولویت‌بندی هوشمند هشدارها، مصورسازی موقعیت ناوگان.\n\n📈 نتایج:\n• ۶۵٪ بهبود زمان تشخیص ناهنجاری\n• ۷۰٪ کاهش زمان پردازش\n• ۳۰٪ افزایش نرخ تبدیل داشبورد فروش\n• ۴۰٪ کاهش زمان طراحی با Design System\n\nابزار: Figma، Framer، Python، D3.js، WebGL",
  },

  /* ── LIMS شریف ── */
  {
    keys: ["شریف", "آزمایشگاه", "lims", "تکنسین", "آزمایشگاهی"],
    answer:
      "پروژه LIMS دانشگاه شریف:\n\nطراحی سیستم اطلاعات آزمایشگاهی برای آزمایشگاه مرکزی.\n\n🎯 چالش: جریان‌های کاری پراکنده، ۲۰۰+ تکنسین با نقش‌های مختلف، فرآیندهای انطباق‌محور پیچیده.\n\n💡 راه‌حل: پلتفرم عملیاتی یکپارچه، طراحی چندنقشی، بازطراحی ثبت‌نام نمونه و رزرو وقت.\n\n📈 نتایج:\n• ۴۰٪ کاهش خطاهای عملیاتی\n• ۴ برابر بهبود عملکرد ثبت‌نام وقت در MVP\n• Design System مقیاس‌پذیر",
  },

  /* ── Lead Follow-up Agent ── */
  {
    keys: ["لید", "فالو آپ", "ایجنت", "agent", "دیلرشیپ", "crm", "فروش", "lead"],
    answer:
      "پروژه AI Agent فالو آپ لید:\n\nطراحی سیستم Agentic برای بهینه‌سازی فروش دیلرشیپ‌ها.\n\n🎯 چالش: نرخ تبدیل لید پایین، timing نامناسب تماس با مشتری، عدم شخصی‌سازی.\n\n💡 راه‌حل: سیستم هوشمند با تمرکز بر timing، context و conversion optimization با AI.\n\n📈 نتایج:\n• ۶۵٪ افزایش Conversion Rate\n• بهینه‌سازی کامل فرآیند لید به اپوینتمنت",
  },

  /* ── تجربه کاری ── */
  {
    keys: ["تجربه", "سابقه", "کجا کار", "experience", "شرکت", "قبلاً", "کار کرده"],
    answer:
      "تجربه کاری حسین (۶+ سال):\n\n🟢 Drivee.Ai — پروداکت دیزاینر (2024 - اکنون، ۲ سال) — حضوری\n🔵 آزمایشگاه مرکزی شریف — پروداکت دیزاینر (2023-2024، ۱ سال) — هیبریدی\n🟣 Flightio — پروداکت دیزاینر + UX (2022-2023، ۱ سال) — هیبریدی\n🟡 بله مسنجر — محقق UX (2021، ۹ ماه) — دورکاری\n⚪ Zasgroup — طراح UI/UX (2019-2021، ۱.۵ سال) — حضوری",
  },

  /* ── Flightio ── */
  {
    keys: ["flightio", "فلایتیو", "پرواز", "بلیط", "رزرو"],
    answer:
      "تجربه در Flightio:\n\nپروداکت دیزاینر و محقق UX (۱ سال، ۲۰۲۲-۲۰۲۳)\n\n📈 دستاوردها:\n• ۱۵٪ کاهش خطا در فرآیند رزرو\n• ۳۰٪ افزایش سرعت خرید (از ۲۵ دقیقه به کمتر از ۱۲ دقیقه)\n• ۳۵٪ کاهش تماس‌های مرکز پشتیبانی\n\nتمرکز: ساده‌سازی جستجو، انتخاب و رزرو با رویکرد داده‌محور.",
  },

  /* ── فرآیند ── */
  {
    keys: ["فرآیند", "روش", "چطور کار", "process", "methodology", "متدولوژی", "روش کار"],
    answer:
      "فرآیند طراحی حسین — ۴ مرحله:\n\n۰۱ کشف و چارچوب‌بندی\nدرک زمینه کسب‌وکار، نقاط درد کاربر و محدودیت‌های فنی. نقشه‌برداری اهداف ذی‌نفعان قبل از هر طراحی.\n\n۰۲ ساختاردهی و معماری\nمعماری اطلاعات، جریان‌های کاربری. در محصولات AI: نقشه‌برداری ورودی/خروجی مدل.\n\n۰۳ طراحی و اعتبارسنجی\nپروتوتایپ با کیفیت بالا، تست کاربردپذیری، بازبینی ذی‌نفعان. هر تصمیم مبتنی بر شواهد.\n\n۰۴ عرضه و سنجش\nهمکاری نزدیک با مهندسی، پیگیری متریک‌ها، تکرار بر اساس داده واقعی.",
  },

  /* ── AI و هوش مصنوعی ── */
  {
    keys: ["ai", "هوش مصنوعی", "llm", "machine learning", "ml", "یادگیری ماشین", "هوش مصنوعی", "ای‌آی"],
    answer:
      "تجربه حسین با AI:\n\nدو سال اخیر عمیقاً روی طراحی محصولات AI تمرکز داشته:\n\n• رابط‌های مکالمه‌ای (Conversational UI) و LLM\n• داشبوردهای پیش‌بینی‌کننده (Predictive Analytics)\n• سیستم‌های Agentic و اتوماسیون هوشمند\n• مصورسازی داده بلادرنگ\n\nآشنایی کامل با مبانی ML، LLM‌ها و Data Pipelines — که همکاری مؤثر با تیم‌های مهندسی رو ممکن می‌کنه.",
  },

  /* ── نظرات ── */
  {
    keys: ["نظر", "توصیه", "رضایت", "testimonial", "چی گفتن", "همکار"],
    answer:
      "نظر همکاران حسین:\n\n💬 شان زومردیان (کوفاندر Drivee.ai):\n«حسین توانایی نادری در تبدیل مسائل مبهم به تجربه‌های محصولی شفاف داره. سیستم‌هایی طراحی می‌کنه که مقیاس‌پذیرن.»\n\n💬 دکتر مجتبی تقی‌پور (مدیر آزمایشگاه شریف):\n«کار با حسین تحول‌آفرین بود. رابط‌هایی طراحی کرد که کار روزمره رو بسیار ساده‌تر کرد.»\n\n💬 علی کشفی (کوفاندر Flightio):\n«رویکرد داده‌محور و همدلی مهندسیش شکاف طراحی-مهندسی رو از بین می‌بره.»",
  },

  /* ── تماس ── */
  {
    keys: ["تماس", "contact", "ایمیل", "email", "لینکدین", "linkedin", "hire", "استخدام", "همکاری", "چطور باهاش"],
    answer:
      "برای ارتباط با حسین:\n\n📧 ایمیل: hossain.ahmadloo@gmail.com\n💼 لینکدین: linkedin.com/in/ahmadloo\n\nحسین برای این نقش‌ها آماده‌ست:\n• نقش‌های تمام‌وقت\n• قراردادهای همکاری\n• فرصت‌های مشاوره‌ای\n\nتیم‌های B2B، سازمانی و مبتنی بر AI مورد علاقه‌اش هستن! 🙌",
  },

  /* ── رزومه ── */
  {
    keys: ["رزومه", "cv", "resume", "دانلود"],
    answer: "رزومه حسین از دکمه «رزومه» در بالای صفحه قابل دانلوده 📄",
  },

  /* ── Design System ── */
  {
    keys: ["design system", "سیستم طراحی", "کامپوننت", "component", "ui kit"],
    answer:
      "حسین در Drivee.ai یه Design System کامل با UI Kit در دو نسخه ساخت که:\n• ۴۰٪ زمان طراحی و توسعه رو کاهش داد\n• معماری مبتنی بر توکن برای مقیاس‌پذیری\n• کتابخانه کامپوننت‌های قابل استفاده در چند پلتفرم\n\nدر شریف هم یه Design System مقیاس‌پذیر برای LIMS ساخت.",
  },

  /* ── تحقیق کاربری ── */
  {
    keys: ["تحقیق", "research", "کاربر", "user", "مصاحبه", "interview", "تست"],
    answer:
      "رویکرد تحقیق کاربری حسین:\n\n🔍 روش‌ها:\n• مصاحبه کاربری (حضوری و از راه دور)\n• تست کاربردپذیری (Usability Testing)\n• نظرسنجی و گروه متمرکز\n• تحلیل داده با Clarity، Maze، UserTesting\n• نقشه‌برداری ذی‌نفعان\n\nدر Flightio با داده‌محور کار کرد تا ۳۵٪ تماس‌های پشتیبانی کاهش بده.",
  },
];

/* ── Fallback خلاقانه ── */
const FALLBACKS = [
  "اوه! به نظر می‌رسه کردیت ۳ من تموم شد 😅 برای جواب این سوال باید مجدداً شارژ بشم! ولی می‌تونی درباره مهارت‌ها، پروژه‌ها، تجربه یا نحوه تماس با حسین بپرسی.",
  "این سوال از حد کردیت ۳ من خارجه! 🔋 سیستم نیاز به شارژ مجدد داره. چیز دیگه‌ای درباره حسین می‌خوای بدونی؟",
  "آخ، کردیت ۳ تموم شد! ⚡ جواب این رو ندارم، ولی همه چیز درباره پروژه‌ها، مهارت‌ها و تجربه حسین رو می‌دونم!",
];

let fallbackIdx = 0;
function getFallback() {
  return FALLBACKS[fallbackIdx++ % FALLBACKS.length];
}

function getAnswer(input: string): string {
  const q = input.toLowerCase()
    .replace(/[؟?!،.]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  for (const item of KB) {
    if (item.keys.some((k) => q.includes(k.toLowerCase()))) {
      return item.answer;
    }
  }
  return getFallback();
}

/* ── Typing animation ── */
function useTyping(text: string, active: boolean) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    if (!active) { setDisplayed(text); return; }
    setDisplayed("");
    let i = 0;
    const id = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, 14);
    return () => clearInterval(id);
  }, [text, active]);
  return displayed;
}

const SUGGESTIONS = [
  "حسین رو معرفی کن",
  "چه پروژه‌هایی کار کرده؟",
  "تجربه‌اش با AI چیه؟",
  "چطور باهاش تماس بگیرم؟",
];

const FA = { fontFamily: "Vazirmatn, sans-serif" };

function BotMessage({ content, animate }: { content: string; animate: boolean }) {
  const displayed = useTyping(content, animate);
  return (
    <div className="flex justify-end">
      <div
        className="max-w-[84%] rounded-2xl px-3 py-2 text-sm leading-relaxed whitespace-pre-line"
        style={{
          ...FA,
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(255,255,255,0.1)",
          color: "rgba(255,255,255,0.85)",
          borderTopLeftRadius: "4px",
        }}
      >
        {displayed}
        {animate && displayed.length < content.length && (
          <span
            className="inline-block w-0.5 h-3.5 bg-purple-400 mr-0.5 rounded-sm"
            style={{ animation: "blink 0.7s step-end infinite" }}
          />
        )}
      </div>
    </div>
  );
}

export function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [lastBotIdx, setLastBotIdx] = useState(-1);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 300);
  }, [open]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  function handleSend(text?: string) {
    const content = (text ?? input).trim();
    if (!content || typing) return;

    setMessages((prev) => [...prev, { role: "user", content }]);
    setInput("");
    setTyping(true);

    const delay = 400 + Math.random() * 500;
    setTimeout(() => {
      const answer = getAnswer(content);
      setMessages((prev) => {
        const next = [...prev, { role: "assistant" as const, content: answer }];
        setLastBotIdx(next.length - 1);
        return next;
      });
      setTyping(false);
    }, delay);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "بستن چت" : "باز کردن چت"}
        className="fixed bottom-6 left-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all duration-300"
        style={{
          background: open
            ? "rgba(255,255,255,0.12)"
            : "linear-gradient(135deg, #9b59b6 0%, #6c3fa0 100%)",
          border: "1px solid rgba(255,255,255,0.2)",
          boxShadow: open ? "none" : "0 8px 32px rgba(155,89,182,0.4)",
        }}
      >
        <div style={{ transition: "transform 0.3s", transform: open ? "rotate(90deg) scale(0.8)" : "none" }}>
          {open ? <X className="w-6 h-6 text-white" /> : <MessageCircle className="w-6 h-6 text-white" />}
        </div>
      </button>

      {/* Chat panel */}
      <div
        dir="rtl"
        className="fixed bottom-24 left-6 z-50 w-[370px] max-w-[calc(100vw-3rem)] rounded-2xl overflow-hidden shadow-2xl flex flex-col"
        style={{
          maxHeight: "540px",
          height: open ? "540px" : "0px",
          opacity: open ? 1 : 0,
          transition: "height 0.35s cubic-bezier(0.4,0,0.2,1), opacity 0.25s ease",
          background: "rgba(11,8,16,0.98)",
          border: "1px solid rgba(155,89,182,0.3)",
          pointerEvents: open ? "auto" : "none",
          backdropFilter: "blur(12px)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center gap-3 px-4 py-3 shrink-0"
          style={{ background: "rgba(155,89,182,0.12)", borderBottom: "1px solid rgba(155,89,182,0.2)" }}
        >
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
            style={{ background: "linear-gradient(135deg, #9b59b6, #6c3fa0)" }}
          >
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-white text-sm font-semibold" style={FA}>دستیار حسین</p>
            <p className="text-xs" style={{ ...FA, color: "rgba(255,255,255,0.45)" }}>
              هر سوالی درباره پورتفولیو داری بپرس
            </p>
          </div>
          <div className="mr-auto flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
            <span className="text-xs" style={{ ...FA, color: "rgba(255,255,255,0.35)" }}>آنلاین</span>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3 min-h-0">
          {messages.length === 0 && !typing && (
            <div className="flex flex-col items-center gap-4 mt-3">
              <p className="text-center text-sm px-2" style={{ ...FA, color: "rgba(255,255,255,0.4)" }}>
                سلام! می‌تونی هر سوالی درباره مهارت‌ها، پروژه‌ها، تجربه یا نحوه تماس با حسین بپرسی.
              </p>
              <div className="flex flex-wrap gap-2 justify-center w-full">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleSend(s)}
                    className="text-xs px-3 py-1.5 rounded-full transition-all"
                    style={{
                      ...FA,
                      background: "rgba(155,89,182,0.12)",
                      border: "1px solid rgba(155,89,182,0.28)",
                      color: "rgba(255,255,255,0.65)",
                    }}
                    onMouseEnter={(e) => ((e.currentTarget).style.background = "rgba(155,89,182,0.28)")}
                    onMouseLeave={(e) => ((e.currentTarget).style.background = "rgba(155,89,182,0.12)")}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, i) =>
            msg.role === "user" ? (
              <div key={i} className="flex justify-start">
                <div
                  className="max-w-[84%] rounded-2xl px-3 py-2 text-sm leading-relaxed"
                  style={{
                    ...FA,
                    background: "rgba(155,89,182,0.2)",
                    border: "1px solid rgba(155,89,182,0.3)",
                    color: "rgba(255,255,255,0.9)",
                    borderTopRightRadius: "4px",
                  }}
                >
                  {msg.content}
                </div>
              </div>
            ) : (
              <BotMessage key={i} content={msg.content} animate={i === lastBotIdx} />
            )
          )}

          {typing && (
            <div className="flex justify-end">
              <div
                className="flex items-center gap-1.5 px-4 py-3 rounded-2xl"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderTopLeftRadius: "4px",
                }}
              >
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-purple-400"
                    style={{ animation: `dotBounce 1s ease-in-out ${i * 0.15}s infinite` }}
                  />
                ))}
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div
          className="px-3 py-3 shrink-0 flex items-end gap-2"
          style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
        >
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="سوالت رو بنویس..."
            rows={1}
            disabled={typing}
            className="flex-1 bg-transparent resize-none outline-none text-sm py-2 px-3 rounded-xl"
            style={{
              ...FA,
              color: "rgba(255,255,255,0.9)",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              maxHeight: "80px",
              lineHeight: "1.6",
            }}
            onInput={(e) => {
              const el = e.currentTarget;
              el.style.height = "auto";
              el.style.height = Math.min(el.scrollHeight, 80) + "px";
            }}
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || typing}
            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all"
            style={{
              background:
                input.trim() && !typing
                  ? "linear-gradient(135deg, #9b59b6, #6c3fa0)"
                  : "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
            aria-label="ارسال"
          >
            <Send
              className="w-4 h-4"
              style={{
                color: input.trim() && !typing ? "white" : "rgba(255,255,255,0.25)",
                transform: "scaleX(-1)",
              }}
            />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes dotBounce {
          0%, 100% { transform: translateY(0); opacity: .35; }
          50% { transform: translateY(-5px); opacity: 1; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </>
  );
}
