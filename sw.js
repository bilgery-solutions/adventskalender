/* Static, offline-capable Advent calendar. No private inputs are sent to the server. */
const CACHE_PREFIX="madame-advent-";
const CACHE=CACHE_PREFIX+"2026-v1";
const ROOT=new URL("./",self.registration.scope).href;
const PAGE=new URL("index.html",ROOT).href;
const ASSETS=["apple-touch-icon.png","icon.svg"].map(p=>new URL(p,ROOT).href);
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 const response=await fetch(PAGE,{cache:"reload"});
 if(!response.ok)throw Error("Calendar unavailable");
 await cache.put(PAGE,response.clone());
 await Promise.allSettled(ASSETS.map(async url=>{const r=await fetch(url,{cache:"reload"});if(r.ok)await cache.put(url,r)}));
 await self.skipWaiting();
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(CACHE_PREFIX)&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener("fetch",event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=="GET"||!u.href.startsWith(ROOT))return;
 const isPage=req.mode==="navigate"&&(u.pathname===new URL(ROOT).pathname||u.pathname===new URL(PAGE).pathname);
 const asset=ASSETS.find(a=>new URL(a).pathname===u.pathname);
 if(!isPage&&!asset)return;
 const key=isPage?PAGE:asset;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  try{const response=await fetch(req);if(response.ok){await cache.put(key,response.clone());return response}const old=await cache.match(key);return old||response}
  catch(error){const old=await cache.match(key);if(old)return old;return new Response("Bitte öffne den Adventskalender einmal mit Internetverbindung.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}})}
 })());
});
