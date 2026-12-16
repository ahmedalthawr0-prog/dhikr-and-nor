/* ذكر ونور — افتتاح اختياري مرة واحدة، دون مضاعفة شريط الهاتف أو التأخير المتكرر. */
(function(){
  'use strict';
  const force=new URLSearchParams(location.search).has('intro');
  const flag='dhikr-intro-shown-1.7';
  try{
    if(!force&&localStorage.getItem(flag)==='1')return;
    // Explicit previews count as having seen the intro too; the next normal visit is instant.
    localStorage.setItem(flag,'1');
  }catch(_){}
  const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches===true;
  const times=reduce?{swap:130,end:390}:{swap:2150,end:4000};
  const intro=document.createElement('div');
  intro.id='zn-intro';intro.dataset.phase='brand';
  intro.setAttribute('aria-label','افتتاح تطبيق ذكر ونور');
  intro.innerHTML=[
    '<section class="zn-intro-panel zn-intro-brand" aria-label="ذكر ونور عند الفجر">',
      '<img class="zn-intro-fullart" src="assets/launch-dawn-hq.webp?v=1.7.2" alt="شعار ذكر ونور، فانوس ذهبي ومصحف عند الفجر" fetchpriority="high" decoding="async">',
    '</section>',
    '<section class="zn-intro-panel zn-intro-ready" aria-label="جاري فتح التطبيق">',
      '<div class="zn-ready-native">',
        '<img src="icons/icon-512.png?v=1.7.2" alt="شعار ذكر ونور" class="zn-ready-logo">',
        '<p>جاري التحضير...</p>',
        '<div class="zn-ready-track" role="progressbar" aria-label="فتح التطبيق"><span></span></div>',
      '</div>',
    '</section>',
    '<button class="zn-intro-skip" type="button" aria-label="تخطي المقدمة">تخطي</button>'
  ].join('');
  document.body.prepend(intro);
  const started=performance.now(),ids=[];
  let finished=false;
  function remove(){
    if(finished)return;
    finished=true;
    for(const id of ids)clearTimeout(id);
    clearInterval(watch);
    intro.classList.add('zn-intro-exit');
    setTimeout(()=>intro.remove(),reduce?50:200);
  }
  intro.querySelector('.zn-intro-skip')?.addEventListener('click',remove);
  ids.push(setTimeout(()=>{if(!finished)intro.dataset.phase='ready'},times.swap));
  const appReady=()=>!!(document.querySelector('#nv button')&&document.querySelector('#ls')?.children.length);
  const watch=setInterval(()=>{
    if(finished){clearInterval(watch);return}
    const elapsed=performance.now()-started;
    if(elapsed>=times.end&&appReady())remove();
    else if(elapsed>5600)remove();
  },80);
  window.addEventListener('pagehide',remove,{once:true});
})();
