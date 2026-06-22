"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { api, setStoredToken } from "@/lib/api";
import { useAuthStore } from "@/store/auth-store";

export default function SignupPage() {
  const router = useRouter();
  const setSession = useAuthStore((s) => s.setSession);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setPending(true);
    try {
      const { data: tok } = await api.post<{ access_token: string }>("/api/auth/signup", {
        name,
        email,
        password,
      });
      setStoredToken(tok.access_token);
      const { data: user } = await api.get("/api/auth/me");
      setSession(tok.access_token, user);
      router.replace("/dashboard");
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ??
        "Could not create account.";
      setError(String(msg));
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(ellipse_at_top,_#1e1b4b_0%,_#020617_55%,_#020617_100%)] px-4 py-12 text-zinc-100">
      <Card className="w-full max-w-md">
        <CardTitle>Create account</CardTitle>
        <p className="mt-2 text-sm text-zinc-400">Start your NeuronOS workspace.</p>
        <form className="mt-6 space-y-3" onSubmit={onSubmit}>
          <Input required placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
          <Input type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input
            type="password"
            required
            minLength={8}
            placeholder="Password (min 8 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <p className="text-sm text-rose-300">{error}</p>}
          <Button className="w-full" type="submit" disabled={pending}>
            {pending ? "Creating…" : "Sign up"}
          </Button>
        </form>
        <p className="mt-4 text-center text-sm text-zinc-500">
          Already have an account?{" "}
          <Link className="text-violet-300 hover:underline" href="/login">
            Sign in
          </Link>
        </p>
      </Card>
    </div>
  );
}
