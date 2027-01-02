import { createServerClient } from "@supabase/ssr";
import { io } from "next/cache";
import { cookies } from "next/headers";
import type { Database } from "@/lib/database.types";
import { supabaseKey, supabaseUrl } from "./env";

/** Klien per permintaan, memakai sesi pengguna sehingga RLS selalu berlaku. */
export async function createClient() {
  const cookieStore = await cookies();
  // Klien Supabase membaca jam, jadi jangan dijalankan saat kerangka halaman disiapkan.
  await io();
  return createServerClient<Database>(supabaseUrl(), supabaseKey(), {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Server Component tidak bisa menulis cookie; proxy.ts yang memperbarui sesi.
        }
      },
    },
  });
}
