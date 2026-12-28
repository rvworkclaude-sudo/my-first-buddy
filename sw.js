/* Offline shell, scoped to the exact deployment path (including GitHub Pages repository). */
const SCOPE=new URL("./",self.location.href).pathname;
const PREFIX="buddyhub-offline-shell:"+SCOPE+":";
const CACHE=PREFIX+"v2";
const FILES=["./","./index.html","./styles.css","./core.js","./app.js","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/maskable-512.png"];
const absolute=FILES.map(f=>new URL(f,self.location.href).href);
self.addEventListener("install",event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=="GET"||url.origin!==self.location.origin||!url.pathname.startsWith(SCOPE))return;
 if(req.mode==="navigate"){event.respondWith(caches.open(CACHE).then(async cache=>{try{const response=await fetch(req);if(response.ok&&!response.redirected&&response.headers.get("content-type")?.includes("text/html"))await cache.put(new URL("./index.html",self.location.href).href,response.clone());return response}catch{return await cache.match("./index.html")||await cache.match("./")||Response.error()}}));return}
 if(!absolute.includes(url.href))return;
 event.respondWith(caches.open(CACHE).then(async cache=>{const hit=await cache.match(req);if(hit)return hit;const response=await fetch(req);if(response.ok)await cache.put(req,response.clone());return response}))
});
