const C="bandboxremote-v0.9.21";
const F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("bandboxremote-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Network first, so a new version shows at once. The cache is only for offline use.
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||e.request.cache==="no-store"||new URL(e.request.url).origin!==location.origin||new URL(e.request.url).searchParams.has("code"))return; // a login answer is never stored
 e.respondWith(fetch(e.request,e.request.mode==="navigate"?{cache:"no-cache"}:{}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
