import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import type { Role } from "../types/models";
export function ProtectedRoute() {
  const { user, loading } = useAuth();
  return loading ? (
    <div className="loading">Učitavanje…</div>
  ) : user ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace />
  );
}
export function RoleGuard({ role }: { role: Role }) {
  const { user } = useAuth();
  return user?.uloga === role ? (
    <Outlet />
  ) : (
    <Navigate to={user?.uloga === "ADMIN" ? "/dashboard" : "/karton"} replace />
  );
}
