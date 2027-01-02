"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { localDate } from "@/lib/today";

/** Aplikasi yang dibiarkan terbuka semalaman memuat amplop baru saat dilihat lagi. */
export function NewDayRefresh({ date, timezone }: { date: string; timezone: string }) {
  const router = useRouter();
  useEffect(() => {
    const check = () => {
      if (document.visibilityState === "visible" && localDate(timezone, new Date()) !== date) router.refresh();
    };
    document.addEventListener("visibilitychange", check);
    window.addEventListener("pageshow", check);
    const timer = setInterval(check, 60_000);
    return () => {
      document.removeEventListener("visibilitychange", check);
      window.removeEventListener("pageshow", check);
      clearInterval(timer);
    };
  }, [date, timezone, router]);
  return null;
}
