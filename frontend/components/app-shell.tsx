"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { GhostButton } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";

const nav = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/tasks", label: "Tasks" },
  { href: "/assistant", label: "AI Assistant" },
  { href: "/reminders", label: "Reminders" },
  { href: "/analytics", label: "Analytics" },
  { href: "/settings", label: "Settings" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  return (
    <div className="flex min-h-screen bg-[radial-gradient(ellipse_at_top,_#1e1b4b_0%,_#020617_55%,_#020617_100%)] text-zinc-100">
      <aside className="hidden w-64 flex-col border-r border-white/10 bg-black/20 p-4 backdrop-blur-xl md:flex">
        <div className="mb-8 px-2">
          <div className="text-xs uppercase tracking-[0.2em] text-violet-300/80">NeuronOS</div>
          <div className="mt-1 text-lg font-semibold">Productivity OS</div>
        </div>
        <nav className="flex flex-1 flex-col gap-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-xl px-3 py-2 text-sm transition",
                pathname === item.href
                  ? "bg-white/10 text-white"
                  : "text-zinc-400 hover:bg-white/5 hover:text-zinc-100"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto space-y-2 border-t border-white/10 pt-4">
          <div className="truncate px-2 text-xs text-zinc-400">{user?.email}</div>
          <GhostButton
            className="w-full"
            type="button"
            onClick={() => {
              logout();
              router.push("/login");
            }}
          >
            Sign out
          </GhostButton>
        </div>
      </aside>
      <div className="flex min-h-screen flex-1 flex-col">
        <header className="flex items-center justify-between gap-3 border-b border-white/10 bg-black/10 px-4 py-3 backdrop-blur md:px-8">
          <div className="flex flex-1 items-center gap-2 md:hidden">
            <span className="text-sm font-semibold">NeuronOS</span>
          </div>
          <div className="hidden flex-1 items-center md:flex">
            <div className="relative max-w-xl flex-1">
              <input
                placeholder="Search tasks, docs, chats…"
                className="w-full rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm outline-none placeholder:text-zinc-500"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden text-sm text-zinc-400 md:inline">{user?.name}</span>
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 ring-2 ring-white/10" />
          </div>
        </header>
        <main className="flex-1 px-4 py-6 md:px-8">{children}</main>
      </div>
    </div>
  );
}
