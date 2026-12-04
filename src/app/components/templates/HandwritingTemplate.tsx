/**
 * HandwritingTemplate — "Letter / Document" layout
 * Interaction model: normal vertical scroll
 * Visual: physical document/letter with fixed margin TOC on left,
 *         dashed borders, rotated tags, organic handwritten feel
 */
import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowDownToLine } from "lucide-react";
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

// Wavy underline SVG
function WavyLine({ color }: { color: string }) {
  return (
    <svg width="100%" height="8" viewBox="0 0 300 8" preserveAspectRatio="none" style={{ display: "block", marginTop: "4px" }}>
      <path d="M0 4 Q15 0 30 4 Q45 8 60 4 Q75 0 90 4 Q105 8 120 4 Q135 0 150 4 Q165 8 180 4 Q195 0 210 4 Q225 8 240 4 Q255 0 270 4 Q285 8 300 4"
        fill="none" stroke={color} strokeWidth="2" />
    </svg>
  );
}

const NAV_SECTIONS = [
  { id: "hw-intro", label: "معرفی" },
  { id: "hw-work", label: "کارها" },
  { id: "hw-process", label: "فرآیند" },
  { id: "hw-services", label: "خدمات" },
  { id: "hw-testimonials", label: "نظرات" },
  { id: "hw-contact", label: "تماس" },
];

export function HandwritingTemplate({ theme: t, onCaseStudyClick, onAboutClick, onWorksClick, onBlogClick }: Props) {
  const d = portfolioDataFa;
  const [activeSection, setActiveSection] = useState("hw-intro");
  const [tmIdx, setTmIdx] = useState(0);
  const [pwModal, setPwModal] = useState<{ open: boolean; pendingId: number | null }>({ open: false, pendingId: null });
  const [pwInput, setPwInput] = useState("");
  const [pwError, setPwError] = useState(false);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    NAV_SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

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

  const ink = t.text;
  const paper = t.bg;
  const muted = t.textMuted;
  const accent = t.accent;
  const border = t.border;

  return (
    <div dir="rtl" style={{ fontFamily: FA, backgroundColor: paper, color: ink, display: "flex", minHeight: "100vh", position: "relative" }}>

      {/* ── Fixed left margin nav (TOC) ── */}
      <aside style={{
        position: "fixed",
        right: 0,
        top: 0,
        bottom: 0,
        width: "160px",
        backgroundColor: t.bgAlt,
        borderLeft: `2px dashed ${border}`,
        padding: "40px 16px",
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        zIndex: 50,
      }}>
        {/* name */}
        <div style={{ fontSize: "12px", fontWeight: 700, color: accent, marginBottom: "20px", lineHeight: 1.5 }}>
          {d.name}<br />
          <span style={{ fontSize: "10px", fontWeight: 400, color: muted }}>{d.title}</span>
        </div>

        {/* section links */}
        {NAV_SECTIONS.map((s, i) => {
          const active = activeSection === s.id;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "6px 8px",
                borderRadius: "4px",
                textDecoration: "none",
                fontSize: "12px",
                color: active ? ink : muted,
                fontWeight: active ? 700 : 400,
                backgroundColor: active ? `${accent}14` : "transparent",
                borderRight: active ? `3px solid ${accent}` : "3px solid transparent",
                transition: "all 0.2s",
              }}
            >
              <span style={{ fontSize: "10px", color: accent, minWidth: "16px", fontVariantNumeric: "tabular-nums" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              {s.label}
            </a>
          );
        })}

        {/* bottom actions */}
        <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "8px" }}>
          <button onClick={onAboutClick} style={{ padding: "6px 8px", fontSize: "11px", color: muted, background: "none", border: "none", cursor: "pointer", textAlign: "right", borderRadius: "4px" }}>
            درباره
          </button>
          <button onClick={onWorksClick} style={{ padding: "6px 8px", fontSize: "11px", color: muted, background: "none", border: "none", cursor: "pointer", textAlign: "right", borderRadius: "4px" }}>
            همه کارها
          </button>
          <button onClick={onBlogClick} style={{ padding: "6px 8px", fontSize: "11px", color: muted, background: "none", border: "none", cursor: "pointer", textAlign: "right", borderRadius: "4px" }}>
            بلاگ
          </button>
          <a href={resumeUrl} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "4px", padding: "6px 8px", fontSize: "11px", color: accent, textDecoration: "none", borderRadius: "4px", border: `1px dashed ${border}` }}>
            <ArrowDownToLine size={10} />
            رزومه
          </a>
        </div>
      </aside>

      {/* ── Scrollable document ── */}
      <main style={{ marginRight: "160px", flex: 1, padding: "64px 80px 120px", maxWidth: "860px" }}>

        {/* ─ INTRO / HERO ─ */}
        <section id="hw-intro" style={{ marginBottom: "96px" }}>
          {/* date stamp */}
          <div style={{ fontSize: "12px", color: muted, marginBottom: "40px", letterSpacing: "0.05em" }}>
            تهران — ۱۴۰۳
          </div>

          {/* greeting headline */}
          <div style={{ marginBottom: "32px" }}>
            <h1 style={{ fontSize: "46px", fontWeight: 800, lineHeight: 1.4, margin: 0 }}>
              {d.headline}
            </h1>
            <WavyLine color={accent} />
          </div>

          <p style={{ fontSize: "16px", lineHeight: 2.1, color: muted, maxWidth: "640px", marginBottom: "40px" }}>
            {d.description}
          </p>

          {/* rotated keyword pills */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "48px" }}>
            {d.keywords.map((kw, i) => (
              <span key={kw} style={{
                padding: "5px 14px",
                border: `2px dashed ${border}`,
                borderRadius: "3px",
                fontSize: "12px",
                color: muted,
                display: "inline-block",
                transform: `rotate(${(i % 3 === 0 ? -1.2 : i % 3 === 1 ? 0.8 : -0.5)}deg)`,
              }}>
                {kw}
              </span>
            ))}
          </div>

          {/* companies */}
          <div style={{ borderTop: `2px dashed ${border}`, paddingTop: "24px" }}>
            <p style={{ fontSize: "11px", color: muted, marginBottom: "12px" }}>سابقه همکاری</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
              {d.companies.map((c) => (
                <span key={c} style={{ fontSize: "14px", color: muted, opacity: 0.6, fontWeight: 600 }}>{c}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ─ divider ─ */}
        <Divider label="کیس استادی‌ها" border={border} muted={muted} />

        {/* ─ CASE STUDIES ─ */}
        <section id="hw-work" style={{ marginBottom: "96px" }}>
          <h2 style={{ fontSize: "26px", fontWeight: 700, marginBottom: "40px" }}>کارهای برجسته</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
            {d.caseStudies.map((cs, i) => {
              const detail = caseStudyDetailsFa.find((x) => x.id === cs.id);
              return (
                <motion.div key={cs.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  style={{
                    backgroundColor: t.card,
                    border: `2px dashed ${t.cardBorder}`,
                    borderRadius: "6px",
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  {/* corner fold decoration */}
                  <div style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: 0,
                    height: 0,
                    borderStyle: "solid",
                    borderWidth: "32px 32px 0 0",
                    borderColor: `${accent}40 transparent transparent transparent`,
                  }} />

                  {detail?.thumbnailImage && (
                    <div style={{ height: "220px", overflow: "hidden" }}>
                      <img src={detail.thumbnailImage} alt={cs.projectName}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                  )}

                  <div style={{ padding: "28px 32px" }}>
                    <span style={{ fontSize: "11px", color: accent, fontWeight: 600 }}>{cs.productType}</span>
                    <h3 style={{ fontSize: "20px", fontWeight: 700, margin: "8px 0 10px" }}>{cs.projectName}</h3>
                    <p style={{ fontSize: "14px", lineHeight: 1.9, color: muted, marginBottom: "16px" }}>{cs.description}</p>

                    {/* metric */}
                    <div style={{
                      display: "inline-block",
                      padding: "4px 12px",
                      backgroundColor: `${accent}18`,
                      border: `1px dashed ${accent}60`,
                      borderRadius: "4px",
                      fontSize: "12px",
                      color: accent,
                      fontWeight: 600,
                      marginBottom: "16px",
                    }}>
                      {cs.metric}
                    </div>

                    {/* tags */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "20px" }}>
                      {cs.tags.map((tag, ti) => (
                        <span key={tag} style={{
                          padding: "3px 10px",
                          border: `2px dashed ${border}`,
                          borderRadius: "3px",
                          fontSize: "11px",
                          color: muted,
                          transform: `rotate(${ti % 2 === 0 ? -0.5 : 0.5}deg)`,
                          display: "inline-block",
                        }}>{tag}</span>
                      ))}
                    </div>

                    <button
                      onClick={() => cs.id === 1 ? openPw(cs.id) : onCaseStudyClick?.(cs.id)}
                      style={{
                        padding: "10px 24px",
                        backgroundColor: t.btnBg,
                        color: t.btnText,
                        border: "none",
                        borderRadius: "4px",
                        fontSize: "13px",
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      {cs.id === 1 ? "با رمز عبور" : "مشاهده کیس استادی"}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        <Divider label="فرآیند" border={border} muted={muted} />

        {/* ─ PROCESS — horizontal timeline ─ */}
        <section id="hw-process" style={{ marginBottom: "96px" }}>
          <h2 style={{ fontSize: "26px", fontWeight: 700, marginBottom: "48px" }}>فرآیند طراحی</h2>
          <div style={{ position: "relative" }}>
            {/* connecting dotted line */}
            <div style={{
              position: "absolute",
              top: "24px",
              right: "24px",
              left: "24px",
              height: "2px",
              borderTop: `2px dashed ${border}`,
              zIndex: 0,
            }} />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
              {d.process.map((p, i) => (
                <motion.div key={p.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  style={{ position: "relative", zIndex: 1 }}
                >
                  {/* circle node */}
                  <div style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    backgroundColor: i === 0 ? accent : t.card,
                    border: `2px dashed ${i === 0 ? accent : border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "16px",
                    fontSize: "14px",
                    fontWeight: 700,
                    color: i === 0 ? t.btnText : accent,
                  }}>
                    {p.step}
                  </div>
                  <h4 style={{ fontSize: "14px", fontWeight: 700, marginBottom: "8px" }}>{p.title}</h4>
                  <p style={{ fontSize: "12px", lineHeight: 1.7, color: muted }}>{p.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <Divider label="خدمات" border={border} muted={muted} />

        {/* ─ SERVICES — ink-separated list ─ */}
        <section id="hw-services" style={{ marginBottom: "96px" }}>
          <h2 style={{ fontSize: "26px", fontWeight: 700, marginBottom: "40px" }}>چه می‌کنم</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {d.services.map((svc, i) => (
              <motion.div key={svc.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                style={{
                  padding: "32px 0",
                  borderBottom: i < d.services.length - 1 ? `2px dashed ${border}` : "none",
                  display: "grid",
                  gridTemplateColumns: "200px 1fr",
                  gap: "32px",
                  alignItems: "start",
                }}
              >
                <div>
                  <div style={{ fontSize: "11px", color: accent, marginBottom: "4px" }}>●</div>
                  <h3 style={{ fontSize: "17px", fontWeight: 700 }}>{svc.title}</h3>
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
                  {svc.items.map((item) => (
                    <li key={item} style={{ fontSize: "14px", color: muted, lineHeight: 1.7, display: "flex", gap: "8px" }}>
                      <span style={{ color: accent, marginTop: "2px", flexShrink: 0 }}>—</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        <Divider label="نظرات" border={border} muted={muted} />

        {/* ─ TESTIMONIALS — single card with arrows ─ */}
        <section id="hw-testimonials" style={{ marginBottom: "96px" }}>
          <h2 style={{ fontSize: "26px", fontWeight: 700, marginBottom: "40px" }}>نظر همکاران</h2>
          <div style={{ position: "relative" }}>
            <motion.div key={tmIdx}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35 }}
              style={{
                padding: "40px 48px",
                backgroundColor: t.card,
                border: `2px dashed ${t.cardBorder}`,
                borderRadius: "6px",
              }}
            >
              <p style={{ fontSize: "17px", fontStyle: "italic", lineHeight: 2.1, color: muted, marginBottom: "28px" }}>
                «{d.testimonials[tmIdx].quote}»
              </p>
              <div style={{ borderTop: `2px dashed ${border}`, paddingTop: "20px" }}>
                <p style={{ fontSize: "14px", fontWeight: 700 }}>{d.testimonials[tmIdx].name}</p>
                <p style={{ fontSize: "12px", color: muted }}>{d.testimonials[tmIdx].role}، {d.testimonials[tmIdx].company}</p>
              </div>
            </motion.div>

            {/* nav arrows */}
            <div style={{ display: "flex", justifyContent: "center", gap: "16px", marginTop: "24px" }}>
              <button
                onClick={() => setTmIdx((p) => Math.max(0, p - 1))}
                disabled={tmIdx === 0}
                style={{
                  width: "40px", height: "40px", borderRadius: "50%",
                  border: `2px dashed ${border}`,
                  background: "transparent",
                  cursor: tmIdx === 0 ? "not-allowed" : "pointer",
                  opacity: tmIdx === 0 ? 0.3 : 1,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: ink,
                }}
              >
                <ArrowRight size={16} />
              </button>
              <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                {d.testimonials.map((_, i) => (
                  <div key={i} style={{
                    width: i === tmIdx ? "24px" : "6px",
                    height: "6px",
                    borderRadius: "3px",
                    backgroundColor: i === tmIdx ? accent : border,
                    transition: "all 0.25s",
                    cursor: "pointer",
                  }} onClick={() => setTmIdx(i)} />
                ))}
              </div>
              <button
                onClick={() => setTmIdx((p) => Math.min(d.testimonials.length - 1, p + 1))}
                disabled={tmIdx === d.testimonials.length - 1}
                style={{
                  width: "40px", height: "40px", borderRadius: "50%",
                  border: `2px dashed ${border}`,
                  background: "transparent",
                  cursor: tmIdx === d.testimonials.length - 1 ? "not-allowed" : "pointer",
                  opacity: tmIdx === d.testimonials.length - 1 ? 0.3 : 1,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: ink,
                }}
              >
                <ArrowLeft size={16} />
              </button>
            </div>
          </div>
        </section>

        <Divider label="تماس" border={border} muted={muted} />

        {/* ─ CONTACT / FOOTER ─ */}
        <section id="hw-contact" style={{ marginBottom: "64px" }}>
          <h2 style={{ fontSize: "26px", fontWeight: 700, marginBottom: "16px" }}>با هم کار کنیم</h2>
          <p style={{ fontSize: "15px", lineHeight: 2, color: muted, maxWidth: "560px", marginBottom: "40px" }}>
            {d.contact.cta}
          </p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <a href={`mailto:${d.contact.email}`}
              style={{ padding: "12px 28px", backgroundColor: t.btnBg, color: t.btnText, borderRadius: "4px", fontSize: "14px", fontWeight: 600, textDecoration: "none" }}>
              {d.contact.email}
            </a>
            <a href={d.contact.linkedin} target="_blank" rel="noopener noreferrer"
              style={{ padding: "12px 28px", border: `2px dashed ${border}`, borderRadius: "4px", fontSize: "14px", color: ink, textDecoration: "none" }}>
              LinkedIn
            </a>
          </div>

          {/* signature */}
          <div style={{ marginTop: "64px", paddingTop: "32px", borderTop: `2px dashed ${border}` }}>
            <p style={{ fontSize: "11px", color: muted, marginBottom: "8px" }}>با احترام،</p>
            <div style={{ fontSize: "28px", fontWeight: 800, color: accent }}>{d.name}</div>
            <p style={{ fontSize: "12px", color: muted, marginTop: "4px" }}>{d.title}</p>
          </div>
        </section>
      </main>

      {/* ── Password Modal ── */}
      {pwModal.open && (
        <div style={{ position: "fixed", inset: 0, zIndex: 9999, backgroundColor: "rgba(0,0,0,0.6)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center" }}
          onClick={() => setPwModal({ open: false, pendingId: null })}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            style={{ backgroundColor: t.card, border: `2px dashed ${t.cardBorder}`, borderRadius: "8px", padding: "32px", width: "320px" }}>
            <p style={{ fontWeight: 700, marginBottom: "8px" }}>محتوای محافظت‌شده</p>
            <p style={{ fontSize: "13px", color: muted, marginBottom: "16px" }}>رمز عبور را وارد کنید</p>
            <input type="password" autoFocus value={pwInput}
              onChange={(e) => { setPwInput(e.target.value); setPwError(false); }}
              onKeyDown={(e) => e.key === "Enter" && submitPw()}
              placeholder="رمز عبور"
              style={{ width: "100%", padding: "10px 12px", border: `2px dashed ${pwError ? "#ef4444" : border}`, borderRadius: "4px", backgroundColor: t.bg, color: ink, fontSize: "14px", boxSizing: "border-box", marginBottom: "8px" }} />
            {pwError && <p style={{ fontSize: "12px", color: "#ef4444", marginBottom: "8px" }}>رمز اشتباه است</p>}
            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => setPwModal({ open: false, pendingId: null })}
                style={{ flex: 1, padding: "10px", border: `2px dashed ${border}`, borderRadius: "4px", background: "transparent", color: muted, cursor: "pointer", fontSize: "13px" }}>
                انصراف
              </button>
              <button onClick={submitPw}
                style={{ flex: 1, padding: "10px", backgroundColor: t.btnBg, color: t.btnText, border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "13px", fontWeight: 600 }}>
                ورود
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

function Divider({ label, border, muted }: { label: string; border: string; muted: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "64px" }}>
      <div style={{ flex: 1, borderTop: `2px dashed ${border}` }} />
      <span style={{ fontSize: "12px", color: muted, whiteSpace: "nowrap" }}>✦ {label}</span>
      <div style={{ flex: 1, borderTop: `2px dashed ${border}` }} />
    </div>
  );
}
