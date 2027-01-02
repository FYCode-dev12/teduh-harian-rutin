import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";

/** Klaim yang sudah diverifikasi, atau ke halaman masuk. */
export const requireUser = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) redirect("/masuk");
  return { supabase, claims: data.claims };
});

/** Profil sendiri, atau null kalau belum diisi. Gangguan koneksi tidak dianggap "belum diisi". */
export const getProfile = cache(async () => {
  const { supabase, claims } = await requireUser();
  const { data, error } = await supabase
    .from("profiles")
    .select("nickname, timezone, reminder_time")
    .eq("id", claims.sub)
    .maybeSingle();
  if (error) throw new Error(`Gagal memuat profil: ${error.message}`);
  return data;
});

export async function requireProfile() {
  return (await getProfile()) ?? redirect("/mulai");
}
