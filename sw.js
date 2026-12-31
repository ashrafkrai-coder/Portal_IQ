const V='iq-v8';
const SHELL=['./','index.html','config.js','manifest.json','favicon-32.png','icon-180.png','icon-192.png','icon-512.png','maskable-192.png','maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('iq-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin)return;
 if(r.mode==='navigate'){
  e.respondWith(fetch(r).then(resp=>{if(resp.ok)caches.open(V).then(c=>c.put('./',resp.clone()));return resp}).catch(async()=>await caches.match('./')||await caches.match('index.html')));
  return;
 }
 e.respondWith(caches.open(V).then(async c=>{
  const cached=await c.match(r,{ignoreSearch:true});
  const network=fetch(r).then(resp=>{if(resp.ok)c.put(r,resp.clone());return resp}).catch(()=>cached);
  return cached||network;
 }));
});

