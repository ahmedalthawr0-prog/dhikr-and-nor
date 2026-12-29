/* 1.0.12 — Offline support, unobtrusive updates, no forced reload or repeated splash. */
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)){
  const VERSION='1.0.12';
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
  async function register107(){
    try{
      const r=await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'});
      await r.update();
    }catch(error){/* App continues online even if service workers are disabled. */}
  }
  addEventListener('load',()=>{
    if(typeof requestIdleCallback==='function')requestIdleCallback(register107,{timeout:3500});
    else setTimeout(register107,700);
  });
}
