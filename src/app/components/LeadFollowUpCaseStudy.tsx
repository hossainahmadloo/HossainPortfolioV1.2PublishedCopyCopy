import { useState, useEffect } from "react";
import {
  ArrowRight,
  Bot,
  Target,
  AlertTriangle,
  TrendingUp,
  Lightbulb,
  Brain,
  Zap,
  Activity,
  CheckCircle2,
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

/* ── card wrapper ── */
function Card({ children, accent }: { children: React.ReactNode; accent?: string }) {
  return (
    <div
      className="rounded-xl p-5"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: `1px solid ${accent ? accent + "40" : "rgba(255,255,255,0.09)"}`,
      }}
    >
      {children}
    </div>
  );
}

/* ════════════════════════════════════════
   NAV CONFIG
   ════════════════════════════════════════ */
const NAV_SECTIONS = [
  { id: "hero",           label: "معرفی پروژه",      icon: Bot },
  { id: "overview",       label: "نمای کلی",          icon: Target },
  { id: "problem",        label: "کشف مسئله",         icon: AlertTriangle },
  { id: "kpis",           label: "KPI‌ها",             icon: TrendingUp },
  { id: "research",       label: "تحقیق و کشف",       icon: Lightbulb },
  { id: "solution-space", label: "فضای راه‌حل",       icon: Brain },
  { id: "architecture",   label: "معماری سیستم",      icon: Zap },
  { id: "ux-design",      label: "طراحی UX",          icon: Activity },
  { id: "results",        label: "نتایج و ایمپکت",    icon: CheckCircle2 },
];

/* ════════════════════════════════════════
   MAIN COMPONENT
   ════════════════════════════════════════ */
export function LeadFollowUpCaseStudy({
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
                  <Bot className="h-4 w-4" style={{ color: GREEN }} strokeWidth={1.5} />
                  <span style={{ fontFamily: FA, fontSize: "12px", color: GREEN, fontWeight: 600 }}>AI Follow-up Agent</span>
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
                  {["B2B SaaS", "CRM + AI Agent", "طراحی ایجنت"].map((tag) => (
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
                <div className="mb-8">
                  <div
                    className="inline-flex flex-col rounded-xl p-5"
                    style={{ background: `${GREEN}10`, border: `1px solid ${GREEN}40` }}
                  >
                    <div style={{ fontFamily: FA, fontWeight: 700, fontSize: "38px", lineHeight: 1, background: `linear-gradient(135deg, ${GREEN}, ${BLUE})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                      {study.metric}
                    </div>
                    <div style={{ fontFamily: FA, fontSize: "13px", color: "rgba(255,255,255,0.45)", marginTop: "8px" }}>تأثیر کلیدی</div>
                  </div>
                </div>

                {/* Meta */}
                <div className="grid grid-cols-2 gap-5 rounded-xl p-6 mb-8" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  {[
                    { label: "نقش", value: study.role },
                    { label: "مدت پروژه", value: study.timeline },
                    { label: "تیم", value: study.team || "طراح محصول، توسعه‌دهنده، PM" },
                    { label: "ابزارها", value: study.tools.slice(0, 3).join("، ") },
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
              <FadeIn><SectionHeading title="کشف مسئله" icon={AlertTriangle} /></FadeIn>

              <FadeIn delay={0.08}>
                <p style={{ fontFamily: FA, fontSize: "15px", lineHeight: 2, color: "rgba(255,255,255,0.65)", marginBottom: "24px" }}>
                  {study.challenge.description}
                </p>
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

            {/* ════ KPIs ════ */}
            <section id="kpis" className="scroll-mt-20 py-4">
              <FadeIn><SectionHeading title="KPI‌ها و معیارهای موفقیت" icon={TrendingUp} /></FadeIn>

              <FadeIn delay={0.08}>
                <div className="mb-6 rounded-xl p-5" style={{ background: `${GREEN}09`, border: `1px solid ${GREEN}40` }}>
                  <div style={{ fontFamily: FA, fontSize: "11px", color: GREEN, fontWeight: 700, marginBottom: "8px" }}>North Star Metric</div>
                  <div style={{ fontFamily: FA, fontWeight: 700, fontSize: "20px", color: "#fff" }}>Appointment Conversion Rate</div>
                  <div style={{ fontFamily: FA, fontSize: "13px", color: "rgba(255,255,255,0.5)", marginTop: "6px" }}>
                    درصد لیدهای high-intent که به اپوینتمنت تبدیل می‌شوند
                  </div>
                </div>
              </FadeIn>

              <div className="grid grid-cols-2 gap-4">
                <FadeIn delay={0.12}>
                  <Card>
                    <h4 style={{ fontFamily: FA, fontWeight: 700, fontSize: "14px", color: "#fff", marginBottom: "12px" }}>KPIهای پشتیبان</h4>
                    <div className="space-y-2">
                      {["Lead-to-first-contact time", "Booking rate", "No-show rate", "Lead progression velocity"].map((kpi) => (
                        <div key={kpi} className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "rgba(255,255,255,0.04)" }}>
                          <div className="h-1.5 w-1.5 rounded-full" style={{ background: GREEN, flexShrink: 0 }} />
                          <span style={{ fontFamily: FA, fontSize: "13px", color: "rgba(255,255,255,0.65)" }}>{kpi}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                </FadeIn>
                <FadeIn delay={0.16}>
                  <Card>
                    <h4 style={{ fontFamily: FA, fontWeight: 700, fontSize: "14px", color: "#fff", marginBottom: "12px" }}>KPIهای سیستم Agent</h4>
                    <div className="space-y-2">
                      {["Automation coverage", "Human override rate", "Response latency reduction", "Drop-off visibility rate"].map((kpi) => (
                        <div key={kpi} className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "rgba(255,255,255,0.04)" }}>
                          <div className="h-1.5 w-1.5 rounded-full" style={{ background: BLUE, flexShrink: 0 }} />
                          <span style={{ fontFamily: FA, fontSize: "13px", color: "rgba(255,255,255,0.65)" }}>{kpi}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                </FadeIn>
              </div>
            </section>

            <Divider />

            {/* ════ RESEARCH ════ */}
            <section id="research" className="scroll-mt-20 py-4">
              <FadeIn><SectionHeading title="تحقیق و کشف" icon={Lightbulb} /></FadeIn>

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
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" style={{ color: GREEN }} />
                      <span style={{ fontFamily: FA, fontSize: "13px", color: "rgba(255,255,255,0.7)", lineHeight: 1.8 }}>{insight}</span>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </section>

            <Divider />

            {/* ════ SOLUTION SPACE ════ */}
            <section id="solution-space" className="scroll-mt-20 py-4">
              <FadeIn><SectionHeading title="فضای راه‌حل" icon={Brain} /></FadeIn>

              <FadeIn delay={0.08}>
                <p style={{ fontFamily: FA, fontSize: "15px", lineHeight: 2, color: "rgba(255,255,255,0.6)", marginBottom: "24px" }}>
                  با توجه به نیاز به multi-channel execution، booking automation و حساسیت بالا روی cancelation، سه مدل اولیه بررسی شد:
                </p>
              </FadeIn>

              <div className="space-y-4">
                {/* Assist Model */}
                <FadeIn delay={0.1}>
                  <div className="rounded-xl p-5" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                    <div className="mb-3 flex items-center gap-2">
                      <span className="rounded-full px-3 py-1 text-xs" style={{ background: "#10b98120", color: "#10b981", fontFamily: FA }}>Assist Model</span>
                    </div>
                    <p style={{ fontFamily: FA, fontSize: "14px", color: "rgba(255,255,255,0.65)", marginBottom: "12px", lineHeight: 1.8 }}>
                      Agent فقط پیشنهاد می‌دهد (نه اجرا)
                    </p>
                    <div className="flex gap-8">
                      <div>
                        <div style={{ fontFamily: FA, fontSize: "11px", color: "#10b981", fontWeight: 700, marginBottom: "3px" }}>مزایا</div>
                        <div style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.5)" }}>اعتماد بالا، ریسک پایین</div>
                      </div>
                      <div>
                        <div style={{ fontFamily: FA, fontSize: "11px", color: "#ef4444", fontWeight: 700, marginBottom: "3px" }}>معایب</div>
                        <div style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.5)" }}>اثر محدود، وابسته به انسان</div>
                      </div>
                    </div>
                  </div>
                </FadeIn>

                {/* Hybrid Model — selected */}
                <FadeIn delay={0.15}>
                  <div className="rounded-xl p-5" style={{ background: `${GREEN}09`, border: `2px solid ${GREEN}55` }}>
                    <div className="mb-3 flex items-center gap-2">
                      <span className="rounded-full px-3 py-1 text-xs" style={{ background: `${GREEN}20`, color: GREEN, fontFamily: FA }}>Hybrid Controlled Autopilot</span>
                      <span className="rounded-full px-2 py-0.5 text-xs" style={{ background: GREEN, color: "#0d0f14", fontFamily: FA, fontWeight: 700 }}>انتخاب نهایی</span>
                    </div>
                    <p style={{ fontFamily: FA, fontSize: "14px", color: "rgba(255,255,255,0.75)", marginBottom: "12px", lineHeight: 1.8 }}>
                      Agent می‌تواند اجرا کند، اما در نقاط حساس کنترل انسانی دارد
                    </p>
                    <div className="space-y-2">
                      {["اجرای خودکار follow-up در همه کانال‌ها", "اتصال به booking agent", "امکان override توسط فروشنده", "تصمیم‌گیری مبتنی بر context + confidence"].map((f) => (
                        <div key={f} className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5" style={{ color: GREEN }} />
                          <span style={{ fontFamily: FA, fontSize: "13px", color: "rgba(255,255,255,0.7)" }}>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </FadeIn>

                {/* Fully Autonomous */}
                <FadeIn delay={0.2}>
                  <div className="rounded-xl p-5" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                    <div className="mb-3 flex items-center gap-2">
                      <span className="rounded-full px-3 py-1 text-xs" style={{ background: "#ef444420", color: "#ef4444", fontFamily: FA }}>Fully Autonomous Agent</span>
                    </div>
                    <p style={{ fontFamily: FA, fontSize: "14px", color: "rgba(255,255,255,0.65)", marginBottom: "10px", lineHeight: 1.8 }}>
                      اجرای کامل بدون دخالت انسان
                    </p>
                    <div>
                      <div style={{ fontFamily: FA, fontSize: "11px", color: "#ef4444", fontWeight: 700, marginBottom: "3px" }}>ریسک</div>
                      <div style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.5)" }}>افزایش احتمال خطا، کاهش اعتماد، ریسک مستقیم روی revenue</div>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </section>

            <Divider />

            {/* ════ ARCHITECTURE ════ */}
            <section id="architecture" className="scroll-mt-20 py-4">
              <FadeIn><SectionHeading title="معماری سیستم" icon={Zap} /></FadeIn>

              <FadeIn delay={0.08}>
                <p style={{ fontFamily: FA, fontSize: "15px", lineHeight: 2, color: "rgba(255,255,255,0.6)", marginBottom: "24px" }}>
                  سیستم به سه لایه اصلی تقسیم شد:
                </p>
              </FadeIn>

              <div className="mb-6 space-y-3">
                {study.solution.features.slice(0, 3).map((feature, i) => (
                  <FadeIn key={feature.title} delay={i * 0.08}>
                    <div className="flex gap-4 rounded-xl p-5" style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${GREEN}25` }}>
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ background: `linear-gradient(135deg, ${GREEN}, ${BLUE})`, color: "#0d0f14", fontFamily: FA, fontWeight: 700, fontSize: "14px" }}>
                        {i + 1}
                      </div>
                      <div>
                        <h4 style={{ fontFamily: FA, fontWeight: 700, fontSize: "15px", color: "#fff", marginBottom: "6px" }}>{feature.title}</h4>
                        <p style={{ fontFamily: FA, fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: 1.8 }}>{feature.description}</p>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>

              <FadeIn delay={0.28}>
                <div className="rounded-xl p-5" style={{ background: `${BLUE}09`, border: `1px solid ${BLUE}35` }}>
                  <h4 style={{ fontFamily: FA, fontWeight: 700, fontSize: "15px", color: "#fff", marginBottom: "12px" }}>منطق رفتاری سیستم</h4>
                  <p style={{ fontFamily: FA, fontSize: "13px", color: "rgba(255,255,255,0.6)", marginBottom: "12px" }}>
                    Agent در هر لحظه سه متغیر کلیدی را ارزیابی می‌کند:
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    {["Intent strength", "Momentum", "Drop risk"].map((v) => (
                      <div key={v} className="rounded-lg p-3 text-center" style={{ background: "rgba(255,255,255,0.05)" }}>
                        <span style={{ fontFamily: FA, fontSize: "13px", fontWeight: 700, color: BLUE }}>{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </section>

            <Divider />

            {/* ════ UX DESIGN ════ */}
            <section id="ux-design" className="scroll-mt-20 py-4">
              <FadeIn><SectionHeading title="طراحی UX" icon={Activity} /></FadeIn>

              <FadeIn delay={0.08}>
                <div className="mb-6 space-y-3">
                  {study.solution.features.slice(3).map((feature) => (
                    <div key={feature.title} className="flex items-start gap-3 rounded-xl p-5" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: GREEN }} />
                      <div>
                        <h4 style={{ fontFamily: FA, fontWeight: 700, fontSize: "15px", color: "#fff", marginBottom: "6px" }}>{feature.title}</h4>
                        <p style={{ fontFamily: FA, fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: 1.8 }}>{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <div className="rounded-xl p-5" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <h4 style={{ fontFamily: FA, fontWeight: 700, fontSize: "15px", color: "#fff", marginBottom: "12px" }}>اصول طراحی کلیدی</h4>
                  <div className="space-y-2">
                    {[
                      "Transparency over Automation: کاربر باید همیشه بفهمد چه اتفاقی افتاده",
                      "Control without Friction: کاربر کنترل دارد ولی در workflow گیر نمی‌کند",
                      "State-first Design: همه چیز حول وضعیت لید طراحی می‌شود",
                      "Conversion-guided UX: تمام UI به سمت booking optimization طراحی شده",
                    ].map((p) => (
                      <div key={p} className="flex items-start gap-2 p-3" style={{ borderRight: `2px solid ${GREEN}`, background: `${GREEN}07`, borderRadius: "0 8px 8px 0" }}>
                        <span style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.7)", lineHeight: 1.7 }}>{p}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </section>

            <Divider />

            {/* ════ RESULTS ════ */}
            <section id="results" className="scroll-mt-20 py-4 pb-20">
              <FadeIn><SectionHeading title="نتایج و ایمپکت" icon={CheckCircle2} /></FadeIn>

              <FadeIn delay={0.08}>
                <div className="mb-8 grid grid-cols-3 gap-3">
                  {study.results.metrics.map((m) => (
                    <div key={m.label} className="rounded-xl p-4" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                      <div style={{ fontFamily: FA, fontWeight: 700, fontSize: "26px", color: GREEN }}>{m.value}</div>
                      <div style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.45)", marginTop: "6px", lineHeight: 1.5 }}>{m.label}</div>
                    </div>
                  ))}
                </div>
              </FadeIn>

              <FadeIn delay={0.14}>
                <div className="mb-6 rounded-xl p-5" style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${GREEN}35` }}>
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

              <FadeIn delay={0.2}>
                <h3 style={{ fontFamily: FA, fontWeight: 700, fontSize: "16px", color: "#fff", marginBottom: "12px" }}>یادگیری‌های کلیدی</h3>
                <div className="space-y-2.5">
                  {study.learnings.map((learning, i) => (
                    <div key={i} className="flex gap-3 rounded-xl p-4" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full" style={{ background: `${GREEN}20`, border: `1px solid ${GREEN}50`, color: GREEN, fontFamily: FA, fontWeight: 700, fontSize: "12px" }}>
                        {i + 1}
                      </div>
                      <p style={{ fontFamily: FA, fontSize: "13px", color: "rgba(255,255,255,0.65)", lineHeight: 1.8, paddingTop: "3px" }}>{learning}</p>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </section>

          </main>
        </div>
      </div>
    </div>
  );
}
