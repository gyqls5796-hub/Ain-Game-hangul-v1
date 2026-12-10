// 한글 놀이 오프라인 저장. 게임을 고치면 아래 버전 숫자를 올려 주세요.
const CACHE = 'hangul-play-v10';
const FILES = ['./', './index.html', './manifest.json', './icon-180.png', './icon-192.png', './icon-512.png',
  './img/w01.webp', './img/w02.webp', './img/w03.webp', './img/w04.webp', './img/w05.webp', './img/w06.webp', './img/w07.webp', './img/w08.webp', './img/w09.webp', './img/w10.webp', './img/w11.webp', './img/w12.webp', './img/w13.webp', './img/w14.webp', './img/w15.webp', './img/w16.webp', './img/w17.webp', './img/w18.webp', './img/w19.webp', './img/w20.webp', './img/w21.webp', './img/w22.webp', './img/w23.webp', './img/w24.webp', './img/w25.webp', './img/w26.webp', './img/w27.webp', './img/w28.webp', './img/w29.webp', './img/w30.webp', './img/w31.webp', './img/w32.webp', './img/w33.webp', './img/w34.webp', './img/w35.webp', './img/w36.webp', './img/w37.webp', './img/w38.webp', './img/w39.webp', './img/w40.webp', './img/w41.webp', './img/w42.webp', './img/w43.webp', './img/w44.webp', './img/w45.webp', './img/w46.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// 인터넷이 되면 새 파일을 받아 저장하고, 안 되면 저장해 둔 파일로 엽니다.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
