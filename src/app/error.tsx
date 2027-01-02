"use client";

import { useEffect } from "react";
import { Brand } from "@/components/brand";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <main className="page">
      <Brand />
      <h1>Lagi susah nyambung.</h1>
      <p>Datamu aman. Cek koneksimu, lalu coba lagi.</p>
      <button className="button" type="button" onClick={() => retry()}>
        Coba lagi
      </button>
    </main>
  );
}
