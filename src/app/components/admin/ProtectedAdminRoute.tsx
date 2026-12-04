import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAdminAuth } from "../../contexts/AdminAuthContext";

export function ProtectedAdminRoute() {
  const { isLoading, isAdmin, session } = useAdminAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0d0d0d] text-[#808080]">
        در حال بررسی دسترسی…
      </div>
    );
  }

  if (!session || !isAdmin) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}
