const CACHE_NAME = 'gradus-v12';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

const IMAGES = [
  'chernigivske-svitle', 'chernigivske-bile', 'lvivske-1715', 'obolon-svitle',
  'heineken', 'stella-3', 'corona', 'somersby', 'tuborg',
  'artemivske-brut', 'fragolino', 'shabo-cabernet', 'koblevo-chardonnay',
  'nemiroff', 'kozacka-rada', 'khortytsia',
  'viski-jameson-irish-whiskey-0-7l', 'jack-daniels', 'aznauri',
  'morganspicedgold', 'beefeater', 'hetman', 'finclean', 'finredberry',
  'zubrowka', 'jager', 'revo-energy', 'revo-cherry', 'shake-bora',
  'kings-bridge', 'bacardi-black', 'morgan-black', 'limoncello', 'absinthe',
  'lvivske-rizdvyane', 'hike-blue', 'garage-cherry', 'shake-orange', 'shake-violet'
].map(n => './pngs/' + n + '.png');

const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE_ASSETS);
    // картинки по одной: если какой-то файл не найден, остальные всё равно сохранятся
    await Promise.allSettled(IMAGES.map(url => cache.add(url)));
  })());
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;

  const url = new URL(e.request.url);
  const isHtml = e.request.mode === 'navigate' || url.pathname.endsWith('.html');

  // HTML: сначала сеть (свежие обновления), офлайн - из кэша
  if (isHtml) {
    e.respondWith(
      fetch(e.request)
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(e.request, copy));
          return res;
        })
        .catch(() =>
          caches.match(e.request, { ignoreSearch: true })
            .then(r => r || caches.match('./index.html'))
        )
    );
    return;
  }

  // Шрифты Google: сначала кэш, при первом заходе онлайн - сохраняем
  if (FONT_HOSTS.includes(url.hostname)) {
    e.respondWith(
      caches.match(e.request).then(cached => {
        if (cached) return cached;
        return fetch(e.request).then(res => {
          if (res.ok || res.type === 'opaque') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(e.request, copy));
          }
          return res;
        });
      })
    );
    return;
  }

  // Остальное (свои картинки и файлы): сначала кэш, если нет - сеть с сохранением
  e.respondWith(
    caches.match(e.request).then(cached => {
      return cached || fetch(e.request).then(res => {
        if (res.ok && url.origin === self.location.origin) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(e.request, copy));
        }
        return res;
      });
    })
  );
});
