import { Navigate } from "react-router-dom";
import { useMe } from "@/hooks/authHooks";
import { useSessionGate } from "@/hooks/useSessionGate";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { checking } = useSessionGate();
  const me = useMe(!checking);

  if (checking || me.isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (me.isError) return <Navigate to="/login" replace />;

  return <>{children}</>;
}
