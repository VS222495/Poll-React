"use client";

import { useQuery } from "@tanstack/react-query";
import { PollCard } from "../components/PollCard";
import { PollForm } from "../components/PollForm";
import { Poll } from "../lib/schema";
import { getPolls } from "../lib/api";

export default function Home() {
  const { data: polls, isLoading, isError, error } = useQuery<Poll[]>({
    queryKey: ["polls"],
    queryFn: getPolls,
    staleTime: 30_000,
    retry: 1,
  });

  return (
    <div className="min-h-screen bg-slate-100 p-4 text-slate-900">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6">
        <PollForm />

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">All Polls</h2>
          </div>

          {isLoading && <p>Loading polls…</p>}
          {isError && <p className="text-red-600">Error: {(error as Error).message}</p>}

          {!isLoading && !isError && (!polls || polls.length === 0) && (
            <p className="rounded border border-dashed border-slate-400 bg-white p-4">No polls yet. Create first poll.</p>
          )}

          <div className="grid gap-4 md:grid-cols-2">
            {polls?.map((poll) => (
              <PollCard key={poll.id} poll={poll} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
