import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { completeOnboarding } from "@/app/actions";
import { Brand } from "@/components/brand";
import { ProfileForm } from "@/components/profile-form";
import { DEFAULT_REMINDER_TIME } from "@/lib/profile-form";
import { getProfile, requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Kenalan dulu | THR" };

async function Onboarding() {
  const { claims } = await requireUser();
  if (await getProfile()) redirect("/");
  // Hanya saran isian; pengguna bebas mengubahnya.
  const fullName: unknown = claims.user_metadata?.full_name;
  const nickname = typeof fullName === "string" ? fullName.trim().split(/\s+/)[0].slice(0, 40) : "";
  return (
    <ProfileForm
      action={completeOnboarding}
      initial={{ nickname, timezone: "", reminderTime: DEFAULT_REMINDER_TIME }}
      submitLabel="Lanjut"
    />
  );
}

export default function OnboardingPage() {
  return (
    <main className="page">
      <Brand />
      <h1>Kenalan dulu, yuk.</h1>
      <p>Biar amplopnya datang di jam yang pas buat kamu. Semua ini bisa diubah nanti.</p>
      <Suspense fallback={<p className="loading">Sebentar, ya…</p>}>
        <Onboarding />
      </Suspense>
    </main>
  );
}
