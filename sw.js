/* Atomic, versioned offline shell. Only this app's caches are removed. */
'use strict';
const CACHE='ansoain-ope-t02-20261203a';
const CORE=["./", "./index.html", "./styles.css", "./engine.js", "./app.js", "./data/content.js", "./tema02.html", "./data/tema02.js", "./data/fuente_tema_01.pdf", "./manifest.webmanifest", "./icons/icon-180.png", "./icons/icon-192.png", "./icons/icon-512.png"];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('ansoain-ope-')&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim();})()));
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(event.request.method!=='GET'||url.origin!==self.location.origin)return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);const cached=await cache.match(event.request,{ignoreSearch:true});if(cached)return cached;if(event.request.mode==='navigate'){try{return await fetch(event.request);}catch(e){return (await cache.match('./index.html'))||Response.error();}}return fetch(event.request);})());
});
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting();if(event.data?.type==='STATUS')event.waitUntil((async()=>{const cache=await caches.open(CACHE);const checks=await Promise.all(CORE.map(u=>cache.match(u)));event.ports[0]?.postMessage({ready:checks.every(Boolean),cache:CACHE});})());});
