"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

import { Button, GhostButton } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";

type Reminder = {
  id: string;
  reminder_time: string;
  reminder_type: string;
  sent: boolean;
  title: string | null;
};

export default function RemindersPage() {
  const qc = useQueryClient();
  const [title, setTitle] = useState("");
  const [when, setWhen] = useState("");

  const { data: rows = [] } = useQuery({
    queryKey: ["reminders"],
    queryFn: async () => (await api.get<Reminder[]>("/api/reminders")).data,
  });

  const create = useMutation({
    mutationFn: async () => {
      const iso = new Date(when).toISOString();
      return api.post("/api/reminders", {
        reminder_time: iso,
        reminder_type: "general",
        title: title || null,
      });
    },
    onSuccess: () => {
      setTitle("");
      setWhen("");
      void qc.invalidateQueries({ queryKey: ["reminders"] });
      void qc.invalidateQueries({ queryKey: ["analytics"] });
    },
  });

  const del = useMutation({
    mutationFn: async (id: string) => api.delete(`/api/reminders/${id}`),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["reminders"] });
      void qc.invalidateQueries({ queryKey: ["analytics"] });
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Reminders</h1>
        <p className="mt-1 text-sm text-zinc-400">Schedule nudges; worker delivery is Phase 2.</p>
      </div>
      <Card>
        <CardTitle>New reminder</CardTitle>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <Input placeholder="Label" value={title} onChange={(e) => setTitle(e.target.value)} />
          <Input type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} />
          <Button
            type="button"
            disabled={!when || create.isPending}
            onClick={() => create.mutate()}
          >
            {create.isPending ? "Saving…" : "Save"}
          </Button>
        </div>
      </Card>
      <div className="space-y-2">
        {rows.map((r) => (
          <Card key={r.id} className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="font-medium">{r.title ?? r.reminder_type}</div>
              <div className="text-xs text-zinc-500">{new Date(r.reminder_time).toLocaleString()}</div>
            </div>
            <GhostButton type="button" onClick={() => del.mutate(r.id)}>
              Remove
            </GhostButton>
          </Card>
        ))}
        {rows.length === 0 && <p className="text-sm text-zinc-500">No reminders yet.</p>}
      </div>
    </div>
  );
}
