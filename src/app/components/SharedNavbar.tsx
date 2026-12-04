import { motion } from "motion/react";
import { PortfolioTheme } from "./style-themes";

const resumePdf = "https://drive.google.com/file/d/1Knob18PcDD_U4lU1pFvLH1nwUjZ2h7BS/view?usp=sharing";

// Download icon matching Figma design
function DownloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M7 9.91667V1.75" stroke="#F0F0F0" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11.0833 12.25H2.91667" stroke="#F0F0F0" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11.0833 6.41667L7 9.91667L2.91667 6.41667" stroke="#F0F0F0" strokeWidth="1.16667" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

interface SharedNavbarProps {
  theme: PortfolioTheme;
  activePage?: "home" | "works" | "about" | "case" | "blog";
  onHomeClick?: () => void;
  onWorksClick?: () => void;
  onAboutClick?: () => void;
  onBlogClick?: () => void;
  isHomePage?: boolean;
}

export function SharedNavbar({
  theme: t,
  activePage,
  onHomeClick,
  onWorksClick,
  onAboutClick,
  onBlogClick,
  isHomePage = false,
}: SharedNavbarProps) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="sticky top-0 z-40 w-full"
      style={{
        backgroundColor: "rgba(13,13,13,0.94)",
        borderBottom: "1px solid #1f1f1f",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
      }}
    >
      <div
        className="flex items-center justify-between mx-auto"
        style={{ maxWidth: "1200px", padding: "20px 32px" }}
        dir="rtl"
      >
        {/* Logo / Name */}
        <button
          onClick={onHomeClick}
          style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", alignItems: "center", gap: "8px" }}
        >
          <span
            style={{
              color: "#f0f0f0",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "15px",
              fontWeight: 600,
              letterSpacing: "-0.15px",
              lineHeight: "22.5px",
            }}
          >
            حسین احمدلو
          </span>
          <span
            style={{
              color: "#808080",
              fontFamily: "'Vazirmatn', sans-serif",
              fontSize: "13px",
              fontWeight: 500,
              lineHeight: "19.5px",
            }}
          >
            / سنیور AI پروداکت دیزاینر
          </span>
        </button>

        {/* Navigation */}
        <nav className="hidden items-center gap-[32px] md:flex" dir="rtl">
          {/* Home-page anchor links */}
          {isHomePage && (
            <>
              {[
                { label: "کارها", anchor: "dark-work" },
                { label: "فرآیند", anchor: "dark-process" },
                { label: "تماس", anchor: "dark-contact" },
              ].map(({ label, anchor }) => (
                <a
                  key={anchor}
                  href={`#${anchor}`}
                  style={{
                    color: "#808080",
                    fontFamily: "'Vazirmatn', sans-serif",
                    fontSize: "14px",
                    fontWeight: 500,
                    lineHeight: "21px",
                    textDecoration: "none",
                    paddingBottom: "3px",
                    borderBottom: "1px solid transparent",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => { (e.target as HTMLElement).style.color = "#f0f0f0"; }}
                  onMouseLeave={(e) => { (e.target as HTMLElement).style.color = "#808080"; }}
                >
                  {label}
                </a>
              ))}
            </>
          )}

          {/* نمونه کارها */}
          <button
            onClick={onWorksClick}
            style={{
              background: "none",
              border: "none",
              borderBottom: activePage === "works" ? "1px solid #f0f0f0" : "1px solid transparent",
              cursor: "pointer",
              padding: 0,
              paddingBottom: "3px",
              color: activePage === "works" ? "#f0f0f0" : "#808080",
              fontFamily: "'Vazirmatn', sans-serif",
              fontSize: "14px",
              fontWeight: 500,
              lineHeight: "21px",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#f0f0f0"; }}
            onMouseLeave={(e) => { if (activePage !== "works") (e.currentTarget as HTMLElement).style.color = "#808080"; }}
          >
            نمونه کارها
          </button>

          <button
            onClick={onBlogClick ?? (() => { window.location.href = "/blog"; })}
            style={{
              background: "none",
              border: "none",
              borderBottom: activePage === "blog" ? "1px solid #f0f0f0" : "1px solid transparent",
              cursor: "pointer",
              padding: 0,
              paddingBottom: "3px",
              color: activePage === "blog" ? "#f0f0f0" : "#808080",
              fontFamily: "'Vazirmatn', sans-serif",
              fontSize: "14px",
              fontWeight: 500,
              lineHeight: "21px",
              transition: "color 0.2s",
            }}
          >
            بلاگ
          </button>

          {/* درباره */}
          <button
            onClick={onAboutClick}
            style={{
              background: "none",
              border: "none",
              borderBottom: activePage === "about" ? "1px solid #f0f0f0" : "1px solid transparent",
              cursor: "pointer",
              padding: 0,
              paddingBottom: "3px",
              color: activePage === "about" ? "#f0f0f0" : "#808080",
              fontFamily: "'Vazirmatn', sans-serif",
              fontSize: "14px",
              fontWeight: 500,
              lineHeight: "21px",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#f0f0f0"; }}
            onMouseLeave={(e) => { if (activePage !== "about") (e.currentTarget as HTMLElement).style.color = "#808080"; }}
          >
            درباره
          </button>

          <button
            onClick={onBlogClick}
            style={{
              background: "none",
              border: "none",
              borderBottom: activePage === "blog" ? "1px solid #f0f0f0" : "1px solid transparent",
              cursor: "pointer",
              padding: 0,
              paddingBottom: "3px",
              color: activePage === "blog" ? "#f0f0f0" : "#808080",
              fontFamily: "'Vazirmatn', sans-serif",
              fontSize: "14px",
              fontWeight: 500,
              lineHeight: "21px",
              transition: "color 0.2s",
            }}
          >
            بلاگ
          </button>

          {/* Resume button */}
          <a
            href={resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-[6px]"
            style={{
              border: "1px solid #1f1f1f",
              borderRadius: "8px",
              color: "#f0f0f0",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "13px",
              fontWeight: 500,
              lineHeight: "19.5px",
              padding: "9px 17px",
              textDecoration: "none",
              transition: "background-color 0.2s",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(240,240,240,0.06)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "transparent"; }}
          >
            <DownloadIcon />
            رزومه
          </a>
        </nav>
      </div>
    </motion.header>
  );
}
