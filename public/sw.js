self.addEventListener("push", (event) => {
  const data = event.data ? event.data.json() : {};
  event.waitUntil(
    self.registration.showNotification(data.title || "THR", {
      body: data.body || "THR hari ini sudah cair.",
      icon: "/icons/icon-192.png",
      badge: "/icons/badge-96.png",
      tag: data.tag,
      lang: "id",
      data: { url: data.url || "/" },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = new URL(event.notification.data.url, self.location.origin).href;
  event.waitUntil(
    (async () => {
      const windows = await self.clients.matchAll({ type: "window" });
      for (const client of windows) {
        try {
          const target = await client.navigate(url);
          if (target) return await target.focus();
        } catch {
          // Jendela tidak bisa dipakai; coba berikutnya atau buka baru.
        }
      }
      return self.clients.openWindow(url);
    })(),
  );
});
