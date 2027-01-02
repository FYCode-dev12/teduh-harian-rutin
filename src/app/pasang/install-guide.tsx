"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { needsIosInstall } from "@/lib/device";

const noSubscribe = () => () => {};

/** Hanya untuk iPhone/iPad yang belum memasang THR; yang lain langsung ke Hari Ini. */
export function InstallGuide() {
  const router = useRouter();
  const needed = useSyncExternalStore(noSubscribe, needsIosInstall, () => null);

  useEffect(() => {
    if (needed === false) router.replace("/");
  }, [needed, router]);

  if (!needed) return <p className="loading">Sebentar, ya…</p>;
  return (
    <>
      <h1>Satu langkah lagi buat iPhone.</h1>
      <p>Di iPhone, pengingat cuma bisa masuk kalau THR dipasang di layar utama.</p>
      <ol className="steps">
        <li>
          Ketuk tombol <strong>Bagikan</strong> (kotak dengan panah ke atas). Kalau belum kelihatan, ketuk tombol titik
          tiga dulu.
        </li>
        <li>
          Pilih <strong>Tambah ke Layar Utama</strong>, lalu ketuk <strong>Tambah</strong>.
        </li>
        <li>
          Buka THR dari ikonnya. Kalau diminta, masuk lagi dengan akun Google yang sama. Datamu tetap aman.
        </li>
      </ol>
      <Link className="button secondary" href="/">
        Nanti aja
      </Link>
    </>
  );
}
