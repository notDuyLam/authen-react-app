import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import { hasAccessToken } from "@/utils/auth";

interface AuthContextType {
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(hasAccessToken());

  // Check authentication status on mount
  useEffect(() => {
    setIsAuthenticated(hasAccessToken());
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
