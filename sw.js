const V='kx-ac5131ce',FILES=["./", "index.html", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "assets/body-map.webp", "assets/ex02.webp", "assets/ex03.webp", "assets/ex04.webp", "assets/ex05.webp", "assets/ex06.webp", "assets/ex07.webp", "assets/ex08.webp", "assets/ex09.webp", "assets/ex10.webp", "assets/ex11.webp", "assets/ex12.webp", "assets/ex13.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
  if(/fonts\.(googleapis|gstatic)\.com/.test(e.request.url)){const c=res.clone();caches.open(V).then(x=>x.put(e.request,c))}return res}).catch(()=>caches.match('index.html'))))});
