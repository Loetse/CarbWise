self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// Ontvang melding schedule van de app
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'PLAN_MELDING') {
    const { id, tekst, tijd, dagen, msVanaf } = e.data;
    setTimeout(() => {
      self.registration.showNotification('CarbWise', {
        body: tekst,
        icon: '/icon-192.png',
        badge: '/icon-192.png',
        vibrate: [200, 100, 200]
      });
    }, msVanaf);
  }
});
