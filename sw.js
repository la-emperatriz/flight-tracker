const APP='ft-app-v2',TILES='ft-tiles-v1';
const F=['./','index.html','manifest.json','icon.svg','icon.png','lib/maplibre-gl.js','lib/maplibre-gl.css'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(APP).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==APP&&k!==TILES).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const isTile=u=>/arcgisonline\.com|elevation-tiles-prod/.test(u);
self.addEventListener('fetch',e=>{
  const u=e.request.url;
  if(e.request.method!=='GET')return;
  if(isTile(u)){
    e.respondWith(caches.open(TILES).then(async c=>{const hit=await c.match(u);if(hit)return hit;
      const r=await fetch(u,{mode:'cors'});if(r.ok)c.put(u,r.clone());return r}));
    return;
  }
  // app files: network first (so updates arrive), cache fallback when offline
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&new URL(u).origin===location.origin){const cp=r.clone();caches.open(APP).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
