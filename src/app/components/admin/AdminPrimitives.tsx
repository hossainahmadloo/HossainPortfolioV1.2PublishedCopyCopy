import type { ReactNode } from "react";

export const ADMIN = {
  bg: "#0d0d0d",
  panel: "#151515",
  panelAlt: "#101010",
  border: "#282828",
  text: "#f0f0f0",
  muted: "#858585",
  accent: "#7792ff",
  danger: "#ef7777",
  success: "#82c99a",
};

export function AdminCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl ${className}`}
      style={{ background: ADMIN.panel, border: `1px solid ${ADMIN.border}` }}
    >
      {children}
    </div>
  );
}

export function FieldLabel({
  children,
  htmlFor,
}: {
  children: ReactNode;
  htmlFor?: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block"
      style={{ color: ADMIN.muted, fontSize: "12px", fontWeight: 600 }}
    >
      {children}
    </label>
  );
}

export const adminInputClass =
  "h-11 w-full rounded-lg border bg-[#101010] px-3 text-sm text-[#f0f0f0] outline-none transition focus:border-[#7792ff] focus:ring-2 focus:ring-[#7792ff]/20";

export const adminTextareaClass =
  "min-h-24 w-full resize-y rounded-lg border bg-[#101010] px-3 py-3 text-sm leading-7 text-[#f0f0f0] outline-none transition focus:border-[#7792ff] focus:ring-2 focus:ring-[#7792ff]/20";

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; color: string; bg: string }> = {
    draft: { label: "پیش‌نویس", color: "#b8c5ff", bg: "rgba(119,146,255,.12)" },
    published: { label: "منتشرشده", color: ADMIN.success, bg: "rgba(130,201,154,.12)" },
    scheduled: { label: "زمان‌بندی‌شده", color: "#e5bd75", bg: "rgba(229,189,117,.12)" },
    archived: { label: "آرشیو", color: "#aaa", bg: "rgba(255,255,255,.08)" },
    trashed: { label: "زباله‌دان", color: ADMIN.danger, bg: "rgba(239,119,119,.12)" },
  };
  const item = map[status] ?? map.draft;
  return (
    <span
      className="inline-flex rounded-full px-2.5 py-1"
      style={{ color: item.color, background: item.bg, fontSize: "10px", fontWeight: 700 }}
    >
      {item.label}
    </span>
  );
}
