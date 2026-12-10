/* ذكر ونور — عامل الخدمة (يعمل بدون إنترنت). غيّر رقم CACHE عند كل إصدار، وأضف أي ملف جديد إلى CORE. التعليمات في AGENTS.md */
const CACHE='dhikr-wa-nur-v1.3.2';
const CORE=['./','index.html','style.css','app.js','splash.js','pwa.js','manifest.webmanifest','privacy.html','terms.html','assets/logo.jpg','assets/favicon.jpg','assets/interface-valley.jpg','assets/evening-desert.jpg','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','icons/maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("dhikr-wa-nur-")&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const put=(r,res)=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(new URL(r.url).origin!==location.origin){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>put(r,res)).catch(()=>m)));return}
 e.respondWith(fetch(r).then(res=>put(r,res)).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))))});

self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{for(const client of list){if('focus' in client)return client.focus()}return clients.openWindow('./')}))});
