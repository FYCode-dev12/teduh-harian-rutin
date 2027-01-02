export const DEFAULT_REMINDER_TIME = "06:00";

export const INDONESIA_TIMEZONES = [
  { value: "Asia/Jakarta", label: "WIB (Jakarta, Medan, Pontianak)" },
  { value: "Asia/Makassar", label: "WITA (Makassar, Denpasar, Balikpapan)" },
  { value: "Asia/Jayapura", label: "WIT (Jayapura, Ambon, Ternate)" },
];

export type ProfileValues = { nickname: string; timezone: string; reminderTime: string };
export type ProfileFormState = { error?: string; saved?: boolean };

/** Pontianak memakai jam yang sama dengan Jakarta, jadi cukup satu pilihan WIB. */
export function normalizeTimezone(timezone: string): string {
  return timezone === "Asia/Pontianak" ? "Asia/Jakarta" : timezone;
}

function isTimezone(value: string): boolean {
  if (!/^[A-Za-z]/.test(value)) return false;
  try {
    new Intl.DateTimeFormat("id", { timeZone: value });
    return true;
  } catch {
    return false;
  }
}

export function parseProfileForm(form: FormData): { values: ProfileValues; error?: string } {
  const text = (name: string) => {
    const value = form.get(name);
    return typeof value === "string" ? value.trim() : "";
  };
  const values = { nickname: text("nickname"), timezone: text("timezone"), reminderTime: text("reminderTime") };

  if (!values.nickname) return { values, error: "Isi dulu nama panggilanmu, ya." };
  // Dihitung per karakter, sama seperti char_length di database.
  if ([...values.nickname].length > 40) return { values, error: "Nama panggilannya kepanjangan. Maksimal 40 huruf." };
  if (!isTimezone(values.timezone)) return { values, error: "Pilih zona waktumu dulu, ya." };
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(values.reminderTime)) return { values, error: "Pilih jam pengingatnya dulu, ya." };
  return { values };
}
