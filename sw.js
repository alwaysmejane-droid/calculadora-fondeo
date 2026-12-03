// cache para que funcione sin internet una vez instalada
const C='fondeo-v10',F=['./','index.html','manifest.webmanifest','icono.svg','icono.png','ocr/tesseract.min.js','ocr/worker.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).catch(()=>{})));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request))));
