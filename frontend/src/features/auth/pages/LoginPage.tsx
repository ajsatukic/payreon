import { Navigate } from "react-router-dom";
import { LoaderCircle } from "lucide-react";
import { AuthLayout } from "../../../layouts/AuthLayout";
import { LoginForm } from "../components/LoginForm";
import { useLogin } from "../hooks/useLogin";

export function LoginPage() {
  const { user, loading, busy, error, signIn } = useLogin();

  if (loading) return <AuthLayout>
    <div className="payreon-login-loading" role="status"><LoaderCircle size={25} className="payreon-spinner"/> Učitavanje…</div>
  </AuthLayout>;

  if (user) return <Navigate to={user.uloga === "ADMIN" ? "/dashboard" : "/karton"} replace/>;

  return (
    <AuthLayout>
      <LoginForm busy={busy} error={error} onLogin={signIn}/>
    </AuthLayout>
  );
}
