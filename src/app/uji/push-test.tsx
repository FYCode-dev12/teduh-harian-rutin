"use client";

import { useState, useSyncExternalStore } from "react";

const noSubscribe = () => () => {};

function readDevice(): string {
  const standalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true;
  const supported = "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
  return JSON.stringify({
    standalone,
    supported,
    permission: supported ? Notification.permission : "tidak tersedia",
    userAgent: navigator.userAgent,
  });
}

async function getSubscription(): Promise<PushSubscription> {
  const key = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  if (!key) throw new Error("Kunci VAPID belum diisi saat build.");
  await navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" });
  const registration = await navigator.serviceWorker.ready;
  return (
    (await registration.pushManager.getSubscription()) ??
    registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key })
  );
}

export function PushTest() {
  const snapshot = useSyncExternalStore(noSubscribe, readDevice, () => null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const device = snapshot
    ? (JSON.parse(snapshot) as { standalone: boolean; supported: boolean; permission: string; userAgent: string })
    : null;

  async function sendTest() {
    setBusy(true);
    try {
      // Harus dipanggil langsung dari ketukan supaya iPhone menampilkan izinnya.
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        setMessage("Izin notifikasi belum diberikan. Ubah lewat pengaturan HP, lalu coba lagi.");
        return;
      }
      setMessage("Menyiapkan langganan push…");
      const subscription = await getSubscription();
      setMessage("Kunci layar sekarang. Notifikasi dikirim sekitar 10 detik lagi.");
      const response = await fetch("/api/uji-push", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(subscription),
        keepalive: true,
      });
      const result = (await response.json()) as { status?: number; error?: string };
      setMessage(response.ok ? `Diterima layanan push (${result.status}).` : `Gagal: ${result.error}`);
    } catch (error) {
      setMessage(`Gagal: ${error instanceof Error ? error.message : String(error)}`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="section">
      <h2>Notifikasi</h2>
      {device && (
        <dl className="facts">
          <dt>Dari ikon</dt>
          <dd>{device.standalone ? "ya" : "belum"}</dd>
          <dt>Push</dt>
          <dd>{device.supported ? "didukung" : "belum didukung di sini"}</dd>
          <dt>Izin</dt>
          <dd>{device.permission}</dd>
          <dt>Perangkat</dt>
          <dd>{device.userAgent}</dd>
        </dl>
      )}
      <button className="button" type="button" onClick={sendTest} disabled={busy || !device?.supported}>
        Kirim notifikasi uji
      </button>
      <p role="status">{message}</p>
    </section>
  );
}
