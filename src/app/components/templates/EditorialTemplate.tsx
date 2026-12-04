/**
 * EditorialTemplate — "Two-column Magazine" layout
 * Interaction model: Fixed left nav (30%) + scrolling right content (70%)
 *   Left: sticky identity + section links + key stats
 *   Right: rich editorial content that scrolls independently
 * Visual: warm ivory, terracotta, elegant editorial typography
 */
import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { portfolioDataFa } from "../portfolio-data-fa";
import { caseStudyDetailsFa } from "../case-study-data-fa";
import type { PortfolioTheme } from "../style-themes";

const FA = "'Vazirmatn', sans-serif";
const resumeUrl = "https://drive.google.com/file/d/1Knob18PcCD_U4lU1pFvLH1nwUjZ2h7BS/view?usp=sharing";

interface Props {
  theme: PortfolioTheme;
  onCaseStudyClick?: (id: number) => void;
  onAboutClick?: () => void;
  onWorksClick?: () => void;
  onBlogClick?: () => void;
}

const NAV = [
  { id: "ed-intro", label: "معرفی" },
  { id: "ed-work", label: "کارها" },
  { id: "ed-process", label: "فرآیند" },
  { id: "ed-services", label: "خدمات" },
  { id: "ed-testimonials", label: "نظرات" },
  { id: "ed-tools", label: "ابزارها" },
  { id: "ed-contact", label: "تماس" },
];

export function EditorialTemplate({ theme: t, onCaseStudyClick, onAboutClick, onWorksClick, onBlogClick }: Props) {
  const d = portfolioDataFa;
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState("ed-intro");
  const [activeCs, setActiveCs] = useState(0);
  const [pwModal, setPwModal] = useState<{ open: boolean; pendingId: number | null }>({ open: false, pendingId: null });
  const [pwInput, setPwInput] = useState("");
  const [pwError, setPwError] = useState(false);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); });
      },
      { root: container, rootMargin: "-40% 0px -55% 0px" }
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el && scrollRef.current) {
      scrollRef.current.scrollTo({ top: el.offsetTop - 40, behavior: "smooth" });
    }
  }

  function openPw(id: number) {
    setPwInput(""); setPwError(false);
    setPwModal({ open: true, pendingId: id });
  }
  function submitPw() {
    if (pwInput === "@Hossain68") {
      const id = pwModal.pendingId;
      setPwModal({ open: false, pendingId: null });
      if (id != null) onCaseStudyClick?.(id);
    } else setPwError(true);
  }

  const accent = t.accent;
  const ink = t.text;
  const muted = t.textMuted;
  const border = t.border;
  const paper = t.bg;

  return (
    <div dir="rtl" style={{ fontFamily: FA, backgroundColor: paper, color: ink, display: "flex", height: "100vh" }}>

      {/* ── Fixed left sidebar (30%) ── */}
      <aside style={{
        width: "300px",
        flexShrink: 0,
        height: "100vh",
        position: "sticky",
        top: 0,
        borderLeft: `1px solid ${border}`,
        display: "flex",
        flexDirection: "column",
        padding: "48px 32px",
        backgroundColor: t.bgAlt,
      }}>
        {/* identity */}
        <div style={{ marginBottom: "40px" }}>
          <div style={{ fontSize: "22px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "4px" }}>{d.name}</div>
          <div style={{ fontSize: "12px", color: accent, fontWeight: 600, marginBottom: "16px" }}>{d.title}</div>
          <div style={{ width: "32px", height: "3px", backgroundColor: accent }} />
        </div>

        {/* nav */}
        <nav style={{ flex: 1 }}>
          <p style={{ fontSize: "10px", color: muted, letterSpacing: "0.1em", marginBottom: "16px", fontWeight: 600 }}>محتوا</p>
          {NAV.map((n) => {
            const active = activeSection === n.id;
            return (
              <button
                key={n.id}
                onClick={() => scrollToSection(n.id)}
                style={{
                  display: "block",
                  width: "100%",
                  padding: "10px 0",
                  background: "none",
                  border: "none",
                  borderBottom: `1px solid ${border}`,
                  textAlign: "right",
                  fontSize: "14px",
                  fontWeight: active ? 700 : 400,
                  color: active ? accent : muted,
                  cursor: "pointer",
                  fontFamily: FA,
                  transition: "color 0.15s",
                  paddingRight: active ? "12px" : "0",
                  borderRight: active ? `3px solid ${accent}` : "3px solid transparent",
                }}
              >
                {n.label}
              </button>
            );
          })}
        </nav>

        {/* bottom contact */}
        <div style={{ marginTop: "24px", paddingTop: "24px", borderTop: `1px solid ${border}`, display: "flex", flexDirection: "column", gap: "8px" }}>
          <a href={`mailto:${d.contact.email}`} style={{ fontSize: "12px", color: muted, textDecoration: "none" }}>{d.contact.email}</a>
          <a href={resumeUrl} target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-block", padding: "8px 16px", backgroundColor: accent, color: "#fff", fontSize: "12px", fontWeight: 600, textDecoration: "none", borderRadius: "2px" }}>
            دانلود رزومه
          </a>
          <div style={{ display: "flex", gap: "12px", marginTop: "4px" }}>
            <button onClick={onAboutClick} style={{ fontSize: "11px", color: muted, background: "none", border: "none", cursor: "pointer", fontFamily: FA, padding: 0 }}>درباره</button>
            <button onClick={onWorksClick} style={{ fontSize: "11px", color: muted, background: "none", border: "none", cursor: "pointer", fontFamily: FA, padding: 0 }}>همه کارها</button>
            <button onClick={onBlogClick} style={{ fontSize: "11px", color: muted, background: "none", border: "none", cursor: "pointer", fontFamily: FA, padding: 0 }}>بلاگ</button>
          </div>
        </div>
      </aside>

      {/* ── Scrolling right content (70%) ── */}
      <div ref={scrollRef} style={{ flex: 1, overflowY: "auto", padding: "64px 72px" }}>

        {/* ─ INTRO ─ */}
        <section id="ed-intro" style={{ marginBottom: "96px" }}>
          {/* overline */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px" }}>
            <div style={{ width: "32px", height: "2px", backgroundColor: accent }} />
            <span style={{ fontSize: "11px", color: accent, fontWeight: 700, letterSpacing: "0.1em" }}>پورتفولیو</span>
          </div>

          <h1 style={{ fontSize: "52px", fontWeight: 400, lineHeight: 1.3, margin: "0 0 32px", letterSpacing: "-0.02em" }}>
            {d.headline}
          </h1>

          <p style={{ fontSize: "17px", lineHeight: 2.1, color: muted, maxWidth: "600px", marginBottom: "48px" }}>
            {d.description}
          </p>

          {/* keywords as editorial labels */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 0" }}>
            {d.keywords.map((kw, i) => (
              <span key={kw}>
                <span style={{ fontSize: "13px", color: muted, fontWeight: 400 }}>{kw}</span>
                {i < d.keywords.length - 1 && <span style={{ margin: "0 10px", color: border }}>·</span>}
              </span>
            ))}
          </div>

          {/* companies strip */}
          <div style={{ marginTop: "56px", paddingTop: "32px", borderTop: `1px solid ${border}` }}>
            <p style={{ fontSize: "10px", color: muted, letterSpacing: "0.08em", fontWeight: 600, marginBottom: "16px" }}>سابقه همکاری</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
              {d.companies.map((c) => (
                <span key={c} style={{ fontSize: "15px", fontWeight: 700, color: muted, opacity: 0.5 }}>{c}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ─ CASE STUDIES — editorial asymmetric grid ─ */}
        <section id="ed-work" style={{ marginBottom: "96px" }}>
          <h2 style={{ fontSize: "36px", fontWeight: 400, letterSpacing: "-0.02em", marginBottom: "8px" }}>کارها</h2>
          <div style={{ width: "32px", height: "2px", backgroundColor: accent, marginBottom: "48px" }} />

          {/* Tab pills */}
          <div style={{ display: "flex", gap: "8px", marginBottom: "40px", borderBottom: `1px solid ${border}`, paddingBottom: "0" }}>
            {d.caseStudies.map((cs, i) => (
              <button key={cs.id} onClick={() => setActiveCs(i)}
                style={{
                  padding: "10px 20px",
                  background: "none",
                  border: "none",
                  borderBottom: activeCs === i ? `2px solid ${accent}` : "2px solid transparent",
                  marginBottom: "-1px",
                  fontSize: "14px",
                  fontWeight: activeCs === i ? 700 : 400,
                  color: activeCs === i ? ink : muted,
                  cursor: "pointer",
                  fontFamily: FA,
                  transition: "all 0.15s",
                }}>
                {cs.projectName}
              </button>
            ))}
          </div>

          {/* Featured case study */}
          {d.caseStudies[activeCs] && (() => {
            const cs = d.caseStudies[activeCs];
            const detail = caseStudyDetailsFa.find((x) => x.id === cs.id);
            return (
              <motion.div key={cs.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", alignItems: "start" }}
              >
                {/* image */}
                <div style={{ position: "relative", overflow: "hidden", borderRadius: t.radius }}>
                  {detail?.thumbnailImage ? (
                    <img src={detail.thumbnailImage} alt={cs.projectName} style={{ width: "100%", height: "340px", objectFit: "cover", display: "block" }} />
                  ) : (
                    <div style={{ width: "100%", height: "340px", backgroundColor: `${accent}18` }} />
                  )}
                  <div style={{ position: "absolute", bottom: "16px", right: "16px", padding: "6px 14px", backgroundColor: accent, color: "#fff", fontSize: "12px", fontWeight: 700, borderRadius: "2px" }}>
                    {cs.metric}
                  </div>
                </div>

                {/* info */}
                <div style={{ paddingTop: "16px" }}>
                  <div style={{ fontSize: "11px", color: accent, fontWeight: 700, letterSpacing: "0.08em", marginBottom: "12px" }}>{cs.productType}</div>
                  <h3 style={{ fontSize: "28px", fontWeight: 400, lineHeight: 1.3, letterSpacing: "-0.015em", marginBottom: "20px" }}>{cs.projectName}</h3>
                  <p style={{ fontSize: "15px", lineHeight: 2, color: muted, marginBottom: "28px" }}>{cs.description}</p>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "32px" }}>
                    {cs.tags.map((tag) => (
                      <span key={tag} style={{
                        padding: "4px 12px",
                        border: `1px solid ${border}`,
                        borderRadius: "999px",
                        fontSize: "11px",
                        color: muted,
                        fontWeight: 500,
                      }}>{tag}</span>
                    ))}
                  </div>

                  <button onClick={() => cs.id === 1 ? openPw(cs.id) : onCaseStudyClick?.(cs.id)}
                    style={{
                      padding: "12px 28px",
                      backgroundColor: accent,
                      color: "#fff",
                      border: "none",
                      borderRadius: t.radius,
                      fontSize: "14px",
                      fontWeight: 600,
                      cursor: "pointer",
                      fontFamily: FA,
                    }}>
                    {cs.id === 1 ? "با رمز عبور" : "مشاهده کیس استادی"}
                  </button>
                </div>
              </motion.div>
            );
          })()}
        </section>

        {/* ─ PROCESS — two-column editorial ─ */}
        <section id="ed-process" style={{ marginBottom: "96px" }}>
          <h2 style={{ fontSize: "36px", fontWeight: 400, letterSpacing: "-0.02em", marginBottom: "8px" }}>فرآیند</h2>
          <div style={{ width: "32px", height: "2px", backgroundColor: accent, marginBottom: "56px" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {d.process.map((p, i) => (
              <motion.div key={p.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, root: scrollRef.current ?? undefined }}
                transition={{ delay: i * 0.08 }}
                style={{
                  display: "grid",
                  gridTemplateColumns: "80px 1fr",
                  gap: "32px",
                  padding: "32px 0",
                  borderBottom: `1px solid ${border}`,
                  alignItems: "start",
                }}
              >
                <div style={{
                  fontSize: "52px",
                  fontWeight: 200,
                  color: `${accent}50`,
                  lineHeight: 1,
                  letterSpacing: "-0.03em",
                }}>
                  {p.step}
                </div>
                <div style={{ paddingTop: "8px" }}>
                  <h3 style={{ fontSize: "18px", fontWeight: 600, marginBottom: "10px" }}>{p.title}</h3>
                  <p style={{ fontSize: "14px", lineHeight: 2, color: muted }}>{p.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ─ SERVICES — elegant columns ─ */}
        <section id="ed-services" style={{ marginBottom: "96px" }}>
          <h2 style={{ fontSize: "36px", fontWeight: 400, letterSpacing: "-0.02em", marginBottom: "8px" }}>خدمات</h2>
          <div style={{ width: "32px", height: "2px", backgroundColor: accent, marginBottom: "56px" }} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0" }}>
            {d.services.map((svc, i) => (
              <div key={svc.id} style={{
                padding: "0 32px",
                borderRight: i > 0 ? `1px solid ${border}` : "none",
              }}>
                <div style={{ width: "24px", height: "2px", backgroundColor: accent, marginBottom: "20px" }} />
                <h3 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "20px" }}>{svc.title}</h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {svc.items.map((item) => (
                    <li key={item} style={{
                      fontSize: "13px",
                      color: muted,
                      lineHeight: 2.2,
                      borderBottom: `1px solid ${border}`,
                      paddingBottom: "4px",
                      marginBottom: "4px",
                    }}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ─ TESTIMONIALS — pull-quote ─ */}
        <section id="ed-testimonials" style={{ marginBottom: "96px" }}>
          <h2 style={{ fontSize: "36px", fontWeight: 400, letterSpacing: "-0.02em", marginBottom: "8px" }}>نظرات</h2>
          <div style={{ width: "32px", height: "2px", backgroundColor: accent, marginBottom: "56px" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: "56px" }}>
            {d.testimonials.map((tm, i) => (
              <motion.div key={tm.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto" }}
              >
                <p style={{ fontSize: "20px", fontStyle: "italic", fontWeight: 300, lineHeight: 1.8, color: ink, marginBottom: "24px" }}>
                  «{tm.quote}»
                </p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px" }}>
                  <div style={{ height: "1px", width: "32px", backgroundColor: border }} />
                  <span style={{ fontSize: "12px", color: accent, fontWeight: 600, letterSpacing: "0.06em" }}>{tm.name}</span>
                  <span style={{ fontSize: "12px", color: muted }}>— {tm.role}</span>
                  <div style={{ height: "1px", width: "32px", backgroundColor: border }} />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ─ TOOLS ─ */}
        <section id="ed-tools" style={{ marginBottom: "96px" }}>
          <h2 style={{ fontSize: "36px", fontWeight: 400, letterSpacing: "-0.02em", marginBottom: "8px" }}>ابزارها</h2>
          <div style={{ width: "32px", height: "2px", backgroundColor: accent, marginBottom: "48px" }} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px 48px" }}>
            {d.toolsExpertise.map((tg) => (
              <div key={tg.category}>
                <div style={{ fontSize: "11px", color: accent, fontWeight: 700, letterSpacing: "0.08em", marginBottom: "12px", paddingBottom: "8px", borderBottom: `1px solid ${border}` }}>
                  {tg.category}
                </div>
                <p style={{ fontSize: "13px", color: muted, lineHeight: 2 }}>
                  {tg.tools.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ─ CONTACT ─ */}
        <section id="ed-contact" style={{ marginBottom: "64px" }}>
          <h2 style={{ fontSize: "36px", fontWeight: 400, letterSpacing: "-0.02em", marginBottom: "8px" }}>تماس</h2>
          <div style={{ width: "32px", height: "2px", backgroundColor: accent, marginBottom: "48px" }} />
          <p style={{ fontSize: "17px", lineHeight: 2, color: muted, maxWidth: "520px", marginBottom: "40px" }}>
            {d.contact.cta}
          </p>
          <div style={{ display: "flex", gap: "12px" }}>
            <a href={`mailto:${d.contact.email}`}
              style={{ padding: "14px 32px", backgroundColor: accent, color: "#fff", fontSize: "14px", fontWeight: 600, textDecoration: "none", borderRadius: t.radius }}>
              {d.contact.email}
            </a>
            <a href={d.contact.linkedin} target="_blank" rel="noopener noreferrer"
              style={{ padding: "14px 32px", border: `1px solid ${border}`, fontSize: "14px", color: muted, textDecoration: "none", borderRadius: t.radius }}>
              LinkedIn
            </a>
          </div>
          <p style={{ fontSize: "13px", color: muted, marginTop: "64px", paddingTop: "24px", borderTop: `1px solid ${border}` }}>
            &copy; 2026 {d.name} — طراحی‌شده با دقت
          </p>
        </section>
      </div>

      {/* Password Modal */}
      {pwModal.open && (
        <div style={{ position: "fixed", inset: 0, zIndex: 9999, backgroundColor: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center" }}
          onClick={() => setPwModal({ open: false, pendingId: null })}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            style={{ backgroundColor: paper, border: `1px solid ${border}`, borderRadius: t.radius, padding: "32px", width: "320px" }}>
            <p style={{ fontWeight: 700, marginBottom: "8px" }}>محتوای محافظت‌شده</p>
            <p style={{ fontSize: "13px", color: muted, marginBottom: "16px" }}>رمز عبور را وارد کنید</p>
            <input type="password" autoFocus value={pwInput}
              onChange={(e) => { setPwInput(e.target.value); setPwError(false); }}
              onKeyDown={(e) => e.key === "Enter" && submitPw()}
              placeholder="رمز عبور"
              style={{ width: "100%", padding: "10px 12px", border: `1px solid ${pwError ? "#ef4444" : border}`, borderRadius: t.radius, backgroundColor: paper, color: ink, fontSize: "14px", boxSizing: "border-box", marginBottom: "8px", fontFamily: FA }} />
            {pwError && <p style={{ fontSize: "12px", color: "#ef4444", marginBottom: "8px" }}>رمز اشتباه است</p>}
            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => setPwModal({ open: false, pendingId: null })}
                style={{ flex: 1, padding: "10px", border: `1px solid ${border}`, borderRadius: t.radius, background: "transparent", color: muted, cursor: "pointer", fontSize: "13px", fontFamily: FA }}>انصراف</button>
              <button onClick={submitPw}
                style={{ flex: 1, padding: "10px", backgroundColor: accent, color: "#fff", border: "none", borderRadius: t.radius, cursor: "pointer", fontSize: "13px", fontWeight: 600, fontFamily: FA }}>ورود</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
