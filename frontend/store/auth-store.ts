"use client";

import { create } from "zustand";

import { setStoredToken } from "@/lib/api";

type User = { id: string; name: string; email: string; created_at: string };

type AuthState = {
  token: string | null;
  user: User | null;
  hydrated: boolean;
  setSession: (token: string, user: User | null) => void;
  logout: () => void;
  setHydrated: (v: boolean) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  hydrated: false,
  setSession: (token, user) => {
    setStoredToken(token);
    set({ token, user });
  },
  logout: () => {
    setStoredToken(null);
    set({ token: null, user: null });
  },
  setHydrated: (v) => set({ hydrated: v }),
}));
