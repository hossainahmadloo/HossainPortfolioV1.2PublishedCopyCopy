import { Outlet } from "react-router-dom";
import { AdminAuthProvider } from "../../contexts/AdminAuthContext";

export function AdminAuthBoundary() {
  return (
    <AdminAuthProvider>
      <Outlet />
    </AdminAuthProvider>
  );
}
