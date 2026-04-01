"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPoll } from "../lib/api";
import { NewPollForm, newPollSchema } from "../lib/schema";

export function PollForm() {
  const queryClient = useQueryClient();
  const form = useForm<NewPollForm>({ resolver: zodResolver(newPollSchema), defaultValues: { name: "", description: "" } });

  const mutation = useMutation({
    mutationFn: (values: NewPollForm) => createPoll(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["polls"] });
      form.reset();
    },
  });

  return (
    <header className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h1 className="text-2xl font-bold">Game Poll</h1>
     

      <form onSubmit={form.handleSubmit((values) => mutation.mutate(values))} className="mt-4 grid gap-2 sm:grid-cols-3">
        <input {...form.register("name")} placeholder="Poll name" className="rounded border px-3 py-2" disabled={mutation.isPending} />
        <input {...form.register("description")} placeholder="Poll description" className="rounded border px-3 py-2" disabled={mutation.isPending} />
        <button type="submit" className="rounded bg-emerald-600 px-4 py-2 text-white hover:bg-emerald-700" disabled={mutation.isPending}>
          Create poll
        </button>
      </form>

      {form.formState.errors.name && <p className="text-xs text-red-600">{form.formState.errors.name.message}</p>}
      {form.formState.errors.description && <p className="text-xs text-red-600">{form.formState.errors.description.message}</p>}
      {mutation.error && <p className="text-xs text-red-600">{(mutation.error as Error).message}</p>}
    </header>
  );
}
