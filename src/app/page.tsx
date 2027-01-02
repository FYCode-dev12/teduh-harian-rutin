import Link from "next/link";
import { Suspense } from "react";
import { Brand } from "@/components/brand";
import { requireProfile } from "@/lib/session";

async function Today() {
  const profile = await requireProfile();
  return (
    <>
      <h1>Halo, {profile.nickname}.</h1>
      {/* Amplop hari ini dikerjakan di Tahap 4. */}
      <p>Amplop hari ini lagi disiapkan. Sebentar lagi, ya.</p>
      <Link className="button secondary" href="/pengaturan">
        Pengaturan
      </Link>
    </>
  );
}

export default function HomePage() {
  return (
    <main className="page">
      <Brand />
      <Suspense fallback={<p className="loading">Sebentar, ya…</p>}>
        <Today />
      </Suspense>
    </main>
  );
}
