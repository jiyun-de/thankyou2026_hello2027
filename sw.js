const C='ty2026-v55';
const FILES=['./','./index.html','./poster.webp','./poster-bg.webp','./poster-clean.webp','./poster-ext.webp','./poster-sub.webp','./drb-logo.png','./kakao-qr.png','./adt-map.webp','./adt-street.webp','./adt-alley.webp','./biff-map.webp','./biff-exit.webp','./biff-park.webp','./biff-hall.webp','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
// 네트워크 우선, 오프라인이면 캐시
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{
    if(r.ok&&new URL(e.request.url).origin===location.origin){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));}
    return r;
  }).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));
});
