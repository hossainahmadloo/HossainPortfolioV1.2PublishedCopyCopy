import { motion } from "motion/react";
import {
  Briefcase,
  GraduationCap,
  Award,
  TrendingUp,
  Zap,
  Users,
  Target,
  Layers,
} from "lucide-react";
import { SharedNavbar } from "./SharedNavbar";
import type { PortfolioTheme } from "./style-themes";
import type { Lang } from "./i18n";
import { labels } from "./i18n";
import { portfolioData } from "./portfolio-data";
import { portfolioDataFa } from "./portfolio-data-fa";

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
}: {
  children: React.ReactNode;
  index: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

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
  return (
    <span
      style={{
        fontFamily: font,
        fontWeight: weight,
        fontSize: "32px",
        letterSpacing: "-0.02em",
        color,
      }}
    >
      {value}
      {suffix}
    </span>
  );
}

/* ══════════════════════════════════════════════════════════
   ABOUT PAGE COMPONENT
   ══════════════════════════════════════════════════════════ */
export function AboutPage({
  theme: t,
  lang = "en",
  onBack,
  onWorksClick,
  onBlogClick,
}: {
  theme: PortfolioTheme;
  lang?: Lang;
  onBack: () => void;
  onWorksClick?: () => void;
  onBlogClick?: () => void;
}) {
  const isRtl = lang === "fa";
  const d = isRtl ? portfolioDataFa : portfolioData;
  const l = labels[lang];
  const faFont = "'Vazirmatn', sans-serif";
  const headFont = isRtl ? faFont : t.heading;
  const bodyFont = isRtl ? faFont : t.body;

  // Core competencies from resume
  const coreCompetencies = {
    research: [
      "UX Research / User Test",
      "Gathering Data",
      "User Interviews",
      "Data Analytics",
      "Field Studies",
      "Expert Review",
    ],
    design: [
      "UX Design",
      "Information Architecture",
      "Navigation Design",
      "Information Visualisation",
      "Wireframing",
      "Typography",
    ],
    systems: [
      "Design System",
      "UI Kit",
      "Component Design",
      "Cart Sorting",
      "Tree Testing",
    ],
    product: [
      "Product Roadmaping",
      "UX Strategy",
      "Product Strategy",
      "Lean UX",
      "Design Thinking",
      "User Centered Design",
      "Agile UX",
      "Design Sprint",
      "Double Diamond",
    ],
  };

  const coreCompetenciesFa = {
    research: [
      "تحقیق کاربری / تست کاربر",
      "جمع‌آوری داده",
      "مصاحبه با کاربران",
      "تحلیل داده",
      "مطالعات میدانی",
      "بررسی تخصصی",
    ],
    design: [
      "طراحی UX",
      "معماری اطلاعات",
      "طراحی ناوبری",
      "مصورسازی اطلاعات",
      "Wireframing",
      "تایپوگرافی",
    ],
    systems: [
      "سیستم طراحی",
      "UI Kit",
      "طراحی کامپوننت",
      "Cart Sorting",
      "Tree Testing",
    ],
    product: [
      "نقشه راه محصول",
      "استراتژی UX",
      "استراتژی محصول",
      "Lean UX",
      "Design Thinking",
      "طراحی کاربر‌محور",
      "Agile UX",
      "Design Sprint",
      "Double Diamond",
    ],
  };

  const competencies = isRtl ? coreCompetenciesFa : coreCompetencies;

  const education = isRtl
    ? [
        {
          title: "مدیر سیستم طراحی",
          institution: "Amange Academy",
          year: "۲۰۲۵",
        },
        {
          title: "تحقیق کاربری",
          institution: "Docent Academy Tehran",
          year: "۲۰۱۸",
        },
        {
          title: "ارزیابی UX",
          institution: "Docent Academy Tehran",
          year: "۲۰۱۸",
        },
        {
          title: "طراحی UI",
          institution: "Docent Academy Tehran",
          year: "۲۰۱۸-۲۰۱۹",
        },
      ]
    : [
        {
          title: "Design System Manager",
          institution: "Amange Academy",
          year: "2025",
        },
        {
          title: "User Research",
          institution: "Docent Academy Tehran",
          year: "2018",
        },
        {
          title: "UX Evaluation",
          institution: "Docent Academy Tehran",
          year: "2018",
        },
        {
          title: "UI Design",
          institution: "Docent Academy Tehran",
          year: "2018-2019",
        },
      ];

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      style={{ fontFamily: bodyFont, backgroundColor: t.bg, color: t.text }}
    >
      {/* ═══════════ SHARED NAVBAR ═══════════ */}
      <SharedNavbar
        theme={t}
        activePage="about"
        onHomeClick={onBack}
        onWorksClick={onWorksClick}
        onAboutClick={() => {}}
        onBlogClick={onBlogClick}
        isHomePage={false}
      />

      {/* ═══════════ HERO ═══════════ */}
      <section style={{ backgroundColor: t.bg }} className="py-16">
        <div className="mx-auto max-w-[1200px] px-8">
          <FadeIn>
            <div className="mb-8">
              <h1
                className="mb-4"
                style={{
                  fontFamily: headFont,
                  fontWeight: t.headingWeight,
                  fontSize: "48px",
                  lineHeight: isRtl ? 1.5 : 1.1,
                  letterSpacing: isRtl ? "0" : "-0.025em",
                }}
              >
                {d.name}
              </h1>
              <p
                style={{
                  fontSize: "20px",
                  color: t.accent,
                  fontWeight: 500,
                }}
              >
                {d.title}
              </p>
            </div>
            <p
              className="mb-8 max-w-[800px]"
              style={{
                fontSize: isRtl ? "17px" : "18px",
                lineHeight: isRtl ? 2 : 1.7,
                color: t.textMuted,
              }}
            >
              {d.description}
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {d.about.stats.map((stat, i) => (
                <StaggerCard key={stat.label} index={i}>
                  <div
                    className="p-6"
                    style={{
                      border: `${t.borderW} solid ${t.border}`,
                      borderRadius: t.radius,
                      backgroundColor: t.card,
                    }}
                  >
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      color={t.accent}
                      font={headFont}
                      weight={t.headingWeight}
                    />
                    <p
                      className="mt-2"
                      style={{
                        fontSize: "14px",
                        color: t.textMuted,
                      }}
                    >
                      {stat.label}
                    </p>
                  </div>
                </StaggerCard>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══════════ EXPERIENCE TIMELINE ═══════════ */}
      <section
        style={{
          backgroundColor: t.bgAlt,
          borderTop: `${t.borderW} solid ${t.border}`,
        }}
        className="py-24"
      >
        <div className="mx-auto max-w-[1200px] px-8">
          <FadeIn>
            <div className="mb-12 flex items-center gap-3">
              <Briefcase
                className="h-6 w-6"
                style={{ color: t.accent }}
                strokeWidth={1.5}
              />
              <h2
                style={{
                  fontFamily: headFont,
                  fontWeight: t.headingWeight,
                  fontSize: "32px",
                  letterSpacing: isRtl ? "0" : "-0.02em",
                }}
              >
                {l.workExperience}
              </h2>
            </div>
          </FadeIn>

          <div className="relative">
            {/* Timeline Line */}
            <div
              className="absolute top-0 bottom-0 w-px"
              style={{
                backgroundColor: t.border,
                [isRtl ? "right" : "left"]: "23px",
              }}
            />

            {/* Experience Items */}
            <div className="space-y-12">
              {d.about.experience.map((exp, i) => (
                <StaggerCard key={exp.id} index={i}>
                  <div
                    className={`relative flex gap-8 ${isRtl ? "flex-row-reverse" : ""}`}
                  >
                    {/* Timeline Dot */}
                    <div className="relative flex-shrink-0">
                      <div
                        className="relative z-10 flex h-12 w-12 items-center justify-center"
                        style={{
                          backgroundColor: exp.current ? t.accent : t.bg,
                          border: `3px solid ${exp.current ? t.accent : t.border}`,
                          borderRadius: "50%",
                        }}
                      >
                        {exp.current && (
                          <motion.div
                            className="h-4 w-4 rounded-full"
                            style={{ backgroundColor: t.btnText }}
                            animate={{
                              scale: [1, 1.2, 1],
                              opacity: [1, 0.8, 1],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                          />
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div
                        className="p-8"
                        style={{
                          backgroundColor: t.card,
                          border: `${t.borderW} solid ${exp.current ? t.accent + "40" : t.cardBorder}`,
                          borderRadius: t.radius,
                        }}
                      >
                        {/* Header */}
                        <div className="mb-6">
                          <div className="mb-3 flex flex-wrap items-start justify-between gap-4">
                            <div>
                              <h3
                                className="mb-2"
                                style={{
                                  fontFamily: headFont,
                                  fontWeight: t.headingWeight,
                                  fontSize: "24px",
                                  letterSpacing: isRtl ? "0" : "-0.01em",
                                  lineHeight: isRtl ? 1.6 : 1.3,
                                }}
                              >
                                {exp.position}
                              </h3>
                              <p
                                style={{
                                  fontSize: "18px",
                                  fontWeight: 500,
                                  color: t.text,
                                }}
                              >
                                {exp.company}
                              </p>
                            </div>
                            {exp.current && (
                              <span
                                className="px-4 py-2"
                                style={{
                                  backgroundColor: t.accent,
                                  color: t.btnText,
                                  borderRadius:
                                    t.radius === "0px" ? "0px" : "6px",
                                  fontSize: "13px",
                                  fontWeight: 600,
                                  letterSpacing: isRtl ? "0" : "0.05em",
                                  textTransform: isRtl ? "none" : "uppercase",
                                }}
                              >
                                {l.present}
                              </span>
                            )}
                          </div>
                          <div
                            className="flex flex-wrap items-center gap-4"
                            style={{ fontSize: "14px", color: t.textMuted }}
                          >
                            <span className="flex items-center gap-2">
                              <span
                                className="h-1 w-1 rounded-full"
                                style={{ backgroundColor: t.accent }}
                              />
                              {exp.period}
                            </span>
                            <span className="flex items-center gap-2">
                              <span
                                className="h-1 w-1 rounded-full"
                                style={{ backgroundColor: t.textMuted }}
                              />
                              {exp.duration}
                            </span>
                            <span className="flex items-center gap-2">
                              <span
                                className="h-1 w-1 rounded-full"
                                style={{ backgroundColor: t.textMuted }}
                              />
                              {exp.type === "On-Site" || exp.type === "حضوری"
                                ? l.onSite
                                : exp.type === "Hybrid" ||
                                    exp.type === "هیبریدی"
                                  ? l.hybrid
                                  : l.remote}
                            </span>
                          </div>
                        </div>

                        {/* Highlights */}
                        <div className="space-y-3">
                          {exp.highlights.map((highlight, idx) => (
                            <div
                              key={idx}
                              className="flex items-start gap-3"
                              style={{
                                fontSize: "15px",
                                lineHeight: isRtl ? 1.9 : 1.7,
                                color: t.textMuted,
                              }}
                            >
                              <TrendingUp
                                className="mt-1 h-4 w-4 flex-shrink-0"
                                style={{ color: t.accent, opacity: 0.6 }}
                                strokeWidth={2}
                              />
                              <span>{highlight}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </StaggerCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ CORE COMPETENCIES ═══════════ */}
      <section
        style={{
          backgroundColor: t.bg,
          borderTop: `${t.borderW} solid ${t.border}`,
        }}
        className="py-24"
      >
        <div className="mx-auto max-w-[1200px] px-8">
          <FadeIn>
            <div className="mb-12 flex items-center gap-3">
              <Target
                className="h-6 w-6"
                style={{ color: t.accent }}
                strokeWidth={1.5}
              />
              <h2
                style={{
                  fontFamily: headFont,
                  fontWeight: t.headingWeight,
                  fontSize: "32px",
                  letterSpacing: isRtl ? "0" : "-0.02em",
                }}
              >
                {isRtl ? "مهارت‌های کلیدی" : "Core Competencies"}
              </h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Research */}
            <StaggerCard index={0}>
              <div
                className="h-full p-8"
                style={{
                  border: `${t.borderW} solid ${t.border}`,
                  borderRadius: t.radius,
                  backgroundColor: t.card,
                }}
              >
                <div
                  className="mb-6 flex h-12 w-12 items-center justify-center"
                  style={{
                    backgroundColor: t.iconBg,
                    borderRadius: t.radius === "0px" ? "0px" : "8px",
                  }}
                >
                  <Users
                    className="h-6 w-6"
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
                  }}
                >
                  {isRtl ? "تحقیق و تست" : "Research & Testing"}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {competencies.research.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5"
                      style={{
                        fontSize: "13px",
                        backgroundColor: t.tagBg,
                        color: t.tagText,
                        border: `1px solid ${t.tagBorder}`,
                        borderRadius: t.radius === "0px" ? "0px" : "6px",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerCard>

            {/* Design */}
            <StaggerCard index={1}>
              <div
                className="h-full p-8"
                style={{
                  border: `${t.borderW} solid ${t.border}`,
                  borderRadius: t.radius,
                  backgroundColor: t.card,
                }}
              >
                <div
                  className="mb-6 flex h-12 w-12 items-center justify-center"
                  style={{
                    backgroundColor: t.iconBg,
                    borderRadius: t.radius === "0px" ? "0px" : "8px",
                  }}
                >
                  <Zap
                    className="h-6 w-6"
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
                  }}
                >
                  {isRtl ? "طراحی UX" : "UX Design"}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {competencies.design.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5"
                      style={{
                        fontSize: "13px",
                        backgroundColor: t.tagBg,
                        color: t.tagText,
                        border: `1px solid ${t.tagBorder}`,
                        borderRadius: t.radius === "0px" ? "0px" : "6px",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerCard>

            {/* Systems */}
            <StaggerCard index={2}>
              <div
                className="h-full p-8"
                style={{
                  border: `${t.borderW} solid ${t.border}`,
                  borderRadius: t.radius,
                  backgroundColor: t.card,
                }}
              >
                <div
                  className="mb-6 flex h-12 w-12 items-center justify-center"
                  style={{
                    backgroundColor: t.iconBg,
                    borderRadius: t.radius === "0px" ? "0px" : "8px",
                  }}
                >
                  <Layers
                    className="h-6 w-6"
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
                  }}
                >
                  {isRtl ? "سیستم‌های طراحی" : "Design Systems"}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {competencies.systems.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5"
                      style={{
                        fontSize: "13px",
                        backgroundColor: t.tagBg,
                        color: t.tagText,
                        border: `1px solid ${t.tagBorder}`,
                        borderRadius: t.radius === "0px" ? "0px" : "6px",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerCard>

            {/* Product */}
            <StaggerCard index={3}>
              <div
                className="h-full p-8"
                style={{
                  border: `${t.borderW} solid ${t.border}`,
                  borderRadius: t.radius,
                  backgroundColor: t.card,
                }}
              >
                <div
                  className="mb-6 flex h-12 w-12 items-center justify-center"
                  style={{
                    backgroundColor: t.iconBg,
                    borderRadius: t.radius === "0px" ? "0px" : "8px",
                  }}
                >
                  <Award
                    className="h-6 w-6"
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
                  }}
                >
                  {isRtl ? "استراتژی محصول" : "Product Strategy"}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {competencies.product.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5"
                      style={{
                        fontSize: "13px",
                        backgroundColor: t.tagBg,
                        color: t.tagText,
                        border: `1px solid ${t.tagBorder}`,
                        borderRadius: t.radius === "0px" ? "0px" : "6px",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerCard>
          </div>
        </div>
      </section>

      {/* ═══════════ EDUCATION ═══════════ */}
      <section
        style={{
          backgroundColor: t.bgAlt,
          borderTop: `${t.borderW} solid ${t.border}`,
        }}
        className="py-24"
      >
        <div className="mx-auto max-w-[1200px] px-8">
          <FadeIn>
            <div className="mb-12 flex items-center gap-3">
              <GraduationCap
                className="h-6 w-6"
                style={{ color: t.accent }}
                strokeWidth={1.5}
              />
              <h2
                style={{
                  fontFamily: headFont,
                  fontWeight: t.headingWeight,
                  fontSize: "32px",
                  letterSpacing: isRtl ? "0" : "-0.02em",
                }}
              >
                {isRtl ? "آموزش و مدارک" : "Education & Certifications"}
              </h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {education.map((edu, i) => (
              <StaggerCard key={i} index={i}>
                <div
                  className="p-6"
                  style={{
                    border: `${t.borderW} solid ${t.border}`,
                    borderRadius: t.radius,
                    backgroundColor: t.card,
                  }}
                >
                  <h3
                    className="mb-2"
                    style={{
                      fontFamily: headFont,
                      fontWeight: Math.min(t.headingWeight, 600),
                      fontSize: "18px",
                    }}
                  >
                    {edu.title}
                  </h3>
                  <p
                    className="mb-1"
                    style={{
                      fontSize: "15px",
                      color: t.textMuted,
                    }}
                  >
                    {edu.institution}
                  </p>
                  <p
                    style={{
                      fontSize: "14px",
                      color: t.accent,
                    }}
                  >
                    {edu.year}
                  </p>
                </div>
              </StaggerCard>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ TOOLS & TECHNOLOGIES ═══════════ */}
      <section
        style={{
          backgroundColor: t.bg,
          borderTop: `${t.borderW} solid ${t.border}`,
        }}
        className="py-24"
      >
        <div className="mx-auto max-w-[1200px] px-8">
          <FadeIn>
            <h2
              className="mb-12"
              style={{
                fontFamily: headFont,
                fontWeight: t.headingWeight,
                fontSize: "32px",
                letterSpacing: isRtl ? "0" : "-0.02em",
              }}
            >
              {l.toolsAndExpertise}
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {d.toolsExpertise.map((toolGroup, i) => (
              <StaggerCard key={toolGroup.category} index={i}>
                <div
                  className="h-full p-6"
                  style={{
                    border: `${t.borderW} solid ${t.border}`,
                    borderRadius: t.radius,
                    backgroundColor: t.card,
                  }}
                >
                  <h3
                    className="mb-4"
                    style={{
                      fontFamily: headFont,
                      fontWeight: Math.min(t.headingWeight, 600),
                      fontSize: "16px",
                    }}
                  >
                    {toolGroup.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {toolGroup.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-1"
                        style={{
                          fontSize: "12px",
                          backgroundColor: t.tagBg,
                          color: t.tagText,
                          border: `1px solid ${t.tagBorder}`,
                          borderRadius: t.radius === "0px" ? "0px" : "6px",
                        }}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </StaggerCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
