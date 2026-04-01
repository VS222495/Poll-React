"use client";

import { useQueryClient, useMutation } from "@tanstack/react-query";
import { Poll } from "../lib/schema";
import { deletePoll } from "../lib/api";

export function PollCard({ poll }: { poll: Poll }) {
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: () => deletePoll(poll.id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["polls"] }),
  });


  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="text-lg font-bold">{poll.name}</h3>
      <p className="text-sm text-slate-600">{poll.description}</p>
       <p className="text-sm">Winner: {poll.winner ? poll.winner.username : "none"}</p>
      <button
        onClick={() => deleteMutation.mutate()}
        className="mt-4 rounded bg-red-500 px-3 py-1 text-sm font-medium text-white hover:bg-red-600"
        disabled={deleteMutation.isPending}
      >
        Delete poll
      </button>
    </article>
  );
}
