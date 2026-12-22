// Nhận thông báo đẩy và mở đúng trang khi bấm vào
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(d.title || "Daily Love", {
    body: d.body || "", tag: d.tag, renotify: !!d.tag, icon: "/icons/do-192.png", badge: "/icons/huy-hieu.png", data: { url: d.url || "/" },
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL(e.notification.data?.url || "/", self.location.origin).href;
  e.waitUntil((async () => {
    const [tab] = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (!tab) return self.clients.openWindow(url);
    await tab.focus();
    return tab.navigate(url).catch(() => self.clients.openWindow(url));
  })());
});
