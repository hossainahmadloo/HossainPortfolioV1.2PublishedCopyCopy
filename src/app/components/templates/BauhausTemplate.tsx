/**
 * BauhausTemplate — "Full-screen Snap Scroll" layout
 * Interaction model: scroll-snap-type: y mandatory
 *   Each section = 100vh, snaps on scroll
 *   Floating section dots on left side
 * Visual: bold geometry, heavy type, constructivist poster aesthetic
 *         cream bg, jet black, red accent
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

const SECTIONS = ["hero", "work", "process", "services", "testimonials", "contact"];

export function BauhausTemplate({ theme: t, onCaseStudyClick, onAboutClick, onWorksClick, onBlogClick }: Props) {
  const d = portfolioDataFa;
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentSection, setCurrentSection] = useState(0);
  const [expandedCs, setExpandedCs] = useState<number | null>(null);
  const [pwModal, setPwModal] = useState<{ open: boolean; pendingId: number | null }>({ open: false, pendingId: null });
  const [pwInput, setPwInput] = useState("");
  const [pwError, setPwError] = useState(false);

  // Track which section is in view
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const idx = Math.round(el.scrollTop / el.clientHeight);
      setCurrentSection(Math.min(idx, SECTIONS.length - 1));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  function scrollTo(i: number) {
    scrollRef.current?.scrollTo({ top: i * (scrollRef.current.clientHeight), behavior: "smooth" });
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

  const red = t.accent;
  const black = t.text;
  const cream = t.bg;
  const muted = t.textMuted;
  const border = t.border;

  const sectionProps = {
    style: {
      height: "100vh",
      scrollSnapAlign: "start" as const,
      scrollSnapStop: "always" as const,
      flexShrink: 0,
      position: "relative" as const,
      overflow: "hidden",
    }
  };

  return (
    <div dir="rtl" style={{ fontFamily: FA, backgroundColor: cream, color: black, position: "relative" }}>

      {/* ── Floating left nav dots ── */}
      <div style={{
        position: "fixed",
        left: "32px",
        top: "50%",
        transform: "translateY(-50%)",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        zIndex: 100,
      }}>
        {SECTIONS.map((s, i) => (
          <button
            key={s}
            onClick={() => scrollTo(i)}
            title={s}
            style={{
              width: i === currentSection ? "32px" : "12px",
              height: "12px",
              backgroundColor: i === currentSection ? red : border,
              border: "none",
              cursor: "pointer",
              transition: "all 0.3s",
              borderRadius: "2px",
            }}
          />
        ))}
      </div>

      {/* ── Snap scroll container ── */}
      <div
        ref={scrollRef}
        style={{
          height: "100vh",
          overflowY: "scroll",
          scrollSnapType: "y mandatory",
          scrollBehavior: "smooth",
        }}
      >

        {/* ═══ SECTION 1: HERO ═══ */}
        <section {...sectionProps}>
          {/* Red block top strip */}
          <div style={{ height: "8px", backgroundColor: red }} />

          {/* nav bar */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 56px", borderBottom: `2px solid ${black}` }}>
            <div style={{ fontSize: "14px", fontWeight: 900 }}>{d.name}</div>
            <div style={{ display: "flex", gap: "32px" }}>
              <button onClick={() => scrollTo(1)} style={{ background: "none", border: "none", fontSize: "13px", fontWeight: 700, cursor: "pointer", color: black, fontFamily: FA }}>کارها</button>
              <button onClick={onAboutClick} style={{ background: "none", border: "none", fontSize: "13px", fontWeight: 700, cursor: "pointer", color: black, fontFamily: FA }}>درباره</button>
              <button onClick={onBlogClick} style={{ background: "none", border: "none", fontSize: "13px", fontWeight: 700, cursor: "pointer", color: black, fontFamily: FA }}>بلاگ</button>
              <button onClick={() => scrollTo(5)} style={{ background: "none", border: "none", fontSize: "13px", fontWeight: 700, cursor: "pointer", color: black, fontFamily: FA }}>تماس</button>
              <a href={resumeUrl} target="_blank" rel="noopener noreferrer"
                style={{ padding: "8px 20px", backgroundColor: black, color: cream, fontSize: "13px", fontWeight: 700, textDecoration: "none", display: "inline-block" }}>
                رزومه
              </a>
            </div>
          </div>

          {/* hero grid: 60% text + 40% red block */}
          <div style={{ display: "flex", height: "calc(100vh - 90px)" }}>
            <div style={{ flex: "0 0 60%", padding: "56px 56px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              {/* role strip */}
              <div style={{ display: "inline-flex", alignItems: "center", backgroundColor: red, color: cream, padding: "6px 16px", fontSize: "12px", fontWeight: 900, marginBottom: "32px", letterSpacing: "0.1em" }}>
                {d.title}
              </div>

              <h1 style={{ fontSize: "56px", fontWeight: 900, lineHeight: 1.15, margin: "0 0 32px" }}>
                {d.headline}
              </h1>

              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "40px" }}>
                {d.keywords.map((kw, i) => (
                  <span key={kw}>
                    <span style={{ fontSize: "14px", fontWeight: 700, color: muted }}>{kw}</span>
                    {i < d.keywords.length - 1 && <span style={{ margin: "0 8px", color: red, fontWeight: 900 }}>|</span>}
                  </span>
                ))}
              </div>

              <button onClick={() => scrollTo(1)}
                style={{ display: "inline-flex", alignItems: "center", gap: "12px", padding: "16px 32px", backgroundColor: red, color: cream, border: "none", fontSize: "14px", fontWeight: 900, cursor: "pointer", fontFamily: FA }}>
                مشاهده کارها
                <span style={{ fontSize: "20px" }}>←</span>
              </button>
            </div>

            {/* Red geometric block */}
            <div style={{ flex: "0 0 40%", backgroundColor: red, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "40px" }}>
              {/* companies */}
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "center" }}>
                {d.companies.map((c) => (
                  <span key={c} style={{ fontSize: "16px", fontWeight: 900, color: cream, opacity: 0.8 }}>{c}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ SECTION 2: WORK ═══ */}
        <section {...sectionProps}>
          <div style={{ padding: "56px", height: "100%", display: "flex", flexDirection: "column" }}>
            <div style={{ borderBottom: `2px solid ${black}`, paddingBottom: "16px", marginBottom: "40px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
              <h2 style={{ fontSize: "48px", fontWeight: 900, margin: 0 }}>کارها</h2>
              <span style={{ fontSize: "12px", color: muted }}>کلیک کن</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0", flex: 1, overflowY: "auto" }}>
              {d.caseStudies.map((cs, i) => {
                const detail = caseStudyDetailsFa.find((x) => x.id === cs.id);
                const isOpen = expandedCs === cs.id;
                return (
                  <div key={cs.id}>
                    {/* row header */}
                    <div
                      onClick={() => setExpandedCs(isOpen ? null : cs.id)}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "60px 1fr auto 200px",
                        gap: "24px",
                        alignItems: "center",
                        padding: "20px 0",
                        borderBottom: `2px solid ${black}`,
                        cursor: "pointer",
                        backgroundColor: isOpen ? `${red}10` : "transparent",
                        transition: "background 0.2s",
                      }}
                    >
                      <span style={{ fontSize: "48px", fontWeight: 900, color: `${red}30`, lineHeight: 1 }}>0{i + 1}</span>
                      <div>
                        <div style={{ fontSize: "12px", color: red, fontWeight: 700, marginBottom: "4px" }}>{cs.productType}</div>
                        <h3 style={{ fontSize: "22px", fontWeight: 900, margin: 0 }}>{cs.projectName}</h3>
                      </div>
                      <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", maxWidth: "300px" }}>
                        {cs.tags.map((tag) => (
                          <span key={tag} style={{ padding: "2px 8px", backgroundColor: black, color: cream, fontSize: "10px", fontWeight: 700 }}>{tag}</span>
                        ))}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <span style={{ fontSize: "13px", fontWeight: 700, color: red }}>{cs.metric}</span>
                        <span style={{ fontSize: "20px", color: muted, transform: isOpen ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s", display: "block" }}>↓</span>
                      </div>
                    </div>

                    {/* expanded content */}
                    {isOpen && (
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px", padding: "24px 0 24px", borderBottom: `2px solid ${black}` }}>
                        {detail?.thumbnailImage && (
                          <img src={detail.thumbnailImage} alt={cs.projectName} style={{ width: "100%", height: "180px", objectFit: "cover" }} />
                        )}
                        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                          <p style={{ fontSize: "14px", lineHeight: 1.8, color: muted }}>{cs.description}</p>
                          <button onClick={() => cs.id === 1 ? openPw(cs.id) : onCaseStudyClick?.(cs.id)}
                            style={{ padding: "12px 28px", backgroundColor: red, color: cream, border: "none", fontSize: "13px", fontWeight: 900, cursor: "pointer", fontFamily: FA, width: "fit-content" }}>
                            {cs.id === 1 ? "با رمز عبور" : "مشاهده کامل →"}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═══ SECTION 3: PROCESS ═══ */}
        <section {...sectionProps} style={{ ...sectionProps.style, backgroundColor: black, color: cream }}>
          <div style={{ padding: "56px", height: "100%", display: "flex", flexDirection: "column" }}>
            <h2 style={{ fontSize: "48px", fontWeight: 900, margin: "0 0 48px", color: cream }}>
              فرآیند
              <span style={{ color: red }}>.</span>
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0", flex: 1 }}>
              {d.process.map((p, i) => (
                <div key={p.step} style={{
                  display: "grid",
                  gridTemplateColumns: "120px 1fr",
                  gap: "40px",
                  padding: "24px 0",
                  borderTop: `1px solid rgba(255,255,255,0.15)`,
                  alignItems: "start",
                }}>
                  <div style={{ fontSize: "80px", fontWeight: 900, color: `${red}60`, lineHeight: 1, marginTop: "-12px" }}>
                    {p.step}
                  </div>
                  <div>
                    <h3 style={{ fontSize: "20px", fontWeight: 900, marginBottom: "8px", color: cream }}>{p.title}</h3>
                    <p style={{ fontSize: "14px", lineHeight: 1.8, color: "rgba(255,255,255,0.55)" }}>{p.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ SECTION 4: SERVICES ═══ */}
        <section {...sectionProps}>
          <div style={{ padding: "56px", height: "100%", display: "flex", flexDirection: "column" }}>
            <h2 style={{ fontSize: "48px", fontWeight: 900, margin: "0 0 40px" }}>خدمات</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0", flex: 1 }}>
              {d.services.map((svc, i) => (
                <div key={svc.id} style={{
                  padding: "32px",
                  borderRight: i > 0 ? `2px solid ${black}` : "none",
                  display: "flex",
                  flexDirection: "column",
                }}>
                  {/* header block */}
                  <div style={{ backgroundColor: i === 0 ? red : i === 1 ? black : `${red}20`, padding: "16px 20px", marginBottom: "24px" }}>
                    <h3 style={{ fontSize: "18px", fontWeight: 900, color: i < 2 ? cream : black, margin: 0 }}>{svc.title}</h3>
                  </div>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                    {svc.items.map((item) => (
                      <li key={item} style={{ fontSize: "14px", color: muted, lineHeight: 1.6, display: "flex", gap: "8px" }}>
                        <span style={{ color: red, fontWeight: 900, flexShrink: 0 }}>■</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ SECTION 5: TESTIMONIALS ═══ */}
        <section {...sectionProps} style={{ ...sectionProps.style, backgroundColor: `${red}08` }}>
          <div style={{ padding: "56px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "120px", fontWeight: 900, color: red, lineHeight: 0.8, marginBottom: "32px", fontFamily: "serif" }}>"</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
                {d.testimonials.map((tm) => (
                  <div key={tm.id}>
                    <p style={{ fontSize: "22px", fontWeight: 700, lineHeight: 1.6, maxWidth: "700px", margin: "0 auto 16px" }}>{tm.quote}</p>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px" }}>
                      <div style={{ height: "2px", width: "40px", backgroundColor: red }} />
                      <p style={{ fontSize: "13px", fontWeight: 900 }}>{tm.name} — <span style={{ fontWeight: 400, color: muted }}>{tm.role}</span></p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ SECTION 6: CONTACT ═══ */}
        <section {...sectionProps} style={{ ...sectionProps.style, backgroundColor: black, color: cream }}>
          <div style={{ padding: "56px", height: "100%", display: "flex", alignItems: "center" }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: "12px", fontWeight: 900, color: red, letterSpacing: "0.15em", marginBottom: "24px" }}>CONTACT</div>
              <h2 style={{ fontSize: "56px", fontWeight: 900, lineHeight: 1.1, margin: "0 0 40px", color: cream }}>
                با هم<br />کار کنیم
                <span style={{ color: red }}>.</span>
              </h2>
              <div style={{ display: "flex", gap: "16px" }}>
                <a href={`mailto:${d.contact.email}`}
                  style={{ padding: "16px 32px", backgroundColor: red, color: cream, fontSize: "14px", fontWeight: 900, textDecoration: "none", display: "inline-block" }}>
                  {d.contact.email}
                </a>
                <a href={d.contact.linkedin} target="_blank" rel="noopener noreferrer"
                  style={{ padding: "16px 32px", border: `2px solid rgba(255,255,255,0.3)`, color: cream, fontSize: "14px", fontWeight: 700, textDecoration: "none", display: "inline-block" }}>
                  LinkedIn
                </a>
              </div>
              <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", marginTop: "56px" }}>
                &copy; 2026 {d.name} — {d.title}
              </p>
            </div>

            {/* tools list */}
            <div style={{ flex: "0 0 320px", paddingRight: "48px", borderRight: `2px solid rgba(255,255,255,0.15)` }}>
              <h3 style={{ fontSize: "14px", fontWeight: 900, color: red, marginBottom: "24px", letterSpacing: "0.1em" }}>TOOLS</h3>
              {d.toolsExpertise.map((tg) => (
                <div key={tg.category} style={{ marginBottom: "20px" }}>
                  <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", fontWeight: 700, marginBottom: "6px" }}>{tg.category}</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                    {tg.tools.map((tool) => (
                      <span key={tool} style={{ padding: "3px 10px", border: `1px solid rgba(255,255,255,0.2)`, color: "rgba(255,255,255,0.7)", fontSize: "11px", fontWeight: 700 }}>{tool}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>

      {/* Password Modal */}
      {pwModal.open && (
        <div style={{ position: "fixed", inset: 0, zIndex: 9999, backgroundColor: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center" }}
          onClick={() => setPwModal({ open: false, pendingId: null })}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            style={{ backgroundColor: cream, border: `2px solid ${black}`, padding: "32px", width: "320px" }}>
            <p style={{ fontWeight: 900, marginBottom: "8px" }}>محتوای محافظت‌شده</p>
            <p style={{ fontSize: "13px", color: muted, marginBottom: "16px" }}>رمز عبور را وارد کنید</p>
            <input type="password" autoFocus value={pwInput}
              onChange={(e) => { setPwInput(e.target.value); setPwError(false); }}
              onKeyDown={(e) => e.key === "Enter" && submitPw()}
              placeholder="رمز عبور"
              style={{ width: "100%", padding: "10px 12px", border: `2px solid ${pwError ? "#ef4444" : black}`, backgroundColor: cream, color: black, fontSize: "14px", boxSizing: "border-box", marginBottom: "8px", fontFamily: FA }} />
            {pwError && <p style={{ fontSize: "12px", color: "#ef4444", marginBottom: "8px" }}>رمز اشتباه است</p>}
            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => setPwModal({ open: false, pendingId: null })}
                style={{ flex: 1, padding: "10px", border: `2px solid ${black}`, background: "transparent", color: muted, cursor: "pointer", fontSize: "13px", fontFamily: FA }}>انصراف</button>
              <button onClick={submitPw}
                style={{ flex: 1, padding: "10px", backgroundColor: red, color: cream, border: "none", cursor: "pointer", fontSize: "13px", fontWeight: 900, fontFamily: FA }}>ورود</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
