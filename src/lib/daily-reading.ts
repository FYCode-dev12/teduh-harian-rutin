import "server-only";
import type { Passage } from "@/lib/passage";
import { requireProfile, requireUser } from "@/lib/session";
import { entryForDate, localDate, missedYesterday, previousDate } from "@/lib/today";

/** Semua yang dibutuhkan layar Hari Ini, menurut zona waktu pengguna. */
export async function getDailyReading() {
  const profile = await requireProfile();
  const { supabase, claims } = await requireUser();
  const today = localDate(profile.timezone, new Date());

  const [membership, logs] = await Promise.all([
    supabase
      .from("memberships")
      .select(
        "groups!inner(id, start_date, reading_plans!inner(name, plan_entries(book, chapter_start, verse_start, chapter_end, verse_end)))",
      )
      .eq("user_id", claims.sub)
      .eq("is_active", true)
      .order("day_number", { referencedTable: "groups.reading_plans.plan_entries" })
      .single(),
    supabase
      .from("reading_logs")
      .select("group_id, reading_date, reference, read_at")
      .eq("user_id", claims.sub)
      .in("reading_date", [previousDate(today), today]),
  ]);
  if (membership.error) throw new Error(`Gagal memuat rencana: ${membership.error.message}`);
  if (logs.error) throw new Error(`Gagal memuat catatan baca: ${logs.error.message}`);

  const group = membership.data.groups;
  const groupLogs = logs.data.filter((log) => log.group_id === group.id);
  const entry = entryForDate(group.reading_plans.plan_entries, group.start_date, today);
  const passage: Passage = {
    book: entry.book,
    chapterStart: entry.chapter_start,
    verseStart: entry.verse_start,
    chapterEnd: entry.chapter_end,
    verseEnd: entry.verse_end,
  };

  return {
    profile,
    today,
    groupId: group.id,
    passage,
    isSample: group.reading_plans.name.startsWith("CONTOH"),
    log: groupLogs.find((log) => log.reading_date === today) ?? null,
    missedYesterday: missedYesterday(group.start_date, today, groupLogs.map((log) => log.reading_date)),
  };
}
