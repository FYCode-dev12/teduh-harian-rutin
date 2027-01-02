"use client";

import { startTransition, useActionState, useState, useSyncExternalStore, type FormEvent } from "react";
import {
  INDONESIA_TIMEZONES,
  normalizeTimezone,
  type ProfileFormState,
  type ProfileValues,
} from "@/lib/profile-form";

const noSubscribe = () => () => {};
const deviceTimezone = () => normalizeTimezone(Intl.DateTimeFormat().resolvedOptions().timeZone);

type Props = {
  action: (state: ProfileFormState, form: FormData) => Promise<ProfileFormState>;
  /** Zona waktu kosong berarti ikuti perangkat. */
  initial: ProfileValues;
  submitLabel: string;
};

export function ProfileForm({ action, initial, submitLabel }: Props) {
  const [state, submit, pending] = useActionState(action, {});
  const device = useSyncExternalStore(noSubscribe, deviceTimezone, () => "");
  const [picked, setPicked] = useState(initial.timezone);
  const timezone = picked || device;
  const others = [...new Set([timezone, device])].filter(
    (zone) => zone && !INDONESIA_TIMEZONES.some((option) => option.value === zone),
  );

  // Bukan lewat <form action>, karena React akan mengosongkan isian setelah dikirim, termasuk saat ada yang salah.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    startTransition(() => submit(form));
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <label className="field">
        <span>Nama panggilan</span>
        <input name="nickname" defaultValue={initial.nickname} autoComplete="nickname" maxLength={40} required />
      </label>
      <label className="field">
        <span>Zona waktu</span>
        <select name="timezone" value={timezone} onChange={(event) => setPicked(event.target.value)} required>
          {!timezone && <option value="">Pilih zona waktu</option>}
          {INDONESIA_TIMEZONES.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
          {others.map((zone) => (
            <option key={zone} value={zone}>
              {zone.replaceAll("_", " ")}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Jam pengingat</span>
        <input name="reminderTime" type="time" defaultValue={initial.reminderTime} required />
      </label>
      {/* Zona waktu perangkat baru diketahui setelah halaman siap dipakai. */}
      <button className="button" type="submit" disabled={pending || !device} aria-busy={pending}>
        {submitLabel}
      </button>
      <p role="status" className={state.error && !pending ? "message error" : "message"}>
        {pending ? "Menyimpan…" : (state.error ?? (state.saved ? "Sip, sudah disimpan." : ""))}
      </p>
    </form>
  );
}
