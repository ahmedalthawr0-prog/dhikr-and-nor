/* شاشة البداية: الشعار فقط، تظهر دائمًا ولا خيارات لها. التعليمات في AGENTS.md */
(function(){
const pts=[...Array(16)].map((_,i)=>`<i class='pt' style='left:${(i*37)%100}%;animation-delay:${(i%8)*.5}s;animation-duration:${3+(i%4)}s'></i>`).join('');
document.body.insertAdjacentHTML('afterbegin',`<div id='spl' class='sp-z'><div class='sp-pat'></div>${pts}<div class='sp-lg' style='background-image:var(--hlogo)'></div><div class='sp-s'>﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾</div></div>`);
const e=document.getElementById('spl'),h=()=>{e.classList.add('out');setTimeout(()=>e.remove(),700)};
e.onclick=h;e.addEventListener('pointerdown',h,{once:true});setTimeout(h,1300);
})();
