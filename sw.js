const version='rs-web-2';
const urls=['./','logo.png','manifest.webmanifest','180.png','192.png','512.png'].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(urls)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!urls.includes(e.request.url))return;
 e.respondWith((async()=>{
  const cache=await caches.open(version);
  try{const res=await fetch(e.request);if(res.ok&&!res.redirected)await cache.put(e.request,res.clone());return res}
  catch{return (await cache.match(e.request))||Response.error()}
 })());
});
