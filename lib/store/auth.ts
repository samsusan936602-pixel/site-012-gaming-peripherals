import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User { id: string; email: string; name: string; }

interface AuthState {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isLoading: false,
      login: async (email, password) => {
        set({ isLoading: true });
        try {
          const res = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
          const data = await res.json();
          if (data.user) { set({ user: data.user, isLoading: false }); return true; }
        } catch {}
        set({ isLoading: false });
        return false;
      },
      register: async (name, email, password) => {
        set({ isLoading: true });
        try {
          const res = await fetch("/api/auth/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, password }) });
          const data = await res.json();
          if (data.user) { set({ user: data.user, isLoading: false }); return true; }
        } catch {}
        set({ isLoading: false });
        return false;
      },
      logout: () => {
        fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
        set({ user: null });
      },
    }),
    { name: "gameforge-auth" }
  )
);