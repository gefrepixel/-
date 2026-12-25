const version='gefre-academy-shell-v38';
const files=['./','./index.html','./app.js?v=38','./style.css?v=38','./manifest.json','./icon-192.png?v=38','./icon-512.png?v=38','./lessons.js?v=38','./lessons.css?v=38','./assets/sets-1-1/sorting.png','./assets/sets-1-1/botanical.webp'];
const urls=new Set(files.map(f=>new URL(f,self.location.href).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('gefre-academy-shell-')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET'&&urls.has(e.request.url))
 e.respondWith(fetch(e.request,{cache:"no-cache"}).then(async r=>{
 if(r.ok)await (await caches.open(version)).put(e.request,r.clone());
 return r;
 }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
