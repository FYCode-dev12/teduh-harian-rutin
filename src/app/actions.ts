"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getDailyReading } from "@/lib/daily-reading";
import { formatReference } from "@/lib/passage";
import { parseProfileForm, type ProfileFormState } from "@/lib/profile-form";
import { requireUser } from "@/lib/session";
import { createClient } from "@/lib/supabase/server";

const SAVE_FAILED = "Belum kesimpan. Cek koneksimu, lalu coba lagi.";

export async function signInWithGoogle() {
  const supabase = await createClient();
  // Next.js sudah memastikan Origin sama dengan host; Supabase memeriksa lagi daftar alamat yang diizinkan.
  const origin = (await headers()).get("origin");
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${origin}/auth/callback`, queryParams: { prompt: "select_account" } },
  });
  if (error || !data.url) redirect("/masuk?gagal=1");
  redirect(data.url);
}

export async function signOut() {
  const supabase = await createClient();
  // Hanya perangkat ini; perangkat lain tetap masuk.
  await supabase.auth.signOut({ scope: "local" });
  revalidatePath("/", "layout");
  redirect("/masuk");
}

export async function completeOnboarding(_: ProfileFormState, form: FormData): Promise<ProfileFormState> {
  const { supabase } = await requireUser();
  const { values, error: invalid } = parseProfileForm(form);
  if (invalid) return { error: invalid };

  const { error } = await supabase.rpc("complete_onboarding", {
    nickname: values.nickname,
    timezone: values.timezone,
    reminder_time: values.reminderTime,
  });
  if (error) {
    console.error("complete_onboarding gagal", error.code, error.message);
    return { error: SAVE_FAILED };
  }
  redirect("/pasang");
}

export async function updateProfile(_: ProfileFormState, form: FormData): Promise<ProfileFormState> {
  const { supabase, claims } = await requireUser();
  const { values, error: invalid } = parseProfileForm(form);
  if (invalid) return { error: invalid };

  const { data, error } = await supabase
    .from("profiles")
    .update({ nickname: values.nickname, timezone: values.timezone, reminder_time: values.reminderTime })
    .eq("id", claims.sub)
    .select("id");
  if (error || data.length !== 1) {
    console.error("ubah profil gagal", error?.code, error?.message);
    return { error: SAVE_FAILED };
  }
  revalidatePath("/", "layout");
  return { saved: true };
}

export type MarkReadState = { error?: string };

export async function markRead(_: MarkReadState, form: FormData): Promise<MarkReadState> {
  const { supabase, claims } = await requireUser();
  const reading = await getDailyReading();

  // Layar yang dibuka kemarin tidak boleh menandai amplop hari ini.
  if (form.get("date") !== reading.today) {
    revalidatePath("/");
    return { error: "Harinya sudah berganti. Ini amplop yang baru." };
  }

  const { error } = await supabase.from("reading_logs").insert({
    user_id: claims.sub,
    group_id: reading.groupId,
    reading_date: reading.today,
    reference: formatReference(reading.passage),
  });
  // 23505: sudah ditandai, misalnya dari perangkat lain.
  if (error && error.code !== "23505") {
    console.error("tandai bacaan gagal", error.code, error.message);
    return { error: SAVE_FAILED };
  }
  revalidatePath("/");
  return {};
}
