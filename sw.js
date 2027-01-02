/* ذكر ونور — PWA 1.0.24: fast cached startup, scoped offline fallback, no data deletion. */
const VERSION='1.0.24-official';
const CACHE='dhikr-wa-nur-v1.0.24-official';
const CORE=['./','index.html','style.css','app.js','language.js','meanings.js','profile-store.js','splash.js','pwa.js','manifest.webmanifest','privacy.html','terms.html','read.html','assets/logo.jpg','assets/home-banner.svg','assets/launch-dawn-hq.webp','assets/launch-ready-hq.webp','assets/favicon.jpg','assets/interface-valley.jpg','assets/evening-desert.jpg','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','icons/maskable-512.png'];
const REQUIRED=['index.html','style.css','app.js','language.js','meanings.js','profile-store.js','splash.js','pwa.js'];
const SCOPE=new URL(self.registration.scope);
const asURL=p=>new URL(p,SCOPE).href;
const READY=new Set(CORE.map(asURL));
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    async function add(path){
      const request=new Request(asURL(path),{cache:'reload'});
      const response=await fetch(request);
      if(!response.ok)throw Error('Failed to cache '+path);
      await cache.put(request,response.clone());
    }
    // Cache the small shell first, then optional graphics in small batches.
    for(let i=0;i<REQUIRED.length;i+=3)await Promise.all(REQUIRED.slice(i,i+3).map(add));
    const optional=CORE.filter(p=>!REQUIRED.includes(p));
    for(let i=0;i<optional.length;i+=3)await Promise.all(optional.slice(i,i+3).map(p=>add(p).catch(()=>{})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    // Retain the previous release during a switch so an existing page can still load its exact asset version.
    const previous=keys.filter(k=>k.startsWith('dhikr-wa-nur-v')&&k!==CACHE).slice(-1);
    await Promise.all(keys.filter(k=>k.startsWith('dhikr-wa-nur-')&&k!==CACHE&&!previous.includes(k)).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==SCOPE.origin||!url.pathname.startsWith(SCOPE.pathname))return;
  const isHome=url.pathname===SCOPE.pathname||url.pathname===new URL('index.html',SCOPE).pathname;
  const clean=new URL(url.href);clean.search='';clean.hash='';
  const versioned=url.searchParams.get('v')===VERSION;
  const known=READY.has(clean.href);
  const image=/\.(png|jpg|webp|svg)$/.test(url.pathname);
  event.respondWith((async()=>{
    let cache;try{cache=await caches.open(CACHE)}catch(_){return fetch(request)}
    const cacheKey=request.mode==='navigate'&&isHome?asURL('index.html'):(known&&(versioned||!url.search||image)?clean.href:request);
    const cached=await cache.match(cacheKey).catch(()=>null);
    const requestedVersion=url.searchParams.get('v');
    if(known&&requestedVersion&&requestedVersion!==VERSION&&/^\d+\.\d+\.\d+-official$/.test(requestedVersion)){
      const previous='dhikr-wa-nur-v'+requestedVersion;
      if(await caches.has(previous)){const match=await (await caches.open(previous)).match(clean.href);if(match)return match;}
    }
    // Versioned runtime files and images need no network round trip after install.
    if(cached&&request.mode!=='navigate'&&known&&(versioned||!url.search||image))return cached;
    // Keep an already-installed copy usable on slow connections or temporary 5xx errors.
    const controller=typeof AbortController==='function'&&cached?new AbortController():null;
    const timeout=controller?setTimeout(()=>controller.abort(),3000):null;
    try{
      const response=await fetch(request,{cache:request.mode==='navigate'?'no-cache':'default',...(controller?{signal:controller.signal}:{})});
      if(response.ok){
        const copy=response.clone();
        // Never replace an installed release's offline HTML with another release's shell.
        if(request.mode==='navigate'&&isHome){
          event.waitUntil((async()=>{if((await copy.clone().text()).includes('app.js?v='+VERSION))await cache.put(cacheKey,copy)})().catch(()=>{}));
        }else event.waitUntil(cache.put(cacheKey,copy).catch(()=>{}));
        return response;
      }
      if(cached&&response.status>=500)return cached;
      return response;
    }catch(_){if(cached)return cached;return Response.error()}
    finally{if(timeout!==null)clearTimeout(timeout)}
  })());
});
self.addEventListener('notificationclick',event=>{
  event.notification.close();
  event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
    for(const client of list){if('focus' in client)return client.focus()}
    return clients.openWindow('./');
  }));
});

