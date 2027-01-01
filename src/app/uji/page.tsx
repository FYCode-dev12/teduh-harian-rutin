// SEMENTARA (Tahap 1): halaman uji perangkat, dihapus di Tahap 6.
import type { Metadata } from "next";
import { sabdaUrl, youVersionUrl, type Passage } from "@/lib/passage";
import { PushTest } from "./push-test";

export const metadata: Metadata = { title: "Uji perangkat THR", robots: { index: false } };

const satuPasal: Passage = { book: "MRK", chapterStart: 1, verseStart: 29, chapterEnd: 1, verseEnd: 39 };
const lintasPasal: Passage = { book: "MRK", chapterStart: 8, verseStart: 31, chapterEnd: 9, verseEnd: 1 };

const links = [
  { id: "A", label: "YouVersion, Markus 1:29-39", href: youVersionUrl(satuPasal) },
  { id: "B", label: "YouVersion dengan akhiran TB", href: `${youVersionUrl(satuPasal)}.TB` },
  { id: "C", label: "YouVersion lintas pasal, mulai Markus 8:31", href: youVersionUrl(lintasPasal) },
  { id: "D", label: "Skema aplikasi YouVersion, Markus 1:29", href: "youversion://bible?reference=MRK.1.29" },
  { id: "E", label: "SABDA, Markus 1:29-39", href: sabdaUrl(satuPasal) },
  { id: "F", label: "SABDA lintas pasal, Markus 8:31-9:1", href: sabdaUrl(lintasPasal) },
];

export default function UjiPage() {
  return (
    <main className="page">
      <h1>Uji perangkat</h1>
      <p>Pasang dulu ke layar utama, lalu buka halaman ini dari ikon THR.</p>
      <PushTest />
      <section className="section">
        <h2>Tautan perikop</h2>
        <p>Untuk tiap tombol, catat: aplikasi atau browser yang terbuka, dan ayatnya tepat atau tidak.</p>
        {links.map((link) => (
          <a key={link.id} className="button secondary" href={link.href} target="_blank" rel="noopener noreferrer">
            {link.id}. {link.label}
          </a>
        ))}
      </section>
    </main>
  );
}
