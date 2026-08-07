"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  ApiError,
  clearToken,
  getCurrentUser,
  getToken,
  login as loginRequest,
  register as registerRequest,
  setToken,
  type AuthUser,
  type LoginInput,
  type RegisterInput,
} from "@/lib/api";

type AuthContextValue = {
  user: AuthUser | null;
  loading: boolean;
  login: (input: LoginInput) => Promise<void>;
  register: (input: RegisterInput) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function restoreSession() {
      await Promise.resolve();
      if (getToken()) {
        try {
          const currentUser = await getCurrentUser();
          if (active) {
            setUser(currentUser);
          }
        } catch (error) {
          if (error instanceof ApiError && error.status === 401) {
            clearToken();
          }
        }
      }
      if (active) {
        setLoading(false);
      }
    }

    void restoreSession();
    return () => {
      active = false;
    };
  }, []);

  async function login(input: LoginInput) {
    const response = await loginRequest(input);
    setToken(response.token);
    setUser(response.user);
  }

  async function register(input: RegisterInput) {
    const response = await registerRequest(input);
    setToken(response.token);
    setUser(response.user);
  }

  function logout() {
    clearToken();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}