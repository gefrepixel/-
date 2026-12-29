const version='gefre-academy-shell-academy-1.10-materials';
const files=['./','./index.html','./app.js?v=academy-1.10-materials','./style.css?v=academy-1.10-materials','./manifest.json','./icon-192.png?v=academy-1.10-materials','./icon-512.png?v=academy-1.10-materials','./academy-content.js?v=academy-1.10-materials','./academy-stream.js?v=academy-1.10-materials','./academy-excerpts.js?v=academy-1.10-materials','./academy-feedback.js?v=academy-1.10-materials','./lessons.js?v=academy-1.10-materials','./lessons.css?v=academy-1.10-materials','./gefre-georgian-regular.ttf','./gefre-georgian-bold.ttf','./gefre-georgian-title.ttf'];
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
