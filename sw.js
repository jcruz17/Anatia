// Con internet usa la versión más nueva; sin internet, la guardada.
const C='foto-2666f2f1',F=['./', 'style.css', 'content.js', 'content2.js', 'sims.js', 'sims2.js', 'campo.js', 'menu.js', 'app.js', 'archivo.woff2', 'manifest.webmanifest', 'photophy-180.png', 'photophy-192.png', 'photophy-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('foto-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(async()=>await caches.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?caches.match('./'):Response.error())))});
