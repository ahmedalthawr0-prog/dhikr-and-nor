/* Actual Chromium smoke test with real UI, history and local storage. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {spawn}=require('node:child_process'),assert=require('node:assert/strict');
const root=path.resolve(process.env.DHIKR_TEST_ROOT || path.resolve(__dirname,'..')),port=9137,debugPort=9138;
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png'};
let delayStyles108=false;
const server=http.createServer((req,res)=>{
  let key=decodeURI(new URL(req.url,'http://127.0.0.1').pathname);
  if(key==='/')key='/index.html';
  const file=path.resolve(root,'.'+key);
  if(!file.startsWith(root+path.sep))return res.writeHead(403).end();
  fs.readFile(file,(err,b)=>{
    if(err)return res.writeHead(404).end();
    const deliver=()=>{if(res.destroyed)return;res.writeHead(200,{'content-type':types[path.extname(file)]||'application/octet-stream','cache-control':'no-store'});res.end(b)};
    if(delayStyles108&&key==='/style.css')setTimeout(deliver,5500);else deliver();
  });
});
const sleep=n=>new Promise(r=>setTimeout(r,n));
async function getTabs(){const r=await fetch('http://127.0.0.1:'+debugPort+'/json');return r.json()}
async function main(){
  await new Promise(resolve=>server.listen(port,'127.0.0.1',resolve));
  const chrome=process.env.CHROME_BIN||'/usr/bin/google-chrome';
  const profile=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'dhikr-smoke-'));
  const child=spawn(chrome,['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--remote-allow-origins=*','--remote-debugging-port='+debugPort,'--user-data-dir='+profile,'--window-size=420,900','about:blank'],{stdio:'ignore'});
  try{
    let page;
    for(let i=0;i<80;i++){try{page=(await getTabs()).find(x=>x.type==='page');if(page)break}catch(_){}await sleep(250)}
    assert.ok(page,'Chromium debugging endpoint available');
    const ws=new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((ok,fail)=>{ws.addEventListener('open',ok,{once:true});ws.addEventListener('error',fail,{once:true})});
    let id=0;const waiting=new Map();
    ws.addEventListener('message',e=>{
      const msg=JSON.parse(e.data);
      if(!msg.id)return;
      const pair=waiting.get(msg.id);if(!pair)return;waiting.delete(msg.id);
      if(msg.error)pair.fail(Error(JSON.stringify(msg.error)));
      else pair.ok(msg.result);
    });
    function send(method,params={}){
      return new Promise((ok,fail)=>{const n=++id;waiting.set(n,{ok,fail});ws.send(JSON.stringify({id:n,method,params}))});
    }
    async function evalJs(expr){
      const o=await send('Runtime.evaluate',{expression:expr,returnByValue:true,awaitPromise:true});
      if(o.exceptionDetails)throw Error('Eval: '+JSON.stringify(o.exceptionDetails).slice(0,600));
      return o.result.value;
    }
    await send('Page.enable');await send('Runtime.enable');
    // Slow or unavailable CSS cannot hide the immediate HTML recovery screen.
    delayStyles108=true;
    await send('Page.navigate',{url:'http://127.0.0.1:'+port+'/?slow=1'});
    let painted108=false;
    for(let i=0;i<20;i++){
      await sleep(100);
      painted108=await evalJs(`(()=>{const e=document.getElementById('bootStatus107');return !!e&&e.getBoundingClientRect().height>0&&getComputedStyle(e).visibility==='visible'&&getComputedStyle(e).backgroundColor==='rgb(255, 253, 246)'&&document.documentElement.hasAttribute('data-startup108')&&!document.documentElement.hasAttribute('data-style108')&&e.querySelector('a').getAttribute('href')==='read.html'})()`);
      if(painted108)break;
    }
    assert.ok(painted108,'Initial recovery screen is actually painted while stylesheet is blocked');
    await send('Emulation.setScriptExecutionDisabled',{value:true});
    await send('Page.navigate',{url:'http://127.0.0.1:'+port+'/read.html'});
    await sleep(250);
    assert.ok(await evalJs("document.querySelectorAll('article').length>0&&!document.querySelector('script,link[rel=stylesheet],img')&&getComputedStyle(document.querySelector('.recitation')).fontSize==='23px'"),'Static reader displays Arabic text with no JavaScript or external rendering dependencies');
    await send('Emulation.setScriptExecutionDisabled',{value:false});
    delayStyles108=false;
    await send('Page.navigate',{url:'http://127.0.0.1:'+port+'/?intro=1'});
    let phase=null;
    for(let i=0;i<24;i++){
      await sleep(200);
      phase=await evalJs("document.querySelector('#zn-intro')?.dataset.phase");
      if(phase==='ready')break;
    }
    assert.equal(phase,'ready','Preview reaches real animated second stage');
    assert.ok(await evalJs("!document.querySelector('#zn-intro button')"),'No skip button on preview');
    await sleep(2600);
    const ready=await evalJs("({tab,ui:!!document.querySelector('#nv button'),day:DY.includes(fd(new Date())),intro:!!document.querySelector('#zn-intro'),portable:!!document.querySelector('#portableData17')})");
    assert.ok(ready.ui&&ready.day&&!ready.intro,'Opening alone counts a daily visit');
    for(let i=0;i<20;i++){if(await evalJs("!!document.querySelector('#languageChoice103[open]')"))break;await sleep(100)}
    assert.ok(await evalJs("document.querySelector('#languageChoice103')?.open&&document.querySelectorAll('[data-first-language]').length===3&&!document.querySelector('header [data-ui-language]')"),'First opening offers three languages, no header language button');
    await evalJs("document.querySelector('[data-first-language=ar]').click();document.querySelector('#languageStart103').click()");
    assert.ok(await evalJs("!document.querySelector('#languageChoice103')&&localStorage.getItem('dhikr-ui-language')==='ar'"),'First choice persists even for Arabic');
    assert.ok(await evalJs(`(()=>{const days=[...document.querySelectorAll('.wkr [data-date]')];return days.length===7&&new Date(days[0].dataset.date+'T12:00:00').getDay()===6&&new Date(days[6].dataset.date+'T12:00:00').getDay()===5&&days.find(d=>d.classList.contains('td'))?.dataset.date===fd(new Date())&&getComputedStyle(days[0].parentNode).direction==='rtl'})()`),'Home displays Saturday to Friday, with today highlighted');
    assert.ok(await evalJs("!S.showVirtues&&S.showSources&&document.documentElement.dataset.perf==='full'"),'Virtues opt-in, sources and full appearance on by default');
    const matches108=await evalJs(`(async()=>{const doc=new DOMParser().parseFromString(await (await fetch('read.html')).text(),'text/html');for(const [period,anchor] of [['m','morning'],['e','evening']]){tab=period;render();const live=[...document.querySelectorAll('#ls .c[data-k]')],stored=[...doc.querySelectorAll('#'+anchor+' article')];if(live.length!==stored.length)return false;for(let i=0;i<live.length;i++){const c=live[i],a=stored[i];if(c.querySelector('.t').textContent!==a.querySelector('.recitation').textContent||c.dataset.n!==a.dataset.count||(c.querySelector('.f').textContent||'')!==(a.querySelector('h3')?.textContent||'')||(c.querySelector('.dhikr-source-note')?.textContent||'')!==(a.querySelector('.note')?.textContent||'')||(c.querySelector('.virtue174')?.innerHTML||'')!==(a.querySelector('.info')?.innerHTML||'')||!c.querySelector('.publisher111 a')||c.querySelector('.publisher111 a').href!==a.querySelector('.publisher111 a')?.href||c.querySelector('.publisher111').dataset.relation!==a.querySelector('.publisher111').dataset.relation)return false;}}tab='h';render();return true})()`);
    assert.ok(matches108,'All fallback texts, counts, notes and sources match the existing app exactly');
    const categories110=await evalJs(`(async()=>{const doc=new DOMParser().parseFromString(await (await fetch('read.html')).text(),'text/html');if(doc.querySelectorAll('article').length!==214)return false;tab='o';for(let i=0;i<G.length;i++){OC=i;render();const live=[...document.querySelectorAll('#ls .c[data-k]')],stored=[...doc.getElementById('adhkar/'+i).querySelectorAll('article')];if(live.length!==stored.length)return false;for(let j=0;j<live.length;j++){const c=live[j],a=stored[j];if(c.querySelector('.t').textContent!==a.querySelector('.recitation').textContent||c.dataset.n!==a.dataset.count||c.querySelector('.f').textContent!==a.querySelector('h3').textContent||(c.querySelector('.dhikr-source-note')?.textContent||'')!==(a.querySelector('.note')?.textContent||'')||(c.querySelector('.virtue174')?.innerHTML||'')!==(a.querySelector('.info')?.innerHTML||'')||!c.querySelector('.publisher111 a')||c.querySelector('.publisher111 a').href!==a.querySelector('.publisher111 a')?.href||c.querySelector('.publisher111').dataset.relation!==a.querySelector('.publisher111').dataset.relation)return false}}tab='h';OC=null;render();return true})()`);
    assert.ok(categories110,'All 24 lightweight categories and 160 cards match current texts/counts/references exactly');
    assert.ok(await evalJs(`(()=>{tab='m';render();const e=document.querySelector('.publisher111 a');if(!e||document.querySelector('.publisher111 details,.publisher111 small'))return false;const before=JSON.stringify(st.c);e.addEventListener('click',ev=>ev.preventDefault(),{once:true});e.click();const ok=JSON.stringify(st.c)===before;tab='h';render();return ok})()`),'Compact source links do not count as a dhikr tap');

    const rescue123='عَلَى ٱللَّهِ تَوَكَّلۡنَا رَبَّنَا لَا تَجۡعَلۡنَا فِتۡنَةٗ لِّلۡقَوۡمِ ٱلظَّٰلِمِينَ ﴿٨٥﴾ وَنَجِّنَا بِرَحۡمَتِكَ مِنَ ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ ﴿٨٦﴾';
    const reference123=JSON.stringify(rescue123);
    const rescueCheck123=`(()=>{tab='o';OC=22;render();const card=document.querySelector('[data-k="o22-2"]'),t=card.querySelector('.t');return G[22].i[2].t===${reference123}&&t.textContent===${reference123}&&!!card.querySelector('a[href$="/10/85-86"]')&&DhikrMeanings.arabicEvidence(t.textContent)?.verses[1][1]==='وَنَجِّنَا بِرَحۡمَتِكَ مِنَ ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ'})()`;
    assert.ok(await evalJs(rescueCheck123),'Rescue supplication uses the complete QuranEnc text directly in data and display');
    await send('Emulation.setDeviceMetricsOverride',{width:320,height:700,deviceScaleFactor:1,mobile:true});
    await sleep(100);
    assert.ok(await evalJs(`(()=>{const t=document.querySelector('[data-k="o22-2"] .t');t.scrollIntoView({block:'center'});const box=t.getBoundingClientRect(),r=document.createRange();r.selectNodeContents(t);return t.textContent===${reference123}&&t.scrollHeight<=t.clientHeight+2&&[...r.getClientRects()].every(x=>x.left>=box.left-3&&x.right<=box.right+3)&&getComputedStyle(t).webkitLineClamp==='none'})()`),'Complete verse remains visible on a 320px mobile screen');
    await send('Emulation.clearDeviceMetricsOverride');
    assert.ok(await evalJs(`(async()=>{const old=Object.getOwnPropertyDescriptor(navigator,'clipboard');let copied;Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async t=>{copied=t}}});try{cpy('o22-2');await new Promise(r=>setTimeout(r,30));return copied===${JSON.stringify(rescue123+'\n— ذكر ونور')}}finally{if(old)Object.defineProperty(navigator,'clipboard',old);else delete navigator.clipboard}})()`),'Copy action includes the whole rescue supplication');
    assert.ok(await evalJs(`(()=>{tab='o';OC=11;render();const card=document.querySelector('[data-k="o11-5"]');return card.textContent.includes('6324')&&!!card.querySelector('a[href$="/hadith/65913"]')&&!!card.querySelector('a[href*="#page="]')})()`),'Sleep supplication restores Bukhari 6324 with exact publisher source');
    assert.ok(await evalJs(`(()=>{tab='o';OC=13;render();const card=document.querySelector('[data-k="o13-13"]');return !card.querySelector('.virtue174')&&!card.textContent.includes('اختلف أهل الحديث')})()`),'Disputed thank-you narration has no attributed special virtue or extra notice');
    assert.ok(await evalJs(`(()=>{tab='o';OC=18;render();const full=document.querySelector('[data-k="o18-0"] .t').textContent,short=document.querySelector('[data-k="o18-7"]');return full.startsWith(short.querySelector('.t').textContent)&&full!==short.querySelector('.t').textContent&&short.textContent.includes('مقتطف')})()`),'Short supplication is a labelled excerpt, not a second full text');
    assert.ok(await evalJs(`(()=>{const old=S.t1;try{S.t1="bad-time' data-test-unsafe='1";tab='s';render();const field=document.getElementById('t1');return field.value==='06:00'&&!field.hasAttribute('data-test-unsafe')&&validReminderTime122('24:00','17:00')==='17:00'}finally{S.t1=old;tab='h';render()}})()`),'Invalid reminder times cannot create HTML attributes');
    const calendarCheck123=`(()=>{const Native=Intl.DateTimeFormat;Intl.DateTimeFormat=function(){throw Error('Hijri Intl unavailable')};try{tab='s';hijriCalendarOffset=0;hijriSelectedDate171='';render();const panel=document.getElementById('hijriCalendar16'),part=hijriPartsFor(new Date()),title=panel.querySelector('.hijri-nav strong')?.textContent,today=panel.querySelector('[aria-current="date"]'),details=panel.querySelector('#hijriSelected171 strong');return (panel.querySelectorAll('button[data-hijri-date]').length>=29)&&title===hijriTitle122(part)&&!!today&&details?.textContent===hijriDateLabel123(new Date())&&document.getElementById('dt').textContent.endsWith(hijriDateLabel123(new Date()))&&!/\b(?:BC|CE)\b/.test(title)&&hijriPartsFor(new Date(2027,0,1,12)).day===23}finally{Intl.DateTimeFormat=Native}})()`;
    assert.ok(await evalJs(calendarCheck123),'Arabic header and settings use the same local calendar even when Intl is entirely unavailable');
    await evalJs("tab='h';render()");

    const originalDays=await evalJs("DY.filter(d=>d===fd(new Date())).length");
    assert.equal(originalDays,1,'Day is counted only once');
    assert.ok(await evalJs("!document.getElementById('shareApp106').hidden"),'App sharing is accessible from Home');
    assert.ok(await evalJs(`(async()=>{
      const official=${JSON.stringify(process.env.DHIKR_TEST_PUBLIC_URL || 'https://ahmedalthawr0-prog.github.io/dhikr-and-nor/')};
      const tap=()=>document.getElementById('shareApp106').click();
      const wait=()=>new Promise(r=>setTimeout(r,60));
      const mock=(name,value)=>Object.defineProperty(navigator,name,{configurable:true,value});
      const sent=[],copied=[];
      mock('clipboard',{writeText:async t=>copied.push(t)});
      mock('share',async data=>sent.push(data));
      tap();tap();await wait();
      if(JSON.stringify(sent)!==JSON.stringify([{url:official}])||copied.length||document.querySelector('#appShareSheet106'))return false;
      mock('share',async()=>{throw new DOMException('Cancel','AbortError')});
      tap();await wait();if(copied.length)return false;
      mock('share',async()=>{throw Error('Unavailable')});
      tap();await wait();if(copied.length!==1||copied[0]!==official)return false;
      mock('share',undefined);tap();await wait();
      delete navigator.share;delete navigator.clipboard;
      return copied.length===2&&copied[1]===official&&DY.filter(d=>d===fd(new Date())).length===1;
    })()`),'Share only the official URL, ignore cancellation and copy automatically if unavailable');
    assert.ok(await evalJs("(()=>{history.replaceState({},'','#%ZZ');routeFromHash17();return tab==='h'&&location.hash==='#home'})()"),'Malformed direct links recover safely');
    await evalJs("document.querySelector('[data-t=\"m\"]').click()");
    await sleep(250);
    assert.equal(await evalJs("location.hash"),'#morning');
    assert.ok(await evalJs("document.getElementById('shareApp106').hidden&&!!document.getElementById('shareSection17')"),'App share stays on Home while section share is preserved');
    assert.ok(await evalJs("S.stepMode&&document.querySelector('#ls').textContent.includes('تُقرأ أذكار الصباح بعد الفجر')&&!document.querySelector('#ls').textContent.includes('تُقرأ أذكار المساء بعد العصر')"),'Separate morning timing and enabled completion hiding');
    const before=await evalJs("({count:+st.c[document.querySelector('#ls .c[data-k]').dataset.k]||0,extra:!!document.querySelector('#ls .c .dhikr-count-action'),undo:!!document.querySelector('#ls .c .dhikr-undo171')})");
    assert.ok(!before.extra&&!before.undo,'Neither unwanted +1 nor Undo button exists');
    await evalJs("document.querySelector('#ls .c[data-k]').click()");
    const after=await evalJs("+st.c[document.querySelector('#ls .c[data-k]').dataset.k]||0");
    assert.equal(after,before.count+1,'Tapping entire adhkar card counts a reading');
    const keyboard=await evalJs("(()=>{const c=[...document.querySelectorAll('#ls .c[data-k]')].find(x=>+x.dataset.n>1&&(st.c[x.dataset.k]||0)<+x.dataset.n);const old=st.c[c.dataset.k]||0;c.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));return {before:old,after:st.c[c.dataset.k]||0,focus:c.tabIndex}})()");
    assert.equal(keyboard.after,keyboard.before+1,'Enter counts a card for keyboard users');
    assert.equal(keyboard.focus,0,'Card is in tab order');
    const completed=await evalJs("(()=>{goalRequiredEntries('m').forEach(r=>st.c[r.k]=r.x.n);save();render();return DY.includes(fd(new Date()))})()");
    assert.equal(completed,true,'Finishing adhkar does not invalidate already-earned visit');
    assert.equal(await evalJs("DY.filter(d=>d===fd(new Date())).length"),1,'Completing adhkar does not duplicate streak date');
    assert.ok(await evalJs("!document.querySelector('.dhikr-count-action,.dhikr-undo171')"),'No redundant card controls after completion');
    await evalJs("document.querySelector('[data-t=\"o\"]').click()");
    await sleep(180);
    assert.equal(await evalJs("document.querySelector('header .pg').hidden"),true,'No fake other-adhkar progress');
    assert.ok(await evalJs(`(()=>{OC=0;render();const card=document.querySelector('#ls .c[data-k]');st.c[card.dataset.k]=+card.dataset.n-1;card.click();return card.classList.contains('done')})()`),'Other-adhkar completion is recorded');
    await sleep(480);
    assert.ok(await evalJs("document.querySelector('#ls .c[data-k]').hidden"),'Completed category card hides');
    assert.ok(await evalJs("(()=>{document.querySelector('[data-completed103]').click();return !document.querySelector('#ls .c[data-k]').hidden})()"),'Show completed reveals the card again');
    await evalJs("(()=>{delete st.c[document.querySelector('#ls .c[data-k]').dataset.k];save();OC=null;render()})()");
    assert.equal(await evalJs("location.hash"),'#adhkar');
    await evalJs("history.back()");
    await sleep(300);
    assert.equal(await evalJs("location.hash"),'#morning','Browser back restores section URL');
    assert.equal(await evalJs("tab"),'m','Browser back restores section screen');
    await evalJs("document.querySelector('[data-t=\"o\"]').click()");
    await evalJs("(()=>{const q=document.getElementById('qs');q.value='عافني';q.dispatchEvent(new Event('input',{bubbles:true}))})()");
    assert.ok(await evalJs("!!document.querySelector('#ls [data-search-category106][data-go=m]')&&!document.querySelector('#ls .c[data-k]')"),'Search returns a morning category tile, never individual cards');
    await evalJs("document.querySelector('#ls [data-search-category106][data-go=m]').click()");
    assert.ok(await evalJs("tab==='m'&&QS===''&&document.getElementById('qs').value===''&&!!document.querySelector('#ls .c[data-k]')"),'Opening a result clears search and shows its actual cards');
    await evalJs("(()=>{document.querySelector('[data-t=o]').click();const q=document.getElementById('qs');q.value=G[0].g;q.dispatchEvent(new Event('input',{bubbles:true}))})()");
    assert.ok(await evalJs("!!document.querySelector('#ls [data-act=\\\"oc:0\\\"]')&&!document.querySelector('#ls .c[data-k]')"),'Category name returns category tile only');
    await evalJs("document.querySelector('#ls [data-act=\\\"oc:0\\\"]').click()");
    assert.ok(await evalJs("OC===0&&QS===''&&document.querySelectorAll('#ls .c[data-k]').length===G[0].i.length"),'Category opens only when its tile is pressed');
    await evalJs("(()=>{const q=document.getElementById('qs');q.value='zz-no-matching-dhikr-zz';q.dispatchEvent(new Event('input',{bubbles:true}))})()");
    assert.ok(await evalJs("OC===null&&!!document.querySelector('.search-empty106')&&!document.querySelector('#ls .c[data-k]')"),'Invalid search from an open category returns a clear empty state');
    await evalJs("(()=>{QS='';W.push({f:'اختبار الحذف',t:'سُبْحَانَ الله',n:1});sw();tab='w';render()})()");
    assert.ok(await evalJs("(()=>{const card=[...document.querySelectorAll('#ls .c[data-k]')].at(-1);card.click();return card.classList.contains('done')})()"),'Wird completion is recorded');
    await sleep(480);
    assert.ok(await evalJs("[...document.querySelectorAll('#ls .c[data-k]')].at(-1).hidden"),'Wird hides completed cards');
    const oldW=await evalJs('W.length');
    await evalJs("document.querySelector('[data-act=\"wedit\"]').click()");
    await evalJs("document.querySelector('[data-act^=\"wx:\"]').click()");
    assert.ok(await evalJs("!!document.querySelector('[data-act^=\"wremove:\"]')"),'In-app deletion confirmation appears');
    await evalJs("document.querySelector('[data-act^=\"wremove:\"]').click()");
    assert.equal(await evalJs('W.length'),oldW-1,'Wird deletion actually commits');
    await evalJs("(()=>{tab='t';TZ.n=0;render()})()");
    const ringBefore=await evalJs("getComputedStyle(document.getElementById('bg'),'::after').transform");
    await evalJs("window.counter103=document.getElementById('bg');document.getElementById('bg').click()");
    await sleep(220);
    assert.ok(await evalJs("(()=>{const b=document.getElementById('bg'),ring=getComputedStyle(b,'::after');return b.dataset.counterMode==='open'&&b.style.getPropertyValue('--spin105')==='18deg'&&ring.transitionProperty==='transform'&&ring.transform!==" + JSON.stringify(ringBefore) + "})()"),'The translucent open counter ring rotates smoothly per tap without introducing a target');
    assert.ok(await evalJs("document.getElementById('bg')===window.counter103&&!document.querySelector('.z-picker103').open"),'Counting keeps the large button in place and the picker collapsed');
    assert.equal(await evalJs('TZ.n'),1,'Tasbih count is incremented');
    assert.ok(await evalJs("(()=>{const b=document.getElementById('bg');return !b.textContent.includes('اضغط للتسبيح')&&!b.querySelector('.z-tap103')&&b.getAttribute('aria-label')==='عداد المسبحة'&&getComputedStyle(b,'::before').backdropFilter==='none'&&getComputedStyle(b,'::before').backgroundColor.includes(' / 0.6')})()"),'Translucent glass, accessible name, no expensive live blur or visible tap instruction');
    const fast=await evalJs(`(()=>{
      const b=document.getElementById('bg'),count=b.querySelector('b'),status=b.querySelector('small'),label=status.firstChild,progress=b.style.getPropertyValue('--p'),before=SG.t;
      for(let i=0;i<60;i++)b.click();
      const saved=JSON.parse(DhikrStore.getItem('adhkar-tz')),stats=JSON.parse(DhikrStore.getItem('adhkar-stats'));
      return {n:TZ.n,stable:document.getElementById('bg')===b&&b.querySelector('b')===count&&status.firstChild===label&&b.style.getPropertyValue('--p')===progress&&b.style.getPropertyValue('--spin105')==='1098deg',stats:SG.t-before,saved:saved.n===TZ.n&&stats.t===SG.t};
    })()`);
    assert.deepEqual(fast,{n:61,stable:true,stats:60,saved:true},'Rapid taps count exactly once, stay in place and save progress immediately');
    const touch=await evalJs("(()=>{const b=document.getElementById('bg');b.scrollIntoView({block:'center',behavior:'instant'});const r=b.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2,action:getComputedStyle(b).touchAction}})()");
    assert.equal(touch.action,'manipulation','Tap target disables double-tap zoom without preventing scrolling');
    await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
    for(let i=0;i<8;i++){
      await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:touch.x,y:touch.y}]});
      await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    }
    await sleep(200);
    assert.equal(await evalJs('TZ.n'),69,'Eight real touch taps are counted without double counting');
    await send('Emulation.setTouchEmulationEnabled',{enabled:false});
    const capped=await evalJs(`(()=>{
      setTasbih(8);TZ.n=0;zv();render();const b=document.getElementById('bg');
      for(let i=0;i<40;i++)b.click();
      const result={n:TZ.n,complete:b.classList.contains('z-complete103'),saved:JSON.parse(DhikrStore.getItem('adhkar-tz')).n,ring:b.style.getPropertyValue('--p')==='100%'&&b.dataset.counterMode==='fixed'&&getComputedStyle(b,'::after').transitionProperty==='--tasbih-fill105'};
      TZ.n=0;zv();setTasbih(0);render();
      return result;
    })()`);
    assert.deepEqual(capped,{n:33,complete:true,saved:33,ring:true},'Prescribed limits remain unchanged and the ring reaches completion under rapid tapping');
    const newWord=await evalJs("(()=>{document.querySelector('.z-picker103').open=true;const i=ZL.findIndex(x=>x!==TZ.l);document.querySelector('[data-z=\"l:'+i+'\"]').click();return ZL[i]})()");
    assert.ok(await evalJs("!document.querySelector('[data-tasbih-change171]')"));

    assert.equal(await evalJs('TZ.l'),newWord);
    assert.equal(await evalJs('TZ.n'),0);
    await evalJs("(()=>{tab='s';render()})()");
    assert.equal(await evalJs("document.querySelector('#ls h2').textContent.trim()"),'قراءة الأذكار','Reading settings appear first');
    assert.ok(await evalJs("document.querySelector('#ls h2').nextElementSibling.id==='readingSettings161'&&document.getElementById('languageSettings101')&&!document.getElementById('performanceSettings107')&&!document.querySelector('[data-performance107]')"),'Important settings prioritized with performance options removed');
    assert.ok(await evalJs("!!document.querySelector('[data-s^=showVirtues]') && !document.querySelector('[data-s^=showSources]') && !document.querySelector('#sourceLegend112') && !document.querySelector('.dhikr-benefits172')"));
    assert.ok(await evalJs("!document.querySelector('#virtueSources174') && !!document.querySelector('#virtueHelp176')"));
    assert.ok(await evalJs("(()=>{document.querySelector('[data-s^=showVirtues]').click();tab='m';render();return Array.from(document.querySelectorAll('.virtue174')).some(el=>el.querySelector('.published-virtue112')?.textContent===DhikrMeanings.virtue('sayyid').text&&el.querySelector('.virtue-source112')?.href===DhikrMeanings.virtue('sayyid').link)})()"));
    assert.ok(await evalJs(`(()=>{
      const select=()=>[...document.querySelectorAll('.c[data-k]')].find(c=>+c.dataset.n===3&&c.querySelector('.published-virtue112'));
      const k=select().dataset.k;
      delete st.c[k];save();render();
      const card=select(),link=card.querySelector('.virtue-source112');
      if(!link.closest('.evidence124')||!link.getAttribute('aria-label')?.includes('Source:')||card.querySelector('.virtue174 > a'))return false;
      link.addEventListener('click',event=>event.preventDefault(),{once:true});link.click();
      if(st.c[k])return false;
      const disclosure=link.closest('details');if(disclosure.open||link.getClientRects().length)return false;
      card.querySelector('.virtue174 strong').click();
      if(!disclosure.open||!link.getClientRects().length||st.c[k])return false;
      card.querySelector('.published-virtue112').click();
      if(st.c[k]!==1)return false;
      card.querySelector('.published-virtue112').click();
      if(st.c[k]!==2)return false;
      card.querySelector('.virtue174').click();
      card.querySelector('.published-virtue112').click();
      return st.c[k]===3&&card.classList.contains('done');
    })()`),'Opening evidence does not count and the virtue text counts once');
    assert.ok(await evalJs(`(()=>{
      const cards=[...document.querySelectorAll('.c[data-k]')];
      const ten=()=>[...document.querySelectorAll('.c[data-n="10"]')].some(c=>!c.querySelector('.virtue174')&&c.querySelector('a[href$="ar_Hisn_Almuslim1436.pdf#page=66"]'));
      if(!ten())return false;
      const salat=cards.find(c=>c.textContent.includes('الصلاة على النبي'));
      if(!salat||salat.dataset.n!=='1'||cards.length!==cntT('m')[1]||cards.length!==goalRequiredEntries('m').length)return false;
      if(!cards.every(c=>c.querySelector('.publisher111 .publisher-link111')))return false;
      const link=cards[0].querySelector('.publisher111 .publisher-link111'),before=JSON.stringify(st.c);
      link.addEventListener('click',e=>e.preventDefault(),{once:true});link.click();
      if(before!==JSON.stringify(st.c))return false;
      const reset=document.getElementById('rst');reset.click();reset.click();
      if(reset.textContent!=='إعادة العدّ')return false;
      tab='e';render();
      if(!document.querySelector('#ls').textContent.includes('تُقرأ أذكار المساء بعد العصر')||document.querySelector('#ls').textContent.includes('تُقرأ أذكار الصباح بعد الفجر'))return false;
      if(document.querySelectorAll('.c[data-k]').length!==cntT('e')[1])return false;
      if(!ten())return false;
      tab='o';OC=13;render();
      if(![...document.querySelectorAll('.c')].some(c=>c.querySelector('.f')?.textContent==='لمن أحسن إليك'&&!c.querySelector('.virtue174')))return false;
      OC=8;render();
      if(!document.querySelector('[data-k="o8-2"] a[href="https://quran.com/20/25-26"]'))return false;
      tab='e';render();
      if(document.querySelectorAll('#ls .c[data-k]').length!==26||!document.querySelector('[data-k="e18"][data-n="3"]'))return false;
      tab='m';render();
      if(document.querySelectorAll('#ls .c[data-k]').length!==28||!document.querySelector('[data-k="m29"] a[href$="muslim:2692"]'))return false;
      tab='o';OC=11;render();
      if(!document.querySelector('a[href$="muslim:2710a"]'))return false;
      tab='f';render();return !!document.querySelector('#nv [data-t=f].on');
    })()`),'Card references, totals, reset, sleep conditions and favorites');
    assert.ok(await evalJs("(()=>{tab='t';render();return document.querySelectorAll('.zgroup .ch').length===14&&!document.querySelector('[data-z^=g]')})()"));
    await evalJs("(()=>{tab='s';render();document.querySelector('[data-s^=showVirtues]').click()})()");
    assert.ok(await evalJs("!S.showVirtues&&S.showSources"));
    assert.ok(await evalJs("(()=>{tab='m';render();return !document.querySelector('.evidence124:not([hidden]),.virtue174')})()"),'One switch hides all evidence and virtues');
    await evalJs("(()=>{tab='s';render()})()");
    assert.ok(await evalJs("!!document.getElementById('hijriYear171')"),'Hijri year selector exists');
    assert.ok(await evalJs("document.querySelectorAll('button[data-hijri-date]').length>=29"),'Hijri day buttons are present');
    assert.ok(await evalJs(`(()=>{for(let i=0;i<12;i++){
      const box=document.createElement('div');box.innerHTML=hijriCalendarMarkup(i);
      if(!box.querySelector('.white-days-note103 a[href="https://sunnah.com/tirmidhi:761"]'))return false;
      const ex=!!box.querySelector('a[href="https://sunnah.com/bukhari:1997,1998"]');
      if(box.querySelectorAll('.white-day103').length!==(ex?2:3))return false;
    }return true})()`),'White days highlighted and sourced across every Hijri month, with Tashriq exception');
    await evalJs("document.querySelector('button[data-hijri-date]').click()");
    assert.ok(await evalJs("document.querySelector('#hijriSelected171').textContent.includes('ميلادي')"),'Hijri day details updated');
    await evalJs("document.querySelector('[data-hijri-step=\"1\"]').click()");
    assert.ok(await evalJs("document.getElementById('hijriCalendar16').textContent.includes('اليوم')"),'Calendar can navigate');
    await evalJs("document.querySelector('[data-hijri-today]').click()");
    assert.equal(await evalJs('hijriCalendarOffset'),0,'Today returns to current month');
    await evalJs("document.querySelector('[data-t=\"s\"]').click()");
    assert.equal(await evalJs("!!document.querySelector('#portableData17')"),true,'Local backup transfer visible in settings');
    assert.ok(await evalJs("document.querySelector('#portableData17').parentElement.querySelectorAll('button').length===2"));
    const transfer=await evalJs("({size:makeTransferFile17().size,name:makeTransferFile17().name})");
    assert.ok(transfer.size>30&&transfer.name.endsWith('.json'),'Real backup file can be generated');
    const integrity=await evalJs("(async()=>{const text=await makeTransferFile17().text();const obj=parseLocalBackup171(text);let corrupt=false;try{parseLocalBackup171('{broken-json')}catch(_){corrupt=true}const a=DhikrStore.getItem('adhkar-v1');applyLocalBackup171(obj);return {corrupt,unchanged:a===DhikrStore.getItem('adhkar-v1'),size:text.length}})()");
    assert.ok(integrity.corrupt&&integrity.unchanged&&integrity.size>10,'Export, valid import and corrupted-file rejection work');

    const directory=path.join('/tmp','dhikr-browser-downloads-'+process.pid);
    fs.mkdirSync(directory,{recursive:true});
    try{await send('Browser.setDownloadBehavior',{behavior:'allow',downloadPath:directory})}
    catch(_){await send('Page.setDownloadBehavior',{behavior:'allow',downloadPath:directory})}
    await evalJs("document.getElementById('backup13').click()");
    let backupPath=null;
    for(let i=0;i<35;i++){
      await sleep(150);
      const files=fs.readdirSync(directory).filter(name=>name.endsWith('.json'));
      if(files.length){backupPath=path.join(directory,files[0]);break}
    }
    assert.ok(backupPath,'Export button really downloads a JSON file in Chrome');
    const downloaded=fs.readFileSync(backupPath,'utf8');
    assert.equal(JSON.parse(downloaded).version,1,'Real export uses recognized backup format');
    const initialData=await evalJs("DhikrStore.getItem('adhkar-v1')");
    await evalJs("(()=>{const field=document.getElementById('file13');const files=new DataTransfer();files.items.add(new File(['broken json'],'corrupt.json',{type:'application/json'}));field.files=files.files;field.dispatchEvent(new Event('change',{bubbles:true}))})()");
    await sleep(300);
    assert.ok((await evalJs("(document.getElementById('transferStatus17')?.textContent||'')")).includes('تالف'),'Malformed file receives clear error');
    assert.equal(await evalJs("DhikrStore.getItem('adhkar-v1')"),initialData,'Corrupt import cannot alter progress');
    const str=JSON.stringify(downloaded);
    await evalJs("(()=>{const field=document.getElementById('file13');const files=new DataTransfer();files.items.add(new File(["+str+"],'valid.json',{type:'application/json'}));field.files=files.files;field.dispatchEvent(new Event('change',{bubbles:true}))})()");
    await sleep(350);
    assert.ok(await evalJs("!!document.querySelector('[data-import-choice=apply]')"),'Valid file asks for real confirmation');
    await evalJs("document.querySelector('[data-import-choice=apply]').click()");
    await sleep(850);
    assert.equal(await evalJs("DhikrStore.getItem('adhkar-v1')"),initialData,'Import roundtrip keeps a real progress record');
    const testAccount=await evalJs("(()=>{const a=DhikrStore.addAccount({name:'Browser smoke profile',salt:'salt',hash:'hash'},false);DhikrStore.login(a.id);tab='s';render();return a.id})()");
    assert.ok(await evalJs("!!document.querySelector('[data-local-action=remove]')"),'Logged-in local profile offers deletion');
    await evalJs("document.querySelector('[data-local-action=remove]').click()");
    assert.ok(await evalJs("!!document.querySelector('[data-local-action=confirm-remove]')"),'Delete requires accessible in-app confirmation');
    await evalJs("document.querySelector('[data-local-action=confirm-remove]').click()");
    await sleep(850);
    assert.equal(await evalJs("DhikrStore.accounts().some(a=>a.name==='Browser smoke profile')"),false,'Account is deleted from local account store');
    assert.equal(await evalJs("DhikrStore.activeId()"),'guest','Deleting an account returns to local guest');

    const beforeOrigin=await evalJs('performance.timeOrigin');
    await evalJs("history.replaceState({dhikr:true},'',location.pathname+'#home')");
    await send('Page.reload',{ignoreCache:true});
    let state=null;
    for(let i=0;i<35;i++){
      await sleep(240);
      state=await evalJs("({href:location.href,ready:document.readyState,intro:!!document.getElementById('zn-intro'),bar:!!document.querySelector('#zn-intro[data-phase=ready] .zn-ready-track span'),markup:document.getElementById('zn-intro')?.innerHTML.slice(0,90),flag:localStorage.getItem('dhikr-intro-shown-1.7'),origin:performance.timeOrigin,kind:performance.getEntriesByType('navigation')[0]?.type,search:location.search})");
      if(state.href.endsWith('/#home')&&state.ready==='complete'&&state.origin!==beforeOrigin)break;
    }
    console.log('RELOAD STATE',JSON.stringify(state));
    assert.ok(state.href.endsWith('/#home')&&state.origin!==beforeOrigin,'Real browser reload reached a new document');
    assert.ok(state.intro&&state.bar,'Normal reload has the native loading bar');
    assert.ok(await evalJs("!document.querySelector('#zn-intro button')"),'Normal opening has no skip button');
    await sleep(2200);
    assert.ok(await evalJs("!document.getElementById('zn-intro')&&!!document.querySelector('.visit175')&&!document.querySelector('#languageChoice103')"),'Repeat opening keeps the language and welcome');
    await evalJs("document.querySelector('.visit175').click()");
    assert.ok(await evalJs("!document.querySelector('.visit175')"));
    assert.ok(await evalJs(`(()=>{
      S.cardStyle='royal';S.showVirtues=true;ap();tab='o';OC=1;render();
      if(document.querySelector('#ls').textContent.includes('ثلاث وثلاثون مرة لهذا الذكر'))return false;
      if(document.querySelector('.dhikr-source-note,.source-scope114,.curated-note171'))return false;
      let total=0;
      for(let i=15;i<G.length;i++){
        OC=i;render();
        const cards=[...document.querySelectorAll('#ls .c[data-k]')];
        if(cards.length!==G[i].i.length||!cards.every(c=>c.querySelector('.publisher111 .publisher-link111')&&!c.textContent.includes('�')))return false;
        total+=cards.length;
      }
      return total===77;
    })()`),'Contrast, 77 sourced additions and count notes');
    assert.ok(await evalJs(`(()=>{
      tab='o';OC=1;render();
      for(const i of [7,8,9]){
        const card=document.querySelector('[data-k="o1-'+i+'"]');
        if(card.dataset.n!=='1'||card.querySelector('.dhikr-source-note'))return false;
        for(const id of [65103,6082])if(!card.querySelector('.evidence124 a[href$="/'+id+'"]'))return false;
      }
      for(const [section,key,quote] of [[6,'o6-1','meal'],[23,'o23-15','family'],[10,'o10-0','sunrise']]){
        OC=section;render();
        const card=document.querySelector('[data-k="'+key+'"]'), record=DhikrMeanings.virtue(quote);
        if(!card.querySelector('.virtue174')?.textContent.includes(record.text)||!card.querySelector('.evidence124 a[href="'+record.link+'"]'))return false;
      }
      tab='e';render();
      return [...document.querySelectorAll('.c[data-n="3"] .published-virtue112')].some(p=>p.textContent===DhikrMeanings.virtue('eveningThree').text);
    })()`),'Verified benefits and distinct evidence for daily versus post-prayer readings');
    assert.ok(await evalJs(`(()=>{
      const previous=S.meanings;
      for(const mode of ['off','on']){
        S.meanings=mode;tab='e';render();
        const c=document.querySelector('[data-k="e5"]'),box=c.querySelector('.evidence124');
        const before=JSON.stringify(st.c);
        box.querySelector('summary').click();
        if(!box.open||box.querySelector('p')||box.querySelectorAll('a').length!==1||
          !box.querySelector('a[href$="ar_Hisn_Almuslim1436.pdf#page=58"]')||
          !box.textContent.includes('3391')||JSON.stringify(st.c)!==before||
          !!c.querySelector('.dhikr-meaning')!==(mode==='on'))return false;
      }
      S.meanings=previous;
      for(const view of ['m','e',...G.map((_,i)=>i)]){
        tab=typeof view==='number'?'o':view;OC=tab==='o'?view:null;render();
        if(document.querySelector('.dhikr-source-note,.source-scope114,.curated-note171'))return false;
        if(document.querySelector('.evidence124 p,.evidence124 a[href*="/data/en/"],.evidence124 a[href*="/data/nl/"],.evidence124 a[href*="english_rwwad"]'))return false;
      }
      return true;
    })()`),'Evidence shows only original references and keeps translation links separate');
    assert.ok(await evalJs(`(async()=>{
      const allowed=new Set(['islamhouse.com','d1.islamhouse.com','hadeethenc.com','quranenc.com','quran.com','sunnah.com']);
      const valid=a=>a.protocol==='https:'&&allowed.has(a.hostname)&&!a.username&&!a.password;
      for(const period of ['m','e']){
        tab=period;render();
        const card=[...document.querySelectorAll('.c')].find(c=>c.querySelector('.f').textContent==='التهليل'&&c.dataset.n==='10');
        const box=card?.querySelector('.evidence124'),before=JSON.stringify(st.c);
        if(!box||box.querySelectorAll('a').length!==1||!box.querySelector('a[href$="ar_Hisn_Almuslim1436.pdf#page=66"]')||!box.textContent.includes('8719')||box.querySelector('p'))return false;
        box.querySelector('summary').click();
        if(!box.open||JSON.stringify(st.c)!==before)return false;
        if(![...document.querySelectorAll('.c[data-n="3"] .b[data-target-label]')].some(b=>b.dataset.targetLabel==='اختياري'))return false;
      }
      for(const view of ['m','e',...G.map((_,i)=>i)]){
        tab=typeof view==='number'?'o':view;OC=tab==='o'?view:null;render();
        if([...document.querySelectorAll('.publisher111 a,.virtue-source112,.dhikr-meaning a')].some(a=>!valid(a)))return false;
        if(document.querySelector('.dhikr-source-note,.source-scope114,.curated-note171'))return false;
      }
      tab='t';
      for(let i=0;i<ZL.length;i++){setTasbih(i);render();if([...document.querySelectorAll('.publisher111 a,.virtue-source112,.dhikr-meaning a')].some(a=>!valid(a)))return false;}
      const doc=new DOMParser().parseFromString(await (await fetch('read.html')).text(),'text/html');
      const links=[...doc.querySelectorAll('article a')];
      return links.length>214&&links.every(valid)&&!doc.querySelector('article .note')&&doc.querySelectorAll('article a[href$="ar_Hisn_Almuslim1436.pdf#page=66"]').length>=2;
    })()`),'No editorial warning or repository links anywhere in the reading collection, including the corrected 8719 reference');
    const audit=await evalJs(`(()=>{
      const fixes=[['الاستعاذة من شرّ الأعمال','https://sunnah.com/muslim:2716a'],['التوكّل والاستعاذة من الضلال','https://sunnah.com/muslim:2717'],['دعاء أيوب','https://quran.com/21/83']];
      return {sections:G.length, cards:G.reduce((sum,g)=>sum+g.i.length,0), ok:fixes.every(([title,url])=>{
        const gi=G.findIndex(g=>g.i.some(x=>x.f===title));if(gi<0)return false;tab='o';OC=gi;render();
        const card=[...document.querySelectorAll('#ls .c')].find(c=>c.querySelector('.f').textContent===title);
        const link=card?.querySelector('a.source175');const label=link?.textContent.trim();return link?.href===url&&(title!=='الاستعاذة من شرّ الأعمال'||label==='مسلم 2716 ↗')&&(title!=='التوكّل والاستعاذة من الضلال'||label==='مسلم 2717 ↗')&&(title!=='دعاء أيوب'||(!card.querySelector('.t').textContent.includes('وَأَيُّوبَ')&&card.querySelector('.t').textContent.startsWith('أَنِّي')));
      })};
    })()`);
    console.log('AUDITED COLLECTION',JSON.stringify(audit));
    assert.ok(audit.ok,'Two corrected hadith references and direct supplication of Ayyub');
    assert.equal(audit.sections,24,'Category count preserved');
    assert.equal(audit.cards,160,'Card count preserved');
    const fullSourceCheck=await evalJs(`(()=>{
      const missing=[],invalid=[];
      for(let g=0;g<G.length;g++){
        tab='o';OC=g;QS='';render();
        for(const card of document.querySelectorAll('#ls .c[data-k]')){
          const links=[...card.querySelectorAll('.publisher111 a')];
          if(DhikrMeanings.arabicEvidence(card.querySelector('.t').textContent)?.sourceAligned&&card.querySelector('.publisher111 a.source175'))invalid.push(card.dataset.k);
          if(!links.length)missing.push({key:card.dataset.k,title:card.querySelector('.f').textContent});
          if(links.some(link=>new URL(link.href).protocol!=='https:'||link.href.includes('undefined')))invalid.push(card.dataset.k);
        }
      }
      return {missing,invalid};
    })()`);
    console.log('CATEGORY SOURCE LINK COVERAGE',JSON.stringify(fullSourceCheck));
    assert.deepEqual(fullSourceCheck,{missing:[],invalid:[]},'All other-adhkar cards carry a valid-format direct source link');
    assert.ok(await evalJs("(()=>{tab='s';render();return document.querySelector('#translationProvenance106')?.textContent.includes('QuranEnc.com')})()"),'Translation provenance is transparently documented');
    const coverage=await evalJs(`(()=>{
      const all=[...['m','e'].flatMap(p=>C.filter(x=>!x.only||x.only===p).map(x=>x[p]||x.t)),...G.flatMap(g=>g.i.map(x=>x.t)),...ZL];
      return {total:all.length, en:all.filter(t=>DhikrMeanings.record(t,'en')).length,nl:all.filter(t=>DhikrMeanings.record(t,'nl')).length,unique:DhikrMeanings.size};
    })()`);
    console.log('ENGLISH MEANINGS COVERAGE',JSON.stringify({total:coverage.total,unique:coverage.unique,en:coverage.en,nl:coverage.nl}));
    assert.equal(coverage.total,228,'All 214 cards and 14 tasbih choices covered');
    assert.ok(coverage.en>=195&&coverage.nl>=190,'Published source record coverage; unverified cards remain untranslated');
    assert.equal(await evalJs("(()=>{tab='m';render();return !!document.querySelector('.dhikr-meaning')})()"),false,'Automatic mode avoids crowding Arabic cards');
    const arText=await evalJs("(()=>{tab='m';render();return document.querySelector('#ls .c .t').textContent})()");
    const oldData=await evalJs("DhikrStore.getItem('adhkar-v1')");
    await evalJs("(()=>{S.showVirtues=true;sv();tab='s';pushAppRoute17();render();document.querySelector('[data-ui-language=en]').click()})()");
    await sleep(2350);
    assert.ok(await evalJs("!document.getElementById('bootStatus107')&&document.documentElement.lang==='en'&&document.documentElement.dir==='ltr'&&document.querySelector('#nv [data-t=s]').textContent.trim()==='Settings'"),'English interface is saved and LTR after reload');
    assert.ok(await evalJs(calendarCheck123),'Calendar and header work in en with no browser calendar support');
    assert.equal(await evalJs("hijriDateLabel123(new Date(2027,0,1,12))"),'23 Rajab 1448 AH');
    assert.ok(await evalJs(rescueCheck123),'Complete Arabic rescue supplication remains unchanged in en');
    await evalJs("tab='s';render()");
    assert.ok(await evalJs("document.querySelector('#languageSettings101 h2')===null&&document.querySelector('[data-ui-language=en]').getAttribute('aria-pressed')==='true'&&document.querySelector('[data-s=\\\"showVirtues:t\\\"]').textContent.includes('Benefits')"),'English settings and default benefits toggle');
    assert.equal(await evalJs("DhikrStore.getItem('adhkar-v1')"),oldData,'Language switch preserves progress');
    await evalJs("document.querySelector('#nv [data-t=m]').click()");
    assert.equal(await evalJs("document.querySelector('#ls .c .t').textContent"),arText,'Arabic recitation unchanged in English');
    assert.ok(await evalJs("document.querySelector('#ls .c .t').dir==='rtl'&&document.querySelector('#ls .c .t').lang==='ar'&&document.querySelector('#ls .c .f').textContent==='Ayat al-Kursi'&&document.querySelector('#ls .c [data-cp]').textContent==='Copy'"),'English titles and controls with Arabic RTL recitation');
    assert.ok(await evalJs("Array.from(document.querySelectorAll('.virtue174')).some(el=>el.querySelector('.published-virtue112')?.textContent===DhikrMeanings.virtue('sayyid').text&&el.querySelector('.virtue-source112'))"),'English UI preserves exact Arabic publisher quotation and credit');
    assert.ok(await evalJs("(()=>{const card=document.querySelector('#ls .c');return card.querySelector('.dhikr-meaning')?.lang==='en'&&card.querySelector('.dhikr-meaning')?.dir==='ltr'&&card.querySelector('.published-text109').textContent===DhikrMeanings.get(card.querySelector('.t').textContent)&&card.querySelector('.official-credit109').textContent.includes('Source: QuranEnc.com')})()"),'English meaning is separate and matches original Arabic');
    assert.ok(await evalJs("(()=>{tab='e';render();return Array.from(document.querySelectorAll('#ls .c')).every(c=>DhikrMeanings.record(c.querySelector('.t').textContent)?!!c.querySelector('.official-credit109 a'):!!c.querySelector('.meaning-unavailable109'))})()"),'All evening cards show exact corresponding meaning');
    assert.ok(await evalJs("(()=>{tab='t';render();return document.querySelector('.tz .dhikr-meaning p')?.textContent===DhikrMeanings.get(TZ.l)})()"),'Tasbih has a meaning for the selected recitation');
    await evalJs("document.querySelector('#nv [data-t=o]').click()");
    assert.deepEqual(await evalJs("G.filter(g=>DhikrLocale.english(g.g)===g.g).map(g=>g.g)"),[],'Every existing category has an English title');
    await evalJs("(()=>{let q=document.getElementById('qs');q.value='Ayyub';q.dispatchEvent(new Event('input',{bubbles:true}))})()");
    assert.ok(await evalJs("(()=>{const i=G.findIndex(g=>g.i.some(x=>x.f==='دعاء أيوب'));return !!document.querySelector('#ls [data-act=\\\"oc:'+i+'\\\"]')&&!document.querySelector('#ls .c[data-k]')})()"),'English title search returns the matching category tile');
    assert.ok(await evalJs("(()=>{let q=document.getElementById('qs');q.value='struck by adversity';q.dispatchEvent(new Event('input',{bubbles:true}));const i=G.findIndex(g=>g.i.some(x=>x.f==='دعاء أيوب'));const tile=document.querySelector('#ls [data-act=\\\"oc:'+i+'\\\"]');if(!tile||document.querySelector('#ls .c[data-k]'))return false;tile.click();return QS===''&&Array.from(document.querySelectorAll('#ls .c .f')).some(el=>el.textContent==='Supplication of Ayyub')})()"),'English meaning search returns the category; opening it reveals the correct dhikr');
    await evalJs("document.querySelector('#nv [data-t=s]').click();document.querySelector('[data-s=\\\"meanings:off\\\"]').click();document.querySelector('#nv [data-t=m]').click()");
    assert.ok(await evalJs("!document.querySelector('.dhikr-meaning')&&!!document.querySelector('.virtue174')"),'Meanings can be disabled independently from source links');
    await evalJs("document.querySelector('#nv [data-t=s]').click();document.querySelector('[data-ui-language=nl]').click()");
    await sleep(2350);
    assert.ok(await evalJs("!document.getElementById('bootStatus107')&&document.documentElement.lang==='nl'&&document.documentElement.dir==='ltr'&&document.querySelector('#nv [data-t=s]').textContent.trim()==='Instellingen'"),'Dutch interface is saved and LTR after reload');
    assert.ok(await evalJs(calendarCheck123),'Calendar and header work in nl with no browser calendar support');
    assert.equal(await evalJs("hijriDateLabel123(new Date(2027,0,1,12))"),'23 Rajab 1448 AH');
    assert.ok(await evalJs(rescueCheck123),'Complete Arabic rescue supplication remains unchanged in nl');
    await evalJs("tab='s';render()");
    await evalJs("document.querySelector('#nv [data-t=m]').click()");
    assert.equal(await evalJs("document.querySelector('#ls .c .t').textContent"),arText,'Arabic recitation unchanged in Dutch');
    assert.ok(await evalJs("document.querySelector('#ls .c .t').lang==='ar'&&document.querySelector('#ls .c .t').dir==='rtl'&&document.querySelector('#ls .c [data-cp]').textContent==='Kopiëren'"),'Dutch controls with protected Arabic text');
    await evalJs("document.querySelector('#nv [data-t=s]').click();document.querySelector('[data-ui-language=ar]').click()");
    await sleep(2300);
    assert.ok(await evalJs("document.documentElement.lang==='ar'&&document.documentElement.dir==='rtl'&&document.querySelector('#nv [data-t=s]').textContent.trim()==='الإعدادات'"),'Can return to Arabic without changing content');
    await evalJs("document.querySelector('[data-s=\\\"meanings:on\\\"]').click();document.querySelector('#nv [data-t=m]').click()");
    assert.ok(await evalJs("document.querySelector('.dhikr-meaning')?.lang==='en'&&document.querySelector('.c .t').lang==='ar'"),'Arabic interface can display English meanings on request');
    await evalJs("document.querySelector('#nv [data-t=s]').click();document.querySelector('[data-s=\"meaningLanguage109:nl\"]').click();document.querySelector('#nv [data-t=m]').click()");
    assert.ok(await evalJs("(()=>{const card=document.querySelector('#ls .c');return S.meaningLanguage109==='nl'&&card.querySelector('.dhikr-meaning').lang==='nl'&&card.querySelector('.published-text109').textContent===DhikrMeanings.get(card.querySelector('.t').textContent,'nl')&&card.querySelector('.official-credit109').textContent.includes('2.0.10')})()"),'Dutch source selection and edition are accurate');
    assert.ok(await evalJs("(()=>{const c=document.querySelector('#ls .c'),k=c.dataset.k,before=st.c[k]||0;const section=c.querySelector('.dhikr-meaning');section.querySelector('summary')?.click();section.querySelector('strong').click();return (st.c[k]||0)===before})()"),'Published translation controls do not increment the recitation');
    await evalJs("document.querySelector('#nv [data-t=s]').click();document.querySelector('[data-s=\"meaningLanguage109:en\"]').click();document.querySelector('#nv [data-t=m]').click()");
    // Migrate an existing light-mode preference without touching user data.
    const savedProfile115=await evalJs("JSON.stringify({settings:S,days:DY,counters:st.c})");
    await evalJs("localStorage.setItem('dhikr-performance-mode','light');location.reload()");
    await sleep(2300);
    assert.ok(await evalJs("document.documentElement.dataset.perf==='full'&&localStorage.getItem('dhikr-performance-mode')===null&&getComputedStyle(document.getElementById('bgi')).display!=='none'"),'Previous light mode upgrades to full permanent appearance');
    assert.equal(await evalJs("JSON.stringify({settings:S,days:DY,counters:st.c})"),savedProfile115,'Existing preferences, days and counters survive upgrade');
    await evalJs("document.querySelector('#nv [data-t=s]').click();");
    assert.ok(await evalJs("!document.getElementById('performanceSettings107')&&!document.querySelector('[data-performance107]')"),'No performance-mode setting remains');
    await evalJs("tab='t';setTasbih(0);render();window.beforeFull115=TZ.n;document.getElementById('bg').click()");
    assert.equal(await evalJs("TZ.n"),await evalJs("beforeFull115+1"),'Full mode tasbih still counts');
    await evalJs("tab='h';render();HTMLDialogElement.prototype.showModal=undefined;Object.defineProperty(navigator,'share',{configurable:true,value:undefined});Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async url=>{window.legacyCopy119=url}}});document.getElementById('shareApp106').click()");
    await sleep(100);
    assert.ok(await evalJs("window.legacyCopy119===appShareUrl106()&&!document.querySelector('#appShareSheet106,.dialog-shade107')"),'Automatic copy without share API or dialog support');
    await evalJs("delete navigator.share;delete navigator.clipboard");
    await evalJs("Object.hasOwn=undefined;history.replaceState({},'','#evening');routeFromHash17()");
    assert.equal(await evalJs("tab"),'e','Deep links work without Object.hasOwn');
    const init=await send('Page.addScriptToEvaluateOnNewDocument',{source:"Object.defineProperty(navigator,'deviceMemory',{configurable:true,value:2});HTMLDialogElement.prototype.showModal=undefined;Object.hasOwn=undefined;window.queueMicrotask=undefined;"});
    // Test browser only: a new visitor, without touching any real user data.
    await evalJs("localStorage.clear();sessionStorage.clear()");
    await send('Page.navigate',{url:'http://127.0.0.1:'+port+'/?fresh=1#morning'});
    await sleep(2200);
    assert.ok(await evalJs("document.documentElement.dataset.perf==='full'&&document.querySelector('#languageChoice103.dialog-fallback107[open]')&&tab==='m'"),'Shared deep link opens for a fresh low-memory visitor without native dialogs');
    await evalJs("document.querySelector('[data-first-language=ar]').click();document.querySelector('#languageStart103').click()");
    assert.ok(await evalJs("!document.querySelector('#languageChoice103')&&!!document.querySelector('#ls .c[data-k]')"),'Fresh visitor can choose language and read adhkar');
    await send('Page.removeScriptToEvaluateOnNewDocument',{identifier:init.identifier});
    // Verify the deployed shell works without a connection after initial caching.
    let cached107=false;
    for(let i=0;i<36;i++){
      cached107=await evalJs("(async()=>!!navigator.serviceWorker?.controller && !!(await (await caches.open('dhikr-wa-nur-v1.0.27-official')).match(new URL('index.html',location.href))))()");
      if(cached107)break;
      await sleep(350);
    }
    assert.ok(cached107,'Service worker has cached the app shell');
    await send('Network.enable');
    await send('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});
    await send('Page.navigate',{url:'http://127.0.0.1:'+port+'/?offline=1#morning'});
    await sleep(2300);
    assert.ok(await evalJs("tab==='m'&&!!document.querySelector('#ls .c[data-k]')&&!document.querySelector('#bootStatus107')"),'Previously loaded shared deep link opens offline');
    await send('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});
    ws.close();
    console.log('PASS: daily visits, tap/keyboard-only card counting, integrated benefits and references, backups, app navigation and low-resource webview sharing.');

  }finally{child.kill('SIGTERM');server.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1;server.close()});

