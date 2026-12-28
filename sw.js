/* ذكر ونور — PWA 1.0.6: تحديث موثوق دون حذف بيانات localStorage. */
const CACHE='dhikr-wa-nur-v1.0.6-official-privacy';
const CORE=['./','index.html','style.css','app.js','language.js','meanings.js','profile-store.js','splash.js','pwa.js','manifest.webmanifest','privacy.html','terms.html','assets/logo.jpg','assets/home-banner.svg','assets/launch-dawn-hq.webp','assets/launch-ready-hq.webp','assets/favicon.jpg','assets/interface-valley.jpg','assets/evening-desert.jpg','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','icons/maskable-512.png'];
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await Promise.all(CORE.map(async path=>{
      try{
        const request=new Request(new URL(path,self.registration.scope),{cache:'reload'});
        const response=await fetch(request);
        if(response.ok)await cache.put(request,response.clone());
      }catch(_){/* Individual optional file failures do not block an update. */}
    }));
    const required=await Promise.all(['index.html','app.js','language.js','meanings.js','profile-store.js','style.css'].map(p=>cache.match(new URL(p,self.registration.scope))));
    if(required.some(r=>!r))throw Error('Required app files were not cached');
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(k=>k.startsWith('dhikr-wa-nur-')&&k!==CACHE).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||new URL(request.url).origin!==location.origin)return;
  event.respondWith((async()=>{
    try{
      const response=await fetch(request,request.mode==='navigate'?{cache:'no-store'}:undefined);
      if(response.ok){
        const copy=response.clone();
        event.waitUntil(caches.open(CACHE).then(c=>c.put(request,copy)).catch(()=>{}));
      }
      return response;
    }catch(_){
      const cached=await caches.match(request,{ignoreSearch:true});
      if(cached)return cached;
      if(request.mode==='navigate'){
        const index=await caches.match(new URL('index.html',self.registration.scope));
        if(index)return index;
      }
      return Response.error();
    }
  })());
});
self.addEventListener('notificationclick',event=>{
  event.notification.close();
  event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
    for(const client of list){if('focus' in client)return client.focus()}
    return clients.openWindow('./');
  }));
});
