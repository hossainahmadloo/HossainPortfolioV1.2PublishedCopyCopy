import { useState, useEffect } from "react";
import {
  ArrowRight,
  FlaskConical,
  Search,
  Lightbulb,
  GitBranch,
  Layers,
  FormInput,
  GalleryHorizontalEnd,
  BarChart2,
  GraduationCap,
  Download,
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { PortfolioTheme } from "./style-themes";
import type { CaseStudyDetail } from "./case-study-data-fa";
import { SharedNavbar } from "./SharedNavbar";
import { SharifProductGallery } from "./SharifProductGallery";

const FA = "'Vazirmatn', sans-serif";
const GREEN = "#888888";
const BLUE = "#555555";
const BG = "#0D0D0D";
const SECTION_SCROLL_OFFSET = 96;

function findScrollContainer(element: HTMLElement): HTMLElement {
  let parent = element.parentElement;

  while (parent) {
    const { overflowY } = window.getComputedStyle(parent);
    if (overflowY === "auto" || overflowY === "scroll") return parent;
    parent = parent.parentElement;
  }

  return (document.scrollingElement as HTMLElement) ?? document.documentElement;
}

/* ── Fade-in ── */
function FadeIn({
  children,
  delay = 0,
  y = 24,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function RevealSection({
  id,
  className,
  children,
}: {
  id: string;
  className: string;
  children: React.ReactNode;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      className={className}
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, y: 48, scale: 0.985, filter: "blur(10px)" }
      }
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.75,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        scrollMarginTop: `${SECTION_SCROLL_OFFSET}px`,
        willChange: shouldReduceMotion ? "auto" : "transform, opacity, filter",
      }}
    >
      {children}
    </motion.section>
  );
}

/* ── Section heading ── */
function SectionHeading({
  title,
  icon: Icon,
  badge,
}: {
  title: string;
  icon?: React.ComponentType<any>;
  badge?: string;
}) {
  return (
    <div className="mb-8">
      {badge && (
        <div
          className="mb-3 inline-flex items-center rounded-full px-3 py-1"
          style={{ background: `${BLUE}18`, border: `1px solid ${BLUE}44`, fontFamily: FA, fontSize: "11px", color: BLUE }}
        >
          {badge}
        </div>
      )}
      <div className="flex items-center gap-3">
        {Icon && (
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
            style={{ background: `linear-gradient(135deg, ${GREEN}20, ${BLUE}20)`, border: `1px solid ${GREEN}44` }}
          >
            <Icon className="h-4 w-4" style={{ color: GREEN }} strokeWidth={1.5} />
          </div>
        )}
        <h2 style={{ fontFamily: FA, fontWeight: 700, fontSize: "24px", lineHeight: 1.4, color: "#fff" }}>
          {title}
        </h2>
      </div>
    </div>
  );
}

/* ── Tag ── */
function Tag({ label }: { label: string }) {
  return (
    <span
      className="inline-flex items-center rounded-full px-3 py-1 text-xs"
      style={{ border: `1px solid ${GREEN}50`, color: GREEN, background: `${GREEN}10`, fontFamily: FA }}
    >
      {label}
    </span>
  );
}

/* ── Divider ── */
function Divider() {
  return <div className="my-16 h-px" style={{ background: "rgba(255,255,255,0.06)" }} />;
}

/* ════════════════════════════════════════
   NAV SECTIONS CONFIG
   ════════════════════════════════════════ */
const NAV_SECTIONS = [
  { id: "hero",         label: "معرفی پروژه",         icon: FlaskConical },
  { id: "problem",      label: "مشکل",                 icon: AlertTriangle },
  { id: "research",     label: "تحقیق",                icon: Search },
  { id: "insights",     label: "بینش‌های کلیدی",       icon: Lightbulb },
  { id: "workflow",     label: "بازطراحی ورکفلو",      icon: GitBranch },
  { id: "strategy",     label: "استراتژی راه‌حل",      icon: Layers },
  { id: "dynamic-form", label: "فرم‌ساز داینامیک",     icon: FormInput },
  { id: "product-gallery", label: "مشاهده تصاویر محصول", icon: GalleryHorizontalEnd },
  { id: "results",      label: "نتایج و ایمپکت",       icon: BarChart2 },
  { id: "lessons",      label: "درس‌آموخته‌ها",        icon: GraduationCap },
];

/* ════════════════════════════════════════
   MAIN COMPONENT
   ════════════════════════════════════════ */
export function SharifLIMSCaseStudy({
  study,
  theme: t,
  onBack,
  onWorksClick,
  onAboutClick,
  onBlogClick,
}: {
  study: CaseStudyDetail;
  theme: PortfolioTheme;
  onBack: () => void;
  onWorksClick?: () => void;
  onAboutClick?: () => void;
  onBlogClick?: () => void;
}) {
  const [activeSection, setActiveSection] = useState("hero");

  /* Scroll spy */
  useEffect(() => {
    const firstSection = document.getElementById(NAV_SECTIONS[0].id);
    if (!firstSection) return;

    const scrollContainer = findScrollContainer(firstSection);
    const observerRoot =
      scrollContainer === document.documentElement || scrollContainer === document.body
        ? null
        : scrollContainer;
    const visibleSections = new Map<string, IntersectionObserverEntry>();

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visibleSections.set(entry.target.id, entry));

        const rootTop = observerRoot?.getBoundingClientRect().top ?? 0;
        const closest = [...visibleSections.values()]
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top - rootTop - SECTION_SCROLL_OFFSET) -
              Math.abs(b.boundingClientRect.top - rootTop - SECTION_SCROLL_OFFSET),
          )[0];

        if (closest) setActiveSection(closest.target.id);
      },
      {
        root: observerRoot,
        rootMargin: `-${SECTION_SCROLL_OFFSET}px 0px -62% 0px`,
        threshold: [0, 0.01, 0.2],
      },
    );

    NAV_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    const scrollContainer = findScrollContainer(target);
    setActiveSection(id);

    if (
      scrollContainer === document.documentElement ||
      scrollContainer === document.body
    ) {
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - SECTION_SCROLL_OFFSET,
        behavior: "smooth",
      });
      return;
    }

    const containerRect = scrollContainer.getBoundingClientRect();
    const targetTop =
      target.getBoundingClientRect().top -
      containerRect.top +
      scrollContainer.scrollTop -
      SECTION_SCROLL_OFFSET;

    scrollContainer.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  return (
    <div dir="rtl" style={{ fontFamily: FA, backgroundColor: BG, color: "#fff", minHeight: "100vh" }}>

      {/* ══════ SHARED NAVBAR ══════ */}
      <SharedNavbar
        theme={t}
        activePage="case"
        onHomeClick={onBack}
        onWorksClick={onWorksClick}
        onAboutClick={onAboutClick}
        onBlogClick={onBlogClick}
        isHomePage={false}
      />

      {/* ══════ TWO-COLUMN LAYOUT ══════ */}
      <div className="mx-auto max-w-[1400px] px-8">
        <div className="flex gap-12">

          {/* ── RIGHT COLUMN: Sticky Navigation ── */}
          <aside
            className="hidden lg:block"
            style={{ width: "220px", flexShrink: 0 }}
          >
            <div
              className="sticky"
              style={{ top: "80px", paddingTop: "28px" }}
            >
              {/* Project badge */}
              <div className="mb-6">
                <div
                  className="flex items-center gap-2 rounded-lg px-3 py-2"
                  style={{ background: `${GREEN}10`, border: `1px solid ${GREEN}30` }}
                >
                  <FlaskConical className="h-4 w-4" style={{ color: GREEN }} strokeWidth={1.5} />
                  <span style={{ fontFamily: FA, fontSize: "12px", color: GREEN, fontWeight: 600 }}>Sharif LIMS</span>
                </div>
              </div>

              {/* Nav items */}
              <nav className="space-y-1">
                {NAV_SECTIONS.map(({ id, label, icon: Icon }) => {
                  const isActive = activeSection === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => scrollTo(id)}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-right transition-all"
                      style={{
                        fontFamily: FA,
                        fontSize: "13px",
                        color: isActive ? "#fff" : "rgba(255,255,255,0.4)",
                        background: isActive ? `${GREEN}18` : "transparent",
                        border: isActive ? `1px solid ${GREEN}44` : "1px solid transparent",
                      }}
                      onMouseEnter={(e) => {
                        if (!isActive) e.currentTarget.style.color = "rgba(255,255,255,0.7)";
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) e.currentTarget.style.color = "rgba(255,255,255,0.4)";
                      }}
                    >
                      <Icon
                        className="h-3.5 w-3.5 shrink-0"
                        style={{ color: isActive ? GREEN : "rgba(255,255,255,0.3)" }}
                        strokeWidth={1.5}
                      />
                      <span>{label}</span>
                      {isActive && (
                        <div
                          className="mr-auto h-1.5 w-1.5 rounded-full"
                          style={{ background: GREEN, flexShrink: 0 }}
                        />
                      )}
                    </button>
                  );
                })}
              </nav>

              {/* Progress indicator */}
              <div className="mt-6 space-y-1">
                <div className="flex items-center justify-between">
                  <span style={{ fontFamily: FA, fontSize: "11px", color: "rgba(255,255,255,0.25)" }}>پیشرفت مطالعه</span>
                  <span style={{ fontFamily: FA, fontSize: "11px", color: GREEN }}>
                    {NAV_SECTIONS.findIndex((s) => s.id === activeSection) + 1}/{NAV_SECTIONS.length}
                  </span>
                </div>
                <div className="h-1 w-full rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${((NAV_SECTIONS.findIndex((s) => s.id === activeSection) + 1) / NAV_SECTIONS.length) * 100}%`,
                      background: `linear-gradient(90deg, ${GREEN}, ${BLUE})`,
                    }}
                  />
                </div>
              </div>
            </div>
          </aside>

          {/* ── LEFT COLUMN: Content ── */}
          <main className="min-w-0 flex-1 pt-12 pb-36">

            {/* ════ SECTION 1 — HERO ════ */}
            <RevealSection id="hero" className="pb-16">
              <FadeIn>
                <div className="mb-5 flex flex-wrap gap-2">
                  <span className="rounded-full px-3 py-1 text-xs" style={{ background: `${GREEN}18`, border: `1px solid ${GREEN}44`, color: GREEN, fontFamily: FA }}>
                    B2B · آزمایشگاه دانشگاهی
                  </span>
                  <span className="rounded-full px-3 py-1 text-xs" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.55)", fontFamily: FA }}>
                    ۷ ماه
                  </span>
                  <span className="rounded-full px-3 py-1 text-xs" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.55)", fontFamily: FA }}>
                    در حال استفاده واقعی
                  </span>
                </div>

                <h1 style={{ fontFamily: FA, fontWeight: 700, fontSize: "clamp(28px,4vw,44px)", lineHeight: 1.35, color: "#fff", marginBottom: "16px" }}>
                  بازطراحی سیستم مدیریت اطلاعات آزمایشگاه شریف
                </h1>
                <p style={{ fontFamily: FA, fontSize: "17px", lineHeight: 2, color: "rgba(255,255,255,0.55)", marginBottom: "36px", maxWidth: "620px" }}>
                  تبدیل یک فرآیند کاغذی و پراکنده به یک پلتفرم دیجیتال یکپارچه — از تحلیل ورکفلو و بازتعریف نقش‌ها تا طراحی کامل سیستم برای بیش از ۱۳۰ آزمایشگاه
                </p>

                {/* Metrics */}
                <div className="mb-10 grid grid-cols-3 gap-4">
                  {[
                    { value: "↓۷۰٪", label: "کاهش نرخ خطا" },
                    { value: "↑۷۰٪", label: "افزایش ظرفیت پردازش" },
                    { value: "↓۲۰ دقیقه", label: "کاهش زمان حضور کاربر" },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl p-5"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                    >
                      <div
                        style={{
                          fontFamily: FA,
                          fontWeight: 700,
                          fontSize: "34px",
                          lineHeight: 1,
                          background: `linear-gradient(135deg, ${GREEN}, ${BLUE})`,
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                        }}
                      >
                        {m.value}
                      </div>
                      <div style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.45)", marginTop: "8px" }}>
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Project meta */}
                <div
                  className="grid grid-cols-2 gap-5 rounded-xl p-6 mb-8"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
                >
                  {[
                    { label: "نقش", value: "Product Designer — تنها طراح" },
                    { label: "مدت پروژه", value: "آذر ۱۴۰۲ تا تیر ۱۴۰۳" },
                    { label: "تیم", value: "۶ نفر — PM، توسعه‌دهنده، بازاریابی" },
                    { label: "حوزه", value: "B2B — آزمایشگاه‌های دانشگاهی" },
                  ].map((item) => (
                    <div key={item.label}>
                      <div style={{ fontFamily: FA, fontSize: "11px", color: "rgba(255,255,255,0.3)", marginBottom: "4px" }}>{item.label}</div>
                      <div style={{ fontFamily: FA, fontSize: "14px", color: "rgba(255,255,255,0.8)" }}>{item.value}</div>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {["User Research", "Workflow Analysis", "JTBD", "Design System", "Figma", "Prototyping"].map((tag) => (
                    <Tag key={tag} label={tag} />
                  ))}
                </div>
              </FadeIn>
            </RevealSection>

            <Divider />

            {/* ════ SECTION 2 — PROBLEM ════ */}
            <RevealSection id="problem" className="py-6">
              <FadeIn>
                <SectionHeading title="آزمایشگاه شریف چه دردی داشت؟" icon={AlertTriangle} />
              </FadeIn>

              <div className="grid grid-cols-2 gap-6">
                <FadeIn delay={0.08}>
                  <p style={{ fontFamily: FA, fontSize: "15px", lineHeight: 2, color: "rgba(255,255,255,0.65)" }}>
                    دانشگاه صنعتی شریف با بیش از ۱۳۰ آزمایشگاه تخصصی، هر روز صدها نمونه از دانشجویان و محققان دریافت می‌کرد — بدون هیچ سیستم یکپارچه‌ای. هر آزمایشگاه روش خودش را داشت. نتیجه؟ خطا، اتلاف وقت، و نارضایتی کامل.
                  </p>
                </FadeIn>
                <FadeIn delay={0.14}>
                  <div className="space-y-2.5">
                    {[
                      { icon: "📋", text: "فرم‌های کاغذی ناقص — نرخ خطا ~۶۰٪" },
                      { icon: "📞", text: "وابستگی شدید به تماس تلفنی" },
                      { icon: "🔍", text: "عدم قابلیت ردیابی نمونه — شفافیت صفر" },
                      { icon: "⚙️", text: "نبود استاندارد فرآیندی — ۱۳۰ روش مختلف" },
                      { icon: "📊", text: "کمبود شفافیت مدیریتی — تصمیم‌گیری کور" },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 rounded-lg p-3.5"
                        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
                      >
                        <span style={{ fontSize: "18px", flexShrink: 0 }}>{item.icon}</span>
                        <span style={{ fontFamily: FA, fontSize: "13px", color: "rgba(255,255,255,0.7)", lineHeight: 1.7 }}>
                          {item.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </FadeIn>
              </div>
            </RevealSection>

            <Divider />

            {/* ════ SECTION 3 — RESEARCH ════ */}
            <RevealSection id="research" className="py-6">
              <FadeIn>
                <SectionHeading title="چطور تحقیق کردیم؟" icon={Search} />
              </FadeIn>

              <FadeIn delay={0.08}>
                <div className="mb-8 grid grid-cols-4 gap-3">
                  {[
                    { value: "۱۳۰+", label: "مصاحبه اکتشافی" },
                    { value: "۲۰", label: "مصاحبه عمیق" },
                    { value: "۴", label: "نقش ذینفع اصلی" },
                    { value: "۸ هفته", label: "فاز تحقیق" },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="rounded-xl p-4 text-center"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
                    >
                      <div style={{ fontFamily: FA, fontWeight: 700, fontSize: "28px", color: GREEN }}>{s.value}</div>
                      <div style={{ fontFamily: FA, fontSize: "11px", color: "rgba(255,255,255,0.4)", marginTop: "5px" }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </FadeIn>

              {/* Timeline */}
              <FadeIn delay={0.14}>
                <div className="relative mb-8">
                  <div
                    className="absolute right-5 left-5"
                    style={{ top: "20px", height: "2px", background: `linear-gradient(to left, ${BLUE}, ${GREEN})` }}
                  />
                  <div className="flex justify-between relative">
                    {[
                      { week: "هفته ۱-۲", title: "شناسایی ذینفعان" },
                      { week: "هفته ۳-۴", title: "مصاحبه‌های میدانی" },
                      { week: "هفته ۵", title: "Affinity Mapping" },
                      { week: "هفته ۶", title: "JTBD & Empathy Map" },
                      { week: "هفته ۷-۸", title: "تحلیل ورکفلو" },
                    ].map((step, i) => (
                      <div key={i} className="flex flex-col items-center" style={{ width: "19%" }}>
                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-full z-10"
                          style={{ background: BG, border: `2px solid ${GREEN}`, color: GREEN, fontFamily: FA, fontWeight: 700, fontSize: "13px" }}
                        >
                          {i + 1}
                        </div>
                        <div style={{ fontFamily: FA, fontSize: "10px", color: "rgba(255,255,255,0.3)", textAlign: "center", marginTop: "8px" }}>
                          {step.week}
                        </div>
                        <div style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.7)", textAlign: "center", marginTop: "3px" }}>
                          {step.title}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <div className="flex flex-wrap gap-2">
                  {["Exploratory Interview", "Deep-Dive Interview", "Affinity Mapping", "JTBD", "BPMN Workflow Analysis", "Empathy Map"].map((m) => (
                    <Tag key={m} label={m} />
                  ))}
                </div>
              </FadeIn>
            </RevealSection>

            <Divider />

            {/* ════ SECTION 4 — INSIGHTS ════ */}
            <RevealSection id="insights" className="py-6">
              <FadeIn>
                <SectionHeading title="۴ بینش که مسیر طراحی را ساختند" icon={Lightbulb} />
              </FadeIn>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { color: "#1D9E75", label: "۰۱", title: "فرآیندها زمان‌بر و غیرشفاف هستند", decision: "داشبورد real-time + پیگیری زنده نمونه" },
                  { color: "#D6A22A", label: "۰۲", title: "اطلاعات پراکنده و غیرقابل اتکا است", decision: "یکپارچه‌سازی داده + فرم داینامیک هوشمند" },
                  { color: "#2A7DD6", label: "۰۳", title: "نیازهای کاربران متنوع و وابسته به نقش است", decision: "بازتعریف ۴ نقش + پورتال اختصاصی" },
                  { color: "#9B59B6", label: "۰۴", title: "گزارش‌گیری و تحلیل دشوار است", decision: "داشبورد مدیریتی + پایش Cycle Time" },
                ].map((card, i) => (
                  <FadeIn key={i} delay={i * 0.07}>
                    <div
                      className="rounded-xl p-5 h-full"
                      style={{ background: `${card.color}10`, border: `1px solid ${card.color}35` }}
                    >
                      <div style={{ fontFamily: FA, fontWeight: 700, fontSize: "26px", color: card.color, opacity: 0.4, marginBottom: "6px" }}>
                        {card.label}
                      </div>
                      <h3 style={{ fontFamily: FA, fontWeight: 700, fontSize: "15px", color: "#fff", marginBottom: "10px", lineHeight: 1.6 }}>
                        {card.title}
                      </h3>
                      <div className="rounded-lg p-3" style={{ background: "rgba(0,0,0,0.25)" }}>
                        <div style={{ fontFamily: FA, fontSize: "10px", color: card.color, marginBottom: "3px" }}>تصمیم طراحی</div>
                        <div style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.65)", lineHeight: 1.7 }}>{card.decision}</div>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </RevealSection>

            <Divider />

            {/* ════ SECTION 5 — WORKFLOW ════ */}
            <RevealSection id="workflow" className="py-6">
              <FadeIn>
                <SectionHeading title="بزرگ‌ترین چالش — ورکفلوی آشفته" icon={GitBranch} badge="⭐ مهم‌ترین بخش" />
              </FadeIn>

              <FadeIn delay={0.08}>
                <p style={{ fontFamily: FA, fontSize: "15px", lineHeight: 2, color: "rgba(255,255,255,0.6)", marginBottom: "28px" }}>
                  قبل از طراحی هر پیکسلی، باید سیستم را می‌فهمیدیم. با روش BPMN، تمام فرآیندهای موجود را مستند کردیم — و کشف کردیم که ۱۳۰ آزمایشگاه ۱۳۰ روش مختلف دارند. این آشفتگی ریشه همه مشکلات بود.
                </p>
              </FadeIn>

              {/* Before / After */}
              <div className="mb-10 grid grid-cols-2 gap-5">
                <FadeIn delay={0.12}>
                  <div className="rounded-xl p-5" style={{ background: "rgba(220,50,50,0.06)", border: "1px solid rgba(220,50,50,0.2)" }}>
                    <div className="mb-4 inline-flex items-center rounded-full px-3 py-1" style={{ background: "rgba(220,50,50,0.15)", border: "1px solid rgba(220,50,50,0.3)" }}>
                      <span style={{ fontFamily: FA, fontSize: "11px", color: "#f87171" }}>قبل — As-Is</span>
                    </div>
                    <div className="space-y-2">
                      {["تماس تلفنی", "فرم کاغذی ناقص", "مراجعه حضوری", "تأیید دستی", "پردازش بدون ردیابی", "ثبت دستی نتیجه", "تماس برای اعلام نتیجه"].map((step, i, arr) => (
                        <div key={i}>
                          <div className="flex items-center gap-2">
                            <div
                              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs"
                              style={{ background: "rgba(220,50,50,0.2)", color: "#f87171", fontFamily: FA }}
                            >
                              {i + 1}
                            </div>
                            <span style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.6)" }}>{step}</span>
                          </div>
                          {i < arr.length - 1 && (
                            <div className="mr-2.5 mt-0.5 h-3 w-px" style={{ background: "rgba(220,50,50,0.3)" }} />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </FadeIn>
                <FadeIn delay={0.18}>
                  <div className="rounded-xl p-5" style={{ background: `${GREEN}08`, border: `1px solid ${GREEN}30` }}>
                    <div className="mb-4 inline-flex items-center rounded-full px-3 py-1" style={{ background: `${GREEN}20`, border: `1px solid ${GREEN}55` }}>
                      <span style={{ fontFamily: FA, fontSize: "11px", color: GREEN }}>بعد — To-Be</span>
                    </div>
                    <div className="space-y-2">
                      {["ثبت آنلاین با فرم داینامیک", "اعتبارسنجی خودکار", "کد پیگیری صادر می‌شود", "پردازش با وضعیت live", "ثبت آنلاین نتیجه", "ارسال خودکار به پورتال"].map((step, i, arr) => (
                        <div key={i}>
                          <div className="flex items-center gap-2">
                            <div
                              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs"
                              style={{ background: `${GREEN}25`, color: GREEN, fontFamily: FA }}
                            >
                              {i + 1}
                            </div>
                            <span style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.7)" }}>{step}</span>
                          </div>
                          {i < arr.length - 1 && (
                            <div className="mr-2.5 mt-0.5 h-3 w-px" style={{ background: `${GREEN}35` }} />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </FadeIn>
              </div>

              {/* 4 Roles */}
              <FadeIn delay={0.22}>
                <h3 style={{ fontFamily: FA, fontWeight: 700, fontSize: "16px", color: "#fff", marginBottom: "12px" }}>
                  ۴ نقش بازتعریف‌شده
                </h3>
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { icon: "🎓", role: "مشتری / دانشجو", portal: "پورتال اختصاصی" },
                    { icon: "📋", role: "اپراتور پذیرش", portal: "داشبورد پذیرش" },
                    { icon: "🔬", role: "اپراتور آزمایشگاه", portal: "داشبورد عملیاتی" },
                    { icon: "📊", role: "مدیر آزمایشگاه", portal: "داشبورد مدیریتی" },
                  ].map((r, i) => (
                    <div
                      key={i}
                      className="rounded-xl p-4 text-center"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                    >
                      <div style={{ fontSize: "26px", marginBottom: "6px" }}>{r.icon}</div>
                      <div style={{ fontFamily: FA, fontWeight: 700, fontSize: "12px", color: "#fff", marginBottom: "3px" }}>{r.role}</div>
                      <div style={{ fontFamily: FA, fontSize: "10px", color: GREEN }}>{r.portal}</div>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </RevealSection>

            <Divider />

            {/* ════ SECTION 6 — STRATEGY ════ */}
            <RevealSection id="strategy" className="py-6">
              <FadeIn>
                <SectionHeading title="استراتژی راه‌حل و اصول طراحی" icon={Layers} />
              </FadeIn>

              <div className="mb-8 grid grid-cols-4 gap-3">
                {[
                  { num: "۰۱", title: "یکپارچه‌سازی", desc: "اتصال همه داده‌ها در یک پلتفرم", color: GREEN },
                  { num: "۰۲", title: "سادگی", desc: "تجربه روان بدون پیچیدگی", color: BLUE },
                  { num: "۰۳", title: "اعتماد", desc: "دقت بالا و خطای حداقل", color: "#D6A22A" },
                  { num: "۰۴", title: "توسعه‌پذیری", desc: "ماژولار برای رشد آینده", color: "#9B59B6" },
                ].map((col, i) => (
                  <FadeIn key={i} delay={i * 0.06}>
                    <div
                      className="rounded-xl p-4 h-full"
                      style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${col.color}30` }}
                    >
                      <div style={{ fontFamily: FA, fontWeight: 700, fontSize: "22px", color: col.color, opacity: 0.4, marginBottom: "6px" }}>{col.num}</div>
                      <div style={{ fontFamily: FA, fontWeight: 700, fontSize: "13px", color: "#fff", marginBottom: "5px" }}>{col.title}</div>
                      <div style={{ fontFamily: FA, fontSize: "11px", color: "rgba(255,255,255,0.45)", lineHeight: 1.7 }}>{col.desc}</div>
                    </div>
                  </FadeIn>
                ))}
              </div>

              <FadeIn delay={0.26}>
                <h3 style={{ fontFamily: FA, fontWeight: 700, fontSize: "16px", color: "#fff", marginBottom: "12px" }}>
                  معماری کلان سیستم
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { title: "Client Portal", desc: "ثبت، پیگیری، AI", icon: "🖥️", color: GREEN },
                    { title: "Operator Dashboard", desc: "مدیریت، لیبلینگ", icon: "⚙️", color: BLUE },
                    { title: "AI Shield", desc: "فیلتر، handoff هوشمند", icon: "🛡️", color: "#9B59B6" },
                    { title: "Management Dashboard", desc: "Cycle Time، گزارش", icon: "📊", color: "#D6A22A" },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 rounded-xl p-4"
                      style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${item.color}30` }}
                    >
                      <span style={{ fontSize: "24px" }}>{item.icon}</span>
                      <div>
                        <div style={{ fontFamily: FA, fontWeight: 700, fontSize: "13px", color: item.color }}>{item.title}</div>
                        <div style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.45)" }}>{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </RevealSection>

            <Divider />

            {/* ════ SECTION 7 — DYNAMIC FORM ════ */}
            <RevealSection id="dynamic-form" className="py-6">
              <FadeIn>
                <SectionHeading title="فرم‌ساز داینامیک — پارادوکس انعطاف و سادگی" icon={FormInput} badge="چالش طراحی" />
              </FadeIn>

              <FadeIn delay={0.08}>
                <div
                  className="rounded-xl p-5 mb-8"
                  style={{ background: `${BLUE}0A`, border: `1px solid ${BLUE}35` }}
                >
                  <p style={{ fontFamily: FA, fontSize: "15px", lineHeight: 2, color: "rgba(255,255,255,0.7)", fontStyle: "italic" }}>
                    «چطور یک فرم‌ساز طراحی کنی که هم برای XRD هم برای آزمایش آب کار کنه — بدون اینکه برای هیچ‌کدام پیچیده باشه؟»
                  </p>
                </div>
              </FadeIn>

              <div className="mb-8 grid grid-cols-2 gap-6">
                <FadeIn delay={0.12}>
                  <div>
                    <h4 style={{ fontFamily: FA, fontWeight: 700, fontSize: "14px", color: "#f87171", marginBottom: "12px" }}>
                      مشکلات کشف‌شده
                    </h4>
                    <div className="space-y-2.5">
                      {[
                        "فرم عمومی = داده نامعتبر (نرخ خطا ~۹۵٪)",
                        "Blank Canvas Anxiety — اپراتورها فریز می‌شدند",
                        "پیچیدگی SOP/ISO استانداردها",
                      ].map((p, i) => (
                        <div key={i} className="flex items-start gap-2.5 rounded-lg p-3" style={{ background: "rgba(220,50,50,0.07)", border: "1px solid rgba(220,50,50,0.2)" }}>
                          <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: "#f87171" }} />
                          <span style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.65)", lineHeight: 1.7 }}>{p}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </FadeIn>
                <FadeIn delay={0.18}>
                  <div>
                    <h4 style={{ fontFamily: FA, fontWeight: 700, fontSize: "14px", color: GREEN, marginBottom: "12px" }}>
                      راه‌حل طراحی
                    </h4>
                    <div className="space-y-2.5">
                      {[
                        "Template Library به جای صفحه خالی",
                        "In-line Controls به جای Sidebar پیچیده",
                        "Click to Add + Drag & Drop",
                        "Auto-validation Guardrails",
                      ].map((s, i) => (
                        <div key={i} className="flex items-start gap-2.5 rounded-lg p-3" style={{ background: `${GREEN}09`, border: `1px solid ${GREEN}35` }}>
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: GREEN }} />
                          <span style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.65)", lineHeight: 1.7 }}>{s}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </FadeIn>
              </div>

              <FadeIn delay={0.22}>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { val: "↓۶۰٪", label: "کاهش نرخ خطا" },
                    { val: "۴.۷/۵", label: "رضایت کاربری (از ۲.۵)" },
                  ].map((m) => (
                    <div key={m.label} className="rounded-xl p-5 text-center" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                      <div style={{ fontFamily: FA, fontWeight: 700, fontSize: "32px", color: GREEN }}>{m.val}</div>
                      <div style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.45)", marginTop: "6px" }}>{m.label}</div>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </RevealSection>

            <Divider />

            {/* ════ SECTION 8 — PRODUCT GALLERY ════ */}
            <RevealSection id="product-gallery" className="py-6">
              <FadeIn>
                <SectionHeading
                  title="مشاهده تصاویر محصول"
                  icon={GalleryHorizontalEnd}
                  badge="Product Gallery"
                />
                <p
                  className="mb-10 max-w-[680px]"
                  style={{
                    fontFamily: FA,
                    fontSize: "14px",
                    lineHeight: 2,
                    color: "rgba(255,255,255,0.5)",
                  }}
                >
                  تصاویر و تصمیم‌های طراحی را براساس نقش کاربران بررسی کنید. هر نقش می‌تواند
                  تا پنج تصویر داشته باشد و با کلیک روی تصویر، نسخهٔ تمام‌صفحه باز می‌شود.
                </p>
              </FadeIn>
              <FadeIn delay={0.08}>
                <SharifProductGallery />
              </FadeIn>
            </RevealSection>

            <Divider />

            {/* ════ SECTION 9 — RESULTS ════ */}
            <RevealSection id="results" className="py-6">
              <FadeIn>
                <SectionHeading title="نتایج، اعتبارسنجی و ایمپکت بیزینسی" icon={BarChart2} />
              </FadeIn>

              <FadeIn delay={0.08}>
                <div className="rounded-xl overflow-hidden mb-8" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
                  <table className="w-full">
                    <thead>
                      <tr style={{ background: "rgba(255,255,255,0.05)" }}>
                        {["متریک", "قبل", "بعد", "تغییر"].map((h) => (
                          <th key={h} className="py-3 px-4 text-right" style={{ fontFamily: FA, fontWeight: 700, fontSize: "12px", color: "rgba(255,255,255,0.4)" }}>
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { metric: "نرخ خطای پذیرش", before: "۶۰٪", after: "۱۸٪", change: "↓۷۰٪" },
                        { metric: "ظرفیت روزانه", before: "۲۸ نمونه", after: "۴۸ نمونه", change: "↑۷۰٪" },
                        { metric: "زمان حضور کاربر", before: "۴۵-۵۵ دقیقه", after: "۲۵-۳۵ دقیقه", change: "↓۲۰ دقیقه" },
                        { metric: "تماس پشتیبانی", before: "بالا", after: "—", change: "↓۶۰٪" },
                        { metric: "رضایت کاربری", before: "۲.۵/۵", after: "۴.۷/۵", change: "↑۸۸٪" },
                      ].map((row, i) => (
                        <tr key={i} style={{ borderTop: "1px solid rgba(255,255,255,0.05)", background: i % 2 ? "rgba(255,255,255,0.02)" : "transparent" }}>
                          <td className="py-3.5 px-4" style={{ fontFamily: FA, fontSize: "13px", color: "rgba(255,255,255,0.75)" }}>{row.metric}</td>
                          <td className="py-3.5 px-4" style={{ fontFamily: FA, fontSize: "13px", color: "rgba(255,100,100,0.75)" }}>{row.before}</td>
                          <td className="py-3.5 px-4" style={{ fontFamily: FA, fontSize: "13px", color: "rgba(255,255,255,0.55)" }}>{row.after}</td>
                          <td className="py-3.5 px-4">
                            <span className="rounded-full px-2.5 py-1 text-xs" style={{ fontFamily: FA, fontWeight: 700, color: GREEN, background: `${GREEN}18`, border: `1px solid ${GREEN}44` }}>
                              {row.change}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </FadeIn>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { quote: "دیگه محیط آزمایشگاه رو با تماس‌های بی‌مورد به هم نمی‌خوره.", person: "اپراتور آزمایشگاه XRD" },
                  { quote: "اتوماسیون فرآیند، مقبولیت بالایی نزد مدیریت ارشد کسب کرد.", person: "مدیر کل دانشگاه شریف" },
                ].map((q, i) => (
                  <FadeIn key={i} delay={i * 0.08}>
                    <div className="rounded-xl p-5" style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${GREEN}30` }}>
                      <div style={{ fontFamily: FA, fontSize: "28px", color: GREEN, lineHeight: 1, marginBottom: "6px" }}>"</div>
                      <p style={{ fontFamily: FA, fontSize: "14px", lineHeight: 1.9, color: "rgba(255,255,255,0.75)", marginBottom: "12px" }}>{q.quote}</p>
                      <div style={{ fontFamily: FA, fontSize: "11px", color: "rgba(255,255,255,0.35)" }}>— {q.person}</div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </RevealSection>

            <Divider />

            {/* ════ SECTION 10 — LESSONS ════ */}
            <RevealSection id="lessons" className="py-6">
              <FadeIn>
                <SectionHeading title="درس‌آموخته‌ها و نگاه به آینده" icon={GraduationCap} />
              </FadeIn>

              <div className="grid grid-cols-2 gap-8">
                <FadeIn delay={0.08}>
                  <div>
                    <h4 style={{ fontFamily: FA, fontWeight: 700, fontSize: "14px", color: "#fff", marginBottom: "12px" }}>۳ درس اصلی</h4>
                    <div className="space-y-3 mb-6">
                      {[
                        "Workflow را بشکن قبل از اینکه UI بسازی — فرآیند آشفته با UI زیبا درست نمی‌شه",
                        "پارادوکس انعطاف vs سادگی را نمی‌شه با یک راه‌حل حل کرد — باید لایه‌بندی کنی",
                        "در B2B، تغییر رفتار سازمانی سخت‌تر از طراحی رابط کاربریه",
                      ].map((lesson, i) => (
                        <div key={i} className="flex gap-3 rounded-xl p-4" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full" style={{ background: `${GREEN}20`, border: `1px solid ${GREEN}50`, color: GREEN, fontFamily: FA, fontWeight: 700, fontSize: "12px" }}>
                            {["۱", "۲", "۳"][i]}
                          </div>
                          <p style={{ fontFamily: FA, fontSize: "13px", color: "rgba(255,255,255,0.65)", lineHeight: 1.8, paddingTop: "3px" }}>{lesson}</p>
                        </div>
                      ))}
                    </div>
                    <div className="rounded-xl p-4" style={{ background: `${GREEN}09`, border: `1px solid ${GREEN}35` }}>
                      <div style={{ fontFamily: FA, fontWeight: 700, fontSize: "12px", color: GREEN, marginBottom: "6px" }}>جمع‌بندی</div>
                      <p style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.6)", lineHeight: 1.9 }}>
                        بزرگ‌ترین درس این پروژه اینه که قبل از طراحی یک پیکسل، باید سیستم رو بفهمی. BPMN ابزاری بود که به من اجازه داد ببینم کجا واقعاً مشکل داریم.
                      </p>
                    </div>
                  </div>
                </FadeIn>
                <FadeIn delay={0.14}>
                  <div>
                    <h4 style={{ fontFamily: FA, fontWeight: 700, fontSize: "14px", color: "#fff", marginBottom: "12px" }}>فازهای بعدی</h4>
                    <div className="space-y-3 mb-6">
                      {[
                        { phase: "فاز ۱", title: "LIMS Core", status: "تکمیل‌شده، در محیط واقعی", emoji: "✅", c: GREEN },
                        { phase: "فاز ۲", title: "یکپارچه‌سازی سخت‌افزار لیبلینگ", status: "در حال اجرا", emoji: "🔵", c: BLUE },
                        { phase: "فاز ۳", title: "توسعه AI Agents تخصصی", status: "نقشه راه", emoji: "🟣", c: "#9B59B6" },
                      ].map((p, i) => (
                        <div key={i} className="flex items-center gap-3 rounded-xl p-4" style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${p.c}30` }}>
                          <span style={{ fontSize: "22px" }}>{p.emoji}</span>
                          <div>
                            <div style={{ fontFamily: FA, fontSize: "10px", color: "rgba(255,255,255,0.3)" }}>{p.phase}</div>
                            <div style={{ fontFamily: FA, fontWeight: 700, fontSize: "13px", color: "#fff" }}>{p.title}</div>
                            <div style={{ fontFamily: FA, fontSize: "11px", color: p.c }}>{p.status}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <h4 style={{ fontFamily: FA, fontWeight: 700, fontSize: "14px", color: "#fff", marginBottom: "10px" }}>بزرگ‌ترین چالش‌ها</h4>
                    {[
                      { challenge: "ورکفلوی آشفته", solution: "حل با BPMN و بازنویسی کامل فرآیند" },
                      { challenge: "فرم‌ساز داینامیک", solution: "حل با Template Library و Guardrails" },
                    ].map((c, i) => (
                      <div key={i} className="mb-2 rounded-lg p-3.5" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                        <div style={{ fontFamily: FA, fontWeight: 700, fontSize: "12px", color: "#f87171", marginBottom: "3px" }}>{c.challenge}</div>
                        <div style={{ fontFamily: FA, fontSize: "11px", color: GREEN }}>← {c.solution}</div>
                      </div>
                    ))}
                  </div>
                </FadeIn>
              </div>
            </RevealSection>

            <Divider />

            {/* ════ SECTION 11 — DOWNLOAD ════ */}

          </main>
        </div>
      </div>
    </div>
  );
}
