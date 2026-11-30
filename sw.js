/* Робота тренажера без інтернету. Шаблон: tools/build_site.py підставляє перелік файлів і їхні SHA-256.
   Усі файли віддаються зі сховища на пристрої. Нова версія завантажується у фоні (лише змінені файли)
   і з'являється при наступному відкритті тренажера. */
const FILES = {
 "index.html": "74296290733ebe40",
 "manifest.webmanifest": "dd1cfa034439cd22",
 "audio/akord_7_00.mp3": "411659215fdfa100",
 "audio/akord_7_01.mp3": "0fc587b949760599",
 "audio/akord_7_02.mp3": "ecfa14a9e0eefdcf",
 "audio/akord_7_03.mp3": "a5cf93da8e648d32",
 "audio/akord_7_04.mp3": "3d0607286dc9f479",
 "audio/akord_7_05.mp3": "ea425a663aebc3cf",
 "audio/akord_7_06.mp3": "ec12b58efa5df358",
 "audio/akord_7_07.mp3": "5dfc8770bbf9083a",
 "audio/akord_7_08.mp3": "8677e3a55e3edc4c",
 "audio/akord_7_09.mp3": "6e7858162bedeffc",
 "audio/akord_7_10.mp3": "115cffbc10e0c6a6",
 "audio/akord_7_11.mp3": "979c7e04dce18ec5",
 "audio/akord_maj_00.mp3": "ada664c229212fbf",
 "audio/akord_maj_01.mp3": "32b6abed93e50884",
 "audio/akord_maj_02.mp3": "9592c9a5abcbd041",
 "audio/akord_maj_03.mp3": "2659387510b1108f",
 "audio/akord_maj_04.mp3": "ee5568c2ec29945c",
 "audio/akord_maj_05.mp3": "6c5967ec1e4d0d6c",
 "audio/akord_maj_06.mp3": "cfb59be5807abcc9",
 "audio/akord_maj_07.mp3": "9b3e86c3ffc99267",
 "audio/akord_maj_08.mp3": "33881a3ff6b2609d",
 "audio/akord_maj_09.mp3": "81eb03ca719508dd",
 "audio/akord_maj_10.mp3": "07141fff619fa1a1",
 "audio/akord_maj_11.mp3": "fcec1cfa887d73e4",
 "audio/akord_min_00.mp3": "c4e2b97cfa578f5c",
 "audio/akord_min_01.mp3": "4241dc07b3168407",
 "audio/akord_min_02.mp3": "0611ea52e34c3218",
 "audio/akord_min_03.mp3": "5ad149e1af31a24a",
 "audio/akord_min_04.mp3": "ca022b59cef81e37",
 "audio/akord_min_05.mp3": "1106a15711d329ec",
 "audio/akord_min_06.mp3": "72b7c1ace19f55e8",
 "audio/akord_min_07.mp3": "b3a0f9c28bc5bda8",
 "audio/akord_min_08.mp3": "b2090b64bf83662b",
 "audio/akord_min_09.mp3": "a39c905b893fd3c8",
 "audio/akord_min_10.mp3": "73ff677737760331",
 "audio/akord_min_11.mp3": "c7dd0bb6f90bed92",
 "audio/bas_n036.mp3": "bf260de9a25a8a37",
 "audio/bas_n037.mp3": "562ae0acdc4d5815",
 "audio/bas_n038.mp3": "9106cdd77715864b",
 "audio/bas_n039.mp3": "1510e0963bc0e00d",
 "audio/bas_n040.mp3": "f488c7d915052ce1",
 "audio/bas_n041.mp3": "7d72c4f1b6fe10ba",
 "audio/bas_n042.mp3": "176df4c0e19c418a",
 "audio/bas_n043.mp3": "ef2eeb1f2bdc6116",
 "audio/bas_n044.mp3": "24a56372a9f7f4d8",
 "audio/bas_n045.mp3": "6798a647551d0535",
 "audio/bas_n046.mp3": "1037c620628861c3",
 "audio/bas_n047.mp3": "f576199e494db864",
 "audio/n053.mp3": "1b8a991f421b611d",
 "audio/n054.mp3": "ca5d01a6a61395a0",
 "audio/n055.mp3": "7f7811399bfd22c0",
 "audio/n056.mp3": "b3b029c693898413",
 "audio/n057.mp3": "8777b4931a7e5f8c",
 "audio/n058.mp3": "21f3e708d15dcb3c",
 "audio/n059.mp3": "cb3931ea9654a977",
 "audio/n060.mp3": "cb3446ba87a2161a",
 "audio/n061.mp3": "0bfadf1a6727935e",
 "audio/n062.mp3": "25295ad5a09d8432",
 "audio/n063.mp3": "39a107e9cdc5b554",
 "audio/n064.mp3": "4bb9a6af79aa800c",
 "audio/n065.mp3": "1870854e9a193c63",
 "audio/n066.mp3": "ae3254b79c0e2fa6",
 "audio/n067.mp3": "fca81872e0284813",
 "audio/n068.mp3": "3bbebac2405ad0d5",
 "audio/n069.mp3": "c23fae5a800876f0",
 "audio/n070.mp3": "3f8ae5e4eb949d02",
 "audio/n071.mp3": "334c4c4b8eeada41",
 "audio/n072.mp3": "2f375eabcc5e661b",
 "audio/n073.mp3": "942a6b0b7864083b",
 "audio/n074.mp3": "186511e14e83d60b",
 "audio/n075.mp3": "02f89d46434fadd7",
 "audio/n076.mp3": "b0468cab4ae1ae68",
 "audio/n077.mp3": "dbfac01e1abfd34c",
 "audio/n078.mp3": "d024c5f4081f6378",
 "audio/n079.mp3": "357bec0a2da17201",
 "audio/n080.mp3": "115c9e17071d99bb",
 "audio/n081.mp3": "cad51da33c1f045f",
 "audio/n082.mp3": "f5ad4ceb0ac123a4",
 "audio/n083.mp3": "7ecbd951edff76d4",
 "audio/n084.mp3": "2f8eff4935d96972",
 "audio/n085.mp3": "53bbe2ab6675a4cc",
 "audio/n086.mp3": "ae9caa302933f894",
 "audio/n087.mp3": "28699f81563125c5",
 "audio/n088.mp3": "c9fcf5da09978f2c",
 "audio/n089.mp3": "0514dc9f7d1dfccd",
 "audio/n090.mp3": "1ebc2128f630461f",
 "audio/n091.mp3": "939990a5bc82044f",
 "audio/n092.mp3": "75f7fd69bf23bcad",
 "audio/n093.mp3": "221f15e5d5702915",
 "audio/semply.json": "bab466bab7a05147",
 "audio/semply_akord.json": "a26bce9e1c27c118",
 "audio/semply_bas.json": "aeff6226089802c8",
 "fonts/manrope-cyrillic.woff2": "447c49583b1b735c",
 "fonts/manrope-latin.woff2": "8c2def024c1bf31a",
 "fonts/unbounded-cyrillic.woff2": "e30bf6a6063b6a47",
 "fonts/unbounded-latin.woff2": "22f9b928aa3928a8",
 "icons/apple-180.png": "8d11a535a22d8bc4",
 "icons/icon-192.png": "dcaf04fdf67d7293",
 "icons/icon-512.png": "4287b705e1fe8456",
 "icons/maskable-512.png": "64f95b1755f3a146"
};
const CACHE = 'akordeon-trenazher';
const scope = self.registration.scope;
const keyOf = p => scope + p + '?v=' + FILES[p];

async function sha(buf) {
  const d = await crypto.subtle.digest('SHA-256', buf);
  return [...new Uint8Array(d)].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 16);
}
// Спершу звичайний запит (файл уже могла завантажити сторінка), далі в обхід кешу.
// Файл зберігається, лише якщо він саме тієї версії: сервер під час оновлення може віддати старий.
async function getFile(cache, p) {
  if (await cache.match(keyOf(p))) return;
  for (const [url, mode] of [[scope + p, 'default'], [keyOf(p), 'reload']]) {
    const r = await fetch(url, { cache: mode });
    if (!r.ok) continue;
    const buf = await r.arrayBuffer();
    if (await sha(buf) !== FILES[p]) continue;
    await cache.put(keyOf(p), new Response(buf, { headers: { 'Content-Type': r.headers.get('Content-Type') || '' } }));
    return;
  }
  throw new Error('file not available: ' + p);
}
self.addEventListener('install', e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await Promise.all(Object.keys(FILES).map(p => getFile(cache, p)));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE), keep = new Set(Object.keys(FILES).map(keyOf));
  for (const r of await cache.keys()) if (!keep.has(r.url)) await cache.delete(r);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !u.href.startsWith(scope)) return;
  const p = u.pathname.slice(new URL(scope).pathname.length) || 'index.html';
  if (!(p in FILES)) return;
  e.respondWith((async () => {
    const r = await (await caches.open(CACHE)).match(keyOf(p));
    return r || fetch(e.request);
  })());
});
