"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";

import { Button, GhostButton } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/input";
import { api } from "@/lib/api";

type Task = {
  id: string;
  title: string;
  description: string | null;
  priority: string;
  deadline: string | null;
  status: string;
  ai_generated: boolean;
};

const columns = [
  { id: "todo", label: "To do" },
  { id: "in_progress", label: "In progress" },
  { id: "done", label: "Done" },
] as const;

type ColId = (typeof columns)[number]["id"];

function bucketStatus(status: string): ColId {
  if (status === "in_progress" || status === "done" || status === "todo") return status;
  return "todo";
}

export default function TasksPage() {
  const qc = useQueryClient();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const { data: tasks = [], isLoading } = useQuery({
    queryKey: ["tasks"],
    queryFn: async () => (await api.get<Task[]>("/api/tasks")).data,
  });

  const create = useMutation({
    mutationFn: async () =>
      api.post<Task>("/api/tasks", {
        title,
        description: description || null,
        priority: "medium",
        status: "todo",
      }),
    onSuccess: () => {
      setTitle("");
      setDescription("");
      void qc.invalidateQueries({ queryKey: ["tasks"] });
      void qc.invalidateQueries({ queryKey: ["analytics"] });
    },
  });

  const updateStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) =>
      api.put(`/api/tasks/${id}`, { status }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["tasks"] });
      void qc.invalidateQueries({ queryKey: ["analytics"] });
    },
  });

  const grouped = useMemo(() => {
    const map: Record<ColId, Task[]> = { todo: [], in_progress: [], done: [] };
    for (const t of tasks) {
      map[bucketStatus(t.status)].push(t);
    }
    return map;
  }, [tasks]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Tasks</h1>
        <p className="mt-1 text-sm text-zinc-400">Kanban-style board with AI-generated items supported.</p>
      </div>
      <Card>
        <CardTitle>New task</CardTitle>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <div className="flex gap-2 md:col-span-2">
            <Textarea
              placeholder="Description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <Button
            type="button"
            disabled={!title.trim() || create.isPending}
            onClick={() => create.mutate()}
          >
            {create.isPending ? "Saving…" : "Create task"}
          </Button>
        </div>
      </Card>
      <div className="grid gap-4 lg:grid-cols-3">
        {columns.map((col) => (
          <Card key={col.id} className="min-h-[320px]">
            <div className="mb-3 flex items-center justify-between">
              <CardTitle>{col.label}</CardTitle>
              <span className="text-xs text-zinc-500">{grouped[col.id].length}</span>
            </div>
            <div className="space-y-2">
              {isLoading && <p className="text-sm text-zinc-500">Loading…</p>}
              {grouped[col.id].map((task) => (
                <div
                  key={task.id}
                  className="rounded-xl border border-white/10 bg-black/30 p-3 text-sm shadow-inner"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-medium text-zinc-100">{task.title}</div>
                      {task.ai_generated && (
                        <span className="mt-1 inline-block rounded-full bg-violet-500/20 px-2 py-0.5 text-[10px] uppercase tracking-wide text-violet-200">
                          AI
                        </span>
                      )}
                    </div>
                  </div>
                  {task.description && (
                    <p className="mt-2 text-xs text-zinc-500 line-clamp-3">{task.description}</p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {columns
                      .filter((c) => c.id !== bucketStatus(task.status))
                      .map((c) => (
                        <GhostButton
                          key={c.id}
                          type="button"
                          className="px-2 py-1 text-xs"
                          onClick={() => updateStatus.mutate({ id: task.id, status: c.id })}
                        >
                          → {c.label}
                        </GhostButton>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
