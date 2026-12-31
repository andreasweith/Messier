// Bei jeder neuen Version die Nummer erhöhen
const C="messier-v1",B="messier-bilder";
const F=["./","index.html","manifest.json","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("messier-")&&x!==C&&x!==B).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=new URL(e.request.url);
  // Einmal geladene Himmelsbilder bleiben auf dem Gerät und sind auch offline da
  if(u.hostname==="upload.wikimedia.org"){
    e.respondWith(caches.open(B).then(c=>c.match(u.href).then(t=>t||fetch(e.request).then(r=>{if(r.ok)c.put(u.href,r.clone());return r}))));
    return;
  }
  if(u.origin!==location.origin)return;
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
