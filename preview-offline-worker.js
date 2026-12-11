const scope = new URL(self.registration.scope);
const cachePrefix = 'keystone-field-preview-shell:' + scope.pathname + ':';
const cacheName = cachePrefix + 'a2ab4afbab1a6a8a4f52';
const version = 'a2ab4afbab1a6a8a4f52';
const versioned = new Set(["field-offline.js", "field-layout.js", "field-layout.css", "field-guide.js", "field-plants.js", "field-gps.js", "scouting-geometry.js", "assets/leaflet.css", "assets/leaflet.js", "assets/proj4.js", "assets/geotiff.js",]);
const shell = [
  'index.html', 'field-layout.css', 'field-layout.js', 'field-gps.js', 'field-guide.js', 'field-plants.js',
  'field-offline.js', 'scouting-geometry.js', 'assets/leaflet.css', 'assets/leaflet.js',
  'assets/proj4.js', 'assets/geotiff.js', 'assets/images/layers.png',
  'assets/images/layers-2x.png', 'assets/images/marker-icon.png',
  'assets/images/marker-icon-2x.png', 'assets/images/marker-shadow.png',
  "field-guide-photos/acer-saccharum.jpg", "field-guide-photos/allegheny-blackberry.jpg", "field-guide-photos/amelanchier-arborea.jpg", "field-guide-photos/amelanchier-canadensis.jpg", "field-guide-photos/amelanchier-laevis.jpg", "field-guide-photos/asimina-triloba.jpg", "field-guide-photos/carya-laciniosa.jpg", "field-guide-photos/carya-ovata.jpg", "field-guide-photos/carya-tomentosa.jpg", "field-guide-photos/corylus-americana.jpg", "field-guide-photos/corylus-cornuta.jpg", "field-guide-photos/diospyros-virginiana.jpg", "field-guide-photos/gaylussacia-baccata.jpg", "field-guide-photos/helianthus-tuberosus.jpg", "field-guide-photos/highbush-blueberry.jpg", "field-guide-photos/juglans-nigra.jpg", "field-guide-photos/malva-neglecta.jpg", "field-guide-photos/morus-rubra.jpg", "field-guide-photos/plantago-major.jpg", "field-guide-photos/portulaca-oleracea.jpg", "field-guide-photos/rubus-idaeus.jpg", "field-guide-photos/rubus-occidentalis.jpg", "field-guide-photos/stellaria-media.jpg", "field-guide-photos/taraxacum-officinale.jpg", "field-guide-photos/urtica-dioica.jpg", "field-guide-photos/vaccinium-angustifolium.jpg", "field-guide-photos/vaccinium-macrocarpon.jpg", "field-guide-photos/vaccinium-pallidum.jpg", "field-guide-photos/vitis-riparia.jpg", "field-guide-photos/wild-strawberry.jpg",
].map(file => new URL(file+(versioned.has(file)?'?v='+version:''),scope).href);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(shell)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(cachePrefix)&&key!==cacheName)
    .map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== scope.origin) return;
  const entry = event.request.mode === 'navigate' &&
    [scope.pathname, scope.pathname + 'index.html'].includes(url.pathname) ? shell[0] : url.href;
  if (!shell.includes(entry)) return;
  event.respondWith((async () => {
    try {
      const live=await fetch(event.request,{cache:'no-store'});
      if(live.ok)return live;
    }catch{}
    const cached=await (await caches.open(cacheName)).match(entry);
    return cached||Response.error();
  })());
});
