import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { signOut, updateProfile } from "@/app/actions";
import { Brand } from "@/components/brand";
import { ProfileForm } from "@/components/profile-form";
import { SubmitButton } from "@/components/submit-button";
import { requireProfile } from "@/lib/session";

export const metadata: Metadata = { title: "Pengaturan | THR" };

async function Settings() {
  const profile = await requireProfile();
  return (
    <ProfileForm
      action={updateProfile}
      initial={{
        nickname: profile.nickname,
        timezone: profile.timezone,
        reminderTime: profile.reminder_time.slice(0, 5),
      }}
      submitLabel="Simpan"
    />
  );
}

export default function SettingsPage() {
  return (
    <main className="page">
      <Brand />
      <h1>Pengaturan</h1>
      <Suspense fallback={<p className="loading">Sebentar, ya…</p>}>
        <Settings />
      </Suspense>
      <section className="section">
        <Link className="button secondary" href="/">
          Kembali ke Hari Ini
        </Link>
        {/* SEMENTARA (Tahap 1): dihapus bersama /uji. */}
        <Link className="button secondary" href="/uji">
          Uji perangkat
        </Link>
        <form action={signOut}>
          <SubmitButton secondary>Keluar</SubmitButton>
        </form>
      </section>
    </main>
  );
}
