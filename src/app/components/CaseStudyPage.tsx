import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Users,
  Wrench,
  Quote,
  CheckCircle2,
  Lightbulb,
  Target,
  Search,
  PenTool,
  Rocket,
  AlertTriangle,
} from "lucide-react";
import { motion } from "motion/react";
import type { CaseStudyDetail } from "./case-study-data";
import type { PortfolioTheme } from "./style-themes";
import type { Lang } from "./i18n";
import { labels } from "./i18n";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { SharedNavbar } from "./SharedNavbar";

/* ──────── Fade-in ──────── */
function FadeIn({
  children,
  delay = 0,
  y = 32,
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
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ──────── Stagger ──────── */
function Stagger({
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
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/* ──────── Section Divider ──────── */
function SectionDivider({
  label,
  number,
  t,
}: {
  label: string;
  number: string;
  t: PortfolioTheme;
}) {
  return (
    <FadeIn>
      <div
        className="mb-12 flex items-center gap-4"
        style={{ borderBottom: `${t.borderW} solid ${t.border}` }}
      >
        <span
          className="pb-4"
          style={{
            fontFamily: t.heading,
            fontWeight: t.headingWeight,
            fontSize: "13px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: t.accent,
          }}
        >
          {number}
        </span>
        <div
          className="h-px flex-1"
          style={{ backgroundColor: t.border }}
        />
        <span
          className="pb-4"
          style={{
            fontFamily: t.heading,
            fontWeight: Math.min(t.headingWeight, 600),
            fontSize: "13px",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: t.textMuted,
          }}
        >
          {label}
        </span>
      </div>
    </FadeIn>
  );
}

const processIcons = [Search, PenTool, Target, Rocket];

/* ══════════════════════════════════════════════════════════
   CASE STUDY PAGE
   ══════════════════════════════════════════════════════════ */
export function CaseStudyPage({
  study,
  theme: t,
  onBack,
  onNext,
  onPrev,
  hasNext,
  hasPrev,
  lang = "en",
  onSubCaseStudyClick,
  onWorksClick,
  onAboutClick,
  onBlogClick,
}: {
  study: CaseStudyDetail;
  theme: PortfolioTheme;
  onBack: () => void;
  onNext: () => void;
  onPrev: () => void;
  hasNext: boolean;
  onSubCaseStudyClick?: (id: number) => void;
  hasPrev: boolean;
  lang?: Lang;
  onWorksClick?: () => void;
  onAboutClick?: () => void;
  onBlogClick?: () => void;
}) {
  const isRtl = lang === "fa";
  const l = labels[lang];
  const sid = `cs-${t.id}`;
  const faFont = "'Vazirmatn', sans-serif";
  const headFont = isRtl ? faFont : t.heading;
  const bodyFont = isRtl ? faFont : t.body;
  const lh = isRtl ? 2 : 1.75;
  const lhSm = isRtl ? 1.9 : 1.65;

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      style={{ fontFamily: bodyFont, backgroundColor: t.bg, color: t.text }}
    >
      <style>{`
        .${sid} .back-btn:hover { background-color: ${t.text}08; }
        .${sid} .nav-card { transition: border-color 0.2s, transform 0.2s; }
        .${sid} .nav-card:hover {
          border-color: ${t.accent} !important;
          transform: translateY(-2px);
        }
        .${sid} .tool-tag:hover { border-color: ${t.accent} !important; }
        .${sid} .feature-card { transition: border-color 0.2s; }
        .${sid} .feature-card:hover { border-color: ${t.accent} !important; }
        .${sid} .sub-case-card { transition: border-color 0.2s, transform 0.2s, box-shadow 0.25s; }
        .${sid} .sub-case-card:hover {
          border-color: ${t.accent} !important;
          box-shadow: 0 8px 32px -8px ${t.accent}18;
        }
      `}</style>

      <div className={sid}>
        {/* ═══════════ SHARED NAVBAR ═══════════ */}
        <SharedNavbar
          theme={t}
          activePage="case"
          onHomeClick={onBack}
          onWorksClick={onWorksClick}
          onAboutClick={onAboutClick}
          onBlogClick={onBlogClick}
          isHomePage={false}
        />

        {/* ═══════════ HERO ═══════════ */}
        <section className="py-20" style={{ backgroundColor: t.bg }}>
          <div className="mx-auto max-w-[1200px] px-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {/* Breadcrumb for sub-case studies */}
              {study.parentId && (
                <button
                  onClick={() => onSubCaseStudyClick?.(study.parentId!)}
                  className="mb-4 flex items-center gap-2 transition-opacity hover:opacity-70"
                  style={{
                    fontSize: "13px",
                    color: t.textMuted,
                    background: "none",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                    fontFamily: bodyFont,
                  }}
                >
                  {isRtl ? (
                    <>
                      <span>{l.backToMainProject}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </>
                  ) : (
                    <>
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>{l.backToMainProject}</span>
                    </>
                  )}
                </button>
              )}
              <span
                className="mb-4 inline-block"
                style={{
                  fontSize: "12px",
                  letterSpacing: isRtl ? "0" : "0.08em",
                  textTransform: isRtl ? "none" : "uppercase",
                  color: t.accent,
                  fontWeight: 600,
                }}
              >
                {study.productType}
              </span>
              <h1
                className="mb-6"
                style={{
                  fontFamily: headFont,
                  fontWeight: t.headingWeight,
                  fontSize: "48px",
                  lineHeight: isRtl ? 1.4 : 1.1,
                  letterSpacing: isRtl ? "0" : "-0.025em",
                  textTransform: isRtl ? "none" : (t.headingTransform as any),
                }}
              >
                {study.projectName}
              </h1>
              <p
                className="mb-10 max-w-[700px]"
                style={{
                  fontSize: "18px",
                  lineHeight: lh,
                  color: t.textMuted,
                }}
              >
                {study.tagline}
              </p>
            </motion.div>

            {/* Meta strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-3"
              style={{
                padding: "24px",
                border: `${t.borderW} solid ${t.border}`,
                borderRadius: t.radius,
                backgroundColor: t.bgAlt,
              }}
            >
              {[
                { icon: Clock, label: l.timeline, value: study.timeline },
                { icon: Users, label: l.role, value: study.role },
                { icon: Target, label: l.keyImpact, value: study.metric },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex items-center gap-2">
                    <item.icon
                      className="h-3.5 w-3.5"
                      style={{ color: t.accent }}
                      strokeWidth={1.5}
                    />
                    <span
                      style={{
                        fontSize: "11px",
                        letterSpacing: isRtl ? "0" : "0.08em",
                        textTransform: isRtl ? "none" : "uppercase",
                        color: t.textMuted,
                        fontWeight: 500,
                      }}
                    >
                      {item.label}
                    </span>
                  </div>
                  <p
                    style={{
                      fontFamily: headFont,
                      fontWeight: Math.min(t.headingWeight, 600),
                      fontSize: "14px",
                      lineHeight: 1.4,
                    }}
                  >
                    {item.value}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Hero image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="overflow-hidden"
              style={{
                borderRadius: t.radius,
                border: `${t.borderW} solid ${t.border}`,
              }}
            >
              <ImageWithFallback
                src={study.heroImage}
                alt={study.projectName}
                className="h-[420px] w-full object-cover"
              />
            </motion.div>

            {/* Tools */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Wrench
                className="h-3.5 w-3.5"
                style={{ color: t.textMuted }}
                strokeWidth={1.5}
              />
              {study.tools.map((tool) => (
                <span
                  key={tool}
                  className="tool-tag px-3 py-1.5 transition-colors"
                  style={{
                    fontSize: "12px",
                    color: t.textMuted,
                    border: `1px solid ${t.border}`,
                    borderRadius: t.radius === "0px" ? "0px" : "9999px",
                  }}
                >
                  {tool}
                </span>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ═══════════ OVERVIEW ═══════════ */}
        <section
          className="py-20"
          style={{
            backgroundColor: t.bgAlt,
            borderTop: `${t.borderW} solid ${t.border}`,
          }}
        >
          <div className="mx-auto max-w-[1200px] px-8">
            <SectionDivider label={l.overview} number="01" t={t} />
            <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
              <div className="md:col-span-4">
                <FadeIn>
                  <h2
                    style={{
                      fontFamily: headFont,
                      fontWeight: t.headingWeight,
                      fontSize: "32px",
                      letterSpacing: isRtl ? "0" : "-0.02em",
                      textTransform: isRtl ? "none" : (t.headingTransform as any),
                      lineHeight: isRtl ? 1.5 : 1.2,
                    }}
                  >
                    {l.projectContext}
                  </h2>
                </FadeIn>
              </div>
              <div className="md:col-span-8">
                <FadeIn delay={0.1}>
                  <p
                    style={{
                      fontSize: "17px",
                      lineHeight: lh,
                      color: t.textMuted,
                      maxWidth: "620px",
                    }}
                  >
                    {study.overview}
                  </p>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════ CHALLENGE ═══════════ */}
        <section
          className="py-20"
          style={{
            backgroundColor: t.bg,
            borderTop: `${t.borderW} solid ${t.border}`,
          }}
        >
          <div className="mx-auto max-w-[1200px] px-8">
            <SectionDivider label={l.theChallenge} number="02" t={t} />
            <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
              <div className="md:col-span-5">
                <FadeIn>
                  <h2
                    className="mb-5"
                    style={{
                      fontFamily: headFont,
                      fontWeight: t.headingWeight,
                      fontSize: "32px",
                      letterSpacing: isRtl ? "0" : "-0.02em",
                      textTransform: isRtl ? "none" : (t.headingTransform as any),
                      lineHeight: isRtl ? 1.5 : 1.2,
                    }}
                  >
                    {study.challenge.title}
                  </h2>
                  <p
                    style={{
                      fontSize: "16px",
                      lineHeight: lh,
                      color: t.textMuted,
                    }}
                  >
                    {study.challenge.description}
                  </p>
                </FadeIn>
              </div>
              <div className="md:col-span-7">
                <FadeIn delay={0.1}>
                  <div
                    className="p-8"
                    style={{
                      border: `${t.borderW} solid ${t.border}`,
                      borderRadius: t.radius,
                      backgroundColor: t.bgAlt,
                    }}
                  >
                    <div className="mb-5 flex items-center gap-2">
                      <AlertTriangle
                        className="h-4 w-4"
                        style={{ color: t.accent }}
                        strokeWidth={1.5}
                      />
                      <span
                        style={{
                          fontSize: "12px",
                          letterSpacing: isRtl ? "0" : "0.06em",
                          textTransform: isRtl ? "none" : "uppercase",
                          fontWeight: 600,
                          color: t.accent,
                        }}
                      >
                        {l.painPoints}
                      </span>
                    </div>
                    <ul className="flex flex-col gap-4">
                      {study.challenge.painPoints.map((point, i) => (
                        <Stagger key={i} index={i}>
                          <li
                            className="flex items-start gap-3"
                            style={{
                              fontSize: "14px",
                              lineHeight: lhSm,
                              color: t.textMuted,
                            }}
                          >
                            <span
                              className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center"
                              style={{
                                fontSize: "11px",
                                fontWeight: 600,
                                color: t.accent,
                                border: `1px solid ${t.border}`,
                                borderRadius:
                                  t.radius === "0px" ? "0px" : "9999px",
                              }}
                            >
                              {i + 1}
                            </span>
                            {point}
                          </li>
                        </Stagger>
                      ))}
                    </ul>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════ RESEARCH ═══════════ */}
        <section
          className="py-20"
          style={{
            backgroundColor: t.bgAlt,
            borderTop: `${t.borderW} solid ${t.border}`,
          }}
        >
          <div className="mx-auto max-w-[1200px] px-8">
            <SectionDivider label={l.researchAndDiscovery} number="03" t={t} />

            <FadeIn>
              <h3
                className="mb-8"
                style={{
                  fontFamily: headFont,
                  fontWeight: Math.min(t.headingWeight, 600),
                  fontSize: "24px",
                  letterSpacing: isRtl ? "0" : "-0.01em",
                }}
              >
                {l.researchMethods}
              </h3>
            </FadeIn>
            <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-2">
              {study.research.methods.map((method, i) => (
                <Stagger
                  key={method.name}
                  index={i}
                  className="feature-card p-6"
                  style={{
                    border: `${t.borderW} solid ${t.border}`,
                    borderRadius: t.radius,
                    backgroundColor: t.card,
                  }}
                >
                  <h4
                    className="mb-3"
                    style={{
                      fontFamily: headFont,
                      fontWeight: Math.min(t.headingWeight, 600),
                      fontSize: "16px",
                    }}
                  >
                    {method.name}
                  </h4>
                  <p
                    style={{
                      fontSize: "14px",
                      lineHeight: lhSm,
                      color: t.textMuted,
                    }}
                  >
                    {method.detail}
                  </p>
                </Stagger>
              ))}
            </div>

            <FadeIn>
              <h3
                className="mb-8"
                style={{
                  fontFamily: headFont,
                  fontWeight: Math.min(t.headingWeight, 600),
                  fontSize: "24px",
                  letterSpacing: isRtl ? "0" : "-0.01em",
                }}
              >
                {l.keyInsights}
              </h3>
            </FadeIn>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {study.research.insights.map((insight, i) => (
                <Stagger key={i} index={i}>
                  <div
                    className="flex items-start gap-4 p-5"
                    style={{
                      borderInlineStart: `3px solid ${t.accent}`,
                      backgroundColor: t.card,
                      borderRadius:
                        t.radius === "0px"
                          ? "0px"
                          : isRtl
                            ? "8px 0 0 8px"
                            : "0 8px 8px 0",
                    }}
                  >
                    <Lightbulb
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: t.accent }}
                      strokeWidth={1.5}
                    />
                    <p
                      style={{
                        fontSize: "14px",
                        lineHeight: lhSm,
                        color: t.textMuted,
                      }}
                    >
                      {insight}
                    </p>
                  </div>
                </Stagger>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ DESIGN PROCESS ═══════════ */}
        <section
          className="py-20"
          style={{
            backgroundColor: t.bg,
            borderTop: `${t.borderW} solid ${t.border}`,
          }}
        >
          <div className="mx-auto max-w-[1200px] px-8">
            <SectionDivider label={l.designProcess} number="04" t={t} />
            <div className="flex flex-col gap-10">
              {study.process.steps.map((step, i) => {
                const Icon = processIcons[i] || PenTool;
                return (
                  <Stagger key={step.title} index={i}>
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                      <div className="flex items-start gap-4 md:col-span-4">
                        <div
                          className="flex h-10 w-10 shrink-0 items-center justify-center"
                          style={{
                            backgroundColor: t.iconBg,
                            borderRadius: t.radius === "0px" ? "0px" : "8px",
                          }}
                        >
                          <Icon
                            className="h-5 w-5"
                            style={{ color: t.iconColor }}
                            strokeWidth={1.5}
                          />
                        </div>
                        <h4
                          className="pt-2"
                          style={{
                            fontFamily: headFont,
                            fontWeight: Math.min(t.headingWeight, 600),
                            fontSize: "18px",
                            letterSpacing: isRtl ? "0" : "-0.01em",
                            lineHeight: isRtl ? 1.6 : 1.3,
                          }}
                        >
                          {step.title}
                        </h4>
                      </div>
                      <div className="md:col-span-8">
                        <p
                          style={{
                            fontSize: "15px",
                            lineHeight: lh,
                            color: t.textMuted,
                            maxWidth: "600px",
                          }}
                        >
                          {step.description}
                        </p>
                      </div>
                    </div>
                    {i < study.process.steps.length - 1 && (
                      <div
                        className="h-px"
                        style={{
                          backgroundColor: t.border,
                          marginInlineStart: "20px",
                        }}
                      />
                    )}
                  </Stagger>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═══════════ SOLUTION ═══════════ */}
        <section
          className="py-20"
          style={{
            backgroundColor: t.bgAlt,
            borderTop: `${t.borderW} solid ${t.border}`,
          }}
        >
          <div className="mx-auto max-w-[1200px] px-8">
            <SectionDivider label={l.solution} number="05" t={t} />
            <FadeIn>
              <p
                className="mb-14 max-w-[700px]"
                style={{ fontSize: "17px", lineHeight: lh, color: t.textMuted }}
              >
                {study.solution.description}
              </p>
            </FadeIn>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {study.solution.features.map((feature, i) => (
                <Stagger
                  key={feature.title}
                  index={i}
                  className="feature-card p-8"
                  style={{
                    border: `${t.borderW} solid ${t.border}`,
                    borderRadius: t.radius,
                    backgroundColor: t.card,
                  }}
                >
                  <div className="mb-4 flex items-center gap-3">
                    <CheckCircle2
                      className="h-5 w-5"
                      style={{ color: t.accent }}
                      strokeWidth={1.5}
                    />
                    <h4
                      style={{
                        fontFamily: headFont,
                        fontWeight: Math.min(t.headingWeight, 600),
                        fontSize: "18px",
                        letterSpacing: isRtl ? "0" : "-0.01em",
                      }}
                    >
                      {feature.title}
                    </h4>
                  </div>
                  <p
                    style={{
                      fontSize: "14px",
                      lineHeight: lhSm + 0.05,
                      color: t.textMuted,
                    }}
                  >
                    {feature.description}
                  </p>
                </Stagger>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ RESULTS ═══════════ */}
        <section
          className="py-20"
          style={{
            backgroundColor: t.bg,
            borderTop: `${t.borderW} solid ${t.border}`,
          }}
        >
          <div className="mx-auto max-w-[1200px] px-8">
            <SectionDivider label={l.resultsAndImpact} number="06" t={t} />
            <div className="mb-16 grid grid-cols-2 gap-6 md:grid-cols-3">
              {study.results.metrics.map((m, i) => (
                <Stagger key={m.label} index={i}>
                  <div
                    className="p-6"
                    style={{
                      border: `${t.borderW} solid ${t.border}`,
                      borderRadius: t.radius,
                      backgroundColor: t.bgAlt,
                    }}
                  >
                    <p
                      className="mb-2"
                      style={{
                        fontFamily: headFont,
                        fontWeight: t.headingWeight,
                        fontSize: "28px",
                        letterSpacing: "-0.02em",
                        color: t.accent,
                      }}
                    >
                      {m.value}
                    </p>
                    <p
                      style={{
                        fontSize: "13px",
                        lineHeight: 1.5,
                        color: t.textMuted,
                      }}
                    >
                      {m.label}
                    </p>
                  </div>
                </Stagger>
              ))}
            </div>

            <FadeIn>
              <div
                className="p-10"
                style={{
                  border: `${t.borderW} solid ${t.border}`,
                  borderRadius: t.radius,
                  backgroundColor: t.bgAlt,
                }}
              >
                <Quote
                  className="mb-5 h-8 w-8"
                  style={{ color: t.accent, opacity: 0.3 }}
                  strokeWidth={1.5}
                />
                <p
                  className="mb-6 max-w-[700px]"
                  style={{
                    fontSize: "18px",
                    lineHeight: lh,
                    fontStyle: "italic",
                    color: t.textMuted,
                  }}
                >
                  &laquo;{study.results.quote.text}&raquo;
                </p>
                <div>
                  <p
                    style={{
                      fontFamily: headFont,
                      fontWeight: Math.min(t.headingWeight, 600),
                      fontSize: "15px",
                    }}
                  >
                    {study.results.quote.author}
                  </p>
                  <p
                    style={{
                      fontSize: "13px",
                      color: t.textMuted,
                      marginTop: "2px",
                    }}
                  >
                    {study.results.quote.role}
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ═══════════ LEARNINGS ═══════════ */}
        <section
          className="py-20"
          style={{
            backgroundColor: t.bgAlt,
            borderTop: `${t.borderW} solid ${t.border}`,
          }}
        >
          <div className="mx-auto max-w-[1200px] px-8">
            <SectionDivider label={l.keyLearnings} number="07" t={t} />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {study.learnings.map((learning, i) => (
                <Stagger key={i} index={i}>
                  <div
                    className="flex items-start gap-4 p-6"
                    style={{
                      border: `${t.borderW} solid ${t.border}`,
                      borderRadius: t.radius,
                      backgroundColor: t.card,
                    }}
                  >
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center"
                      style={{
                        fontFamily: headFont,
                        fontWeight: t.headingWeight,
                        fontSize: "13px",
                        color: t.accent,
                        backgroundColor: t.iconBg,
                        borderRadius: t.radius === "0px" ? "0px" : "8px",
                      }}
                    >
                      {i + 1}
                    </span>
                    <p
                      style={{
                        fontSize: "14px",
                        lineHeight: lhSm + 0.05,
                        color: t.textMuted,
                      }}
                    >
                      {learning}
                    </p>
                  </div>
                </Stagger>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ MY ROLE ═══════════ */}
        {study.myRole && (
          <section
            className="py-20"
            style={{
              backgroundColor: t.bg,
              borderTop: `${t.borderW} solid ${t.border}`,
            }}
          >
            <div className="mx-auto max-w-[1200px] px-8">
              <FadeIn>
                <h3
                  className="mb-6"
                  style={{
                    fontFamily: headFont,
                    fontWeight: t.headingWeight,
                    fontSize: "32px",
                    letterSpacing: isRtl ? "0" : "-0.02em",
                  }}
                >
                  {isRtl ? "نقش من" : "My Role"}
                </h3>
                <p
                  className="mb-10"
                  style={{
                    fontSize: "16px",
                    lineHeight: lh,
                    color: t.textMuted,
                    maxWidth: "700px",
                  }}
                >
                  {study.myRole.description}
                </p>
              </FadeIn>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {study.myRole.responsibilities.map((resp, i) => (
                  <Stagger key={i} index={i}>
                    <div
                      className="flex items-start gap-3 p-4"
                      style={{
                        border: `${t.borderW} solid ${t.border}`,
                        borderRadius: t.radius,
                        backgroundColor: t.card,
                      }}
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: t.accent }}
                        strokeWidth={2}
                      />
                      <p
                        style={{
                          fontSize: "14px",
                          lineHeight: lhSm,
                          color: t.textMuted,
                        }}
                      >
                        {resp}
                      </p>
                    </div>
                  </Stagger>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ═══════════ MY PROCESS ═══════════ */}
        {study.myProcess && (
          <section
            className="py-20"
            style={{
              backgroundColor: t.bgAlt,
              borderTop: `${t.borderW} solid ${t.border}`,
            }}
          >
            <div className="mx-auto max-w-[1200px] px-8">
              <FadeIn>
                <h3
                  className="mb-6"
                  style={{
                    fontFamily: headFont,
                    fontWeight: t.headingWeight,
                    fontSize: "32px",
                    letterSpacing: isRtl ? "0" : "-0.02em",
                  }}
                >
                  {isRtl ? "فرآیند من" : "My Process"}
                </h3>
                <p
                  className="mb-10"
                  style={{
                    fontSize: "16px",
                    lineHeight: lh,
                    color: t.textMuted,
                    maxWidth: "700px",
                  }}
                >
                  {study.myProcess.description}
                </p>
              </FadeIn>

              <div className="flex flex-col gap-6">
                {study.myProcess.steps.map((step, i) => (
                  <Stagger key={i} index={i}>
                    <div
                      className="flex items-start gap-4 p-6"
                      style={{
                        border: `${t.borderW} solid ${t.border}`,
                        borderRadius: t.radius,
                        backgroundColor: t.card,
                      }}
                    >
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center"
                        style={{
                          fontFamily: headFont,
                          fontWeight: t.headingWeight,
                          fontSize: "14px",
                          color: t.btnText,
                          backgroundColor: t.accent,
                          borderRadius: t.radius === "0px" ? "0px" : "9999px",
                        }}
                      >
                        {i + 1}
                      </span>
                      <p
                        style={{
                          fontSize: "15px",
                          lineHeight: lh,
                          color: t.textMuted,
                        }}
                      >
                        {step}
                      </p>
                    </div>
                  </Stagger>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ═══════════ DELIVERABLES ═══════════ */}
        {study.myDeliverables && study.myDeliverables.length > 0 && (
          <section
            className="py-20"
            style={{
              backgroundColor: t.bg,
              borderTop: `${t.borderW} solid ${t.border}`,
            }}
          >
            <div className="mx-auto max-w-[1200px] px-8">
              <FadeIn>
                <h3
                  className="mb-10"
                  style={{
                    fontFamily: headFont,
                    fontWeight: t.headingWeight,
                    fontSize: "32px",
                    letterSpacing: isRtl ? "0" : "-0.02em",
                  }}
                >
                  {l.deliverables}
                </h3>
              </FadeIn>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {study.myDeliverables.map((deliverable, i) => (
                  <Stagger key={i} index={i}>
                    <div
                      className="flex items-start gap-3 p-4"
                      style={{
                        border: `${t.borderW} solid ${t.border}`,
                        borderRadius: t.radius,
                        backgroundColor: t.card,
                      }}
                    >
                      <Rocket
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: t.accent }}
                        strokeWidth={1.5}
                      />
                      <p
                        style={{
                          fontSize: "14px",
                          lineHeight: lhSm,
                          color: t.textMuted,
                        }}
                      >
                        {deliverable}
                      </p>
                    </div>
                  </Stagger>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ═══════════ GALLERY ═══════════ */}
        {study.gallery && study.gallery.images.length > 0 && (
          <section
            className="py-20"
            style={{
              backgroundColor: t.bgAlt,
              borderTop: `${t.borderW} solid ${t.border}`,
            }}
          >
            <div className="mx-auto max-w-[1200px] px-8">
              <FadeIn>
                <h3
                  className="mb-12"
                  style={{
                    fontFamily: headFont,
                    fontWeight: t.headingWeight,
                    fontSize: "32px",
                    letterSpacing: isRtl ? "0" : "-0.02em",
                  }}
                >
                  {study.gallery.title}
                </h3>
              </FadeIn>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {study.gallery.images.map((image, i) => (
                  <Stagger key={i} index={i}>
                    <div
                      className="overflow-hidden"
                      style={{
                        borderRadius: t.radius,
                        border: `${t.borderW} solid ${t.border}`,
                        backgroundColor: t.card,
                      }}
                    >
                      <img
                        src={image}
                        alt={`${study.projectName} screenshot ${i + 1}`}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                        style={{ aspectRatio: "16/10" }}
                      />
                    </div>
                  </Stagger>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ═══════════ SUB-CASE STUDIES (if this is a parent project) ═══════════ */}
        {study.subCaseStudies && study.subCaseStudies.length > 0 && (
          <section
            className="py-20"
            style={{
              backgroundColor: t.bgAlt,
              borderTop: `${t.borderW} solid ${t.border}`,
            }}
          >
            <div className="mx-auto max-w-[1200px] px-8">
              <FadeIn>
                <h3
                  className="mb-4"
                  style={{
                    fontFamily: headFont,
                    fontWeight: t.headingWeight,
                    fontSize: "32px",
                    letterSpacing: isRtl ? "0" : "-0.02em",
                  }}
                >
                  {l.detailedCaseStudies}
                </h3>
                <p
                  className="mb-12"
                  style={{
                    fontSize: "16px",
                    lineHeight: lh,
                    color: t.textMuted,
                    maxWidth: "600px",
                  }}
                >
                  {l.exploreDetailedCaseStudies}
                </p>
              </FadeIn>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {study.subCaseStudies.map((subCase, i) => (
                  <Stagger key={subCase.id} index={i}>
                    <div
                      onClick={() => onSubCaseStudyClick?.(subCase.id)}
                      className="sub-case-card group flex cursor-pointer flex-col p-6 transition-all hover:scale-[1.02]"
                      style={{
                        backgroundColor: t.card,
                        border: `${t.borderW} solid ${t.cardBorder}`,
                        borderRadius: t.radius,
                      }}
                    >
                      <div className="mb-4 flex flex-wrap gap-2">
                        {subCase.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1"
                            style={{
                              fontSize: "11px",
                              backgroundColor: t.tagBg,
                              color: t.tagText,
                              border: `1px solid ${t.tagBorder}`,
                              borderRadius:
                                t.radius === "0px" ? "0px" : "9999px",
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h4
                        className="mb-3"
                        style={{
                          fontFamily: headFont,
                          fontWeight: Math.min(t.headingWeight, 600),
                          fontSize: "18px",
                          lineHeight: isRtl ? 1.6 : 1.3,
                          letterSpacing: isRtl ? "0" : "-0.01em",
                        }}
                      >
                        {subCase.title}
                      </h4>
                      <p
                        className="mb-5 flex-1"
                        style={{
                          fontSize: "14px",
                          lineHeight: lhSm,
                          color: t.textMuted,
                        }}
                      >
                        {subCase.description}
                      </p>
                      <div
                        className="pt-4"
                        style={{
                          borderTop: `${t.borderW} solid ${t.border}`,
                        }}
                      >
                        <p
                          style={{
                            fontSize: "11px",
                            letterSpacing: isRtl ? "0" : "0.06em",
                            textTransform: isRtl ? "none" : "uppercase",
                            color: t.textMuted,
                            marginBottom: "4px",
                          }}
                        >
                          {l.keyImpact}
                        </p>
                        <p
                          style={{
                            fontFamily: headFont,
                            fontWeight: 600,
                            fontSize: "15px",
                            letterSpacing: isRtl ? "0" : "-0.01em",
                          }}
                        >
                          {subCase.metric}
                        </p>
                      </div>
                    </div>
                  </Stagger>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ═══════════ NAVIGATION ═══════════ */}
        <section
          className="py-16"
          style={{
            backgroundColor: t.bg,
            borderTop: `${t.borderW} solid ${t.border}`,
          }}
        >
          <div className="mx-auto max-w-[1200px] px-8">
            <div className="flex items-center justify-between gap-4">
              {hasPrev ? (
                <button
                  onClick={onPrev}
                  className="nav-card flex items-center gap-3 px-6 py-4"
                  style={{
                    border: `${t.borderW} solid ${t.border}`,
                    borderRadius: t.radius,
                    background: "none",
                    cursor: "pointer",
                    color: t.text,
                    fontFamily: bodyFont,
                  }}
                >
                  {isRtl ? (
                    <ArrowRight
                      className="h-4 w-4"
                      style={{ color: t.textMuted }}
                    />
                  ) : (
                    <ArrowLeft
                      className="h-4 w-4"
                      style={{ color: t.textMuted }}
                    />
                  )}
                  <div className={isRtl ? "text-right" : "text-left"}>
                    <span
                      style={{
                        fontSize: "11px",
                        color: t.textMuted,
                        letterSpacing: isRtl ? "0" : "0.06em",
                        textTransform: isRtl ? "none" : "uppercase",
                        display: "block",
                      }}
                    >
                      {l.previous}
                    </span>
                    <span
                      style={{
                        fontFamily: headFont,
                        fontWeight: Math.min(t.headingWeight, 600),
                        fontSize: "14px",
                      }}
                    >
                      {l.previousCaseStudy}
                    </span>
                  </div>
                </button>
              ) : (
                <div />
              )}

              <button
                onClick={onBack}
                className="px-5 py-3 transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: t.btnBg,
                  color: t.btnText,
                  borderRadius: t.radius,
                  fontSize: "14px",
                  fontWeight: 500,
                  fontFamily: bodyFont,
                  border: "none",
                  cursor: "pointer",
                }}
              >
                {l.viewAllWork}
              </button>

              {hasNext ? (
                <button
                  onClick={onNext}
                  className="nav-card flex items-center gap-3 px-6 py-4"
                  style={{
                    border: `${t.borderW} solid ${t.border}`,
                    borderRadius: t.radius,
                    background: "none",
                    cursor: "pointer",
                    color: t.text,
                    fontFamily: bodyFont,
                  }}
                >
                  <div className={isRtl ? "text-left" : "text-right"}>
                    <span
                      style={{
                        fontSize: "11px",
                        color: t.textMuted,
                        letterSpacing: isRtl ? "0" : "0.06em",
                        textTransform: isRtl ? "none" : "uppercase",
                        display: "block",
                      }}
                    >
                      {l.next}
                    </span>
                    <span
                      style={{
                        fontFamily: headFont,
                        fontWeight: Math.min(t.headingWeight, 600),
                        fontSize: "14px",
                      }}
                    >
                      {l.nextCaseStudy}
                    </span>
                  </div>
                  {isRtl ? (
                    <ArrowLeft
                      className="h-4 w-4"
                      style={{ color: t.textMuted }}
                    />
                  ) : (
                    <ArrowRight
                      className="h-4 w-4"
                      style={{ color: t.textMuted }}
                    />
                  )}
                </button>
              ) : (
                <div />
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
