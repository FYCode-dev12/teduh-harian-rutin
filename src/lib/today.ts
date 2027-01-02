/** Tanggal kalender "YYYY-MM-DD" di zona waktu pengguna. */
export function localDate(timezone: string, now: Date): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (type: string) => parts.find((part) => part.type === type)!.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

const toDays = (date: string) => Date.parse(`${date}T00:00:00Z`) / 86_400_000;

export function previousDate(date: string): string {
  return new Date((toDays(date) - 1) * 86_400_000).toISOString().slice(0, 10);
}

/**
 * Isi rencana untuk satu tanggal, dihitung dari tanggal mulai grup. Setelah habis, ulang dari awal.
 * Sebelum tanggal mulai (bisa terjadi kalau zona waktu dimundurkan) tetap hari ke-1.
 */
export function entryForDate<T>(entries: readonly T[], startDate: string, date: string): T {
  if (entries.length === 0) throw new Error("Rencana baca masih kosong.");
  const elapsed = Math.max(0, toDays(date) - toDays(startDate));
  return entries[elapsed % entries.length];
}

/** Hari pertama tidak punya "kemarin". */
export function missedYesterday(startDate: string, today: string, readDates: readonly string[]): boolean {
  const yesterday = previousDate(today);
  return yesterday >= startDate && !readDates.includes(yesterday);
}

/** Misalnya "Minggu, 3 Januari". */
export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("id-ID", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long" }).format(
    new Date(`${date}T00:00:00Z`),
  );
}

/** Misalnya "06.12". */
export function formatTime(instant: string, timezone: string): string {
  return new Intl.DateTimeFormat("id-ID", { timeZone: timezone, hour: "2-digit", minute: "2-digit", hour12: false }).format(
    new Date(instant),
  );
}
