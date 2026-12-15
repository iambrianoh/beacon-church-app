// Service worker for The Beacon. It exists so phones can install the app to the
// Home Screen (and, later, receive push notifications). It deliberately does no
// caching: every load fetches the current app, so an update is never stuck.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
