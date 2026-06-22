"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState } from "react";

import { api } from "@/lib/api";
import { useAuthStore } from "@/store/auth-store";

function AuthBootstrap() {
  const setHydrated = useAuthStore((s) => s.setHydrated);
  const setSession = useAuthStore((s) => s.setSession);

  useEffect(() => {
    const run = async () => {
      const t = typeof window !== "undefined" ? window.localStorage.getItem("neuron_token") : null;
      if (!t) {
        setHydrated(true);
        return;
      }
      try {
        const { data } = await api.get("/api/auth/me", {
          headers: { Authorization: `Bearer ${t}` },
        });
        setSession(t, data);
      } catch {
        useAuthStore.getState().logout();
      } finally {
        setHydrated(true);
      }
    };
    void run();
  }, [setHydrated, setSession]);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [client] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={client}>
      <AuthBootstrap />
      {children}
    </QueryClientProvider>
  );
}
