import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { User } from "../types/models";
import { getToken, setToken } from "../api/client";
import { authService } from "../features/auth/services/auth.service";
interface AuthState {
  user: User | null; 
  loading: boolean;
  login: (name: string, password: string) => Promise<void>;
  logout: () => void;
}
const Context = createContext<AuthState | null>(null);
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null),
    [loading, setLoading] = useState(!!getToken());
  useEffect(() => {
    let active = true;
    if (getToken())
      authService
        .me()
        .then((u) => {
          if (active) setUser(u);
        })
        .catch(() => {
          setToken(null);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    const expired = () => setUser(null);
    window.addEventListener("atlantic:expired", expired);
    return () => {
      active = false;
      window.removeEventListener("atlantic:expired", expired);
    };
  }, []);
  async function login(name: string, password: string) {
    const result = await authService.login(name, password);
    setToken(result.access_token);
    setUser(result.user);
  }
  function logout() {
    setToken(null);
    setUser(null);
  }
  return (
    <Context.Provider value={{ user, loading, login, logout }}>
      {children}
    </Context.Provider>
  );
}
export function useAuth() {
  const value = useContext(Context);
  if (!value) throw Error("AuthProvider nedostaje");
  return value;
}
