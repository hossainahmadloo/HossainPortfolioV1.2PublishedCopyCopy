import { useState, useEffect } from "react";
import {
  ArrowRight,
  LayoutDashboard,
  Target,
  AlertTriangle,
  Search,
  Layers,
  Map,
  Bell,
  BarChart2,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import type { CaseStudyDetail } from "./case-study-data-fa";
import type { PortfolioTheme } from "./style-themes";
import { SharedNavbar } from "./SharedNavbar";

/* ── shared design tokens ── */
const FA = "'Vazirmatn', sans-serif";
const GREEN = "#888888";
const BLUE = "#555555";
const BG = "#0D0D0D";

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
  return <div className="my-14 h-px" style={{ background: "rgba(255,255,255,0.06)" }} />;
}

/* ════════════════════════════════════════
   NAV CONFIG
   ════════════════════════════════════════ */
const NAV_SECTIONS = [
  { id: "hero",       label: "معرفی پروژه",       icon: LayoutDashboard },
  { id: "overview",   label: "نمای کلی",           icon: Target },
  { id: "problem",    label: "چالش اصلی",          icon: AlertTriangle },
  { id: "research",   label: "تحقیق و کشف",        icon: Search },
  { id: "process",    label: "فرآیند طراحی",       icon: Layers },
  { id: "map",        label: "نقشه زنده ناوگان",   icon: Map },
  { id: "alerts",     label: "سیستم هشدار AI",     icon: Bell },
  { id: "kpis",       label: "سنجش موفقیت",        icon: TrendingUp },
  { id: "results",    label: "نتایج و ایمپکت",     icon: BarChart2 },
  { id: "learnings",  label: "درس‌آموخته‌ها",      icon: CheckCircle2 },
];

/* ════════════════════════════════════════
   MAIN COMPONENT
   ════════════════════════════════════════ */
export function DriveeCaseStudy({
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

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { rootMargin: "-80px 0px -60% 0px" }
    );
    NAV_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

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

          {/* ── RIGHT: Sticky Sidebar Nav ── */}
          <aside className="hidden lg:block" style={{ width: "220px", flexShrink: 0 }}>
            <div className="sticky" style={{ top: "80px", paddingTop: "48px" }}>
              {/* Project badge */}
              <div className="mb-6">
                <div
                  className="flex items-center gap-2 rounded-lg px-3 py-2"
                  style={{ background: `${GREEN}10`, border: `1px solid ${GREEN}30` }}
                >
                  <LayoutDashboard className="h-4 w-4" style={{ color: GREEN }} strokeWidth={1.5} />
                  <span style={{ fontFamily: FA, fontSize: "12px", color: GREEN, fontWeight: 600 }}>Drivee.ai Dashboard</span>
                </div>
              </div>

              <nav className="space-y-1">
                {NAV_SECTIONS.map(({ id, label, icon: Icon }) => {
                  const isActive = activeSection === id;
                  return (
                    <button
                      key={id}
                      onClick={() => scrollTo(id)}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-right transition-all"
                      style={{
                        fontFamily: FA,
                        fontSize: "13px",
                        color: isActive ? "#fff" : "rgba(255,255,255,0.4)",
                        background: isActive ? `${GREEN}18` : "transparent",
                        border: isActive ? `1px solid ${GREEN}44` : "1px solid transparent",
                      }}
                      onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.color = "rgba(255,255,255,0.7)"; }}
                      onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.color = "rgba(255,255,255,0.4)"; }}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" style={{ color: isActive ? GREEN : "rgba(255,255,255,0.3)" }} strokeWidth={1.5} />
                      <span>{label}</span>
                      {isActive && <div className="mr-auto h-1.5 w-1.5 rounded-full" style={{ background: GREEN, flexShrink: 0 }} />}
                    </button>
                  );
                })}
              </nav>

              {/* Progress */}
              <div className="mt-6 space-y-1">
                <div className="flex items-center justify-between">
                  <span style={{ fontFamily: FA, fontSize: "11px", color: "rgba(255,255,255,0.25)" }}>پیشرفت مطالعه</span>
                  <span style={{ fontFamily: FA, fontSize: "11px", color: GREEN }}>
                    {NAV_SECTIONS.findIndex((s) => s.id === activeSection) + 1}/{NAV_SECTIONS.length}
                  </span>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,0.08)" }}>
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

          {/* ── LEFT: Content ── */}
          <main className="min-w-0 flex-1 py-12">

            {/* ════ HERO ════ */}
            <section id="hero" className="scroll-mt-20 pb-14">
              <FadeIn>
                <div className="mb-5 flex flex-wrap gap-2">
                  {["AI/ML", "مصورسازی بلادرنگ", "داشبورد پیچیده", "۸ ماه"].map((tag) => (
                    <span key={tag} className="rounded-full px-3 py-1 text-xs" style={{ background: `${GREEN}18`, border: `1px solid ${GREEN}44`, color: GREEN, fontFamily: FA }}>
                      {tag}
                    </span>
                  ))}
                </div>

                <h1 style={{ fontFamily: FA, fontWeight: 700, fontSize: "clamp(28px,4vw,44px)", lineHeight: 1.35, color: "#fff", marginBottom: "16px" }}>
                  {study.projectName}
                </h1>
                <p style={{ fontFamily: FA, fontSize: "17px", lineHeight: 2, color: "rgba(255,255,255,0.55)", marginBottom: "36px", maxWidth: "620px" }}>
                  {study.tagline}
                </p>

                {/* Key metric */}
                <div className="mb-8 grid grid-cols-3 gap-4">
                  {[
                    { value: "↓۶۵٪", label: "بهبود زمان تشخیص ناهنجاری" },
                    { value: "↓۷۸٪", label: "کاهش False Positive هشدارها" },
                    { value: "↑۴۲٪", label: "افزایش بهره‌وری اپراتورها" },
                  ].map((m) => (
                    <div key={m.label} className="rounded-xl p-5" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                      <div style={{ fontFamily: FA, fontWeight: 700, fontSize: "34px", lineHeight: 1, background: `linear-gradient(135deg, ${GREEN}, ${BLUE})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                        {m.value}
                      </div>
                      <div style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.45)", marginTop: "8px" }}>{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Meta */}
                <div className="grid grid-cols-2 gap-5 rounded-xl p-6 mb-8" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  {[
                    { label: "نقش", value: study.role },
                    { label: "مدت پروژه", value: study.timeline },
                    { label: "ابزارها", value: study.tools.slice(0, 4).join("، ") },
                    { label: "وضعیت", value: "پیاده‌سازی‌شده در محیط واقعی" },
                  ].map((item) => (
                    <div key={item.label}>
                      <div style={{ fontFamily: FA, fontSize: "11px", color: "rgba(255,255,255,0.3)", marginBottom: "4px" }}>{item.label}</div>
                      <div style={{ fontFamily: FA, fontSize: "14px", color: "rgba(255,255,255,0.8)" }}>{item.value}</div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {study.tags.map((tag) => <Tag key={tag} label={tag} />)}
                </div>
              </FadeIn>
            </section>

            <Divider />

            {/* ════ OVERVIEW ════ */}
            <section id="overview" className="scroll-mt-20 py-4">
              <FadeIn><SectionHeading title="نمای کلی" icon={Target} /></FadeIn>
              <FadeIn delay={0.08}>
                <p style={{ fontFamily: FA, fontSize: "16px", lineHeight: 2, color: "rgba(255,255,255,0.65)" }}>
                  {study.overview}
                </p>
              </FadeIn>
            </section>

            <Divider />

            {/* ════ PROBLEM ════ */}
            <section id="problem" className="scroll-mt-20 py-4">
              <FadeIn><SectionHeading title="چالش اصلی — مدیریت پیچیدگی داده بلادرنگ" icon={AlertTriangle} /></FadeIn>

              <FadeIn delay={0.08}>
                <div className="mb-6 rounded-xl p-5" style={{ background: `${BLUE}09`, border: `1px solid ${BLUE}35` }}>
                  <p style={{ fontFamily: FA, fontSize: "15px", lineHeight: 2, color: "rgba(255,255,255,0.7)", fontStyle: "italic" }}>
                    «{study.challenge.description}»
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.14}>
                <div className="space-y-2.5">
                  {study.challenge.painPoints.map((point, i) => (
                    <div key={i} className="flex items-start gap-3 rounded-lg p-3.5" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs" style={{ background: "rgba(220,50,50,0.2)", color: "#f87171", fontFamily: FA, fontWeight: 700 }}>
                        {i + 1}
                      </div>
                      <span style={{ fontFamily: FA, fontSize: "13px", color: "rgba(255,255,255,0.7)", lineHeight: 1.8 }}>{point}</span>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </section>

            <Divider />

            {/* ════ RESEARCH ════ */}
            <section id="research" className="scroll-mt-20 py-4">
              <FadeIn><SectionHeading title="تحقیق و کشف" icon={Search} /></FadeIn>

              <FadeIn delay={0.08}>
                <div className="mb-6 grid grid-cols-2 gap-4">
                  {study.research.methods.map((method) => (
                    <div key={method.name} className="rounded-xl p-4" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                      <h4 style={{ fontFamily: FA, fontWeight: 700, fontSize: "14px", color: "#fff", marginBottom: "8px" }}>{method.name}</h4>
                      <p style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.55)", lineHeight: 1.8 }}>{method.detail}</p>
                    </div>
                  ))}
                </div>
              </FadeIn>

              <FadeIn delay={0.14}>
                <h3 style={{ fontFamily: FA, fontWeight: 700, fontSize: "16px", color: "#fff", marginBottom: "12px" }}>یافته‌های کلیدی</h3>
                <div className="space-y-2.5">
                  {study.research.insights.map((insight, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 rounded-lg p-4"
                      style={{ background: `${GREEN}09`, borderRight: `3px solid ${GREEN}`, borderRadius: "0 10px 10px 0" }}
                    >
                      <Search className="mt-0.5 h-4 w-4 shrink-0" style={{ color: GREEN }} />
                      <span style={{ fontFamily: FA, fontSize: "13px", color: "rgba(255,255,255,0.7)", lineHeight: 1.8 }}>{insight}</span>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </section>

            <Divider />

            {/* ════ PROCESS ════ */}
            <section id="process" className="scroll-mt-20 py-4">
              <FadeIn><SectionHeading title="فرآیند طراحی — ۴ مرحله" icon={Layers} /></FadeIn>

              <div className="space-y-4">
                {study.process.steps.map((step, i) => (
                  <FadeIn key={step.title} delay={i * 0.08}>
                    <div className="relative overflow-hidden rounded-xl p-5" style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${GREEN}25` }}>
                      {/* Large background number */}
                      <span
                        aria-hidden
                        style={{
                          position: "absolute",
                          left: "-8px",
                          top: "50%",
                          transform: "translateY(-50%)",
                          fontSize: "110px",
                          fontWeight: 900,
                          lineHeight: 1,
                          fontFamily: FA,
                          color: GREEN,
                          opacity: 0.07,
                          pointerEvents: "none",
                          userSelect: "none",
                        }}
                      >
                        {i + 1}
                      </span>
                      <div className="relative">
                        <div className="mb-2 flex items-center gap-2">
                          <span style={{ fontFamily: FA, fontWeight: 700, fontSize: "13px", color: GREEN }}>{i + 1}.</span>
                          <h4 style={{ fontFamily: FA, fontWeight: 700, fontSize: "15px", color: "#fff" }}>{step.title}</h4>
                        </div>
                        <p style={{ fontFamily: FA, fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: 1.8 }}>{step.description}</p>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </section>

            <Divider />

            {/* ════ MAP / LIVE FLEET ════ */}
            <section id="map" className="scroll-mt-20 py-4">
              <FadeIn><SectionHeading title="نقشه زنده ناوگان" icon={Map} badge="قابلیت کلیدی" /></FadeIn>

              <FadeIn delay={0.08}>
                <div className="mb-6 rounded-xl p-5" style={{ background: `${GREEN}09`, border: `1px solid ${GREEN}35` }}>
                  <p style={{ fontFamily: FA, fontSize: "15px", lineHeight: 2, color: "rgba(255,255,255,0.75)" }}>
                    {study.solution.features[0]?.description}
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.14}>
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { color: GREEN,     dot: "●", label: "فعال" },
                    { color: "#D6A22A", dot: "●", label: "نیازمند توجه" },
                    { color: "#ef4444", dot: "●", label: "بحرانی" },
                    { color: "rgba(255,255,255,0.3)", dot: "●", label: "آفلاین" },
                  ].map((s) => (
                    <div key={s.label} className="flex items-center gap-2 rounded-lg px-3 py-2.5" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                      <span style={{ color: s.color, fontSize: "16px" }}>{s.dot}</span>
                      <span style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.65)" }}>{s.label}</span>
                    </div>
                  ))}
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <div className="mt-5 rounded-xl p-5" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <h4 style={{ fontFamily: FA, fontWeight: 700, fontSize: "14px", color: "#fff", marginBottom: "12px" }}>
                    {study.solution.features[1]?.title}
                  </h4>
                  <p style={{ fontFamily: FA, fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: 1.8 }}>
                    {study.solution.features[1]?.description}
                  </p>
                </div>
              </FadeIn>
            </section>

            <Divider />

            {/* ════ ALERTS AI ════ */}
            <section id="alerts" className="scroll-mt-20 py-4">
              <FadeIn><SectionHeading title="سیستم هشدار مبتنی بر AI" icon={Bell} badge="چالش طراحی" /></FadeIn>

              <FadeIn delay={0.08}>
                <div className="mb-6 rounded-xl p-5" style={{ background: `${BLUE}09`, border: `1px solid ${BLUE}35` }}>
                  <p style={{ fontFamily: FA, fontSize: "15px", lineHeight: 2, color: "rgba(255,255,255,0.75)", fontStyle: "italic" }}>
                    «{study.solution.features[2]?.description}»
                  </p>
                </div>
              </FadeIn>

              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { label: "Critical", desc: "نیازمند اقدام فوری", color: "#ef4444" },
                  { label: "Warning",  desc: "بررسی در اسرع وقت", color: "#D6A22A" },
                  { label: "Info",     desc: "صرفاً اطلاع‌رسانی",  color: BLUE },
                ].map((level) => (
                  <FadeIn key={level.label} delay={0.1}>
                    <div className="rounded-xl p-4" style={{ background: `${level.color}10`, border: `1px solid ${level.color}40` }}>
                      <div style={{ fontFamily: FA, fontWeight: 700, fontSize: "15px", color: level.color, marginBottom: "6px" }}>{level.label}</div>
                      <div style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.55)" }}>{level.desc}</div>
                    </div>
                  </FadeIn>
                ))}
              </div>

              <FadeIn delay={0.22}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl p-5 text-center" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                    <div style={{ fontFamily: FA, fontWeight: 700, fontSize: "32px", color: GREEN }}>۶۸٪ ← ۱۵٪</div>
                    <div style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.45)", marginTop: "6px" }}>نرخ False Positive</div>
                  </div>
                  <div className="rounded-xl p-5 text-center" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                    <div style={{ fontFamily: FA, fontWeight: 700, fontSize: "32px", color: GREEN }}>۸ ← ۲.۸ دقیقه</div>
                    <div style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.45)", marginTop: "6px" }}>میانگین زمان تشخیص</div>
                  </div>
                </div>
              </FadeIn>
            </section>

            <Divider />

            {/* ════ KPIs & SUCCESS METRICS ════ */}
            <section id="kpis" className="scroll-mt-20 py-4">
              <FadeIn><SectionHeading title="Measuring Success & Product Impact" icon={TrendingUp} /></FadeIn>

              {/* ── Intro ── */}
              <FadeIn delay={0.08}>
                <p style={{ fontFamily: FA, fontSize: "15px", lineHeight: 2, color: "rgba(255,255,255,0.65)", marginBottom: "12px" }}>
                  تحقیقات نشان داد که چالش اصلی محصول صرفاً رابط کاربری یا کمبود قابلیت‌ها نبود. مشکلات اصلی شامل از دست رفتن لیدها، Follow-upهای ناقص، نبود اولویت‌بندی مناسب، فرآیندهای پراکنده فروش و عدم اعتماد به اتوماسیون بود.
                </p>
                <p style={{ fontFamily: FA, fontSize: "15px", lineHeight: 2, color: "rgba(255,255,255,0.65)", marginBottom: "28px" }}>
                  برای ارزیابی موفقیت بازطراحی، مجموعه‌ای از KPIها تعریف شد که مستقیماً به اهداف کاربران، تیم فروش و کسب‌وکار مرتبط بودند.
                </p>
              </FadeIn>

              {/* ── Impact Framework ── */}
              <FadeIn delay={0.14}>
                <div
                  className="mb-10 rounded-xl p-6"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
                >
                  <div style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.35)", marginBottom: "16px", textAlign: "center" }}>
                    Impact Framework
                  </div>
                  <div className="flex items-center justify-center gap-0 flex-wrap">
                    {[
                      "Research Insights",
                      "Problem Definition",
                      "Design Decisions",
                      "AI Workflows",
                      "Success Metrics",
                      "Business Outcomes",
                    ].map((step, i, arr) => (
                      <div key={step} className="flex items-center">
                        <div className="flex flex-col items-center gap-1.5">
                          <div
                            className="flex h-7 w-7 items-center justify-center rounded-full text-xs"
                            style={{
                              background: `linear-gradient(135deg, ${GREEN}, ${BLUE})`,
                              color: "#0d0f14",
                              fontFamily: FA,
                              fontWeight: 700,
                              flexShrink: 0,
                            }}
                          >
                            {i + 1}
                          </div>
                          <span
                            style={{
                              fontFamily: FA,
                              fontSize: "11px",
                              color: i === arr.length - 1 ? GREEN : "rgba(255,255,255,0.6)",
                              fontWeight: i === arr.length - 1 ? 700 : 400,
                              textAlign: "center",
                              maxWidth: "72px",
                              lineHeight: 1.4,
                            }}
                          >
                            {step}
                          </span>
                        </div>
                        {i < arr.length - 1 && (
                          <div
                            style={{
                              width: "28px",
                              height: "1px",
                              background: `linear-gradient(90deg, ${GREEN}60, ${BLUE}60)`,
                              margin: "0 4px",
                              marginBottom: "20px",
                              flexShrink: 0,
                            }}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>

              {/* ── 5 KPI Cards ── */}
              <div className="space-y-4 mb-10">
                {[
                  {
                    num: "01",
                    title: "Lead Response Time",
                    problem: "بخش زیادی از لیدها در ساعات اولیه پاسخ دریافت نمی‌کردند و فرصت‌های فروش از دست می‌رفت.",
                    discovery: ["User Interviews", "CRM Data Review", "Sales Team Interviews"],
                    decisions: ["AI Lead Agent", "Automated First Response", "Smart Lead Routing"],
                    why: "سرعت پاسخ‌دهی یکی از مهم‌ترین عوامل تبدیل لید به فرصت فروش است.",
                    outcomes: ["کاهش زمان پاسخ اولیه", "افزایش احتمال تعامل مشتری", "بهبود کیفیت ارتباط اولیه"],
                  },
                  {
                    num: "02",
                    title: "Follow-up Completion Rate",
                    problem: "بخش زیادی از Follow-upها فراموش می‌شدند یا به‌صورت نامنظم انجام می‌شدند.",
                    discovery: ["Journey Mapping", "Workflow Analysis", "User Interviews"],
                    decisions: ["Follow-up Agent", "Escalation Workflow", "Automated Reminder System"],
                    why: "Follow-up کامل یکی از مهم‌ترین عوامل جلوگیری از Lead Leakage است.",
                    outcomes: ["افزایش نرخ Follow-up", "کاهش فراموشی لیدها", "بهبود نظم فرآیند فروش"],
                  },
                  {
                    num: "03",
                    title: "Appointment Booking Rate",
                    problem: "هماهنگی Appointmentها زمان‌بر و وابسته به تیم فروش بود.",
                    discovery: ["Task Analysis", "Sales Observation", "Stakeholder Interviews"],
                    decisions: ["Appointment Agent", "Smart Scheduling", "Calendar Integration"],
                    why: "Appointment یکی از مهم‌ترین مراحل تبدیل لید به فرصت فروش است.",
                    outcomes: ["افزایش تعداد Appointmentها", "کاهش اصطکاک فرآیند رزرو", "افزایش نرخ تعامل مشتریان"],
                  },
                  {
                    num: "04",
                    title: "Lead Leakage Rate",
                    problem: "لیدها در مراحل مختلف قیف فروش گم می‌شدند و پیگیری نمی‌شدند.",
                    discovery: ["Funnel Analysis", "CRM Audit", "Workflow Review"],
                    decisions: ["AI Lead Prioritization", "Automated Task Generation", "Lead Visibility Layer"],
                    why: "Lead Leakage مستقیماً بر عملکرد فروش و درآمد تأثیر می‌گذارد.",
                    outcomes: ["کاهش لیدهای ازدست‌رفته", "افزایش قابلیت رهگیری", "بهبود دید عملیاتی مدیران فروش"],
                  },
                  {
                    num: "05",
                    title: "Test Drive Booking Rate",
                    problem: "بسیاری از لیدها هرگز به مرحله Test Drive نمی‌رسیدند.",
                    discovery: ["Conversion Funnel Analysis", "Sales Team Interviews"],
                    decisions: ["Lead Scoring", "Personalized AI Communication", "Automated Scheduling"],
                    why: "Test Drive نزدیک‌ترین مرحله به تصمیم خرید خودرو است.",
                    outcomes: ["افزایش تعداد Test Driveهای رزروشده", "تمرکز بیشتر روی لیدهای باکیفیت", "افزایش فرصت‌های فروش"],
                  },
                ].map((kpi, i) => (
                  <FadeIn key={kpi.num} delay={i * 0.06}>
                    <div
                      className="rounded-xl overflow-hidden"
                      style={{ border: `1px solid ${GREEN}30` }}
                    >
                      {/* KPI header */}
                      <div
                        className="flex items-center gap-3 px-5 py-3"
                        style={{ background: `${GREEN}10`, borderBottom: `1px solid ${GREEN}20` }}
                      >
                        <div
                          className="flex h-8 w-12 items-center justify-center rounded-lg text-xs"
                          style={{ background: `linear-gradient(135deg, ${GREEN}, ${BLUE})`, color: "#0d0f14", fontFamily: FA, fontWeight: 700 }}
                        >
                          KPI {kpi.num}
                        </div>
                        <span style={{ fontFamily: FA, fontWeight: 700, fontSize: "15px", color: "#fff" }}>{kpi.title}</span>
                      </div>

                      {/* KPI body — 2×2 grid */}
                      <div className="grid grid-cols-2 gap-0" style={{ background: "rgba(255,255,255,0.03)" }}>
                        {/* Problem */}
                        <div className="p-4" style={{ borderLeft: `1px solid rgba(255,255,255,0.06)`, borderBottom: `1px solid rgba(255,255,255,0.06)` }}>
                          <div style={{ fontFamily: FA, fontSize: "10px", color: "#f87171", fontWeight: 700, marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Problem</div>
                          <p style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.65)", lineHeight: 1.8 }}>{kpi.problem}</p>
                        </div>

                        {/* Discovery Methods */}
                        <div className="p-4" style={{ borderBottom: `1px solid rgba(255,255,255,0.06)` }}>
                          <div style={{ fontFamily: FA, fontSize: "10px", color: BLUE, fontWeight: 700, marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Discovery Methods</div>
                          <div className="space-y-1">
                            {kpi.discovery.map((d) => (
                              <div key={d} className="flex items-center gap-1.5">
                                <div className="h-1 w-1 rounded-full" style={{ background: BLUE, flexShrink: 0 }} />
                                <span style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.6)" }}>{d}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Design Decision */}
                        <div className="p-4" style={{ borderLeft: `1px solid rgba(255,255,255,0.06)` }}>
                          <div style={{ fontFamily: FA, fontSize: "10px", color: GREEN, fontWeight: 700, marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Design Decision</div>
                          <div className="space-y-1">
                            {kpi.decisions.map((d) => (
                              <div key={d} className="flex items-center gap-1.5">
                                <div className="h-1 w-1 rounded-full" style={{ background: GREEN, flexShrink: 0 }} />
                                <span style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.6)" }}>{d}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Outcome */}
                        <div className="p-4">
                          <div style={{ fontFamily: FA, fontSize: "10px", color: "rgba(255,255,255,0.4)", fontWeight: 700, marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Outcome</div>
                          <div className="space-y-1">
                            {kpi.outcomes.map((o) => (
                              <div key={o} className="flex items-center gap-1.5">
                                <CheckCircle2 className="h-3 w-3 shrink-0" style={{ color: GREEN }} />
                                <span style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.6)" }}>{o}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Why this metric */}
                      <div
                        className="px-5 py-3"
                        style={{ background: "rgba(255,255,255,0.02)", borderTop: `1px solid rgba(255,255,255,0.06)` }}
                      >
                        <span style={{ fontFamily: FA, fontSize: "11px", color: "rgba(255,255,255,0.3)" }}>چرا این متریک؟ — </span>
                        <span style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.55)", lineHeight: 1.7 }}>{kpi.why}</span>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>

              {/* ── AI Trust Metrics ── */}
              <FadeIn delay={0.1}>
                <div
                  className="mb-8 rounded-xl p-6"
                  style={{ background: `${BLUE}09`, border: `1px solid ${BLUE}35` }}
                >
                  <h3 style={{ fontFamily: FA, fontWeight: 700, fontSize: "16px", color: "#fff", marginBottom: "6px" }}>AI Trust Metrics</h3>
                  <p style={{ fontFamily: FA, fontSize: "13px", color: "rgba(255,255,255,0.5)", lineHeight: 1.8, marginBottom: "18px" }}>
                    تحقیقات نشان داد بزرگ‌ترین نگرانی دیلرها عملکرد غیرقابل پیش‌بینی AI و از دست رفتن کنترل روی ارتباط با مشتریان بود. برای افزایش اعتماد به سیستم، شاخص‌های زیر مورد توجه قرار گرفتند:
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { emoji: "🎛️", title: "Human Override Capability", desc: "امکان مداخله و کنترل انسانی روی تصمیمات AI" },
                      { emoji: "🎯", title: "AI Lead Qualification Accuracy", desc: "دقت AI در اولویت‌بندی و ارزیابی لیدها" },
                      { emoji: "💬", title: "AI Response Quality", desc: "کیفیت و ارتباط پاسخ‌های تولیدشده توسط AI" },
                      { emoji: "🎨", title: "Brand Voice Consistency", desc: "هماهنگی رفتار و لحن AI با برند هر دیلرشیپ" },
                    ].map((item) => (
                      <div
                        key={item.title}
                        className="flex items-start gap-3 rounded-lg p-3.5"
                        style={{ background: "rgba(255,255,255,0.05)", border: `1px solid ${BLUE}30` }}
                      >
                        <span style={{ fontSize: "20px", flexShrink: 0 }}>{item.emoji}</span>
                        <div>
                          <div style={{ fontFamily: FA, fontWeight: 700, fontSize: "13px", color: "#fff", marginBottom: "3px" }}>{item.title}</div>
                          <div style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>{item.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>

              {/* ── Operational Transformation ── */}
              <FadeIn delay={0.14}>
                <h3 style={{ fontFamily: FA, fontWeight: 700, fontSize: "16px", color: "#fff", marginBottom: "14px" }}>Operational Transformation</h3>
                <div className="grid grid-cols-2 gap-5 mb-8">
                  {/* Before */}
                  <div className="rounded-xl p-5" style={{ background: "rgba(220,50,50,0.06)", border: "1px solid rgba(220,50,50,0.2)" }}>
                    <div className="mb-4 inline-flex items-center rounded-full px-3 py-1" style={{ background: "rgba(220,50,50,0.15)", border: "1px solid rgba(220,50,50,0.3)" }}>
                      <span style={{ fontFamily: FA, fontSize: "11px", color: "#f87171" }}>قبل — Before</span>
                    </div>
                    <div className="space-y-2">
                      {[
                        "Manual Follow-ups",
                        "Static Lead Management",
                        "Appointment Coordination by Sales Team",
                        "Fragmented Workflows",
                        "Limited Visibility into Lead Status",
                      ].map((item, i, arr) => (
                        <div key={item}>
                          <div className="flex items-start gap-2">
                            <span style={{ color: "#f87171", fontSize: "13px", flexShrink: 0, marginTop: "1px" }}>✗</span>
                            <span style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.6)", lineHeight: 1.7 }}>{item}</span>
                          </div>
                          {i < arr.length - 1 && <div className="my-1 mr-4 h-px" style={{ background: "rgba(220,50,50,0.12)" }} />}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* After */}
                  <div className="rounded-xl p-5" style={{ background: `${GREEN}08`, border: `1px solid ${GREEN}30` }}>
                    <div className="mb-4 inline-flex items-center rounded-full px-3 py-1" style={{ background: `${GREEN}20`, border: `1px solid ${GREEN}55` }}>
                      <span style={{ fontFamily: FA, fontSize: "11px", color: GREEN }}>بعد — After</span>
                    </div>
                    <div className="space-y-2">
                      {[
                        "AI-assisted Follow-ups",
                        "Intelligent Lead Prioritization",
                        "Automated Appointment Scheduling",
                        "Unified AI-powered Operations",
                        "Explainable Lead Decisions",
                      ].map((item, i, arr) => (
                        <div key={item}>
                          <div className="flex items-start gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: GREEN }} />
                            <span style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.7)", lineHeight: 1.7 }}>{item}</span>
                          </div>
                          {i < arr.length - 1 && <div className="my-1 mr-4 h-px" style={{ background: `${GREEN}15` }} />}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* ── Key Product Insight ── */}
              <FadeIn delay={0.2}>
                <div
                  className="rounded-xl p-6"
                  style={{ background: `${GREEN}09`, borderRight: `4px solid ${GREEN}`, borderRadius: "0 14px 14px 0", border: `1px solid ${GREEN}35`, borderRightWidth: "4px" }}
                >
                  <div style={{ fontFamily: FA, fontSize: "11px", color: GREEN, fontWeight: 700, marginBottom: "12px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                    Key Product Insight
                  </div>
                  <p style={{ fontFamily: FA, fontWeight: 700, fontSize: "16px", color: "#fff", lineHeight: 1.7, marginBottom: "10px" }}>
                    هدف این پروژه جایگزینی نیروی انسانی با هوش مصنوعی نبود.
                  </p>
                  <p style={{ fontFamily: FA, fontSize: "14px", color: "rgba(255,255,255,0.65)", lineHeight: 1.9, marginBottom: "8px" }}>
                    تمرکز اصلی بر طراحی سیستمی بود که بتواند تصمیمات تکراری و عملیاتی را خودکار کند، در حالی که شفافیت، کنترل و اعتماد همچنان در اختیار تیم فروش باقی بماند.
                  </p>
                  <p style={{ fontFamily: FA, fontSize: "14px", color: GREEN, lineHeight: 1.9, fontWeight: 600 }}>
                    AI به‌عنوان یک همکار عملیاتی طراحی شد، نه یک جایگزین برای کارشناسان فروش.
                  </p>
                </div>
              </FadeIn>
            </section>

            <Divider />

            {/* ════ RESULTS ════ */}
            <section id="results" className="scroll-mt-20 py-4">
              <FadeIn><SectionHeading title="نتایج و ایمپکت" icon={BarChart2} /></FadeIn>

              <FadeIn delay={0.08}>
                <div className="mb-8 grid grid-cols-3 gap-3">
                  {study.results.metrics.map((m) => (
                    <div key={m.label} className="rounded-xl p-4" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                      <div style={{ fontFamily: FA, fontWeight: 700, fontSize: "22px", color: GREEN }}>{m.value}</div>
                      <div style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.45)", marginTop: "6px", lineHeight: 1.5 }}>{m.label}</div>
                    </div>
                  ))}
                </div>
              </FadeIn>

              <FadeIn delay={0.14}>
                <div className="rounded-xl p-5" style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${GREEN}35` }}>
                  <div style={{ fontFamily: FA, fontSize: "28px", color: GREEN, lineHeight: 1, marginBottom: "8px" }}>"</div>
                  <p style={{ fontFamily: FA, fontSize: "15px", lineHeight: 1.9, color: "rgba(255,255,255,0.8)", fontStyle: "italic", marginBottom: "14px" }}>
                    {study.results.quote.text}
                  </p>
                  <div>
                    <div style={{ fontFamily: FA, fontWeight: 700, fontSize: "13px", color: "#fff" }}>{study.results.quote.author}</div>
                    <div style={{ fontFamily: FA, fontSize: "11px", color: "rgba(255,255,255,0.4)", marginTop: "2px" }}>{study.results.quote.role}</div>
                  </div>
                </div>
              </FadeIn>
            </section>

            <Divider />

            {/* ════ LEARNINGS ════ */}
            <section id="learnings" className="scroll-mt-20 py-4 pb-20">
              <FadeIn><SectionHeading title="درس‌آموخته‌ها" icon={CheckCircle2} /></FadeIn>

              <div className="space-y-3">
                {study.learnings.map((learning, i) => (
                  <FadeIn key={i} delay={i * 0.07}>
                    <div className="flex gap-3 rounded-xl p-4" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full" style={{ background: `${GREEN}20`, border: `1px solid ${GREEN}50`, color: GREEN, fontFamily: FA, fontWeight: 700, fontSize: "12px" }}>
                        {i + 1}
                      </div>
                      <p style={{ fontFamily: FA, fontSize: "13px", color: "rgba(255,255,255,0.65)", lineHeight: 1.8, paddingTop: "3px" }}>{learning}</p>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </section>

          </main>
        </div>
      </div>
    </div>
  );
}
