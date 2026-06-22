"use client";

import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/input";
import { api } from "@/lib/api";

type ChatRow = { id: string; message: string; response: string; timestamp: string };

export default function AssistantPage() {
  const [input, setInput] = useState("");
  const [rows, setRows] = useState<ChatRow[]>([]);

  const chat = useMutation({
    mutationFn: async () => (await api.post<ChatRow>("/api/ai/chat", { message: input })).data,
    onSuccess: (data) => {
      setRows((r) => [data, ...r]);
      setInput("");
    },
  });

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">AI Assistant</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Conversational copilot with optional OpenAI backend (`OPENAI_API_KEY` on the API).
        </p>
      </div>
      <Card>
        <CardTitle>Message</CardTitle>
        <div className="mt-3 space-y-3">
          <Textarea
            placeholder='Try: "Plan my week" or "Break down my goal for finals"'
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <Button
            type="button"
            disabled={!input.trim() || chat.isPending}
            onClick={() => chat.mutate()}
          >
            {chat.isPending ? "Thinking…" : "Send"}
          </Button>
          {chat.isError && (
            <p className="text-sm text-rose-300">Something went wrong. Is the API running?</p>
          )}
        </div>
      </Card>
      <div className="space-y-3">
        {rows.map((row) => (
          <div key={row.id} className="space-y-2 rounded-2xl border border-white/10 bg-black/30 p-4">
            <div className="text-xs uppercase tracking-wide text-zinc-500">You</div>
            <p className="text-sm text-zinc-100">{row.message}</p>
            <div className="text-xs uppercase tracking-wide text-violet-300">NeuronOS</div>
            <p className="text-sm text-zinc-200 whitespace-pre-wrap">{row.response}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
