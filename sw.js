const CACHE = 'floatsting-v42-plates';
// Bump only when replacing artwork at an existing URL.
const ART = 'floatsting-art-v1';
const ASSETS = [
  './',
  './index.html',
  './app.css',
  './app.js',
  './coach.js',
  './coach.css',
  './body.js',
  './icon.svg',
  './manifest.json',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
  './fonts/fonts.css',
  './fonts/dela.woff2',
  './fonts/hanken-400.woff2',
  './fonts/hanken-500.woff2',
  './fonts/hanken-600.woff2',
  './fonts/hanken-700.woff2'
];

const ART_FILES = [
  './art/gale-poses.webp',
  './art/fang-garnet-poses.webp',
  './art/ember-poses.webp',
  './art/tide-poses.webp',
  './art/volt-poses.webp',
  './art/granite-poses.webp',
  './art/still-poses.webp',
  './art/flash-poses.webp',
  './art/tide-pair-poses.webp',
  './art/scenes/gale-7.webp',
  './art/scenes/fang-20.webp',
  './art/scenes/fang-23.webp',
  './art/scenes/fang-21.webp',
  './art/scenes/fang-25.webp',
  './art/scenes/fang-24.webp',
  './art/scenes/fang-22.webp',
  './art/scenes/ember-14.webp',
  './art/scenes/ember-18.webp',
  './art/scenes/ember-15.webp',
  './art/scenes/ember-21.webp',
  './art/scenes/ember-17.webp',
  './art/scenes/ember-19.webp',
  './art/scenes/volt-14.webp',
  './art/scenes/volt-17.webp',
  './art/scenes/volt-15.webp',
  './art/scenes/volt-18.webp',
  './art/scenes/volt-16.webp',
  './art/scenes/volt-19.webp',
  './art/scenes/still-13.webp',
  './art/scenes/still-22.webp',
  './art/scenes/still-14.webp',
  './art/scenes/still-20.webp',
  './art/scenes/still-18.webp',
  './art/scenes/still-21.webp',
  './art/scenes/flash-9.webp',
  './art/scenes/granite-15.webp',
  './art/scenes/tide-7.webp',
  './art/plates/tabbouleh.webp',
  './art/plates/tacos.webp',
  './art/plates/tuna-bowl.webp',
  './art/plates/lentils.webp',
  './art/plates/wrap.webp',
  './art/plates/salmon.webp',
  './art/plates/harissa.webp',
  './art/plates/tofu.webp',
  './art/plates/shrimp.webp',
  './art/plates/steak.webp',
  './art/body/figure.glb',
  './art/body/figure.json',
  './art/body/t/bike-or-incline-walk-flash.webp',
  './art/body/t/bike-or-incline-walk-granite.webp',
  './art/body/t/bird-dog-flash.webp',
  './art/body/t/bird-dog-granite.webp',
  './art/body/t/cable-crunch-fang.webp',
  './art/body/t/chest-supported-row-gale.webp',
  './art/body/t/chest-supported-row-volt.webp',
  './art/body/t/curl-up-flash.webp',
  './art/body/t/curl-up-granite.webp',
  './art/body/t/dead-bug-flash.webp',
  './art/body/t/dead-bug-granite.webp',
  './art/body/t/farmer-carry-flash.webp',
  './art/body/t/farmer-carry-granite.webp',
  './art/body/t/hack-squat-fang.webp',
  './art/body/t/half-kneeling-cable-chop-flash.webp',
  './art/body/t/half-kneeling-cable-chop-granite.webp',
  './art/body/t/incline-barbell-bench-press-gale.webp',
  './art/body/t/incline-dumbbell-press-gale.webp',
  './art/body/t/incline-dumbbell-press-volt.webp',
  './art/body/t/kneeling-ab-wheel-rollout-gale.webp',
  './art/body/t/lat-pulldown-gale.webp',
  './art/body/t/lat-pulldown-volt.webp',
  './art/body/t/lateral-raise-fang.webp',
  './art/body/t/lateral-raise-gale.webp',
  './art/body/t/lateral-raise-volt.webp',
  './art/body/t/leg-extension-fang.webp',
  './art/body/t/leg-press-volt.webp',
  './art/body/t/pallof-press-volt.webp',
  './art/body/t/romanian-deadlift-fang.webp',
  './art/body/t/seated-leg-curl-fang.webp',
  './art/body/t/seated-leg-curl-volt.webp',
  './art/body/t/side-plank-flash.webp',
  './art/body/t/side-plank-granite.webp',
  './art/body/t/sled-push-flash.webp',
  './art/body/t/sled-push-granite.webp',
  './art/body/t/standing-calf-raise-fang.webp',
];

async function cacheArt() {
  const cache = await caches.open(ART);
  const hits = await Promise.all(ART_FILES.map(file => cache.match(file)));
  const missing = ART_FILES.filter((file, i) => !hits[i]);
  if (missing.length) await cache.addAll(missing);
}

self.addEventListener('install', function (e) {
  e.waitUntil(
    Promise.all([caches.open(CACHE).then(c => c.addAll(ASSETS.map(f => new Request(f, { cache: 'reload' })))), cacheArt()])
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k.startsWith('floatsting-') && k !== CACHE && k !== ART; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return caches.open(ART); }).then(function (c) {
      // Dish photos moved to art/plates; drop the replaced set so it stops taking space.
      return c.keys().then(function (reqs) {
        return Promise.all(reqs.filter(function (r) { return r.url.includes('/art/meals/'); }).map(function (r) { return c.delete(r); }));
      });
    }).then(function () { return self.clients.claim(); })
  );
});

// Network-first for the app shell so a deploy shows up on the next open; cache is the offline fallback.
var SHELL = /\/(index\.html|body\.js|coach\.js|coach\.css|app\.js|app\.css|sw\.js|manifest\.json)?$/;

// Cache-first for the local artwork and fonts.
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (req.mode === 'navigate' || (url.origin === location.origin && SHELL.test(url.pathname))) {
    // Revalidate: the browser's own cache can hold the previous deploy for ten minutes.
    e.respondWith(
      fetch(req.url, { cache: 'no-cache' }).then(function (res) {
        if (res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { try { c.put(req, copy); } catch (err) {} });
        }
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) { return hit || caches.match('./index.html'); });
      })
    );
    return;
  }
  if (url.origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(url.pathname.includes('/art/') ? ART : CACHE);
    const hit = await cache.match(req);
    if (hit) return hit;
    const res = await fetch(req);
    if (res.ok) await cache.put(req, res.clone()).catch(() => {});
    return res;
  })());
});
