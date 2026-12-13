/* ذكر ونور — ثلاث لوحات افتتاحية بتصميم الفجر الزمردي. */
(function(){
'use strict';
let seen=false;
try{seen=sessionStorage.getItem('dhikr-intro-seen')==='1';sessionStorage.setItem('dhikr-intro-seen','1')}catch(_){}
const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches===true;
const times=reduce?{first:160,second:350,end:750}:seen?{first:850,second:1750,end:2750}:{first:1850,second:3850,end:5650};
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
'<section class="zn-intro-panel zn-intro-brand" aria-label="شعار ذكر ونور">',
'<div class="zn-scene zn-scene-brand"><div class="zn-ornate-arch" aria-hidden="true"></div>',
'<div class="zn-lantern zn-lantern-center" aria-hidden="true">✦</div>',
'<img src="icons/icon-512.png?v=1.6.4" alt="شعار ذكر ونور" class="zn-intro-logo" fetchpriority="high">',
'<div class="zn-intro-title">ذِكْرٌ وَنُورٌ</div>',
'<p class="zn-intro-tagline">﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾</p>',
'<div class="zn-intro-divider" aria-hidden="true">۞</div>',
'<div class="zn-intro-quran" aria-hidden="true">📖</div>',
'<div class="zn-intro-beads" aria-hidden="true">● ● ● ● ● ● ●</div></div></section>',
'<section class="zn-intro-panel zn-intro-ready" aria-label="فتح التطبيق">',
'<div class="zn-scene zn-scene-ready">',
'<img src="icons/icon-192.png?v=1.6.4" alt="شعار ذكر ونور" class="zn-intro-small">',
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
