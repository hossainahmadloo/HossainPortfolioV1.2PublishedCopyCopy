import { Outlet } from "react-router-dom";
import { AdminAuthProvider } from "../../contexts/AdminAuthContext";

export function AdminAuthShell() {
  return (
    <AdminAuthProvider>
      <Outlet />
    </AdminAuthProvider>
  );
}
