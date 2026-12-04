import {
  BookOpen,
  ExternalLink,
  FileText,
  Images,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  X,
} from "lucide-react";
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAdminAuth } from "../../contexts/AdminAuthContext";
import { ADMIN } from "./AdminPrimitives";

const NAV = [
  { to: "/admin", end: true, label: "داشبورد", icon: LayoutDashboard },
  { to: "/admin/posts", label: "مقالات", icon: FileText },
  { to: "/admin/media", label: "رسانه", icon: Images },
  { to: "/admin/settings", label: "تنظیمات", icon: Settings },
];

function Sidebar({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const { signOut, user } = useAdminAuth();
  const navigate = useNavigate();

  return (
    <div className="flex h-full flex-col p-4">
      <div className="mb-7 flex items-center gap-3 px-2">
        <div
          className="flex h-9 w-9 items-center justify-center rounded-lg"
          style={{ background: ADMIN.accent, color: "#fff" }}
        >
          <BookOpen className="h-4 w-4" />
        </div>
        <div>
          <div className="text-sm font-bold">Blog Studio</div>
          <div className="text-[10px]" style={{ color: ADMIN.muted }}>مدیریت محتوا</div>
        </div>
      </div>
      <nav className="space-y-1">
        {NAV.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onNavigate}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm"
              style={({ isActive }) => ({
                color: isActive ? "#fff" : ADMIN.muted,
                background: isActive ? "rgba(119,146,255,.12)" : "transparent",
                border: isActive ? "1px solid rgba(119,146,255,.24)" : "1px solid transparent",
              })}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
      <div className="mt-auto space-y-2">
        <button
          type="button"
          onClick={() => {
            navigate("/blog");
            onNavigate?.();
          }}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm"
          style={{ color: ADMIN.muted }}
        >
          <ExternalLink className="h-4 w-4" />
          مشاهده بلاگ
        </button>
        <button
          type="button"
          onClick={() => void signOut()}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm"
          style={{ color: ADMIN.danger }}
        >
          <LogOut className="h-4 w-4" />
          خروج
        </button>
        <div className="truncate border-t px-3 pt-3 text-[10px]" style={{ borderColor: ADMIN.border, color: ADMIN.muted }}>
          {user?.email}
        </div>
      </div>
    </div>
  );
}

export function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div
      dir="rtl"
      className="min-h-screen"
      style={{ background: ADMIN.bg, color: ADMIN.text, fontFamily: "'Vazirmatn', sans-serif" }}
    >
      <aside
        className="fixed inset-y-0 right-0 z-40 hidden w-60 border-l lg:block"
        style={{ background: ADMIN.panelAlt, borderColor: ADMIN.border }}
      >
        <Sidebar />
      </aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="بستن منو"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-black/70"
          />
          <aside className="absolute inset-y-0 right-0 w-72" style={{ background: ADMIN.panelAlt }}>
            <button
              type="button"
              aria-label="بستن"
              onClick={() => setMobileOpen(false)}
              className="absolute left-4 top-4"
            >
              <X className="h-5 w-5" />
            </button>
            <Sidebar onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}
      <header
        className="sticky top-0 z-30 flex h-16 items-center border-b px-5 lg:mr-60"
        style={{ background: "rgba(13,13,13,.92)", borderColor: ADMIN.border, backdropFilter: "blur(16px)" }}
      >
        <button
          type="button"
          aria-label="بازکردن منو"
          className="lg:hidden"
          onClick={() => setMobileOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </button>
        <span className="mr-3 text-xs" style={{ color: ADMIN.muted }}>پنل مدیریت وبلاگ</span>
      </header>
      <div className="lg:mr-60">
        <Outlet />
      </div>
    </div>
  );
}
