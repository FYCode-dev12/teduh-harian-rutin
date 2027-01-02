import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  if (!code) redirect("/masuk?gagal=1");

  const supabase = await createClient();
  const { data, error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    console.error("login gagal", error.code, error.message);
    redirect("/masuk?gagal=1");
  }

  // Yang profilnya sudah ada langsung ke Hari Ini.
  const profile = await supabase.from("profiles").select("id").eq("id", data.user.id).maybeSingle();
  redirect(profile.data || profile.error ? "/" : "/mulai");
}
