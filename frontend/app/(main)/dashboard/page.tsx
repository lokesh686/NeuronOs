"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";

import { Card, CardTitle } from "@/components/ui/card";
import { api } from "@/lib/api";

type Analytics = {
  total_tasks: number;
  completed_tasks: number;
  overdue_tasks: number;
  upcoming_reminders: number;
  productivity_score: number;
  recent_chats: number;
};

export default function DashboardPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["analytics"],
    queryFn: async () => (await api.get<Analytics>("/api/analytics/dashboard")).data,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Your productivity hub — tasks, AI, and reminders in one place.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardTitle>Productivity score</CardTitle>
          <div className="mt-3 text-3xl font-semibold text-white">
            {isLoading ? "—" : data?.productivity_score ?? 0}
          </div>
          <p className="mt-1 text-xs text-zinc-500">Blended from completion and overdue load.</p>
        </Card>
        <Card>
          <CardTitle>Tasks</CardTitle>
          <div className="mt-3 text-3xl font-semibold text-white">
            {isLoading ? "—" : `${data?.completed_tasks ?? 0}/${data?.total_tasks ?? 0}`}
          </div>
          <p className="mt-1 text-xs text-zinc-500">Completed vs total</p>
        </Card>
        <Card>
          <CardTitle>Overdue</CardTitle>
          <div className="mt-3 text-3xl font-semibold text-rose-300">
            {isLoading ? "—" : data?.overdue_tasks ?? 0}
          </div>
          <p className="mt-1 text-xs text-zinc-500">Past deadline, not done</p>
        </Card>
        <Card>
          <CardTitle>Upcoming reminders</CardTitle>
          <div className="mt-3 text-3xl font-semibold text-violet-200">
            {isLoading ? "—" : data?.upcoming_reminders ?? 0}
          </div>
          <p className="mt-1 text-xs text-zinc-500">Scheduled ahead</p>
        </Card>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardTitle>Quick actions</CardTitle>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/tasks"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10"
            >
              Open tasks
            </Link>
            <Link
              href="/assistant"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10"
            >
              Ask AI
            </Link>
            <Link
              href="/reminders"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10"
            >
              New reminder
            </Link>
          </div>
        </Card>
        <Card>
          <CardTitle>AI sessions</CardTitle>
          <p className="mt-3 text-2xl font-semibold">{isLoading ? "—" : data?.recent_chats ?? 0}</p>
          <p className="mt-2 text-xs text-zinc-500">Stored assistant turns (MVP).</p>
        </Card>
      </div>
    </div>
  );
}
