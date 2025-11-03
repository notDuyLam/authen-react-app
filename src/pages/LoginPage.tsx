import { Navigate } from "react-router-dom";
import { getAccessToken } from "@/lib/authStorage";
import { LoginForm } from "@/components/LoginForm";

export function LoginPage() {
  // Redirect to dashboard if already authenticated
  if (getAccessToken()) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md space-y-4">
        <div className="rounded-md border border-blue-200 bg-blue-50 p-4 text-sm text-blue-700">
          <p className="font-medium">Demo account (for testing)</p>
          <div className="mt-2 grid gap-1">
            <p>
              Email: <span className="font-mono">demo@example.com</span>
            </p>
            <p>
              Password: <span className="font-mono">password123</span>
            </p>
          </div>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
