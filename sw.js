// Chordilisor service worker: the app opens offline after the first visit.
const VERSION = 'chordilisor-v2.4.0';
const SOUNDS = 'chordilisor-sounds'; // recorded notes: kept across app updates
const SHELL = ['./', './index.html', './manifest.json', './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png'];
const FIREBASE_SDK = ['firebase-app.js', 'firebase-auth.js', 'firebase-firestore.js'].map(f => `https://www.gstatic.com/firebasejs/13.3.0/${f}`);
const SCOPE_PATH = new URL('./', self.location).pathname;

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await cache.addAll(SHELL);
    // Firebase SDK is optional for offline use (sync waits until online), so a failure here is fine
    await Promise.all(FIREBASE_SDK.map(u => cache.add(u).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('chordilisor-v') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const own = url.origin === self.location.origin;
  if (own && /\/v1\//.test(url.pathname)) return; // the previous version looks after itself

  // The app page: network first so updates arrive, cached copy when offline
  if (req.mode === 'navigate') {
    const isApp = own && (url.pathname === SCOPE_PATH || url.pathname === SCOPE_PATH + 'index.html');
    if (!isApp) return;
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); }
      return res;
    }).catch(() => caches.match('./index.html')));
    return;
  }

  // Recorded guitar notes: cache first, kept forever, so sounds work offline after one download
  if (url.hostname === 'gleitz.github.io' && url.pathname.startsWith('/midi-js-soundfonts/')) {
    e.respondWith(caches.open(SOUNDS).then(c => c.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && res.ok) c.put(req, res.clone());
      return res;
    }))));
    return;
  }

  // App files and the Firebase SDK: cache first, refreshed in the background.
  // Sign-in and Firestore traffic (other hosts) is never cached.
  if (own || (url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/'))) {
    e.respondWith(caches.match(req).then(cached => {
      const net = fetch(req).then(res => {
        if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
        return res;
      }).catch(() => cached);
      return cached || net;
    }));
  }
});
