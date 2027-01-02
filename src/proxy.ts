import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { supabaseKey, supabaseUrl } from "@/lib/supabase/env";

const SESSION_HEADERS = ["cache-control", "expires", "pragma"];

/** Memperbarui sesi, lalu mengarahkan pengguna yang belum masuk ke /masuk. */
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  const supabase = createServerClient(supabaseUrl(), supabaseKey(), {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        Object.entries(headers).forEach(([key, value]) => response.headers.set(key, value));
      },
    },
  });

  // Jangan menaruh kode di antara pembuatan klien dan getClaims().
  const { data } = await supabase.auth.getClaims();
  const signedIn = Boolean(data?.claims);
  const atLogin = request.nextUrl.pathname === "/masuk";
  if (signedIn !== atLogin) return response;

  const redirect = NextResponse.redirect(new URL(signedIn ? "/" : "/masuk", request.url));
  response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
  for (const name of SESSION_HEADERS) {
    const value = response.headers.get(name);
    if (value) redirect.headers.set(name, value);
  }
  return redirect;
}

// Semua halaman, kecuali berkas statis, callback login, dan halaman uji sementara.
export const config = {
  matcher: ["/((?!_next/|icons/|auth/|api/|uji|sw\\.js|manifest\\.webmanifest|favicon\\.ico).*)"],
};
