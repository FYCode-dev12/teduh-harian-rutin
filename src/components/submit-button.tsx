"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";

export function SubmitButton({ children, secondary = false }: { children: ReactNode; secondary?: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button className={secondary ? "button secondary" : "button"} type="submit" disabled={pending} aria-busy={pending}>
      {children}
    </button>
  );
}
