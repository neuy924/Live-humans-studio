// Live Humans — Prompt Studio V1.4.1. Bump VERSION for every release.
const VERSION = '1.4.1';
const PREFIX = 'live-humans-prompt-studio:' + self.registration.scope + ':';
const CACHE = PREFIX + VERSION;
const BASE = new URL(self.registration.scope);
const INDEX = new URL('index.html', BASE).href;
const ASSETS = ['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'].map(p=>new URL(p,BASE).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('message',event=>{if(event.data?.type==='ACTIVATE_UPDATE')self.skipWaiting();});
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==BASE.origin)return;
 if(r.mode==='navigate'&&(u.pathname===BASE.pathname||u.pathname===new URL(INDEX).pathname)){event.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(INDEX))||fetch(r);})());return;}
 if(ASSETS.includes(u.href)){event.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(r))||fetch(r);})());}
});
