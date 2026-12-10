/* شاشة البداية الخفيفة؛ يعرض الشعار دائمًا في الرئيسية، ولا يوقف اللمس عند العودة. */
(function(){
  let alreadySeen=false;
  try{
    alreadySeen=sessionStorage.getItem('dhikr-splash-once')==='1';
    sessionStorage.setItem('dhikr-splash-once','1');
  }catch(_){}
  if(alreadySeen)return;
  document.body.insertAdjacentHTML('afterbegin',
    "<div id='spl' class='sp-z' role='presentation'><div class='sp-lg' style='background-image:var(--hlogo)'></div><div class='sp-s'>﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾</div></div>"
  );
  const splash=document.getElementById('spl');
  if(!splash)return;
  let closed=false;
  function closeSplash(){
    if(closed)return;
    closed=true;
    splash.classList.add('out');
    splash.style.pointerEvents='none';
    setTimeout(()=>splash.remove(),220);
  }
  splash.addEventListener('pointerdown',closeSplash,{once:true,passive:true});
  setTimeout(closeSplash,900);
})();
