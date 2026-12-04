/**
 * NotebookTemplate — "Tabbed Notebook" layout
 * Interaction model: SPA — no page scroll at all.
 *   Left sidebar = notebook divider tabs (clickable sections)
 *   Right panel = full-height content for selected section
 *   Content area may have internal scroll
 * Visual: graph-paper background, notebook aesthetics, blueprint palette
 */
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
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

const TABS = [
  { id: "home", label: "خانه", emoji: "🏠" },
  { id: "work", label: "کارها", emoji: "💼" },
  { id: "process", label: "فرآیند", emoji: "⚙️" },
  { id: "services", label: "خدمات", emoji: "🎯" },
  { id: "testimonials", label: "نظرات", emoji: "💬" },
  { id: "contact", label: "تماس", emoji: "📧" },
];

const POSTIT_COLORS = ["#FFF59D", "#B3E5FC", "#F8BBD0", "#C8E6C9", "#FFE0B2"];

export function NotebookTemplate({ theme: t, onCaseStudyClick, onAboutClick, onWorksClick, onBlogClick }: Props) {
  const d = portfolioDataFa;
  const [activeTab, setActiveTab] = useState("home");
  const [expandedCs, setExpandedCs] = useState<number | null>(null);
  const [pwModal, setPwModal] = useState<{ open: boolean; pendingId: number | null }>({ open: false, pendingId: null });
  const [pwInput, setPwInput] = useState("");
  const [pwError, setPwError] = useState(false);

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
  const border = t.border;
  const muted = t.textMuted;
  const ink = t.text;

  // Graph paper pattern for content area
  const gridBg = `repeating-linear-gradient(rgba(29,78,216,0.08) 0px,rgba(29,78,216,0.08) 1px,transparent 1px,transparent 32px),repeating-linear-gradient(90deg,rgba(29,78,216,0.08) 0px,rgba(29,78,216,0.08) 1px,transparent 1px,transparent 32px)`;

  return (
    <div dir="rtl" style={{ fontFamily: FA, display: "flex", height: "100vh", overflow: "hidden", backgroundColor: t.bg, color: ink }}>

      {/* ── Notebook spine / tab strip ── */}
      <nav style={{
        width: "200px",
        flexShrink: 0,
        backgroundColor: t.bgAlt,
        borderLeft: `3px solid ${border}`,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        zIndex: 20,
      }}>
        {/* header */}
        <div style={{ padding: "24px 20px", borderBottom: `2px solid ${border}` }}>
          <div style={{ fontSize: "13px", fontWeight: 800, color: accent }}>{d.name}</div>
          <div style={{ fontSize: "10px", color: muted, marginTop: "2px" }}>{d.title}</div>
        </div>

        {/* tabs */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "8px 0" }}>
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 20px",
                  background: active ? t.card : "transparent",
                  border: "none",
                  borderRight: active ? `4px solid ${accent}` : "4px solid transparent",
                  cursor: "pointer",
                  fontSize: "14px",
                  color: active ? ink : muted,
                  fontWeight: active ? 700 : 400,
                  fontFamily: FA,
                  textAlign: "right",
                  transition: "all 0.15s",
                  position: "relative",
                }}
              >
                <span style={{ fontSize: "16px" }}>{tab.emoji}</span>
                {tab.label}
                {active && (
                  <motion.div
                    layoutId="tab-indicator"
                    style={{
                      position: "absolute",
                      right: 0,
                      top: 0,
                      bottom: 0,
                      width: "4px",
                      backgroundColor: accent,
                      borderRadius: "2px 0 0 2px",
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* bottom actions */}
        <div style={{ padding: "16px 20px", borderTop: `2px solid ${border}`, display: "flex", flexDirection: "column", gap: "8px" }}>
          <button onClick={onAboutClick} style={{ fontSize: "12px", color: muted, background: "none", border: "none", cursor: "pointer", textAlign: "right", fontFamily: FA, padding: "4px 0" }}>درباره من</button>
          <button onClick={onWorksClick} style={{ fontSize: "12px", color: muted, background: "none", border: "none", cursor: "pointer", textAlign: "right", fontFamily: FA, padding: "4px 0" }}>همه کارها</button>
          <button onClick={onBlogClick} style={{ fontSize: "12px", color: muted, background: "none", border: "none", cursor: "pointer", textAlign: "right", fontFamily: FA, padding: "4px 0" }}>بلاگ</button>
          <a href={resumeUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: "12px", color: accent, textDecoration: "none", padding: "4px 0" }}>↓ رزومه</a>
        </div>
      </nav>

      {/* ── Content panel (no page scroll; internal scroll per section) ── */}
      <main style={{ flex: 1, backgroundImage: gridBg, backgroundColor: t.bg, overflow: "hidden", position: "relative" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.25 }}
            style={{ position: "absolute", inset: 0, overflowY: "auto", padding: "48px 56px" }}
          >

            {/* ═══ HOME ═══ */}
            {activeTab === "home" && (
              <div>
                {/* sticky note with stats on top right */}
                <div style={{ display: "flex", gap: "32px", alignItems: "flex-start" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontSize: "11px",
                      fontWeight: 700,
                      color: accent,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      marginBottom: "12px",
                    }}>
                      — صفحه ۱
                    </div>
                    <h1 style={{ fontSize: "40px", fontWeight: 800, lineHeight: 1.4, marginBottom: "24px", borderBottom: `3px double ${accent}`, paddingBottom: "12px", display: "inline-block" }}>
                      {d.headline}
                    </h1>
                    <p style={{ fontSize: "15px", lineHeight: 2.1, color: muted, maxWidth: "560px", marginTop: "20px", marginBottom: "32px" }}>
                      {d.description}
                    </p>
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      {d.keywords.map((kw) => (
                        <span key={kw} style={{ padding: "4px 12px", backgroundColor: `${accent}18`, color: accent, border: `1px solid ${accent}40`, borderRadius: "0px", fontSize: "12px", fontWeight: 500 }}>
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* sticky note */}
                  <div style={{
                    flexShrink: 0,
                    width: "200px",
                    backgroundColor: "#FFF59D",
                    padding: "20px",
                    transform: "rotate(2.5deg)",
                    boxShadow: "3px 3px 10px rgba(0,0,0,0.15)",
                    borderTop: "4px solid #F9A825",
                  }}>
                    <div style={{ fontFamily: FA, fontSize: "11px", fontWeight: 700, color: "#5D4037", marginBottom: "12px" }}>آمار کلی</div>
                    {d.about?.stats?.map((s: any) => (
                      <div key={s.label} style={{ marginBottom: "10px" }}>
                        <div style={{ fontSize: "22px", fontWeight: 800, color: "#1565C0" }}>{s.value}{s.suffix}</div>
                        <div style={{ fontSize: "10px", color: "#5D4037", lineHeight: 1.4 }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* companies */}
                <div style={{ marginTop: "48px", paddingTop: "24px", borderTop: `2px solid ${border}` }}>
                  <p style={{ fontSize: "11px", color: muted, marginBottom: "16px", letterSpacing: "0.08em" }}>سابقه همکاری</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
                    {d.companies.map((c) => (
                      <span key={c} style={{ fontSize: "15px", fontWeight: 700, color: muted, opacity: 0.5 }}>{c}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ═══ WORK (post-it grid) ═══ */}
            {activeTab === "work" && (
              <div>
                <h2 style={{ fontSize: "28px", fontWeight: 800, marginBottom: "8px" }}>کیس استادی‌ها</h2>
                <p style={{ fontSize: "13px", color: muted, marginBottom: "40px" }}>روی هر کارت کلیک کن</p>
                <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
                  {d.caseStudies.map((cs, i) => {
                    const isExpanded = expandedCs === cs.id;
                    const detail = caseStudyDetailsFa.find((x) => x.id === cs.id);
                    const postitColor = POSTIT_COLORS[i % POSTIT_COLORS.length];
                    const rotate = [-1.5, 1.0, -0.8][i % 3];

                    return (
                      <motion.div key={cs.id}
                        layout
                        style={{ width: isExpanded ? "100%" : "220px" }}
                      >
                        {!isExpanded ? (
                          // Post-it card
                          <motion.div
                            whileHover={{ scale: 1.05, rotate: 0, transition: { duration: 0.2 } }}
                            initial={{ rotate }}
                            style={{
                              backgroundColor: postitColor,
                              padding: "20px",
                              height: "220px",
                              cursor: "pointer",
                              boxShadow: "3px 6px 16px rgba(0,0,0,0.15)",
                              display: "flex",
                              flexDirection: "column",
                              transform: `rotate(${rotate}deg)`,
                              borderTop: `6px solid ${postitColor === "#FFF59D" ? "#F9A825" : postitColor === "#B3E5FC" ? "#0288D1" : postitColor === "#F8BBD0" ? "#C2185B" : "#388E3C"}`,
                            }}
                            onClick={() => setExpandedCs(cs.id)}
                          >
                            <div style={{ fontSize: "10px", fontWeight: 700, color: "rgba(0,0,0,0.5)", marginBottom: "8px" }}>{cs.productType}</div>
                            <div style={{ fontSize: "16px", fontWeight: 800, color: "rgba(0,0,0,0.75)", lineHeight: 1.4, flex: 1 }}>{cs.projectName}</div>
                            <div style={{ fontSize: "11px", color: "rgba(0,0,0,0.5)", fontWeight: 600 }}>{cs.metric}</div>
                          </motion.div>
                        ) : (
                          // Expanded card
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            style={{
                              backgroundColor: t.card,
                              border: `2px solid ${border}`,
                              borderRadius: "4px",
                              overflow: "hidden",
                            }}
                          >
                            <button onClick={() => setExpandedCs(null)}
                              style={{ display: "block", width: "100%", padding: "10px 20px", background: `${accent}20`, border: "none", borderBottom: `1px solid ${border}`, textAlign: "right", color: accent, fontSize: "12px", cursor: "pointer", fontFamily: FA }}>
                              ← بستن
                            </button>
                            {detail?.thumbnailImage && (
                              <img src={detail.thumbnailImage} alt={cs.projectName} style={{ width: "100%", height: "200px", objectFit: "cover" }} />
                            )}
                            <div style={{ padding: "24px 28px" }}>
                              <h3 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "12px" }}>{cs.projectName}</h3>
                              <p style={{ fontSize: "14px", lineHeight: 1.9, color: muted, marginBottom: "16px" }}>{cs.description}</p>
                              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "20px" }}>
                                {cs.tags.map((tag) => (
                                  <span key={tag} style={{ padding: "3px 10px", backgroundColor: `${accent}18`, color: accent, border: `1px solid ${accent}40`, borderRadius: "0px", fontSize: "11px" }}>{tag}</span>
                                ))}
                              </div>
                              <button onClick={() => cs.id === 1 ? openPw(cs.id) : onCaseStudyClick?.(cs.id)}
                                style={{ padding: "10px 24px", backgroundColor: t.btnBg, color: t.btnText, border: "none", borderRadius: "2px", fontSize: "13px", fontWeight: 600, cursor: "pointer", fontFamily: FA }}>
                                {cs.id === 1 ? "با رمز عبور" : "مشاهده کامل"}
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ═══ PROCESS (checklist) ═══ */}
            {activeTab === "process" && (
              <div>
                <h2 style={{ fontSize: "28px", fontWeight: 800, marginBottom: "8px" }}>فرآیند طراحی</h2>
                <p style={{ fontSize: "13px", color: muted, marginBottom: "40px" }}>مراحل کاری من</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                  {d.process.map((p, i) => (
                    <div key={p.step} style={{
                      display: "grid",
                      gridTemplateColumns: "48px 1fr",
                      gap: "20px",
                      padding: "28px 0",
                      borderBottom: `2px solid ${border}`,
                      alignItems: "start",
                    }}>
                      {/* checkbox */}
                      <div style={{
                        width: "36px",
                        height: "36px",
                        border: `2px solid ${accent}`,
                        borderRadius: "4px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: i < 2 ? `${accent}20` : "transparent",
                        flexShrink: 0,
                      }}>
                        {i < 2 ? (
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        ) : (
                          <span style={{ fontSize: "11px", color: accent, fontWeight: 700 }}>{p.step}</span>
                        )}
                      </div>
                      <div>
                        <h3 style={{ fontSize: "17px", fontWeight: 700, marginBottom: "8px" }}>{p.title}</h3>
                        <p style={{ fontSize: "14px", lineHeight: 1.9, color: muted }}>{p.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ═══ SERVICES (ruled table) ═══ */}
            {activeTab === "services" && (
              <div>
                <h2 style={{ fontSize: "28px", fontWeight: 800, marginBottom: "40px" }}>چه می‌کنم</h2>
                <div>
                  {d.services.map((svc, i) => (
                    <div key={svc.id} style={{
                      display: "grid",
                      gridTemplateColumns: "220px 1fr",
                      gap: "32px",
                      padding: "28px 0",
                      borderBottom: `2px solid ${border}`,
                    }}>
                      <div>
                        <div style={{ fontSize: "11px", color: accent, fontWeight: 700, marginBottom: "6px" }}>0{i + 1}</div>
                        <h3 style={{ fontSize: "17px", fontWeight: 700 }}>{svc.title}</h3>
                      </div>
                      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                        {svc.items.map((item) => (
                          <li key={item} style={{
                            padding: "10px 0",
                            borderBottom: `1px solid ${border}`,
                            fontSize: "14px",
                            color: muted,
                            lineHeight: 1.6,
                            display: "flex",
                            gap: "10px",
                            alignItems: "baseline",
                          }}>
                            <span style={{ color: accent, fontWeight: 700, flexShrink: 0 }}>→</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ═══ TESTIMONIALS (lined paper) ═══ */}
            {activeTab === "testimonials" && (
              <div>
                <h2 style={{ fontSize: "28px", fontWeight: 800, marginBottom: "40px" }}>نظر همکاران</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
                  {d.testimonials.map((tm) => (
                    <div key={tm.id} style={{
                      padding: "32px 36px",
                      position: "relative",
                      backgroundImage: `repeating-linear-gradient(transparent, transparent 31px, ${border} 31px, ${border} 32px)`,
                      backgroundPosition: "0 24px",
                    }}>
                      {/* red margin line */}
                      <div style={{ position: "absolute", right: "72px", top: 0, bottom: 0, width: "2px", backgroundColor: "#ff000020" }} />
                      <p style={{ fontSize: "16px", lineHeight: 2, color: muted, fontStyle: "italic", marginBottom: "20px" }}>
                        «{tm.quote}»
                      </p>
                      <p style={{ fontSize: "13px", fontWeight: 700 }}>{tm.name}</p>
                      <p style={{ fontSize: "12px", color: muted }}>{tm.role}، {tm.company}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ═══ CONTACT ═══ */}
            {activeTab === "contact" && (
              <div>
                <h2 style={{ fontSize: "28px", fontWeight: 800, marginBottom: "16px" }}>تماس</h2>
                <p style={{ fontSize: "15px", lineHeight: 2, color: muted, maxWidth: "520px", marginBottom: "40px" }}>{d.contact.cta}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "400px" }}>
                  {[
                    { label: "ایمیل", value: d.contact.email, href: `mailto:${d.contact.email}` },
                    { label: "لینکدین", value: "linkedin.com/in/ahmadloo", href: d.contact.linkedin },
                    { label: "رزومه", value: "دانلود PDF", href: resumeUrl },
                  ].map((c) => (
                    <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer"
                      style={{
                        display: "grid",
                        gridTemplateColumns: "80px 1fr",
                        gap: "16px",
                        alignItems: "center",
                        padding: "16px 20px",
                        backgroundColor: t.card,
                        border: `2px solid ${border}`,
                        borderRadius: "2px",
                        textDecoration: "none",
                        color: ink,
                      }}>
                      <span style={{ fontSize: "11px", color: accent, fontWeight: 700 }}>{c.label}</span>
                      <span style={{ fontSize: "14px", color: muted }}>{c.value}</span>
                    </a>
                  ))}
                </div>

                {/* tools section integrated here */}
                <div style={{ marginTop: "56px" }}>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "24px", borderBottom: `2px solid ${border}`, paddingBottom: "12px" }}>ابزارها</h3>
                  {d.toolsExpertise.map((tg) => (
                    <div key={tg.category} style={{ marginBottom: "16px" }}>
                      <span style={{ fontSize: "11px", color: accent, fontWeight: 700, marginLeft: "12px" }}>{tg.category}:</span>
                      <span style={{ fontSize: "13px", color: muted }}>{tg.tools.join(" · ")}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </main>

      {/* Password Modal */}
      {pwModal.open && (
        <div style={{ position: "fixed", inset: 0, zIndex: 9999, backgroundColor: "rgba(0,0,0,0.6)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center" }}
          onClick={() => setPwModal({ open: false, pendingId: null })}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            style={{ backgroundColor: t.card, border: `2px solid ${border}`, borderRadius: "4px", padding: "32px", width: "320px" }}>
            <p style={{ fontWeight: 700, marginBottom: "8px" }}>محتوای محافظت‌شده</p>
            <p style={{ fontSize: "13px", color: muted, marginBottom: "16px" }}>رمز عبور را وارد کنید</p>
            <input type="password" autoFocus value={pwInput}
              onChange={(e) => { setPwInput(e.target.value); setPwError(false); }}
              onKeyDown={(e) => e.key === "Enter" && submitPw()}
              placeholder="رمز عبور"
              style={{ width: "100%", padding: "10px 12px", border: `2px solid ${pwError ? "#ef4444" : border}`, borderRadius: "2px", backgroundColor: t.bg, color: ink, fontSize: "14px", boxSizing: "border-box", marginBottom: "8px", fontFamily: FA }} />
            {pwError && <p style={{ fontSize: "12px", color: "#ef4444", marginBottom: "8px" }}>رمز اشتباه است</p>}
            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => setPwModal({ open: false, pendingId: null })}
                style={{ flex: 1, padding: "10px", border: `2px solid ${border}`, borderRadius: "2px", background: "transparent", color: muted, cursor: "pointer", fontSize: "13px", fontFamily: FA }}>انصراف</button>
              <button onClick={submitPw}
                style={{ flex: 1, padding: "10px", backgroundColor: t.btnBg, color: t.btnText, border: "none", borderRadius: "2px", cursor: "pointer", fontSize: "13px", fontWeight: 600, fontFamily: FA }}>ورود</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
