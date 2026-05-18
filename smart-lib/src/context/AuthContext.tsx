import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Role = "admin" | "user";
export type User = {
  id: string;
  username: string;
  email: string;
  mobile?: string;
  role: Role;
  avatarColor: string;
};

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  login: (identifier: string, password: string) => Promise<User>;
  loginAdmin: (email: string, password: string) => Promise<User>;
  signup: (data: { username: string; email: string; mobile: string; password: string }) => Promise<User>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);
const STORAGE_KEY = "smartlib.session";
const ADMIN_KEY = "smartlib.adminCreds";

function getAdminCreds() {
  if (typeof window === "undefined") return { email: "admin@56", password: "admin@5656" };
  try {
    const raw = localStorage.getItem(ADMIN_KEY);
    if (raw) return JSON.parse(raw) as { email: string; password: string };
  } catch {}
  return { email: "admin@56", password: "admin@5656" };
}

export function setAdminCreds(email: string, password: string) {
  localStorage.setItem(ADMIN_KEY, JSON.stringify({ email, password }));
}

const avatarColors = ["from-violet-500 to-fuchsia-500", "from-cyan-500 to-blue-600", "from-emerald-500 to-teal-600"];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {}
    setLoading(false);
  }, []);

  const persist = (u: User | null) => {
    setUser(u);
    if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else localStorage.removeItem(STORAGE_KEY);
  };

  const login: AuthContextValue["login"] = async (identifier, password) => {
    await new Promise((r) => setTimeout(r, 350));
    if (!identifier || password.length < 4) throw new Error("Invalid credentials");
    const u: User = {
      id: "u-" + Math.random().toString(36).slice(2, 8),
      username: identifier.split("@")[0] || identifier,
      email: identifier.includes("@") ? identifier : `${identifier}@smartlib.app`,
      role: "user",
      avatarColor: avatarColors[0],
    };
    persist(u);
    return u;
  };

  const loginAdmin: AuthContextValue["loginAdmin"] = async (email, password) => {
    await new Promise((r) => setTimeout(r, 350));
    const creds = getAdminCreds();
    if (email !== creds.email || password !== creds.password) {
      throw new Error("Invalid admin credentials");
    }
    const u: User = {
      id: "admin",
      username: "Administrator",
      email,
      role: "admin",
      avatarColor: avatarColors[1],
    };
    persist(u);
    return u;
  };

  const signup: AuthContextValue["signup"] = async (data) => {
    await new Promise((r) => setTimeout(r, 400));
    const u: User = {
      id: "u-" + Math.random().toString(36).slice(2, 8),
      username: data.username,
      email: data.email,
      mobile: data.mobile,
      role: "user",
      avatarColor: avatarColors[2],
    };
    persist(u);
    return u;
  };

  const logout = () => persist(null);

  return (
    <AuthContext.Provider value={{ user, loading, login, loginAdmin, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export { getAdminCreds };