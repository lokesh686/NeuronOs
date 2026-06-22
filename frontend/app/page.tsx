import Link from "next/link";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[radial-gradient(ellipse_at_top,_#312e81_0%,_#020617_50%,_#020617_100%)] text-zinc-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_rgba(168,85,247,0.18),_transparent_40%),radial-gradient(circle_at_80%_0%,_rgba(56,189,248,0.12),_transparent_35%)]" />
      <header className="relative z-10 flex items-center justify-between px-6 py-6 md:px-12">
        <div className="text-sm font-semibold tracking-[0.25em] text-violet-200/90">NEURONOS</div>
        <div className="flex gap-3">
          <Link
            href="/login"
            className="rounded-full px-4 py-2 text-sm text-zinc-200 ring-1 ring-white/15 hover:bg-white/5"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 py-2 text-sm font-medium text-white shadow-lg shadow-violet-500/25 hover:opacity-95"
          >
            Get started
          </Link>
        </div>
      </header>
      <main className="relative z-10 mx-auto flex max-w-5xl flex-1 flex-col items-center justify-center px-6 pb-24 pt-10 text-center md:px-12">
        <p className="rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.2em] text-violet-200/90">
          AI Productivity Operating System
        </p>
        <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl md:leading-[1.05]">
          Notion meets ChatGPT meets your calendar — in one intelligent workspace.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-zinc-400 md:text-xl">
          MVP ships with authentication, task board, AI assistant and planner, reminders, and analytics —
          ready to extend with RAG, agents, and workflow automation.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/signup"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-8 py-3 text-base font-medium text-white shadow-lg shadow-violet-500/25 hover:opacity-95"
          >
            Create free workspace
          </Link>
          <Link
            href="/login"
            className="rounded-full border border-white/15 px-8 py-3 text-base text-zinc-100 hover:bg-white/5"
          >
            I already have an account
          </Link>
        </div>
      </main>
    </div>
  );
}
