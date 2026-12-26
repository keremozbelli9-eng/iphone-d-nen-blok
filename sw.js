/* harita görselleri büyük (6 MB) ve değişmez: ayrı önbellekte durur, sürüm değişince yeniden inmez. Değişirse dosya adı da değişir (harita-2.js). */
const H='donen-blok-harita-1';
const C='donen-blok-v46',F=['./','index.html','three.min.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==H).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;if(/\/harita-\d+\.js$/.test(new URL(e.request.url).pathname)){e.respondWith(caches.open(H).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(x=>{if(x.ok)c.put(e.request,x.clone());return x}))));return}e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>{const n=fetch(e.request).then(x=>{if(x&&x.ok&&new URL(e.request.url).origin===location.origin)c.put(e.request,x.clone());return x}).catch(()=>r);return r||n})))});
