"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/input";
import { api } from "@/lib/api";

export default function SettingsPage() {
  const qc = useQueryClient();
  const [goal, setGoal] = useState("Ship NeuronOS MVP with auth, tasks, AI chat, and reminders.");
  const [days, setDays] = useState(14);

  const plan = useMutation({
    mutationFn: async () => {
      const { data } = await api.post<{ plan_markdown: string; suggested_tasks: string[] }>(
        "/api/ai/plan",
        { goal, horizon_days: days }
      );
      return data;
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["tasks"] });
      void qc.invalidateQueries({ queryKey: ["analytics"] });
    },
  });

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-zinc-400">AI planner creates tasks from your goal (MVP).</p>
      </div>
      <Card>
        <CardTitle>AI planner</CardTitle>
        <div className="mt-4 space-y-3">
          <label className="text-xs text-zinc-500">Horizon (days)</label>
          <input
            type="number"
            min={1}
            max={365}
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
          />
          <Textarea value={goal} onChange={(e) => setGoal(e.target.value)} />
          <Button type="button" disabled={plan.isPending} onClick={() => plan.mutate()}>
            {plan.isPending ? "Planning…" : "Generate plan & tasks"}
          </Button>
        </div>
      </Card>
      {plan.data?.plan_markdown && (
        <Card>
          <CardTitle>Latest plan</CardTitle>
          <pre className="mt-3 whitespace-pre-wrap text-sm text-zinc-300">{plan.data.plan_markdown}</pre>
        </Card>
      )}
    </div>
  );
}
