import { createClient } from "jsr:@supabase/supabase-js@2.49.8";

export const adminClient = () =>
  createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
  );

export async function requireAdmin(c: any) {
  const authorization = c.req.header("Authorization") ?? "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  if (!token) {
    return { error: c.json({ data: null, error: { code: "UNAUTHORIZED", message: "ورود به حساب مدیر الزامی است." } }, 401) };
  }

  const { data, error } = await adminClient().auth.getUser(token);
  if (error || !data.user) {
    console.log("CMS auth verification failed:", error?.message ?? "No user");
    return { error: c.json({ data: null, error: { code: "UNAUTHORIZED", message: "نشست شما منقضی یا نامعتبر است." } }, 401) };
  }

  const adminEmail = (Deno.env.get("CMS_ADMIN_EMAIL") ?? "").trim().toLowerCase();
  const userEmail = (data.user.email ?? "").trim().toLowerCase();
  if (!adminEmail || userEmail !== adminEmail) {
    return { error: c.json({ data: null, error: { code: "FORBIDDEN", message: "این حساب اجازه دسترسی به CMS را ندارد." } }, 403) };
  }

  return { user: data.user };
}
