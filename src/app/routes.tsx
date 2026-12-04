import { createBrowserRouter } from "react-router-dom";
import { useState } from "react";
import { themes } from "./components/style-themes";
import { caseStudyDetailsFa } from "./components/case-study-data-fa";
import { PortfolioTemplate } from "./components/PortfolioTemplate";
import { HandwritingTemplate } from "./components/templates/HandwritingTemplate";
import { NotebookTemplate } from "./components/templates/NotebookTemplate";
import { BauhausTemplate } from "./components/templates/BauhausTemplate";
import { EditorialTemplate } from "./components/templates/EditorialTemplate";
import { DriveeCaseStudy } from "./components/DriveeCaseStudy";
import { SharifLIMSCaseStudy } from "./components/SharifLIMSCaseStudy";
import { LeadFollowUpCaseStudy } from "./components/LeadFollowUpCaseStudy";
import { CaseStudyPage } from "./components/CaseStudyPage";
import { AboutPage } from "./components/AboutPage";
import { WorksPage } from "./components/WorksPage";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "motion/react";

const csData = caseStudyDetailsFa;

/* ── Theme Switcher ── */
function ThemeSwitcher({
  current,
  onChange,
}: {
  current: number;
  onChange: (i: number) => void;
}) {
  const ICONS: Record<string, string> = {
    dark: "🌑",
    handwriting: "✏️",
    notebook: "📓",
    bauhaus: "◼",
    editorial: "📰",
  };

  return (
    <div
      className="fixed z-[9999]"
      style={{
        bottom: "24px",
        left: "50%",
        transform: "translateX(-50%)",
        fontFamily: "'Vazirmatn', sans-serif",
      }}
    >
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center gap-1 rounded-full px-2 py-2"
        style={{
          backgroundColor: "rgba(10,10,10,0.85)",
          backdropFilter: "blur(16px)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        {themes.map((theme, i) => {
          const active = current === i;
          return (
            <button
              key={theme.id}
              onClick={() => onChange(i)}
              title={theme.nameFa}
              className="relative flex items-center gap-1.5 transition-all"
              style={{
                padding: active ? "6px 14px" : "6px 10px",
                borderRadius: "9999px",
                backgroundColor: active
                  ? theme.swatchColor
                  : "transparent",
                color: active ? (theme.id === "dark" ? "#fff" : (theme.id === "notebook" ? "#fff" : (theme.id === "bauhaus" ? "#fff" : "#fff"))) : "rgba(255,255,255,0.5)",
                fontSize: "13px",
                fontWeight: active ? 600 : 400,
                border: "none",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "all 0.25s ease",
              }}
            >
              <span style={{ fontSize: "14px" }}>
                {ICONS[theme.id] ?? "●"}
              </span>
              {active && (
                <span style={{ fontSize: "12px", fontFamily: "'Vazirmatn', sans-serif" }}>
                  {theme.nameFa}
                </span>
              )}
            </button>
          );
        })}
      </motion.div>
    </div>
  );
}

/* ── Page wrapper ── */
function PageShell({
  themeIndex,
  children,
}: {
  themeIndex: number;
  children: React.ReactNode;
}) {
  const theme = themes[themeIndex];
  // Bauhaus (index 3) and Editorial (index 4) and Notebook (index 2) manage their own height/scroll
  const selfManaged = themeIndex === 2 || themeIndex === 3 || themeIndex === 4;
  return (
    <div
      style={{
        fontFamily: "'Vazirmatn', sans-serif",
        backgroundColor: theme.bg,
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        overflow: selfManaged ? "hidden" : undefined,
      }}
    >
      {selfManaged ? (
        <div style={{ flex: 1, overflow: "hidden" }}>{children}</div>
      ) : (
        <div style={{ flex: 1, overflowY: "auto" }}>{children}</div>
      )}
    </div>
  );
}

/* ── Portfolio home page ── */
function PortfolioPage() {
  const navigate = useNavigate();
  const [themeIndex, setThemeIndex] = useState(0);
  const theme = themes[themeIndex];

  const navProps = {
    onCaseStudyClick: (id: number) => {
      const cs = csData.find((c) => c.id === id);
      if (cs) navigate(`/case/${cs.slug}`);
    },
    onAboutClick: () => navigate("/about"),
    onWorksClick: () => navigate("/works"),
    onBlogClick: () => navigate("/blog"),
  };

  const templateMap: Record<number, React.ReactNode> = {
    0: <PortfolioTemplate theme={theme} lang="fa" {...navProps} />,
    1: <HandwritingTemplate theme={theme} {...navProps} />,
    2: <NotebookTemplate theme={theme} {...navProps} />,
    3: <BauhausTemplate theme={theme} {...navProps} />,
    4: <EditorialTemplate theme={theme} {...navProps} />,
  };

  return (
    <PageShell themeIndex={themeIndex}>
      {templateMap[themeIndex] ?? templateMap[0]}
      <ThemeSwitcher current={themeIndex} onChange={setThemeIndex} />
    </PageShell>
  );
}

/* ── Case study route ── */
function CaseStudyRoute() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const cs = csData.find((c) => c.slug === slug);
  const theme = themes[0];

  if (!cs) {
    navigate("/", { replace: true });
    return null;
  }

  const mainCaseStudies = csData.filter((c) => !c.parentId);
  const currentIndex = mainCaseStudies.findIndex((c) => c.id === cs.id);

  const onBack = () => navigate("/");
  const onPrev = () => {
    if (currentIndex > 0)
      navigate(`/case/${mainCaseStudies[currentIndex - 1].slug}`);
  };
  const onNext = () => {
    if (currentIndex < mainCaseStudies.length - 1)
      navigate(`/case/${mainCaseStudies[currentIndex + 1].slug}`);
  };

  const sharedNav = {
    onWorksClick: () => navigate("/works"),
    onAboutClick: () => navigate("/about"),
    onBlogClick: () => navigate("/blog"),
  };

  const inner =
    cs.id === 1 ? (
      <DriveeCaseStudy key={cs.id} study={cs} theme={theme} onBack={onBack} {...sharedNav} />
    ) : cs.id === 4 ? (
      <LeadFollowUpCaseStudy key={cs.id} study={cs} theme={theme} onBack={onBack} {...sharedNav} />
    ) : cs.id === 2 ? (
      <SharifLIMSCaseStudy key={cs.id} study={cs} theme={theme} onBack={onBack} {...sharedNav} />
    ) : (
      <CaseStudyPage
        key={cs.id}
        study={cs}
        theme={theme}
        lang="fa"
        onBack={onBack}
        onPrev={onPrev}
        onNext={onNext}
        onSubCaseStudyClick={(id) => {
          const sub = csData.find((c) => c.id === id);
          if (sub) navigate(`/case/${sub.slug}`);
        }}
        hasPrev={currentIndex > 0}
        hasNext={currentIndex < mainCaseStudies.length - 1}
        {...sharedNav}
      />
    );

  return (
    <div
      className="flex h-screen flex-col"
      style={{ fontFamily: "'Vazirmatn', sans-serif", backgroundColor: theme.bg }}
    >
      <div className="flex-1 overflow-y-auto">{inner}</div>
    </div>
  );
}

/* ── About route ── */
function AboutRoute() {
  const navigate = useNavigate();
  const theme = themes[0];
  return (
    <PageShell themeIndex={0}>
      <AboutPage
        theme={theme}
        lang="fa"
        onBack={() => navigate("/")}
        onWorksClick={() => navigate("/works")}
        onBlogClick={() => navigate("/blog")}
      />
    </PageShell>
  );
}

/* ── Works route ── */
function WorksRoute() {
  const navigate = useNavigate();
  const theme = themes[0];
  return (
    <PageShell themeIndex={0}>
      <WorksPage
        theme={theme}
        onBack={() => navigate("/")}
        onAboutClick={() => navigate("/about")}
        onBlogClick={() => navigate("/blog")}
      />
    </PageShell>
  );
}

export const router = createBrowserRouter(
  [
    { path: "/", Component: PortfolioPage },
    { path: "/case/:slug", Component: CaseStudyRoute },
    { path: "/about", Component: AboutRoute },
    { path: "/works", Component: WorksRoute },
    {
      path: "/blog",
      lazy: async () => ({
        Component: (await import("./components/blog/BlogIndexPage")).BlogIndexPage,
      }),
    },
    {
      path: "/blog/:slug",
      lazy: async () => ({
        Component: (await import("./components/blog/BlogPostPage")).BlogPostPage,
      }),
    },
    {
      path: "/admin",
      lazy: async () => ({
        Component: (await import("./components/admin/AdminAuthBoundary")).AdminAuthBoundary,
      }),
      children: [
        {
          path: "login",
          lazy: async () => ({
            Component: (await import("./components/admin/AdminLoginPage")).AdminLoginPage,
          }),
        },
        {
          lazy: async () => ({
            Component: (await import("./components/admin/ProtectedAdminRoute")).ProtectedAdminRoute,
          }),
          children: [
            {
              lazy: async () => ({
                Component: (await import("./components/admin/AdminLayout")).AdminLayout,
              }),
              children: [
                {
                  index: true,
                  lazy: async () => ({
                    Component: (await import("./components/admin/AdminDashboardPage")).AdminDashboardPage,
                  }),
                },
                {
                  path: "posts",
                  lazy: async () => ({
                    Component: (await import("./components/admin/AdminPostsPage")).AdminPostsPage,
                  }),
                },
                {
                  path: "posts/new",
                  lazy: async () => ({
                    Component: (await import("./components/admin/AdminPostEditorPage")).AdminPostEditorPage,
                  }),
                },
                {
                  path: "posts/:id/edit",
                  lazy: async () => ({
                    Component: (await import("./components/admin/AdminPostEditorPage")).AdminPostEditorPage,
                  }),
                },
                {
                  path: "media",
                  lazy: async () => ({
                    Component: (await import("./components/admin/AdminMediaPage")).AdminMediaPage,
                  }),
                },
                {
                  path: "settings",
                  lazy: async () => ({
                    Component: (await import("./components/admin/AdminSettingsPage")).AdminSettingsPage,
                  }),
                },
              ],
            },
            {
              path: "posts/:id/preview",
              lazy: async () => ({
                Component: (await import("./components/admin/AdminPostPreviewPage")).AdminPostPreviewPage,
              }),
            },
          ],
        },
      ],
    },
    { path: "*", Component: PortfolioPage },
  ],
  {
    future: {
      v7_relativeSplatPath: true,
      v7_fetcherPersist: true,
      v7_normalizeFormMethod: true,
      v7_partialHydration: true,
      v7_skipActionErrorRevalidation: true,
    },
  }
);
