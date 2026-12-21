import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { ProtectedRoute, RoleGuard } from "./guards";
import { WorkspaceLayout } from "../layouts/WorkspaceLayout";
import { LoginPage } from "../features/auth/pages/LoginPage";
import { DashboardPage } from "../features/dashboard/pages/DashboardPage";
import { WorkersPage } from "../features/workers/pages/WorkersPage";
import { WorkerDetailsPage } from "../features/workers/pages/WorkerDetailsPage";
import { PaymentsPage } from "../features/payments/pages/PaymentsPage";
import { DepartmentsPage } from "../features/departments/pages/DepartmentsPage";
import { JobPositionsPage } from "../features/jobPositions/pages/JobPositionsPage";
import { LanguagesPage } from "../features/languages/pages/LanguagesPage";
import { CertificatesPage } from "../features/certificates/pages/CertificatesPage";
import { ReportsPage } from "../features/reports/pages/ReportsPage";
import { AnomaliesPage } from "../features/anomalies/pages/AnomaliesPage";
import { UsersPage } from "../features/users/pages/UsersPage";
import { AuditPage } from "../features/audit/pages/AuditPage"; 
import { useAuth } from "../context/AuthContext";
function Home() {
  const { user } = useAuth();
  return (
    <Navigate to={user?.uloga === "ADMIN" ? "/dashboard" : "/karton"} replace />
  );
}
export function Router() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<WorkspaceLayout />}>
            <Route index element={<Home />} />
            <Route path="isplate" element={<PaymentsPage />} />
            <Route path="certifikati" element={<CertificatesPage />} />
            <Route element={<RoleGuard role="ADMIN" />}>
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="radnici" element={<WorkersPage />} />
              <Route path="radnici/:id" element={<WorkerDetailsPage />} />
              <Route path="odjeljenja" element={<DepartmentsPage />} />
              <Route path="radna-mjesta" element={<JobPositionsPage />} />
              <Route path="jezici" element={<LanguagesPage />} />
              <Route path="izvjestaji" element={<ReportsPage />} />
              <Route path="anomalije" element={<AnomaliesPage />} />
              <Route path="korisnici" element={<UsersPage />} />
              <Route path="log" element={<AuditPage />} />
            </Route>
            <Route element={<RoleGuard role="RADNIK" />}>
              <Route path="karton" element={<WorkerDetailsPage />} />
            </Route>
            <Route path="*" element={<Home />} />
          </Route>
        </Route>
      </Routes>
    </HashRouter>
  );
}
