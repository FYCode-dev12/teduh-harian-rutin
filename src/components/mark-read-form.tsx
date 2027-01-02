"use client";

import { useActionState } from "react";
import { markRead } from "@/app/actions";

export function MarkReadForm({ date }: { date: string }) {
  const [state, action, pending] = useActionState(markRead, {});
  return (
    <form action={action}>
      <input type="hidden" name="date" value={date} />
      <button className="button secondary" type="submit" disabled={pending} aria-busy={pending}>
        {pending ? "Menyimpan…" : "Sudah kubaca"}
      </button>
      <p role="status" className={state.error ? "message error" : "message"}>
        {state.error}
      </p>
    </form>
  );
}
