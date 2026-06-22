"use client";

import { useQuery } from "@tanstack/react-query";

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

export default function AnalyticsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["analytics"],
    queryFn: async () => (await api.get<Analytics>("/api/analytics/dashboard")).data,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Analytics</h1>
        <p className="mt-1 text-sm text-zinc-400">MVP metrics from tasks, reminders, and AI usage.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {[
          ["Productivity score", data?.productivity_score],
          ["Tasks completed", data?.completed_tasks],
          ["Total tasks", data?.total_tasks],
          ["Overdue", data?.overdue_tasks],
          ["Upcoming reminders", data?.upcoming_reminders],
          ["AI messages stored", data?.recent_chats],
        ].map(([label, value]) => (
          <Card key={String(label)}>
            <CardTitle>{label}</CardTitle>
            <div className="mt-3 text-3xl font-semibold text-white">{isLoading ? "—" : value ?? 0}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}
