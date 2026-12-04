import { useState, useEffect, useCallback } from "react";
import { X } from "lucide-react";
import { motion } from "motion/react";
import { PortfolioTheme } from "./style-themes";
import { SharedNavbar } from "./SharedNavbar";

// ─── Data ────────────────────────────────────────────────────────────────────

interface ProjectSpec {
  role: string;
  tool: string;
  year: string;
  output: string;
}

interface Project {
  code: string;
  title: string;
  description: string;
  fullDescription: string;
  tags: string[];
  spec: ProjectSpec;
  color: string;
}

const PROJECTS: Project[] = [
  {
    code: "UX-01",
    title: "فلوی مرجوعی و تعویض کالا",
    description: "طراحی فلوی کامل درخواست مرجوعی برای فروشگاه آنلاین لباس، همراه با مستندات برای تیم دولوپمنت.",
    fullDescription: "طراحی فلوی کامل درخواست مرجوعی برای فروشگاه آنلاین لباس، شامل تمام حالت‌های edge case، پیام‌های خطا و راهنمای وضعیت سفارش. مستند اسپک تحویل‌داده‌شده شامل ۱۲ صفحه annotation، handoff notes و component list برای تیم توسعه بود.",
    tags: ["Error Handling", "UX Flow", "Refund Management"],
    spec: { role: "UX Design + Spec", tool: "Figma", year: "۱۴۰۴", output: "۱۲ صفحه + مستند" },
    color: "#46a5ec",
  },
  {
    code: "DS-01",
    title: "پنل مدیریت لغو نوبت و بازپرداخت",
    description: "پنل ادمین برای مدیریت درخواست‌های لغو و بازپرداخت، با تمرکز روی جدول‌های داده‌محور و اکشن‌های سریع.",
    fullDescription: "طراحی پنل ادمین برای مدیریت لغو نوبت پزشکی و فرآیند بازپرداخت. تمرکز اصلی روی جداول فیلترپذیر، اکشن‌های batch و state management شفاف بود. کامپوننت‌های طراحی‌شده به‌عنوان بخشی از design system مرکزی ثبت شدند.",
    tags: ["Admin Panel", "Data Table", "Design System"],
    spec: { role: "UI + UX", tool: "Figma", year: "۱۴۰۴", output: "پنل کامل ادمین" },
    color: "#37acac",
  },
  {
    code: "AI-01",
    title: "نیروگاه مجازی من — گیمیفیکیشن",
    description: "ماژول گیمیفیکیشن برای اپ مصرف برق؛ ده صفحه وایرفریم کم‌واسطه با تمرکز روی انگیزش رفتاری کاربر.",
    fullDescription: "طراحی ماژول گیمیفیکیشن برای اپلیکیشن مدیریت مصرف برق. هدف: تبدیل رفتار صرفه‌جویانه کاربر به تجربه‌ای جذاب از طریق پیشرفت، جوایز و مقایسه اجتماعی. ۱۰ صفحه وایرفریم low-fidelity با flows کامل و توضیحات رفتاری.",
    tags: ["Gamification", "Behavioral UX", "Wireframe"],
    spec: { role: "Product UX", tool: "Figma", year: "۱۴۰۳", output: "۱۰ صفحه وایرفریم" },
    color: "#a855f7",
  },
  {
    code: "LP-01",
    title: "لندینگ نکسوس گروپ",
    description: "لندینگ استخدامی با هویت بصری ادیتوریال، اسکرول انیمیشن پیشرفته و کرسر سفارشی.",
    fullDescription: "طراحی و کدنویسی لندینگ‌پیج استخدامی با رویکرد ادیتوریال. شامل اسکرول انیمیشن‌های parallax، کرسر سفارشی تعاملی و تایپوگرافی بزرگ‌مقیاس. پروژه از Figma تا deploy live انجام شد.",
    tags: ["Landing Page", "Motion", "Editorial"],
    spec: { role: "UI + Motion", tool: "Figma + Code", year: "۱۴۰۴", output: "لندینگ زنده" },
    color: "#d6a22a",
  },
];

// ─── Card Thumbnail ──────────────────────────────────────────────────────────

function CardThumbnail({ project }: { project: Project }) {
  return (
    <div
      className="relative shrink-0 w-full overflow-hidden"
      style={{
        height: "158.625px",
        backgroundImage: "linear-gradient(150.642deg, rgb(17,17,17) 0%, rgb(26,26,26) 100%)",
      }}
    >
      {/* glow */}
      <div
        className="absolute rounded-full"
        style={{
          backgroundColor: project.color,
          filter: "blur(64px)",
          height: "95px",
          left: "56px",
          opacity: 0.2,
          top: "32px",
          width: "169px",
        }}
      />
      {/* center code label */}
      <p
        className="absolute uppercase whitespace-nowrap"
        style={{
          color: project.color,
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "12px",
          fontWeight: 400,
          letterSpacing: "2.4px",
          left: "50%",
          top: "71px",
          transform: "translateX(-50%)",
        }}
      >
        {project.code}
      </p>
      {/* badge top-left */}
      <div
        className="absolute rounded"
        style={{
          backgroundColor: "rgba(0,0,0,0.72)",
          right: "12px",
          top: "12px",
          border: `1px solid ${project.color}29`,
        }}
      >
        <p
          className="whitespace-nowrap"
          style={{
            color: project.color,
            fontFamily: "Consolas, monospace",
            fontSize: "10px",
            letterSpacing: "1.5px",
            padding: "3px 9px",
            lineHeight: "15px",
          }}
        >
          {project.code}
        </p>
      </div>
    </div>
  );
}

// ─── Tag ─────────────────────────────────────────────────────────────────────

function Tag({ label }: { label: string }) {
  return (
    <div className="relative rounded shrink-0" style={{ backgroundColor: "#1a1a1a", border: "1px solid #2a2a2a" }}>
      <p
        className="whitespace-nowrap"
        style={{
          color: "#808080",
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "11px",
          fontWeight: 400,
          lineHeight: "16.5px",
          padding: "3px 9px",
        }}
      >
        {label}
      </p>
    </div>
  );
}

// ─── Project Card ────────────────────────────────────────────────────────────

function ProjectCard({ project, onClick, index }: { project: Project; onClick: () => void; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: [0.25, 0.1, 0.25, 1] }}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-[14px] shrink-0 cursor-pointer overflow-hidden"
      style={{ backgroundColor: "#161616", border: "1px solid #222" }}
      whileHover={{ y: -3, boxShadow: `0 16px 48px -12px ${project.color}30` }}
    >
      {/* Gradient overlay on hover */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: `radial-gradient(ellipse at 50% 100%, ${project.color}18 0%, transparent 70%)`,
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.5s ease",
        }}
      />
      {/* Border glow */}
      <div
        className="absolute inset-0 pointer-events-none z-10 rounded-[14px]"
        style={{
          boxShadow: `inset 0 0 0 1px ${project.color}30`,
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.5s ease",
        }}
      />
      <CardThumbnail project={project} />
      {/* content */}
      <div
        className="flex flex-col items-end gap-[12px] p-[20px] text-right"
        dir="rtl"
      >
        <p
          className="font-semibold whitespace-nowrap w-full"
          style={{
            color: "#f0f0f0",
            fontFamily: "'Vazirmatn', sans-serif",
            fontSize: "16px",
            lineHeight: "22px",
            textAlign: "right",
          }}
        >
          {project.title}
        </p>
        <p
          style={{
            color: "#808080",
            fontFamily: "'Vazirmatn', sans-serif",
            fontSize: "14px",
            fontWeight: 400,
            lineHeight: "22.75px",
            textAlign: "right",
            maxWidth: "242px",
          }}
        >
          {project.description}
        </p>
        {/* tags */}
        <div
          className="flex w-full flex-wrap justify-end gap-[6px] pt-[8px]"
          dir="rtl"
        >
          {project.tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Add Card ────────────────────────────────────────────────────────────────

function AddCard() {
  return (
    <div
      className="relative rounded-[14px] w-full flex flex-col items-center justify-center gap-[12px]"
      style={{
        backgroundColor: "#0f0f0f",
        border: "1px dashed #2a2a2a",
        minHeight: "220px",
        height: "100%",
      }}
    >
      <div
        className="flex items-center justify-center rounded-full"
        style={{ backgroundColor: "#1a1a1a", border: "1px solid #2a2a2a", width: "32px", height: "32px" }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M2.91667 7H11.0833" stroke="#404040" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7 2.91667V11.0833" stroke="#404040" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <p style={{ color: "#404040", fontFamily: "'Vazirmatn', sans-serif", fontSize: "12px", fontWeight: 400, lineHeight: "16px" }}>
        پروژه بعدی در راه است
      </p>
    </div>
  );
}

// ─── Detail Modal ─────────────────────────────────────────────────────────────

function DetailModal({ project, onClose, visible }: { project: Project; onClose: () => void; visible: boolean }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const specRows = [
    { label: "نقش", value: project.spec.role },
    { label: "ابزار", value: project.spec.tool },
    { label: "سال", value: project.spec.year },
    { label: "خروجی", value: project.spec.output },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
      style={{
        backgroundColor: "rgba(0,0,0,0.8)",
        backdropFilter: "blur(8px)",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.2s ease",
        pointerEvents: visible ? "auto" : "none",
      }}
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-xl rounded-t-2xl sm:rounded-2xl overflow-hidden"
        style={{
          backgroundColor: "#161616",
          border: "1px solid #222",
          transform: visible ? "translateY(0)" : "translateY(40px)",
          opacity: visible ? 1 : 0,
          transition: "transform 0.3s ease, opacity 0.3s ease",
        }}
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
      >
        {/* thumb */}
        <div className="relative w-full" style={{ height: "200px" }}>
          <div
            className="w-full h-full flex items-center justify-center relative overflow-hidden"
            style={{ backgroundImage: "linear-gradient(150.642deg, rgb(17,17,17) 0%, rgb(26,26,26) 100%)" }}
          >
            <div
              className="absolute rounded-full"
              style={{ backgroundColor: project.color, filter: "blur(80px)", width: "240px", height: "120px", opacity: 0.2 }}
            />
            <p className="relative z-10 uppercase whitespace-nowrap" style={{ color: project.color, fontFamily: "Consolas, monospace", fontSize: "14px", letterSpacing: "3px" }}>
              {project.code}
            </p>
          </div>
          <button
            onClick={onClose}
            className="absolute top-3 end-3 w-8 h-8 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "rgba(0,0,0,0.72)", border: "1px solid #333" }}
          >
            <X size={14} color="#F0F0F0" />
          </button>
        </div>
        {/* body */}
        <div className="p-6 flex flex-col gap-5">
          <div>
            <h2 className="text-xl font-semibold mb-2" style={{ color: "#f0f0f0", fontFamily: "'Vazirmatn', sans-serif" }}>
              {project.title}
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "#808080", fontFamily: "'Vazirmatn', sans-serif" }}>
              {project.fullDescription}
            </p>
          </div>
          <div className="rounded-lg overflow-hidden" style={{ border: "1px solid #222" }}>
            {specRows.map((row, i) => (
              <div
                key={row.label}
                className="flex items-center justify-between px-4 py-2.5"
                style={{ borderBottom: i < specRows.length - 1 ? "1px solid #222" : "none", backgroundColor: i % 2 === 0 ? "#111" : "#161616" }}
              >
                <span style={{ color: "#808080", fontFamily: "'Vazirmatn', sans-serif", fontSize: "12px" }}>{row.label}</span>
                <span style={{ color: "#f0f0f0", fontFamily: "'DM Sans', sans-serif", fontSize: "12px", fontWeight: 500 }}>{row.value}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

interface WorksPageProps {
  theme: PortfolioTheme;
  onBack?: () => void;
  onAboutClick?: () => void;
  onBlogClick?: () => void;
}

export function WorksPage({ theme: t, onBack, onAboutClick, onBlogClick }: WorksPageProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const openModal = useCallback((project: Project) => {
    setSelectedProject(project);
    setTimeout(() => setModalVisible(true), 10);
  }, []);

  const closeModal = useCallback(() => {
    setModalVisible(false);
    setTimeout(() => setSelectedProject(null), 300);
  }, []);

  return (
    <div style={{ backgroundColor: "#0d0d0d", minHeight: "100vh", width: "100%" }}>

      {/* ── Header ── */}
      <SharedNavbar
        theme={t}
        activePage="works"
        onHomeClick={onBack}
        onWorksClick={() => {}}
        onAboutClick={onAboutClick}
        onBlogClick={onBlogClick}
        isHomePage={false}
      />

      {/* ── Hero Section ── */}
      <div
        className="relative shrink-0 w-full overflow-hidden"
        style={{ borderBottom: "1px solid #1f1f1f" }}
      >
        {/* dot pattern */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden>
          <defs>
            <pattern id="works-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="rgba(255,255,255,0.055)" />
            </pattern>
            <radialGradient id="works-fade" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask id="works-mask">
              <rect width="100%" height="100%" fill="url(#works-fade)" />
            </mask>
          </defs>
          <rect width="100%" height="100%" fill="url(#works-dots)" mask="url(#works-mask)" />
        </svg>

        {/* blue glow */}
        <div
          className="absolute rounded-full pointer-events-none"
          style={{
            backgroundColor: "#46a5ec",
            filter: "blur(120px)",
            height: "400px",
            opacity: 0.1,
            top: "-80px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "500px",
          }}
        />

        {/* content */}
        <div
          className="relative flex flex-col items-center text-center mx-auto"
          style={{ maxWidth: "720px", padding: "80px 24px 64px" }}
          dir="rtl"
        >
          {/* label */}
          <p
            className="uppercase whitespace-nowrap"
            style={{
              color: "#808080",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "12px",
              fontWeight: 400,
              letterSpacing: "2.4px",
              lineHeight: "16px",
              marginBottom: "20px",
            }}
          >
            Works / نمونه‌کارها
          </p>

          {/* heading */}
          <p
            className="font-semibold text-center"
            style={{
              color: "#f0f0f0",
              fontFamily: "'Vazirmatn', sans-serif",
              fontSize: "clamp(32px, 5vw, 48px)",
              fontWeight: 600,
              lineHeight: "1.25",
              marginBottom: "20px",
              maxWidth: "610px",
            }}
          >
            طراحی با تصمیم،نه ویژوال
          </p>

          {/* paragraph */}
          <p
            style={{
              color: "#808080",
              fontFamily: "'Vazirmatn', sans-serif",
              fontSize: "16px",
              fontWeight: 400,
              lineHeight: "26px",
              marginBottom: "40px",
              maxWidth: "480px",
              textAlign: "center",
            }}
          >
            هر پروژه یه مسئله‌ی واقعی داشت — محدودیت، کاربر و فشار زمانی. اینجا نشون می‌دم چطور اون مسائل رو ساختار دادم.
          </p>

          {/* stats */}
          <div className="flex items-center gap-[40px]">
            {/* stat 1 */}
            <div className="flex flex-col items-center gap-[2px]">
              <p style={{ color: "#f0f0f0", fontFamily: "'DM Sans', sans-serif", fontSize: "20px", fontWeight: 600, lineHeight: "28px" }}>۴</p>
              <p style={{ color: "#808080", fontFamily: "'Vazirmatn', sans-serif", fontSize: "12px", fontWeight: 400, lineHeight: "16px" }}>پروژه</p>
            </div>
            {/* stat 2 */}
            <div className="flex flex-col items-center gap-[2px] relative">
              <div className="absolute" style={{ width: "1px", height: "32px", backgroundColor: "#1f1f1f", left: "-20px", top: "0" }} />
              <p style={{ color: "#f0f0f0", fontFamily: "'DM Sans', sans-serif", fontSize: "20px", fontWeight: 600, lineHeight: "28px" }}>Figma</p>
              <p style={{ color: "#808080", fontFamily: "'Vazirmatn', sans-serif", fontSize: "12px", fontWeight: 400, lineHeight: "16px" }}>ابزار اصلی</p>
              <div className="absolute" style={{ width: "1px", height: "32px", backgroundColor: "#1f1f1f", right: "-20px", top: "0" }} />
            </div>
            {/* stat 3 */}
            <div className="flex flex-col items-center gap-[2px]">
              <p style={{ color: "#f0f0f0", fontFamily: "'DM Sans', sans-serif", fontSize: "20px", fontWeight: 600, lineHeight: "28px" }}>AI Product</p>
              <p style={{ color: "#808080", fontFamily: "'Vazirmatn', sans-serif", fontSize: "12px", fontWeight: 400, lineHeight: "16px" }}>تخصص</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Grid Section ── */}
      <div className="flex justify-center w-full">
        <div style={{ maxWidth: "940px", width: "100%", padding: "56px 24px" }}>
          <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:grid-cols-3" dir="rtl">
            {PROJECTS.map((project, index) => (
              <ProjectCard
                key={project.code}
                project={project}
                index={index}
                onClick={() => openModal(project)}
              />
            ))}
            <AddCard />
          </div>
        </div>
      </div>

      {/* ── Footer ── */}
      <div
        className="w-full flex items-center justify-between"
        style={{
          backgroundColor: "#080808",
          borderTop: "1px solid #1f1f1f",
          padding: "20px 24px 21px",
        }}
        dir="rtl"
      >
        <p style={{ color: "#555", fontFamily: "'DM Sans', sans-serif", fontSize: "12px", fontWeight: 400, lineHeight: "16px" }}>
          © ۱۴۰۴ حسین احمدلو
        </p>
        <a
          href="mailto:hossain.ahmadloo@gmail.com"
          style={{ color: "#555", fontFamily: "'DM Sans', sans-serif", fontSize: "12px", fontWeight: 400, lineHeight: "16px", textDecoration: "none" }}
        >
          hossain.ahmadloo@gmail.com
        </a>
      </div>

      {/* ── Modal ── */}
      {selectedProject && (
        <DetailModal project={selectedProject} onClose={closeModal} visible={modalVisible} />
      )}
    </div>
  );
}
