// SEMENTARA (Tahap 1): dihapus di Tahap 6. Hanya mengirim teks tetap ke perangkat yang meminta.
import { setTimeout as sleep } from "node:timers/promises";
import { sendNotification } from "web-push";
import { parsePushSubscription } from "@/lib/push-subscription";

export const maxDuration = 30;

export async function POST(request: Request) {
  const subscription = parsePushSubscription(await request.json().catch(() => null));
  if (!subscription) return Response.json({ error: "Langganan push tidak valid." }, { status: 400 });

  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  if (!publicKey || !privateKey) {
    return Response.json({ error: "Kunci VAPID belum diisi di server." }, { status: 500 });
  }

  // Jeda supaya layar sempat dikunci.
  await sleep(10_000);

  try {
    const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "example.com";
    const result = await sendNotification(
      subscription,
      JSON.stringify({
        title: "Uji THR",
        body: "THR hari ini sudah cair. Bacaanmu: Markus 1:29-39.",
        url: "/uji?dari=notifikasi",
      }),
      { TTL: 300, urgency: "high", vapidDetails: { subject: `https://${host}`, publicKey, privateKey } },
    );
    return Response.json({ status: result.statusCode });
  } catch (error) {
    const statusCode = (error as { statusCode?: number }).statusCode ?? null;
    console.error("uji-push gagal", statusCode, error instanceof Error ? error.message : error);
    return Response.json({ error: `Layanan push menolak (${statusCode ?? "tanpa kode"}).` }, { status: 502 });
  }
}
