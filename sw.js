// Kill-switch: removes any older cached version (v1-v4) so the original link always opens the latest page.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())await caches.delete(k);
  await self.registration.unregister();
  const cs=await self.clients.matchAll({type:'window'});
  cs.forEach(c=>c.navigate(c.url));
})()));
self.addEventListener('fetch',()=>{});
