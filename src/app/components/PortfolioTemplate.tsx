import { useEffect, useRef, useState } from "react";
import Frame9833 from "@/imports/Frame9833/index";
import heroBgPattern from "@/imports/image.png";
import {
  ArrowRight,
  ArrowLeft,
  ArrowDownToLine,
  ArrowUpRight,
  ArrowUpLeft,
  Lightbulb,
  Layers,
  LayoutGrid,
  Quote,
  MessageCircle,
  Code2,
  Sparkles,
  Terminal,
  Users,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { portfolioData } from "./portfolio-data";
import { portfolioDataFa } from "./portfolio-data-fa";
import { caseStudyDetailsFa } from "./case-study-data-fa";
import { ChatBot } from "./ChatBot";
const resumePdf = "https://drive.google.com/file/d/1Knob18PcCD_U4lU1pFvLH1nwUjZ2h7BS/view?usp=sharing";
import type { PortfolioTheme } from "./style-themes";
import type { Lang } from "./i18n";
import { labels } from "./i18n";

const serviceIcons = [Lightbulb, Layers, LayoutGrid];
const toolIcons = [Code2, Sparkles, Terminal, Users];

/* ──────── Animated counter ──────── */
function AnimatedCounter({
  value,
  suffix,
  color,
  font,
  weight,
}: {
  value: string;
  suffix: string;
  color: string;
  font: string;
  weight: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const isNumeric = !isNaN(Number(value));
  const [count, setCount] = useState(0);
  const target = isNumeric ? Number(value) : 0;

  useEffect(() => {
    if (!inView || !isNumeric) return;
    let start = 0;
    const duration = 1600;
    const stepTime = 16;
    const steps = duration / stepTime;
    const increment = target / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [inView, target, isNumeric]);

  return (
    <span
      ref={ref}
      style={{
        fontFamily: font,
        fontWeight: weight,
        fontSize: "28px",
        letterSpacing: "-0.02em",
        color,
      }}
    >
      {isNumeric ? count : value}
      {suffix}
    </span>
  );
}

/* ──────── Fade-in wrapper ──────── */
function FadeIn({
  children,
  delay = 0,
  className = "",
  y = 32,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ──────── Staggered card ──────── */
function StaggerCard({
  children,
  index,
  className = "",
  style,
}: {
  children: React.ReactNode;
  index: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.12,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/* ──────── Section label ──────── */
function SectionLabel({
  color,
  borderColor,
  text,
}: {
  color: string;
  borderColor: string;
  text: string;
}) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <motion.div
        className="h-px w-8"
        style={{ backgroundColor: borderColor, opacity: 0.4 }}
        initial={{ width: 0 }}
        whileInView={{ width: 32 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      />
      <span
        style={{
          fontSize: "12px",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color,
          fontWeight: 500,
        }}
      >
        {text}
      </span>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   MAIN TEMPLATE
   ══════════════════════════════════════════════════════════ */
export function PortfolioTemplate({
  theme: t,
  onCaseStudyClick,
  onAboutClick,
  onWorksClick,
  onBlogClick,
  lang = "en",
}: {
  theme: PortfolioTheme;
  onCaseStudyClick?: (id: number) => void;
  onAboutClick?: () => void;
  onWorksClick?: () => void;
  onBlogClick?: () => void;
  lang?: Lang;
}) {
  const isRtl = lang === "fa";
  const d = isRtl ? portfolioDataFa : portfolioData;
  const l = labels[lang];
  const isCenter = t.heroAlign === "center";
  const sid = `t-${t.id}`;
  const faFont = "'Vazirmatn', sans-serif";
  const headFont = isRtl ? faFont : t.heading;
  const bodyFont = isRtl ? faFont : t.body;
  const ArrowForward = isRtl ? ArrowLeft : ArrowRight;
  const ArrowOutward = isRtl ? ArrowUpLeft : ArrowUpRight;

  const [activeTab, setActiveTab] = useState(0);

  const CASE_STUDY_PASSWORD = "@Hossain68";
  const [pwModal, setPwModal] = useState<{ open: boolean; pendingId: number | null }>({ open: false, pendingId: null });
  const [pwInput, setPwInput] = useState("");
  const [pwError, setPwError] = useState(false);

  function openPasswordModal(e: React.MouseEvent, id: number) {
    e.stopPropagation();
    setPwInput("");
    setPwError(false);
    setPwModal({ open: true, pendingId: id });
  }

  function submitPassword() {
    if (pwInput === CASE_STUDY_PASSWORD) {
      setPwModal({ open: false, pendingId: null });
      if (pwModal.pendingId != null) onCaseStudyClick?.(pwModal.pendingId);
    } else {
      setPwError(true);
    }
  }

  const bs = (t as any).borderStyle ?? "solid";

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      style={{
        fontFamily: bodyFont,
        backgroundColor: t.bg,
        color: t.text,
        backgroundImage: (t as any).bgImage ?? "none",
        backgroundAttachment: (t as any).bgImage ? "local" : undefined,
      }}
    >
      {/* Scoped hover styles */}
      <style>{`
        .${sid} .card-item { position: relative; transition: border-color 0.2s, transform 0.25s, box-shadow 0.25s; }
        .${sid} .card-item::after {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at 50% 110%, ${t.accent}28 0%, transparent 65%);
          opacity: 0;
          transition: opacity 0.55s ease;
          pointer-events: none;
          z-index: 1;
          border-radius: inherit;
        }
        .${sid} .card-item:hover::after { opacity: 1; }
        .${sid} .card-item:hover {
          border-color: ${t.accent}55 !important;
          transform: translateY(-4px);
          box-shadow: 0 16px 48px -12px ${t.accent}20;
        }
        .${sid} .card-item:hover .arrow-circle {
          background-color: ${t.btnBg};
          color: ${t.btnText};
          border-color: ${t.btnBg};
        }
        .${sid} .nav-a:hover { color: ${t.text} !important; }
        .${sid} .footer-a:hover {
          border-color: ${t.footerText}40 !important;
          background-color: ${t.footerText}08;
        }
        .${sid} .resume-btn:hover { background-color: ${t.text}08; }
        .${sid} .process-card { transition: border-color 0.2s, background-color 0.25s; }
        .${sid} .process-card:hover {
          border-color: ${t.accent} !important;
          background-color: ${t.accent}08;
        }
        .${sid} .company-name { transition: color 0.2s; }
        .${sid} .company-name:hover { color: ${t.text} !important; }
        .${sid} .testimonial-card { transition: border-color 0.2s; }
        .${sid} .testimonial-card:hover { border-color: ${t.accent}60 !important; }
      `}</style>

      <div className={sid}>
        {/* ═══════════ HEADER ═══════════ */}
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{
            borderBottom: `${t.borderW} ${bs} ${t.border}`,
            backgroundColor: t.bg,
          }}
        >
          <div className="mx-auto flex max-w-[1200px] items-center justify-between px-8 py-5">
            <div className="flex items-center gap-2">
              <span
                style={{
                  fontFamily: headFont,
                  fontWeight: t.headingWeight,
                  fontSize: "15px",
                  letterSpacing:
                    !isRtl && t.headingTransform === "uppercase"
                      ? "0.05em"
                      : "-0.01em",
                  textTransform: isRtl ? "none" : (t.headingTransform as any),
                }}
              >
                {d.name}
              </span>
              <span style={{ color: t.textMuted, fontSize: "13px" }}>
                / {d.title}
              </span>
            </div>
            <nav className="hidden items-center gap-8 md:flex">
              {[l.work, l.process, l.contact].map((item, i) => {
                const ids = ["work", "process", "contact"];
                return (
                  <a
                    key={item}
                    href={`#${t.id}-${ids[i]}`}
                    className="nav-a transition-colors"
                    style={{
                      color: t.textMuted,
                      fontSize: "14px",
                      fontWeight: 500,
                    }}
                  >
                    {item}
                  </a>
                );
              })}
              <button
                onClick={onWorksClick}
                className="nav-a transition-colors"
                style={{
                  color: t.textMuted,
                  fontSize: "14px",
                  fontWeight: 500,
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                {l.works}
              </button>
              <button
                onClick={onBlogClick}
                className="nav-a transition-colors"
                style={{
                  color: t.textMuted,
                  fontSize: "14px",
                  fontWeight: 500,
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                بلاگ
              </button>
              <button
                onClick={onAboutClick}
                className="nav-a transition-colors"
                style={{
                  color: t.textMuted,
                  fontSize: "14px",
                  fontWeight: 500,
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                {l.about}
              </button>
              <button
                onClick={onBlogClick}
                className="nav-a transition-colors"
                style={{
                  color: t.textMuted,
                  fontSize: "14px",
                  fontWeight: 500,
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                بلاگ
              </button>
              <a
                href={resumePdf}
                target="_blank" rel="noopener noreferrer"
                className="resume-btn flex items-center gap-1.5 px-4 py-2 transition-colors"
                style={{
                  border: `${t.borderW} ${bs} ${t.border}`,
                  borderRadius: t.radius,
                  color: t.text,
                  fontSize: "13px",
                  fontWeight: 500,
                }}
              >
                <ArrowDownToLine className="h-3.5 w-3.5" />
                {l.resume}
              </a>
            </nav>
          </div>
        </motion.header>

        {/* ═══════════ HERO ═══════════ */}
        <section
          style={{
            backgroundColor: t.bg,
            position: "relative",
            overflow: "hidden",
            backgroundImage: `url(${heroBgPattern})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
          className="py-24"
        >
          {/* Neon light orbs */}
          <div
            className="pointer-events-none absolute"
            style={{
              top: "-120px",
              left: isRtl ? "auto" : "-80px",
              right: isRtl ? "-80px" : "auto",
              width: "520px",
              height: "520px",
              borderRadius: "50%",
              background: "radial-gradient(circle, #46A5EC33 0%, #37ACAC18 40%, transparent 70%)",
              filter: "blur(40px)",
            }}
          />
          <div
            className="pointer-events-none absolute"
            style={{
              top: "60px",
              right: isRtl ? "auto" : "10%",
              left: isRtl ? "10%" : "auto",
              width: "400px",
              height: "400px",
              borderRadius: "50%",
              background: "radial-gradient(circle, #7c3aed28 0%, #46A5EC14 50%, transparent 70%)",
              filter: "blur(50px)",
            }}
          />
          <div
            className="pointer-events-none absolute"
            style={{
              bottom: "-60px",
              right: isRtl ? "auto" : "25%",
              left: isRtl ? "25%" : "auto",
              width: "300px",
              height: "300px",
              borderRadius: "50%",
              background: "radial-gradient(circle, #37ACAC22 0%, transparent 70%)",
              filter: "blur(36px)",
            }}
          />

          <div className="mx-auto max-w-[1200px] px-8">
            <div className={`flex items-center gap-12 ${isRtl ? "flex-row-reverse" : "flex-row"}`}>
            {/* Text content */}
            <div
              className={`flex-1 min-w-0 ${isCenter ? "text-center" : ""}`}
            >
            <div
              className={isCenter ? "mx-auto max-w-[820px]" : "max-w-[820px]"}
            >
              <motion.div
                initial={{ opacity: 0, x: isRtl ? 16 : -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className={`mb-6 flex items-center gap-2 ${isCenter ? "justify-center" : ""}`}
              >
                <div className="relative h-2 w-2">
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: t.accent }}
                  />
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: t.accent }}
                    animate={{ scale: [1, 2.2, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </div>
                <span
                  style={{
                    fontSize: "13px",
                    letterSpacing: isRtl ? "0" : "0.08em",
                    textTransform: isRtl ? "none" : "uppercase",
                    color: t.textMuted,
                    fontWeight: 500,
                  }}
                >
                  {l.availableForOpportunities}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                style={{
                  fontFamily: headFont,
                  fontWeight: t.headingWeight,
                  fontSize: t.heroSize,
                  lineHeight: isRtl ? 1.4 : 1.1,
                  letterSpacing: isRtl ? "0" : "-0.025em",
                  textTransform: isRtl ? "none" : (t.headingTransform as any),
                }}
              >
                {d.headline}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                style={{
                  color: t.textMuted,
                  fontSize: isRtl ? "16px" : "17px",
                  lineHeight: isRtl ? 2 : 1.7,
                  maxWidth: "600px",
                  margin: isCenter ? "24px auto 40px" : "24px 0 40px",
                }}
              >
                {d.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className={`mb-12 flex items-center gap-4 ${isCenter ? "justify-center" : ""}`}
              >
                <a
                  href={`#${t.id}-work`}
                  className="inline-flex items-center gap-2.5 px-6 py-3 transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: t.btnBg,
                    color: t.btnText,
                    borderRadius: t.radius,
                    fontSize: "14px",
                    fontWeight: 500,
                  }}
                >
                  {l.viewCaseStudies}
                  <ArrowForward className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-6 py-3 transition-opacity hover:opacity-80"
                  style={{
                    border: `${t.borderW} solid ${t.btnOutlineBorder}`,
                    borderRadius: t.radius,
                    color: t.btnOutlineText,
                    fontSize: "14px",
                    fontWeight: 500,
                  }}
                >
                  <ArrowDownToLine className="h-4 w-4" />
                  {l.downloadResume}
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.75 }}
                className={`flex flex-wrap items-center gap-x-3 gap-y-2 ${isCenter ? "justify-center" : ""}`}
              >
                {d.keywords.map((kw, i) => (
                  <span key={kw} className="flex items-center gap-3">
                    <span style={{ fontSize: "13px", color: t.textMuted }}>
                      {kw}
                    </span>
                    {i < d.keywords.length - 1 && (
                      <span
                        style={{ fontSize: "13px", color: t.border }}
                        className="select-none"
                      >
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </motion.div>
            </div>
            </div>

            {/* Profile image with neon glow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, x: isRtl ? -30 : 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
              className="relative hidden shrink-0 lg:block"
              style={{ width: "380px", height: "460px" }}
            >
              {/* Neon ring glow behind image */}
              <div
                className="absolute"
                style={{
                  inset: "-30px",
                  borderRadius: "50%",
                  background: "radial-gradient(ellipse at center, #46A5EC22 0%, #37ACAC18 35%, transparent 65%)",
                  filter: "blur(24px)",
                  zIndex: 0,
                }}
              />
              <div
                className="absolute"
                style={{
                  inset: "-10px",
                  borderRadius: "28px",
                  boxShadow: "0 0 60px 10px #46A5EC22, 0 0 100px 20px #37ACAC14",
                  zIndex: 0,
                  pointerEvents: "none",
                }}
              />
              <div className="relative size-full" style={{ zIndex: 1 }}>
                <Frame9833 />
              </div>
            </motion.div>
            </div>
          </div>
        </section>

        {/* ═══════════ COMPANIES STRIP ═══════════ */}
        <section
          style={{
            backgroundColor: t.bg,
            borderTop: `${t.borderW} ${bs} ${t.border}`,
            borderBottom: `${t.borderW} ${bs} ${t.border}`,
          }}
          className="py-10"
        >
          <div className="mx-auto max-w-[1200px] px-8">
            <FadeIn>
              <p
                className="mb-6 text-center"
                style={{
                  fontSize: "12px",
                  letterSpacing: isRtl ? "0" : "0.1em",
                  textTransform: isRtl ? "none" : "uppercase",
                  color: t.textMuted,
                  fontWeight: 500,
                  opacity: 0.6,
                }}
              >
                {l.previouslyContributed}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
                {d.companies.map((company, i) => (
                  <motion.span
                    key={company}
                    className="company-name cursor-default"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    style={{
                      fontFamily: headFont,
                      fontWeight: Math.min(t.headingWeight, 600),
                      fontSize: "16px",
                      color: t.textMuted,
                      letterSpacing:
                        !isRtl && t.headingTransform === "uppercase"
                          ? "0.06em"
                          : "0",
                      textTransform: isRtl
                        ? "none"
                        : (t.headingTransform as any),
                      opacity: 0.45,
                    }}
                  >
                    {company}
                  </motion.span>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ═══════════ CASE STUDIES (TABS) ═══════════ */}
        <section
          id={`${t.id}-work`}
          style={{
            backgroundColor: t.bgAlt,
            borderTop: `${t.borderW} ${bs} ${t.border}`,
          }}
          className="py-24"
        >
          <div className="mx-auto max-w-[1200px] px-8">
            <FadeIn>
              <SectionLabel
                color={t.textMuted}
                borderColor={t.textMuted}
                text={l.selectedWork}
              />
              <h2
                className="mb-10"
                style={{
                  fontFamily: headFont,
                  fontWeight: t.headingWeight,
                  fontSize: "36px",
                  letterSpacing: isRtl ? "0" : "-0.02em",
                  textTransform: isRtl ? "none" : (t.headingTransform as any),
                }}
              >
                {l.featuredCaseStudies}
              </h2>
            </FadeIn>

            {/* ── Tab triggers ── */}
            <div
              className="mb-8 flex flex-wrap"
              style={{ borderBottomWidth: "1px", borderBottomStyle: "solid", borderBottomColor: t.cardBorder }}
            >
              {d.caseStudies.map((cs, i) => (
                <button
                  key={cs.id}
                  onClick={() => setActiveTab(i)}
                  className="relative shrink-0 pb-3 transition-colors"
                  style={{
                    paddingInlineStart: i === 0 ? "0" : "28px",
                    paddingInlineEnd: i === d.caseStudies.length - 1 ? "0" : "28px",
                    color: activeTab === i ? t.text : t.textMuted,
                    fontFamily: headFont,
                    fontWeight: activeTab === i ? 600 : 400,
                    fontSize: "15px",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    outline: "none",
                    borderBottom: activeTab === i
                      ? `2px solid ${t.accent}`
                      : "2px solid transparent",
                    marginBottom: "-1px",
                    lineHeight: 1.5,
                  }}
                >
                  <span style={{ fontSize: "11px", color: t.accent, display: "block", marginBottom: "2px", fontWeight: 500 }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {cs.projectName}
                </button>
              ))}
            </div>

            {/* ── Tab content panels ── */}
            {d.caseStudies.map((cs, i) => {
              const detail = caseStudyDetailsFa.find((d) => d.id === cs.id);
              const thumb = detail?.thumbnailImage;

              if (i !== activeTab) return null;

              return (
                <motion.div
                  key={cs.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                  className="card-item grid grid-cols-1 overflow-hidden lg:grid-cols-2"
                  style={{
                    backgroundColor: t.card,
                    border: `${t.borderW} solid ${t.cardBorder}`,
                    borderRadius: t.radius,
                    minHeight: "440px",
                  }}
                >
                  {/* Image side */}
                  <div
                    className="relative overflow-hidden"
                    style={{ minHeight: "320px", backgroundColor: t.bgAlt }}
                  >
                    {thumb ? (
                      <img
                        src={thumb}
                        alt={cs.projectName}
                        className="h-full w-full object-cover"
                        style={{ minHeight: "320px" }}
                      />
                    ) : (
                      <div
                        className="flex h-full items-center justify-center"
                        style={{
                          minHeight: "320px",
                          background: `linear-gradient(135deg, ${t.accent}18 0%, ${t.bgAlt} 100%)`,
                        }}
                      />
                    )}
                    {/* Metric badge over image */}
                    <div
                      className="absolute"
                      style={{
                        bottom: "20px",
                        [isRtl ? "right" : "left"]: "20px",
                      }}
                    >
                      <div
                        className="px-4 py-2"
                        style={{
                          backgroundColor: `${t.accent}E8`,
                          backdropFilter: "blur(10px)",
                          borderRadius: t.radius === "0px" ? "0px" : "8px",
                          color: "#fff",
                          fontSize: "13px",
                          fontWeight: 600,
                          fontFamily: headFont,
                        }}
                      >
                        {cs.metric}
                      </div>
                    </div>
                  </div>

                  {/* Info side */}
                  <div
                    className="flex flex-col"
                    style={{ padding: "40px 44px" }}
                  >
                    {/* Product type label */}
                    <span
                      style={{
                        fontSize: "11px",
                        letterSpacing: isRtl ? "0" : "0.08em",
                        textTransform: isRtl ? "none" : "uppercase",
                        color: t.accent,
                        fontWeight: 600,
                      }}
                    >
                      {cs.productType}
                    </span>

                    {/* Project name */}
                    <h3
                      className="mt-3 mb-4"
                      style={{
                        fontFamily: headFont,
                        fontWeight: Math.min(t.headingWeight, 700),
                        fontSize: "24px",
                        lineHeight: isRtl ? 1.6 : 1.3,
                        letterSpacing: isRtl ? "0" : "-0.015em",
                      }}
                    >
                      {cs.projectName}
                    </h3>

                    {/* Description */}
                    <p
                      className="mb-6 flex-1"
                      style={{
                        fontSize: "15px",
                        lineHeight: isRtl ? 1.95 : 1.7,
                        color: t.textMuted,
                      }}
                    >
                      {cs.description}
                    </p>

                    {/* Tags / Labels */}
                    <div className="mb-7 flex flex-wrap gap-2">
                      {cs.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1.5"
                          style={{
                            fontSize: "12px",
                            backgroundColor: `${t.accent}12`,
                            color: t.accent,
                            border: `1px solid ${t.accent}30`,
                            borderRadius:
                              t.radius === "0px" ? "0px" : "20px",
                            fontWeight: 500,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <button
                      onClick={(e) =>
                        cs.id === 1
                          ? openPasswordModal(e, cs.id)
                          : onCaseStudyClick?.(cs.id)
                      }
                      className="inline-flex items-center gap-2.5 px-6 py-3 transition-opacity hover:opacity-90"
                      style={{
                        backgroundColor: t.btnBg,
                        color: t.btnText,
                        borderRadius: t.radius,
                        fontSize: "14px",
                        fontWeight: 500,
                        border: "none",
                        cursor: "pointer",
                        width: "fit-content",
                      }}
                    >
                      {cs.id === 1
                        ? isRtl
                          ? "با رمز عبور"
                          : "Password Protected"
                        : isRtl
                        ? "مشاهده کیس استادی"
                        : "View Full Case Study"}
                      <ArrowForward className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}

            {/* ── Dot navigator ── */}
            <div className="mt-6 flex items-center justify-center gap-2">
              {d.caseStudies.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTab(i)}
                  style={{
                    width: activeTab === i ? "28px" : "8px",
                    height: "8px",
                    borderRadius: "4px",
                    backgroundColor:
                      activeTab === i ? t.accent : `${t.border}`,
                    border: "none",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    padding: 0,
                  }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ PROCESS ═══════════ */}
        <section
          id={`${t.id}-process`}
          style={{
            backgroundColor: t.bg,
            borderTop: `${t.borderW} ${bs} ${t.border}`,
          }}
          className="py-24"
        >
          <div className="mx-auto max-w-[1200px] px-8">
            <FadeIn>
              <SectionLabel
                color={t.textMuted}
                borderColor={t.textMuted}
                text={l.howIWork}
              />
              <h2
                className="mb-16"
                style={{
                  fontFamily: headFont,
                  fontWeight: t.headingWeight,
                  fontSize: "36px",
                  letterSpacing: isRtl ? "0" : "-0.02em",
                  textTransform: isRtl ? "none" : (t.headingTransform as any),
                }}
              >
                {l.designProcess}
              </h2>
            </FadeIn>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {d.process.map((p, i) => (
                <StaggerCard key={p.step} index={i}>
                  <div
                    className="process-card flex h-full flex-col p-8"
                    style={{
                      border: `${t.borderW} ${bs} ${t.border}`,
                      borderRadius: t.radius,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: headFont,
                        fontWeight: t.headingWeight,
                        fontSize: "40px",
                        color: t.accent,
                        opacity: 0.2,
                        lineHeight: 1,
                      }}
                    >
                      {p.step}
                    </span>
                    <h3
                      className="mt-4 mb-3"
                      style={{
                        fontFamily: headFont,
                        fontWeight: Math.min(t.headingWeight, 600),
                        fontSize: "18px",
                        letterSpacing: isRtl ? "0" : "-0.01em",
                        lineHeight: isRtl ? 1.6 : 1.3,
                      }}
                    >
                      {p.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "14px",
                        lineHeight: isRtl ? 1.9 : 1.65,
                        color: t.textMuted,
                      }}
                    >
                      {p.description}
                    </p>
                  </div>
                </StaggerCard>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ WHAT I DO ═══════════ */}
        <section
          id={`${t.id}-services`}
          style={{
            backgroundColor: t.bgAlt,
            borderTop: `${t.borderW} ${bs} ${t.border}`,
          }}
          className="py-24"
        >
          <div className="mx-auto max-w-[1200px] px-8">
            <FadeIn>
              <SectionLabel
                color={t.textMuted}
                borderColor={t.textMuted}
                text={l.capabilities}
              />
              <h2
                className="mb-16"
                style={{
                  fontFamily: headFont,
                  fontWeight: t.headingWeight,
                  fontSize: "36px",
                  letterSpacing: isRtl ? "0" : "-0.02em",
                  textTransform: isRtl ? "none" : (t.headingTransform as any),
                }}
              >
                {l.whatIDo}
              </h2>
            </FadeIn>

            <div className="grid grid-cols-1 gap-0 md:grid-cols-3">
              {d.services.map((svc, i) => {
                const Icon = serviceIcons[i];
                const isFirst = i === 0;
                const isLast = i === d.services.length - 1;
                return (
                  <StaggerCard
                    key={svc.id}
                    index={i}
                    className="flex flex-col py-0"
                    style={{
                      paddingInlineStart: isFirst ? 0 : "32px",
                      paddingInlineEnd: isLast ? 0 : "32px",
                      borderInlineEnd:
                        !isLast
                          ? `${t.borderW} ${bs} ${t.border}`
                          : "none",
                    }}
                  >
                    <div
                      className="mb-6 flex h-12 w-12 items-center justify-center"
                      style={{
                        backgroundColor: t.iconBg,
                        borderRadius:
                          t.radius === "0px" ? "0px" : "8px",
                      }}
                    >
                      <Icon
                        className="h-5 w-5"
                        style={{ color: t.iconColor }}
                        strokeWidth={1.5}
                      />
                    </div>
                    <h3
                      className="mb-4"
                      style={{
                        fontFamily: headFont,
                        fontWeight: Math.min(t.headingWeight, 600),
                        fontSize: "20px",
                        letterSpacing: isRtl ? "0" : "-0.01em",
                      }}
                    >
                      {svc.title}
                    </h3>
                    <ul className="flex flex-col gap-3">
                      {svc.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3"
                          style={{
                            fontSize: "14px",
                            lineHeight: isRtl ? 1.8 : 1.55,
                            color: t.textMuted,
                          }}
                        >
                          <span
                            className="mt-[7px] h-1.5 w-1.5 shrink-0"
                            style={{
                              backgroundColor: t.accent,
                              opacity: 0.5,
                              borderRadius:
                                t.radius === "0px" ? "0px" : "9999px",
                            }}
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </StaggerCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═══════════ TESTIMONIALS ═══════════ */}
        <section
          style={{
            backgroundColor: t.bg,
            borderTop: `${t.borderW} ${bs} ${t.border}`,
          }}
          className="py-24"
        >
          <div className="mx-auto max-w-[1200px] px-8">
            <FadeIn>
              <SectionLabel
                color={t.textMuted}
                borderColor={t.textMuted}
                text={l.whatOthersSay}
              />
              <h2
                className="mb-16"
                style={{
                  fontFamily: headFont,
                  fontWeight: t.headingWeight,
                  fontSize: "36px",
                  letterSpacing: isRtl ? "0" : "-0.02em",
                  textTransform: isRtl ? "none" : (t.headingTransform as any),
                }}
              >
                {l.testimonials}
              </h2>
            </FadeIn>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {d.testimonials.map((tm, i) => (
                <StaggerCard
                  key={tm.id}
                  index={i}
                  className="testimonial-card flex flex-col p-8"
                  style={{
                    border: `${t.borderW} ${bs} ${t.border}`,
                    borderRadius: t.radius,
                    backgroundColor: t.card,
                  }}
                >
                  <Quote
                    className="mb-5 h-6 w-6"
                    style={{ color: t.accent, opacity: 0.3 }}
                    strokeWidth={1.5}
                  />
                  <p
                    className="mb-8 flex-1"
                    style={{
                      fontSize: "15px",
                      lineHeight: isRtl ? 2 : 1.7,
                      color: t.textMuted,
                      fontStyle: "italic",
                    }}
                  >
                    &laquo;{tm.quote}&raquo;
                  </p>
                  <div
                    className="flex items-center gap-3 pt-6"
                    style={{
                      borderTop: `${t.borderW} ${bs} ${t.border}`,
                    }}
                  >
                    <div
                      className="flex h-10 w-10 items-center justify-center"
                      style={{
                        backgroundColor: t.accent,
                        borderRadius:
                          t.radius === "0px" ? "0px" : "9999px",
                      }}
                    >
                      <span
                        style={{
                          color: t.btnText,
                          fontSize: "14px",
                          fontWeight: 600,
                        }}
                      >
                        {tm.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p
                        style={{
                          fontSize: "14px",
                          fontWeight: 600,
                          fontFamily: headFont,
                        }}
                      >
                        {tm.name}
                      </p>
                      <p
                        style={{
                          fontSize: "12px",
                          color: t.textMuted,
                        }}
                      >
                        {tm.role}، {tm.company}
                      </p>
                    </div>
                  </div>
                </StaggerCard>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ TOOLS & EXPERTISE ═══════════ */}
        <section
          style={{
            backgroundColor: t.bgAlt,
            borderTop: `${t.borderW} ${bs} ${t.border}`,
          }}
          className="py-24"
        >
          <div className="mx-auto max-w-[1200px] px-8">
            <FadeIn>
              <SectionLabel
                color={t.textMuted}
                borderColor={t.textMuted}
                text={l.toolsAndExpertise}
              />
              <h2
                className="mb-16"
                style={{
                  fontFamily: headFont,
                  fontWeight: t.headingWeight,
                  fontSize: "36px",
                  letterSpacing: isRtl ? "0" : "-0.02em",
                  textTransform: isRtl ? "none" : (t.headingTransform as any),
                }}
              >
                {l.toolkitHeading}
              </h2>
            </FadeIn>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {d.toolsExpertise.map((toolGroup, i) => {
                const Icon = toolIcons[i];
                return (
                  <StaggerCard key={toolGroup.category} index={i}>
                    <div
                      className="flex h-full flex-col p-8"
                      style={{
                        backgroundColor: t.card,
                        border: `${t.borderW} solid ${t.cardBorder}`,
                        borderRadius: t.radius,
                      }}
                    >
                      <div
                        className="mb-5 flex h-11 w-11 items-center justify-center"
                        style={{
                          backgroundColor: t.iconBg,
                          borderRadius:
                            t.radius === "0px" ? "0px" : "8px",
                        }}
                      >
                        <Icon
                          className="h-5 w-5"
                          style={{ color: t.iconColor }}
                          strokeWidth={1.5}
                        />
                      </div>
                      <h3
                        className="mb-4"
                        style={{
                          fontFamily: headFont,
                          fontWeight: Math.min(t.headingWeight, 600),
                          fontSize: "18px",
                          letterSpacing: isRtl ? "0" : "-0.01em",
                          lineHeight: isRtl ? 1.6 : 1.3,
                        }}
                      >
                        {toolGroup.category}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {toolGroup.tools.map((tool) => (
                          <span
                            key={tool}
                            className="px-3 py-1.5"
                            style={{
                              fontSize: "12px",
                              backgroundColor: t.tagBg,
                              color: t.tagText,
                              border: `1px solid ${t.tagBorder}`,
                              borderRadius:
                                t.radius === "0px" ? "0px" : "6px",
                              fontWeight: 500,
                            }}
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </StaggerCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═══════════ FOOTER ═══════════ */}
        <footer
          id={`${t.id}-contact`}
          style={{
            backgroundColor: t.footerBg,
            borderTop: `${t.borderW} solid ${t.footerBorder}`,
            color: t.footerText,
          }}
          className="py-16"
        >
          <div className="mx-auto max-w-[1200px] px-8">
            <FadeIn>
              <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
                <div className="md:col-span-5">
                  <p
                    className="mb-2"
                    style={{
                      fontSize: "13px",
                      letterSpacing: isRtl ? "0" : "0.06em",
                      textTransform: isRtl ? "none" : "uppercase",
                      color: t.footerMuted,
                      fontWeight: 500,
                    }}
                  >
                    {l.getInTouch}
                  </p>
                  <h3
                    className="mb-4"
                    style={{
                      fontFamily: headFont,
                      fontWeight: Math.min(t.headingWeight, 600),
                      fontSize: "28px",
                      letterSpacing: isRtl ? "0" : "-0.02em",
                      color: t.footerText,
                    }}
                  >
                    {l.letsWorkTogether}
                  </h3>
                  <p
                    style={{
                      maxWidth: "400px",
                      fontSize: "14px",
                      lineHeight: isRtl ? 1.9 : 1.65,
                      color: t.footerMuted,
                    }}
                  >
                    {d.contact.cta}
                  </p>
                </div>

                <div className="flex flex-col gap-6 md:col-span-7 md:items-end md:justify-center">
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={`mailto:${d.contact.email}`}
                      className="footer-a inline-flex items-center gap-2 px-5 py-3 transition-colors"
                      style={{
                        border: `1px solid ${t.footerBorder}`,
                        borderRadius: t.radius,
                        color: t.footerText,
                        fontSize: "14px",
                        fontWeight: 500,
                      }}
                    >
                      {d.contact.email}
                      <ArrowOutward
                        className="h-3.5 w-3.5"
                        style={{ color: t.footerMuted }}
                      />
                    </a>
                    <a
                      href={d.contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-a inline-flex items-center gap-2 px-5 py-3 transition-colors"
                      style={{
                        border: `1px solid ${t.footerBorder}`,
                        borderRadius: t.radius,
                        color: t.footerText,
                        fontSize: "14px",
                        fontWeight: 500,
                      }}
                    >
                      {l.linkedin}
                      <ArrowOutward
                        className="h-3.5 w-3.5"
                        style={{ color: t.footerMuted }}
                      />
                    </a>
                    <a
                      href={resumePdf}
                      target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 transition-opacity hover:opacity-90"
                      style={{
                        backgroundColor: t.btnBg,
                        color: t.btnText,
                        borderRadius: t.radius,
                        fontSize: "14px",
                        fontWeight: 500,
                      }}
                    >
                      <ArrowDownToLine className="h-3.5 w-3.5" />
                      {l.downloadResume}
                    </a>
                  </div>
                </div>
              </div>

              <div
                className="mt-16 flex items-center justify-between pt-8"
                style={{ borderTop: `1px solid ${t.footerBorder}` }}
              >
                <p style={{ fontSize: "13px", color: t.footerMuted }}>
                  &copy; 2026 {d.name}. {l.allRightsReserved}
                </p>
                <p style={{ fontSize: "13px", color: t.footerMuted }}>
                  {l.designedWithIntention}
                </p>
              </div>
            </FadeIn>
          </div>
        </footer>
      </div>

      {/* ═══════════ FLOATING CTA ═══════════ */}
      <FloatingCTA theme={t} lang={lang} headFont={headFont} />

      {/* ═══════════ PASSWORD MODAL ═══════════ */}
      {pwModal.open && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          style={{ backgroundColor: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)" }}
          onClick={() => setPwModal({ open: false, pendingId: null })}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: t.card,
              border: `1px solid ${t.border}`,
              borderRadius: "16px",
              padding: "32px",
              width: "340px",
              boxShadow: "0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(70,165,236,0.1)",
            }}
          >
            <div className="mb-5 flex flex-col items-center gap-2">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-full"
                style={{ backgroundColor: `${t.accent}18`, border: `1px solid ${t.accent}30` }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={t.accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </div>
              <p style={{ fontFamily: isRtl ? "'Vazirmatn', sans-serif" : t.heading, fontWeight: 600, fontSize: "17px", color: t.text, textAlign: "center" }}>
                {isRtl ? "محتوای محافظت‌شده" : "Protected Content"}
              </p>
              <p style={{ fontSize: "13px", color: t.textMuted, textAlign: "center", lineHeight: 1.6 }}>
                {isRtl ? "برای مشاهده کیس استادی، رمز عبور را وارد کنید" : "Enter the password to view this case study"}
              </p>
            </div>
            <input
              type="password"
              autoFocus
              value={pwInput}
              onChange={(e) => { setPwInput(e.target.value); setPwError(false); }}
              onKeyDown={(e) => e.key === "Enter" && submitPassword()}
              placeholder={isRtl ? "رمز عبور" : "Password"}
              dir={isRtl ? "rtl" : "ltr"}
              style={{
                width: "100%",
                padding: "10px 14px",
                borderRadius: "8px",
                border: `1px solid ${pwError ? "#ef4444" : t.border}`,
                backgroundColor: t.bg,
                color: t.text,
                fontSize: "14px",
                outline: "none",
                marginBottom: pwError ? "6px" : "16px",
                fontFamily: "'Vazirmatn', sans-serif",
                transition: "border-color 0.2s",
              }}
            />
            {pwError && (
              <p style={{ fontSize: "12px", color: "#ef4444", marginBottom: "14px", textAlign: isRtl ? "right" : "left" }}>
                {isRtl ? "رمز عبور اشتباه است" : "Incorrect password"}
              </p>
            )}
            <div className="flex gap-2" style={{ flexDirection: isRtl ? "row-reverse" : "row" }}>
              <button
                onClick={() => setPwModal({ open: false, pendingId: null })}
                style={{ flex: 1, padding: "10px", borderRadius: "8px", border: `1px solid ${t.border}`, backgroundColor: "transparent", color: t.textMuted, fontSize: "14px", cursor: "pointer" }}
              >
                {isRtl ? "انصراف" : "Cancel"}
              </button>
              <button
                onClick={submitPassword}
                style={{ flex: 1, padding: "10px", borderRadius: "8px", border: "none", backgroundColor: t.btnBg, color: t.btnText, fontSize: "14px", fontWeight: 600, cursor: "pointer" }}
              >
                {isRtl ? "ورود" : "Enter"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

/* ──────── Floating CTA + Contact Modal ──────── */
function FloatingCTA({
  theme: t,
  lang,
  headFont,
}: {
  theme: PortfolioTheme;
  lang: Lang;
  headFont: string;
}) {
  const FA = "'Vazirmatn', sans-serif";
  const GREEN = "#1D9E75";
  const BLUE = "#2A7DD6";

  const isRtl = lang === "fa";
  const l = labels[lang];
  const d = isRtl ? portfolioDataFa : portfolioData;
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollParent = document.querySelector(".flex-1.overflow-y-auto");
      if (scrollParent) setVisible(scrollParent.scrollTop > 600);
    };
    const container = document.querySelector(".flex-1.overflow-y-auto");
    container?.addEventListener("scroll", handleScroll, { passive: true });
    return () => container?.removeEventListener("scroll", handleScroll);
  }, []);

  /* lock body scroll when modal open */
  useEffect(() => {
    if (open) {
      const el = document.querySelector(".flex-1.overflow-y-auto") as HTMLElement;
      if (el) el.style.overflow = "hidden";
    } else {
      const el = document.querySelector(".flex-1.overflow-y-auto") as HTMLElement;
      if (el) el.style.overflow = "";
    }
    return () => {
      const el = document.querySelector(".flex-1.overflow-y-auto") as HTMLElement;
      if (el) el.style.overflow = "";
    };
  }, [open]);

  const contacts = [
    {
      icon: "✉️",
      label: "ایمیل",
      value: d.contact.email,
      href: `mailto:${d.contact.email}`,
    },
    {
      icon: "💼",
      label: "LinkedIn",
      value: "linkedin.com/in/ahmadloo",
      href: "https://www.linkedin.com/in/ahmadloo/",
    },
    {
      icon: "📄",
      label: "رزومه",
      value: "دانلود PDF",
      href: resumePdf,
      target: "_blank",
    },
  ];

  return (
    <>
      {/* ── Floating button ── */}
      <motion.div
        className={`fixed ${isRtl ? "left-8" : "right-8"} bottom-8 z-50`}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: visible ? 1 : 0.8,
          pointerEvents: visible ? ("auto" as any) : ("none" as any),
        }}
        transition={{ duration: 0.25 }}
      >
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 px-5 py-3 shadow-lg transition-transform hover:scale-105"
          style={{
            backgroundColor: t.btnBg,
            color: t.btnText,
            borderRadius: t.radius === "0px" ? "0px" : "9999px",
            fontSize: "14px",
            fontWeight: 500,
            fontFamily: headFont,
            border: "none",
            cursor: "pointer",
          }}
        >
          <MessageCircle className="h-4 w-4" />
          {l.letsTalk}
        </button>
      </motion.div>

      {/* ── Modal backdrop + panel ── */}
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={() => setOpen(false)}
          style={{ backgroundColor: "rgba(0,0,0,0.65)", backdropFilter: "blur(8px)" }}
        >
          <motion.div
            dir="rtl"
            className="relative w-full max-w-[480px] overflow-hidden"
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#0d0f14",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "20px",
              margin: "16px",
            }}
          >
            {/* Top gradient bar */}
            <div style={{ height: "3px", background: `linear-gradient(90deg, ${GREEN}, ${BLUE})`, borderRadius: "20px 20px 0 0" }} />

            {/* Close button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full transition-colors"
              style={{ background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.5)", border: "none", cursor: "pointer", fontSize: "18px", lineHeight: 1 }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.13)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.07)"; }}
            >
              ×
            </button>

            <div className="px-8 pb-8 pt-7">
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.4 }}
              >
                {/* Availability badge */}
                <div className="mb-4 flex items-center gap-2">
                  <div className="relative h-2 w-2">
                    <div className="absolute inset-0 rounded-full" style={{ backgroundColor: GREEN }} />
                    <motion.div
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: GREEN }}
                      animate={{ scale: [1, 2.2, 1], opacity: [0.6, 0, 0.6] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>
                  <span style={{ fontFamily: FA, fontSize: "12px", color: GREEN }}>آماده همکاری</span>
                </div>

                <h2 style={{ fontFamily: FA, fontWeight: 700, fontSize: "22px", color: "#fff", marginBottom: "10px", lineHeight: 1.4 }}>
                  بیا یه ایده خوب رو<br />با هم بسازیم 🚀
                </h2>
                <p style={{ fontFamily: FA, fontSize: "14px", color: "rgba(255,255,255,0.5)", lineHeight: 1.9, marginBottom: "24px" }}>
                  تیم‌هایی که روی محصولات B2B، Enterprise یا AI کار می‌کنن، می‌دونن که طراحی خوب فقط ظاهر نیست — مستقیم روی conversion، retention و اعتماد کاربر اثر می‌ذاره. اگه دنبال یه طراح هستی که زبان بیزینس رو می‌فهمه، بریم صحبت کنیم.
                </p>
              </motion.div>

              {/* Contact items */}
              <div className="space-y-3">
                {contacts.map((c, i) => (
                  <motion.a
                    key={c.label}
                    href={c.href}
                    {...(c.download ? { download: c.download } : { target: "_blank", rel: "noopener noreferrer" })}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.07, duration: 0.35 }}
                    className="flex items-center gap-4 rounded-xl px-4 py-3.5 transition-all"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      textDecoration: "none",
                      display: "flex",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background = `${GREEN}12`;
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = `${GREEN}50`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.04)";
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.08)";
                    }}
                  >
                    <span style={{ fontSize: "22px", flexShrink: 0 }}>{c.icon}</span>
                    <div className="min-w-0 flex-1">
                      <div style={{ fontFamily: FA, fontSize: "11px", color: "rgba(255,255,255,0.35)", marginBottom: "2px" }}>{c.label}</div>
                      <div style={{ fontFamily: FA, fontSize: "14px", color: "#fff", fontWeight: 600 }}>{c.value}</div>
                    </div>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, opacity: 0.4 }}>
                      <path d="M3 13L13 3M13 3H6M13 3V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </motion.a>
                ))}
              </div>

              {/* Bottom tagline */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45, duration: 0.4 }}
                style={{ fontFamily: FA, fontSize: "12px", color: "rgba(255,255,255,0.25)", textAlign: "center", marginTop: "20px" }}
              >
                معمولاً ظرف ۲۴ ساعت پاسخ می‌دم 🙌
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      )}

      <ChatBot />
    </>
  );
}
