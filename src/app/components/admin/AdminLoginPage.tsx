import { useState, type FormEvent } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import {
  AdminSignInError,
  useAdminAuth,
} from "../../contexts/AdminAuthContext";
import { ADMIN, AdminCard, FieldLabel, adminInputClass } from "./AdminPrimitives";

export function AdminLoginPage() {
  const { signIn, setup, session, isAdmin, isLoading, needsSetup } = useAdminAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  if (!isLoading && session && isAdmin) return <Navigate to="/admin" replace />;

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      if (needsSetup) {
        if (password !== passwordConfirmation) {
          setError("تکرار رمز عبور با رمز انتخابی یکسان نیست.");
          return;
        }
        await setup(email.trim(), password);
      } else {
        await signIn(email.trim(), password);
      }
      const from = (location.state as { from?: string } | null)?.from ?? "/admin";
      navigate(from, { replace: true });
    } catch (cause) {
      if (cause instanceof AdminSignInError && cause.code === "PASSWORD_TOO_SHORT") {
        setError("رمز عبور باید حداقل ۸ نویسه داشته باشد.");
      } else if (
        cause instanceof AdminSignInError &&
        cause.code === "STORAGE_UNAVAILABLE"
      ) {
        setError("ذخیره‌سازی محلی مرورگر در دسترس نیست. تنظیمات حریم خصوصی را بررسی کنید.");
      } else if (
        cause instanceof AdminSignInError &&
        cause.code === "ACCOUNT_EXISTS"
      ) {
        setError("حساب مدیر قبلاً ساخته شده است؛ با اطلاعات همان حساب وارد شوید.");
      } else {
        setError("ایمیل یا رمز عبور صحیح نیست.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main
      dir="rtl"
      className="flex min-h-screen items-center justify-center px-5 py-12"
      style={{ background: ADMIN.bg, color: ADMIN.text, fontFamily: "'Vazirmatn', sans-serif" }}
    >
      <AdminCard className="w-full max-w-md p-7">
        <div
          className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl"
          style={{ background: "rgba(119,146,255,.12)", color: ADMIN.accent }}
        >
          <LockKeyhole className="h-5 w-5" />
        </div>
        <h1 className="text-2xl font-bold">
          {isLoading
            ? "در حال آماده‌سازی…"
            : needsSetup
              ? "راه‌اندازی حساب مدیر"
              : "ورود به بخش پروژه‌های ویژه"}
        </h1>
        <p className="mt-2 text-sm leading-7" style={{ color: ADMIN.muted }}>
          {needsSetup
            ? "برای این مرورگر یک حساب مدیر بسازید. اطلاعات ورود فقط روی همین دستگاه نگهداری می‌شود."
            : "این بخش فقط برای افرادی که مجوز آن‌ها توسط حسین صادر شده قابل دسترس است."}
        </p>

        <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
          <div>
            <FieldLabel htmlFor="admin-email">ایمیل مدیر</FieldLabel>
            <input
              id="admin-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={adminInputClass}
              style={{ borderColor: ADMIN.border }}
            />
          </div>
          <div>
            <FieldLabel htmlFor="admin-password">رمز عبور</FieldLabel>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                autoComplete={needsSetup ? "new-password" : "current-password"}
                required
                minLength={needsSetup ? 8 : undefined}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className={`${adminInputClass} pl-11`}
                style={{ borderColor: ADMIN.border }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "مخفی‌کردن رمز" : "نمایش رمز"}
                className="absolute left-3 top-1/2 -translate-y-1/2"
                style={{ color: ADMIN.muted }}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          {needsSetup && (
            <div>
              <FieldLabel htmlFor="admin-password-confirmation">تکرار رمز عبور</FieldLabel>
              <input
                id="admin-password-confirmation"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                minLength={8}
                value={passwordConfirmation}
                onChange={(event) => setPasswordConfirmation(event.target.value)}
                className={adminInputClass}
                style={{ borderColor: ADMIN.border }}
              />
            </div>
          )}
          {error && (
            <div
              className="rounded-lg px-3 py-2 text-xs leading-6"
              style={{ background: "rgba(239,119,119,.1)", color: ADMIN.danger }}
            >
              {error}
            </div>
          )}
          <button
            type="submit"
            disabled={submitting || isLoading}
            className="h-11 w-full rounded-lg font-semibold disabled:opacity-50"
            style={{ background: ADMIN.accent, color: "#fff" }}
          >
            {submitting
              ? needsSetup
                ? "در حال ساخت حساب…"
                : "در حال ورود…"
              : needsSetup
                ? "ساخت حساب و ورود"
                : "ورود"}
          </button>
        </form>
      </AdminCard>
    </main>
  );
}
