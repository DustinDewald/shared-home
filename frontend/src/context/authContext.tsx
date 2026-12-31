import type { AuthContextType } from "../types/auth.types";
import { createContext, useContext } from "react";

export const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth muss innerhalb eine AuthProviders verwendet werden.');
  }

  return context;
}