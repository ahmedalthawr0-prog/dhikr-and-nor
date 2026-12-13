/* ذكر ونور — الصورتان المعتمدتان، 3 ثوانٍ إجمالاً، بلا مشهد داكن. */
(function(){
  'use strict';
  const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches===true;
  const times=reduce?{swap:180,end:420}:{swap:1700,end:3000};
  const intro=document.createElement('div');
  intro.id='zn-intro';
  intro.dataset.phase='brand';
  intro.setAttribute('aria-label','افتتاح تطبيق ذكر ونور');
  intro.innerHTML=[
    '<button class="zn-intro-skip" type="button" aria-label="تخطي المقدمة">تخطي</button>',
    '<section class="zn-intro-panel zn-intro-brand" aria-label="شعار ذكر ونور عند الفجر">',
      '<img class="zn-intro-fullart" src="assets/launch-dawn-hq.webp?v=1.6.6" alt="ذكر ونور، ألا بذكر الله تطمئن القلوب، مع الفانوس والمصحف والشروق" fetchpriority="high" decoding="async">',
    '</section>',
    '<section class="zn-intro-panel zn-intro-ready" aria-label="جاري فتح التطبيق">',
      '<img class="zn-intro-fullart" src="assets/launch-ready-hq.webp?v=1.6.6" alt="شعار ذكر ونور وجاري التحضير" decoding="async">',
    '</section>'
  ].join('');
  document.body.prepend(intro);
  const started=performance.now();
  let finished=false;
  const ids=[];
  const imageList=[...intro.querySelectorAll('img')];
  for(const image of imageList){if(!image.complete){image.decode?.().catch(()=>{})}}
  function remove(){
    if(finished)return;
    finished=true;
    ids.forEach(clearTimeout);
    clearInterval(watch);
    intro.classList.add('zn-intro-exit');
    setTimeout(()=>intro.remove(),reduce?40:180);
  }
  intro.querySelector('.zn-intro-skip').addEventListener('click',remove);
  ids.push(setTimeout(()=>{if(!finished)intro.dataset.phase='ready'},times.swap));
  const appReady=()=>!!(document.querySelector('#nv button')&&document.querySelector('#ls')?.children.length);
  const watch=setInterval(()=>{
    if(finished){clearInterval(watch);return}
    const elapsed=performance.now()-started;
    if(elapsed>=times.end&&appReady())remove();
    else if(elapsed>=5500)remove();
  },80);
  window.addEventListener('pagehide',remove,{once:true});
})();
