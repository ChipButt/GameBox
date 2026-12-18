self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope)||r.headers.has("range"))return;e.respondWith(fetch(r,{cache:"no-cache"}));});