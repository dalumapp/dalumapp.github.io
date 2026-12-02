// DALU MAPP: conserva solo i file dell'app (non i contenuti del sito, che vengono sempre letti dal vivo)
const V='dalu-mapp-v1';
const FILES=['./','index.html','countries.json','icon-192.png','icon-512.png','favicon-32.png','manifest.webmanifest','lib/globe.gl.min.js','lib/topojson-client.min.js','fonts/libre-baskerville-700.woff2','fonts/source-sans-3-400.woff2','fonts/source-sans-3-600.woff2','fonts/source-sans-3-700.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||e.request.method!=='GET')return;
 // prima la rete (così gli aggiornamenti dell'app arrivano subito), poi la copia salvata se offline
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
