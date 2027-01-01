import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="page">
      <Image src="/icons/icon-192.png" alt="" width={96} height={96} priority />
      <p className="brand">THR</p>
      <p className="subtitle">Teduh Harian Rutin, Seperikop Sehari</p>
      <h1>THR biasanya setahun sekali. Yang ini cair tiap hari.</h1>
      <p>Aplikasinya masih disiapkan. Sebentar lagi, ya.</p>
      {/* SEMENTARA (Tahap 1): dihapus bersama /uji. */}
      <Link className="button secondary" href="/uji">
        Uji perangkat
      </Link>
    </main>
  );
}
