import { createContext, useContext, useEffect, useState } from "react";
import { getMe } from "../api/auth";

type User = {
  id: number;
  username: string;
  groups: string[];
};

type AuthContextType = {
  isAuth: boolean;
  user: User | null;
  isAdmin: boolean;
  loading: boolean;
  loginUser: (access: string, refresh: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const isAuth = !!localStorage.getItem("access");
  const isAdmin = !!user?.groups?.includes("Admin");

  useEffect(() => {
    if (isAuth) {
      setLoading(true);
      getMe()
        .then((u) => setUser(u))
        .catch(() => logout())
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const loginUser = (access: string, refresh: string) => {
    localStorage.setItem("access", access);
    localStorage.setItem("refresh", refresh);
    setLoading(true);
    getMe()
      .then(setUser)
      .finally(() => setLoading(false));
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ isAuth, user, isAdmin, loading, loginUser, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("AuthContext missing");
  return ctx;
};

