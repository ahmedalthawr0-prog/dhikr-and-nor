/* 1.7.5 — Offline support, unobtrusive updates, no forced reload or repeated splash. */
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)){
  const VERSION='1.7.5';
  const hadController=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
    if(!hadController||document.getElementById('dhikr-update17'))return;
    const button=document.createElement('button');
    button.type='button';
    button.id='dhikr-update17';
    button.textContent='تحديث جديد جاهز — اضغط لتطبيقه';
    button.setAttribute('aria-label','تحديث ذكر ونور إلى أحدث نسخة');
    button.addEventListener('click',()=>location.reload());
    document.body.append(button);
  });
  addEventListener('load',async()=>{
    try{
      const r=await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'});
      await r.update();
    }catch(error){/* App continues online even if service workers are disabled. */}
  });
}
