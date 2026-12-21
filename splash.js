/* Show the native progress screen on each open. Keep the artwork preview explicit. */
(function(){
  'use strict';
  const force=new URLSearchParams(location.search).has('intro');
  const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches===true;
  const times=reduce?{swap:130,end:390}:force?{swap:2150,end:4000}:{swap:0,end:1550};
  const intro=document.createElement('div');
  intro.id='zn-intro';intro.dataset.phase=force?'brand':'ready';
  intro.setAttribute('aria-label','افتتاح تطبيق ذكر ونور');
  intro.innerHTML=[
    '<section class="zn-intro-panel zn-intro-brand" aria-label="ذكر ونور عند الفجر">',
      '<img class="zn-intro-fullart" src="assets/launch-dawn-hq.webp?v=1.7.2" alt="شعار ذكر ونور، فانوس ذهبي ومصحف عند الفجر" fetchpriority="high" decoding="async">',
    '</section>',
    '<section class="zn-intro-panel zn-intro-ready" aria-label="جاري فتح التطبيق">',
      '<div class="zn-ready-native">',
        '<img src="icons/icon-512.png?v=1.7.2" alt="شعار ذكر ونور" class="zn-ready-logo">',
        '<p>جارٍ التحضير…</p>',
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
