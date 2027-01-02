import Link from "next/link";
import { Suspense } from "react";
import { Brand } from "@/components/brand";
import { Envelope } from "@/components/envelope";
import { MarkReadForm } from "@/components/mark-read-form";
import { NewDayRefresh } from "@/components/new-day-refresh";
import { getDailyReading } from "@/lib/daily-reading";
import { formatReference, sabdaUrl, youVersionUrl } from "@/lib/passage";
import { formatDate, formatTime } from "@/lib/today";

const external = { target: "_blank", rel: "noopener noreferrer" };

async function Today() {
  const { profile, today, passage, isSample, log, missedYesterday } = await getDailyReading();
  const links = (
    <p className="alt-link">
      YouVersion nggak kebuka?{" "}
      <a href={sabdaUrl(passage)} {...external}>
        Baca di SABDA
      </a>
    </p>
  );

  return (
    <>
      <NewDayRefresh date={today} timezone={profile.timezone} />
      {log ? (
        <>
          <h1>Sip, {profile.nickname}. Sudah dibaca.</h1>
          <section className="slip" aria-labelledby="slip-title">
            <h2 id="slip-title">Slip THR</h2>
            <p className="reference">{log.reference}</p>
            <dl className="facts">
              <dt>Hari</dt>
              <dd>{formatDate(today)}</dd>
              <dt>Dibaca</dt>
              <dd>pukul {formatTime(log.read_at, profile.timezone)}</dd>
            </dl>
            <p className="slip-note">Cukup untuk hari ini. Besok ada amplop baru.</p>
          </section>
          <a className="button secondary" href={youVersionUrl(passage)} {...external}>
            Baca lagi
          </a>
          {links}
        </>
      ) : (
        <>
          <p className="greeting">
            Halo, {profile.nickname}. {formatDate(today)}.
          </p>
          <h1>Amplop hari ini</h1>
          <p>{missedYesterday ? "Kemarin kelewat? THR hari ini tetap cair, nggak hangus." : "THR hari ini sudah cair."}</p>
          <Envelope>
            <p className="letter-label">Bacaanmu</p>
            <p className="reference">{formatReference(passage)}</p>
          </Envelope>
          <a className="button" href={youVersionUrl(passage)} {...external}>
            Cairkan
          </a>
          <MarkReadForm date={today} />
          {links}
        </>
      )}
      {isSample && <p className="sample">Ini masih jadwal contoh, belum pembagian perikop yang sebenarnya.</p>}
      <p className="page-footer">
        <Link href="/pengaturan">Pengaturan</Link>
      </p>
    </>
  );
}

export default function HomePage() {
  return (
    <main className="page">
      <Brand />
      <Suspense fallback={<p className="loading">Sebentar, ya…</p>}>
        <Today />
      </Suspense>
    </main>
  );
}
