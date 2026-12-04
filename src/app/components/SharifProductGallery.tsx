import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Expand,
  FlaskConical,
  Search,
  User,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import productCover from "../../imports/sharif-lims-cover.png";
import projectOverview from "../../imports/Frame1/63ca099727262ee8cc68b062f3f6815e32ea341a.png";
import problemDocument from "../../imports/Frame1/fb5ddaf90c12da76f72ac4337db0db7a833e4ec3.png";
import workflowDocument from "../../imports/Frame1/9b3238636e6ad6917f909ad132a979e592173b37.png";
import researchDocument from "../../imports/Frame1/20cd389cd1ae54d4b819a1872ab48010ecd9a98b.png";
import insightsDocument from "../../imports/Frame1/1968255662becca85def411d88d720a4a5a98d56.png";
import strategyDocument from "../../imports/Frame1/2c485907fb3367e5f89f27580f9dcc083c23c281.png";

const FA = "'Vazirmatn', sans-serif";
const ACCENT = "#7792FF";
const PANEL = "#12141B";
const BORDER = "rgba(255,255,255,0.09)";

type GalleryImage = {
  src: string;
  alt: string;
  label: string;
  fit: "cover" | "contain";
};

type RoleGallery = {
  name: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  need: string;
  technicalProblem: string;
  solutions: string[];
  images: GalleryImage[];
};

const ROLES: RoleGallery[] = [
  {
    name: "مشتری",
    icon: User,
    need: "ثبت درخواست، پیگیری وضعیت نمونه و دریافت نتیجه بدون تماس تلفنی یا مراجعه حضوری.",
    technicalProblem:
      "فرآیند قبلی وضعیت قابل‌ردیابی نداشت، اطلاعات در کانال‌های مختلف پخش بود و کاربر از زمان آماده‌شدن نتیجه مطلع نمی‌شد.",
    solutions: [
      "پورتال شخصی با کد رهگیری و وضعیت زنده نمونه",
      "فرم ثبت درخواست مرحله‌ای با اعتبارسنجی اطلاعات",
      "اعلان تغییر وضعیت و دریافت نتیجه دیجیتال",
    ],
    images: [
      { src: productCover, alt: "نمای اصلی پورتال و داشبورد محصول", label: "نمای اصلی محصول", fit: "cover" },
      { src: projectOverview, alt: "مستند معرفی پروژه و ذی‌نفعان سامانه", label: "معرفی تجربه مشتری", fit: "contain" },
      { src: workflowDocument, alt: "مستند مسیر مشتری پیش از بازطراحی", label: "مسیر قبلی مشتری", fit: "contain" },
      { src: strategyDocument, alt: "مستند اصول طراحی راه‌حل نهایی", label: "اصول راه‌حل", fit: "contain" },
    ],
  },
  {
    name: "پذیرش",
    icon: ClipboardList,
    need: "ثبت سریع درخواست‌ها، کنترل کیفیت اطلاعات ورودی و جلوگیری از ورود داده ناقص یا تکراری.",
    technicalProblem:
      "فرم‌های کاغذی و ورود دستی باعث خطای انسانی، داده‌های تکراری و نبود استاندارد مشترک میان آزمایشگاه‌ها می‌شد.",
    solutions: [
      "فرم‌ساز داینامیک متناسب با نوع آزمایش",
      "Templateهای استاندارد به‌جای شروع از صفحه خالی",
      "اعتبارسنجی خودکار و جلوگیری از ثبت داده ناقص",
    ],
    images: [
      { src: productCover, alt: "داشبورد پذیرش و کنترل درخواست‌ها", label: "داشبورد پذیرش", fit: "cover" },
      { src: problemDocument, alt: "مستند مسائل اصلی فرآیند پذیرش", label: "مسائل پذیرش", fit: "contain" },
      { src: workflowDocument, alt: "مستند جریان کاری دستی پیش از طراحی", label: "فرآیند قبلی", fit: "contain" },
      { src: researchDocument, alt: "مستند تحقیقات مرتبط با پذیرش نمونه", label: "شواهد تحقیق", fit: "contain" },
      { src: strategyDocument, alt: "مستند راهبرد طراحی فرم و پذیرش", label: "راهبرد طراحی", fit: "contain" },
    ],
  },
  {
    name: "اپراتور آزمایشگاه",
    icon: FlaskConical,
    need: "مشاهده صف کار، دسترسی به اطلاعات معتبر نمونه و ثبت نتیجه در یک محیط عملیاتی واحد.",
    technicalProblem:
      "نبود وضعیت استاندارد و ثبت دستی نتیجه، ردیابی نمونه را دشوار می‌کرد و احتمال خطا یا گم‌شدن اطلاعات را افزایش می‌داد.",
    solutions: [
      "داشبورد عملیاتی با صف کار و اولویت‌های واضح",
      "وضعیت‌های استاندارد برای چرخه عمر نمونه",
      "ثبت آنلاین نتیجه و تاریخچه کامل فعالیت‌ها",
    ],
    images: [
      { src: productCover, alt: "نمای عملیاتی داشبورد آزمایشگاه", label: "داشبورد عملیاتی", fit: "cover" },
      { src: workflowDocument, alt: "مستند جریان کاری اپراتور آزمایشگاه", label: "بازطراحی ورکفلو", fit: "contain" },
      { src: researchDocument, alt: "مستند پژوهش میدانی اپراتورهای آزمایشگاه", label: "تحقیق اپراتورها", fit: "contain" },
      { src: insightsDocument, alt: "مستند بینش‌های کلیدی اپراتورها", label: "بینش‌های کلیدی", fit: "contain" },
    ],
  },
  {
    name: "مدیر آزمایشگاه",
    icon: BarChart3,
    need: "دید مدیریتی روی ظرفیت، زمان پردازش، خطاها و عملکرد آزمایشگاه برای تصمیم‌گیری سریع و قابل اتکا.",
    technicalProblem:
      "گزارش‌ها دستی و پراکنده بودند، داده واحدی برای مقایسه عملکرد وجود نداشت و مدیران تصویر روشنی از گلوگاه‌ها نداشتند.",
    solutions: [
      "داشبورد مدیریتی با شاخص‌های کلیدی و روندها",
      "گزارش‌های قابل فیلتر براساس آزمایشگاه، بازه زمانی و وضعیت",
      "نمایش Cycle Time، ظرفیت و نقاط نیازمند اقدام",
    ],
    images: [
      { src: productCover, alt: "داشبورد مدیریتی سامانه آزمایشگاه", label: "داشبورد مدیریتی", fit: "cover" },
      { src: insightsDocument, alt: "مستند بینش‌های مدیریتی پروژه", label: "بینش‌های مدیریتی", fit: "contain" },
      { src: strategyDocument, alt: "مستند راهبرد و اصول طراحی داشبورد", label: "راهبرد محصول", fit: "contain" },
      { src: projectOverview, alt: "مستند معرفی پروژه و ساختار نقش‌ها", label: "ساختار نقش‌ها", fit: "contain" },
    ],
  },
];

function IconButton({
  label,
  disabled,
  onClick,
  children,
  className = "",
}: {
  label: string;
  disabled?: boolean;
  onClick: (event: MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${className}`}
      style={{
        background: "rgba(8,10,18,0.78)",
        border: "1px solid rgba(255,255,255,0.16)",
        color: "#fff",
        backdropFilter: "blur(10px)",
      }}
    >
      {children}
    </button>
  );
}

function DetailCard({
  icon: Icon,
  label,
  color,
  children,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="rounded-xl p-4"
      style={{ background: "rgba(255,255,255,0.035)", border: `1px solid ${BORDER}` }}
    >
      <div className="flex items-center gap-2">
        <Icon className="h-3.5 w-3.5" strokeWidth={1.7} />
        <span style={{ color, fontFamily: FA, fontSize: "10px", fontWeight: 700 }}>{label}</span>
      </div>
      <div
        className="mt-2"
        style={{ color: "rgba(255,255,255,0.6)", fontFamily: FA, fontSize: "11px", lineHeight: 1.9 }}
      >
        {children}
      </div>
    </div>
  );
}

function FullscreenGallery({
  role,
  activeImage,
  onImageChange,
  onClose,
}: {
  role: RoleGallery;
  activeImage: number;
  onImageChange: (index: number) => void;
  onClose: () => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  const image = role.images[activeImage];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") {
        onImageChange(Math.min(activeImage + 1, role.images.length - 1));
      }
      if (event.key === "ArrowRight") {
        onImageChange(Math.max(activeImage - 1, 0));
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeImage, onClose, onImageChange, role.images.length]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`نمایش تمام‌صفحه تصاویر ${role.name}`}
      className="fixed inset-0 z-[10000] flex flex-col"
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0 }}
      onClick={onClose}
      style={{ background: "rgba(2,3,7,0.96)", backdropFilter: "blur(18px)" }}
    >
      <div className="flex items-center justify-between px-5 py-4" dir="rtl">
        <div>
          <div style={{ color: "#fff", fontFamily: FA, fontSize: "13px", fontWeight: 700 }}>{role.name}</div>
          <div className="mt-1" style={{ color: "rgba(255,255,255,0.4)", fontFamily: FA, fontSize: "10px" }}>
            {image.label} · {activeImage + 1} از {role.images.length}
          </div>
        </div>
        <IconButton label="بستن نمایش تمام‌صفحه" onClick={(event) => {
          event.stopPropagation();
          onClose();
        }}>
          <X className="h-5 w-5" />
        </IconButton>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-5 pb-4" onClick={(event) => event.stopPropagation()}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={`${role.name}-${activeImage}`}
            src={image.src}
            alt={image.alt}
            className="max-h-full max-w-full rounded-xl object-contain"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
          />
        </AnimatePresence>

        <IconButton
          label="تصویر قبلی"
          disabled={activeImage === 0}
          onClick={(event) => {
            event.stopPropagation();
            onImageChange(activeImage - 1);
          }}
          className="absolute right-5 top-1/2 -translate-y-1/2"
        >
          <ArrowRight className="h-5 w-5" />
        </IconButton>
        <IconButton
          label="تصویر بعدی"
          disabled={activeImage === role.images.length - 1}
          onClick={(event) => {
            event.stopPropagation();
            onImageChange(activeImage + 1);
          }}
          className="absolute left-5 top-1/2 -translate-y-1/2"
        >
          <ArrowLeft className="h-5 w-5" />
        </IconButton>
      </div>

      <div className="flex justify-center gap-2 overflow-x-auto px-5 py-4" onClick={(event) => event.stopPropagation()}>
        {role.images.map((item, index) => (
          <button
            key={`${role.name}-${item.label}`}
            type="button"
            onClick={() => onImageChange(index)}
            aria-label={`نمایش ${item.label}`}
            aria-current={index === activeImage ? "true" : undefined}
            className="h-14 w-20 shrink-0 overflow-hidden rounded-lg"
            style={{
              background: item.fit === "contain" ? "#F4F5F8" : "#080A12",
              border: index === activeImage ? `2px solid ${ACCENT}` : "1px solid rgba(255,255,255,0.12)",
              opacity: index === activeImage ? 1 : 0.55,
            }}
          >
            <img
              src={item.src}
              alt=""
              className={`h-full w-full ${item.fit === "contain" ? "object-contain" : "object-cover"}`}
            />
          </button>
        ))}
      </div>
    </motion.div>
  );
}

export function SharifProductGallery() {
  const [activeRole, setActiveRole] = useState(0);
  const [activeImage, setActiveImage] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const roleRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const shouldReduceMotion = useReducedMotion();
  const role = ROLES[activeRole];
  const image = role.images[activeImage];

  function selectRole(index: number) {
    setActiveRole(index);
    setActiveImage(0);
    setIsFullscreen(false);
  }

  function handleRoleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const delta = event.key === "ArrowLeft" ? 1 : -1;
    const next = (index + delta + ROLES.length) % ROLES.length;
    selectRole(next);
    roleRefs.current[next]?.focus();
  }

  function goToImage(index: number) {
    setActiveImage(Math.max(0, Math.min(index, role.images.length - 1)));
  }

  return (
    <>
      <div
        className="overflow-hidden rounded-2xl"
        style={{
          background: "linear-gradient(145deg, rgba(119,146,255,0.08), rgba(12,13,18,0.98) 22%)",
          border: "1px solid rgba(119,146,255,0.22)",
          boxShadow: "0 30px 90px rgba(0,0,0,0.28)",
        }}
      >
        <div
          role="tablist"
          aria-label="انتخاب نقش برای مشاهده تصاویر محصول"
          className="grid grid-cols-2 gap-2 p-3 md:grid-cols-4"
          style={{ borderBottom: `1px solid ${BORDER}` }}
        >
          {ROLES.map((item, index) => {
            const Icon = item.icon;
            const selected = index === activeRole;
            return (
              <button
                key={item.name}
                ref={(node) => {
                  roleRefs.current[index] = node;
                }}
                role="tab"
                type="button"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => selectRole(index)}
                onKeyDown={(event) => handleRoleKeyDown(event, index)}
                className="flex items-center justify-center gap-2 rounded-xl px-3 py-3"
                style={{
                  background: selected ? ACCENT : "rgba(255,255,255,0.025)",
                  border: selected ? "1px solid #A9B8FF" : `1px solid ${BORDER}`,
                  color: selected ? "#fff" : "rgba(255,255,255,0.48)",
                  fontFamily: FA,
                  fontSize: "11px",
                  fontWeight: selected ? 700 : 500,
                }}
              >
                <Icon className="h-4 w-4" strokeWidth={1.6} />
                {item.name}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={role.name}
            role="tabpanel"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.32 }}
            className="grid lg:grid-cols-[minmax(0,1.25fr)_minmax(300px,0.75fr)]"
            dir="ltr"
          >
            <div className="min-w-0 p-4 md:p-5">
              <div
                className="group relative min-h-[390px] overflow-hidden rounded-2xl"
                style={{ background: image.fit === "contain" ? "#F3F4F7" : "#070914", border: `1px solid ${BORDER}` }}
              >
                <button
                  type="button"
                  onClick={() => setIsFullscreen(true)}
                  aria-label={`بازکردن ${image.label} در حالت تمام‌صفحه`}
                  className="absolute inset-0 z-10 h-full w-full cursor-zoom-in"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.img
                      key={`${role.name}-${activeImage}`}
                      src={image.src}
                      alt={image.alt}
                      className={`absolute inset-0 h-full w-full ${image.fit === "contain" ? "object-contain" : "object-cover"}`}
                      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.985 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.99 }}
                      transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
                    />
                  </AnimatePresence>
                  <span
                    className="absolute left-4 top-4 flex items-center gap-2 rounded-full px-3 py-2 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100"
                    style={{
                      background: "rgba(7,9,16,0.82)",
                      border: "1px solid rgba(255,255,255,0.14)",
                      color: "#fff",
                      fontFamily: FA,
                      fontSize: "9px",
                      backdropFilter: "blur(10px)",
                    }}
                  >
                    <Expand className="h-3.5 w-3.5" />
                    نمایش تمام‌صفحه
                  </span>
                </button>

                <div
                  className="absolute bottom-4 right-4 z-20 rounded-full px-3 py-1.5"
                  style={{ background: "rgba(7,9,16,0.82)", color: "#fff", fontFamily: FA, fontSize: "9px" }}
                  dir="rtl"
                >
                  {activeImage + 1} / {role.images.length}
                </div>

                <IconButton
                  label="تصویر قبلی"
                  disabled={activeImage === 0}
                  onClick={(event) => {
                    event.stopPropagation();
                    goToImage(activeImage - 1);
                  }}
                  className="absolute right-4 top-1/2 z-20 -translate-y-1/2"
                >
                  <ArrowRight className="h-4 w-4" />
                </IconButton>
                <IconButton
                  label="تصویر بعدی"
                  disabled={activeImage === role.images.length - 1}
                  onClick={(event) => {
                    event.stopPropagation();
                    goToImage(activeImage + 1);
                  }}
                  className="absolute left-4 top-1/2 z-20 -translate-y-1/2"
                >
                  <ArrowLeft className="h-4 w-4" />
                </IconButton>
              </div>

              <div className="mt-3 flex gap-2 overflow-x-auto pb-1" dir="ltr">
                {role.images.map((item, index) => (
                  <button
                    key={`${role.name}-${item.label}`}
                    type="button"
                    onClick={() => goToImage(index)}
                    aria-label={`نمایش ${item.label}`}
                    aria-current={index === activeImage ? "true" : undefined}
                    className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg"
                    style={{
                      background: item.fit === "contain" ? "#F4F5F8" : "#080A12",
                      border: index === activeImage ? `2px solid ${ACCENT}` : `1px solid ${BORDER}`,
                      opacity: index === activeImage ? 1 : 0.5,
                    }}
                  >
                    <img
                      src={item.src}
                      alt=""
                      className={`h-full w-full ${item.fit === "contain" ? "object-contain" : "object-cover"}`}
                    />
                  </button>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between" dir="rtl">
                <span style={{ color: "#fff", fontFamily: FA, fontSize: "11px", fontWeight: 700 }}>{image.label}</span>
                <span style={{ color: "rgba(255,255,255,0.32)", fontFamily: FA, fontSize: "9px" }}>
                  برای بزرگ‌نمایی روی تصویر کلیک کنید
                </span>
              </div>
            </div>

            <div
              className="flex flex-col justify-center gap-3 p-5 md:p-6"
              dir="rtl"
              style={{ background: PANEL, borderLeft: `1px solid ${BORDER}` }}
            >
              <div className="mb-2">
                <span style={{ color: ACCENT, fontFamily: FA, fontSize: "10px" }}>تجربه نقش</span>
                <div className="mt-2" style={{ color: "#fff", fontFamily: FA, fontSize: "18px", fontWeight: 700 }}>
                  {role.name}
                </div>
              </div>

              <DetailCard icon={Search} label="نیاز کاربر" color="#B8C5FF">
                {role.need}
              </DetailCard>
              <DetailCard icon={Activity} label="مشکل فنی قبلی" color="#F08A8A">
                {role.technicalProblem}
              </DetailCard>
              <DetailCard icon={CheckCircle2} label="راه‌حل‌های طراحی‌شده" color="#A8D5B8">
                <ul className="space-y-2">
                  {role.solutions.map((solution) => (
                    <li key={solution} className="flex items-start gap-2">
                      <span className="mt-[8px] h-1 w-1 shrink-0 rounded-full" style={{ background: "#A8D5B8" }} />
                      <span>{solution}</span>
                    </li>
                  ))}
                </ul>
              </DetailCard>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {isFullscreen && (
          <FullscreenGallery
            role={role}
            activeImage={activeImage}
            onImageChange={goToImage}
            onClose={() => setIsFullscreen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
