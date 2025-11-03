import { Navigate } from "react-router-dom";
import { hasAccessToken } from "@/utils/auth";
import { LoginForm } from "@/components/LoginForm";

export function LoginPage() {
  // Redirect to dashboard if already authenticated
  if (hasAccessToken()) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <LoginForm />
    </div>
  );
}
