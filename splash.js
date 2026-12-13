/* ذكر ونور — ثلاث لوحات افتتاحية بتصميم الفجر الزمردي. */
(function(){
'use strict';
let seen=false;
try{seen=sessionStorage.getItem('dhikr-intro-seen')==='1';sessionStorage.setItem('dhikr-intro-seen','1')}catch(_){}
const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches===true;
const preview=typeof location!=='undefined'&&new URLSearchParams(location.search).has('intro');
const times=reduce?{first:160,second:350,end:750}:(seen&&!preview)?{first:850,second:1750,end:2750}:{first:2250,second:4450,end:6250};
const intro=document.createElement('div');
intro.id='zn-intro';intro.dataset.phase='brand';
intro.setAttribute('aria-label','افتتاح تطبيق ذكر ونور');
intro.innerHTML=[
'<div class="zn-intro-halo" aria-hidden="true"></div>',
'<button class="zn-intro-skip" type="button" aria-label="تخطي المقدمة">تخطي</button>',
'<section class="zn-intro-panel zn-intro-message" aria-label="رسالة إيمانية">',
'<div class="zn-scene zn-scene-dawn"><div class="zn-leaves" aria-hidden="true">❦</div>',
'<div class="zn-ornate-arch" aria-hidden="true"></div>',
'<div class="zn-lantern zn-lantern-left" aria-hidden="true">✦</div>',
'<p class="zn-intro-verse">﴿أَلَا بِذِكْرِ اللَّهِ<br>تَطْمَئِنُّ الْقُلُوبُ﴾</p>',
'<div class="zn-intro-divider" aria-hidden="true">۞</div>',
'<div class="zn-mosque-silhouette" aria-hidden="true"></div></div></section>',
'<section class="zn-intro-panel zn-intro-brand" aria-label="ذكر ونور: ألا بذكر الله تطمئن القلوب">',
'<img class="zn-splash-art" src="assets/launch-hero.jpg?v=1.6.5" alt="شعار ذكر ونور، فانوس ذهبي، مسجد عند الغروب، والمصحف مع الآية: ألا بذكر الله تطمئن القلوب" fetchpriority="high">',
'</section>',
'<section class="zn-intro-panel zn-intro-ready" aria-label="فتح التطبيق">',
'<div class="zn-scene zn-scene-ready">',
'<img src="icons/icon-192.png?v=1.6.5" alt="شعار ذكر ونور" class="zn-intro-small">',
'<p>جاري التحضير...</p>',
'<div class="zn-intro-progress" role="status" aria-label="جاري فتح التطبيق"><div></div></div>',
'<div class="zn-mosque-silhouette" aria-hidden="true"></div>',
'</div></section>'
].join('');
document.body.prepend(intro);
const started=performance.now();
let finished=false;const ids=[];
function remove(){
 if(finished)return;
 finished=true;ids.forEach(clearTimeout);intro.classList.add('zn-intro-exit');
 setTimeout(()=>intro.remove(),reduce?90:260);
}
intro.querySelector('.zn-intro-skip').addEventListener('click',remove);
const next=phase=>{if(!finished)intro.dataset.phase=phase};
ids.push(setTimeout(()=>next('message'),times.first));
ids.push(setTimeout(()=>next('ready'),times.second));
const appReady=()=>!!(document.querySelector('#nv button')&&document.querySelector('#ls')?.children.length);
const watch=setInterval(()=>{
 if(finished){clearInterval(watch);return}
 const elapsed=performance.now()-started;
 if(elapsed>=times.end&&appReady()){clearInterval(watch);remove()}
 else if(elapsed>7500){clearInterval(watch);remove()}
},100);
window.addEventListener('pagehide',()=>{clearInterval(watch);remove()},{once:true});
})();
