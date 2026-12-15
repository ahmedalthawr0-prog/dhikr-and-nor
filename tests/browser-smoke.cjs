/* Actual Chromium smoke test with real UI, history and local storage. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {spawn}=require('node:child_process'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),port=9137,debugPort=9138;
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png'};
const server=http.createServer((req,res)=>{
  let key=decodeURI(new URL(req.url,'http://127.0.0.1').pathname);
  if(key==='/')key='/index.html';
  const file=path.resolve(root,'.'+key);
  if(!file.startsWith(root+path.sep))return res.writeHead(403).end();
  fs.readFile(file,(err,b)=>{
    if(err)return res.writeHead(404).end();
    res.writeHead(200,{'content-type':types[path.extname(file)]||'application/octet-stream','cache-control':'no-store'});res.end(b);
  });
});
const sleep=n=>new Promise(r=>setTimeout(r,n));
async function getTabs(){const r=await fetch('http://127.0.0.1:'+debugPort+'/json');return r.json()}
async function main(){
  await new Promise(resolve=>server.listen(port,'127.0.0.1',resolve));
  const chrome=process.env.CHROME_BIN||'/usr/bin/google-chrome';
  const child=spawn(chrome,['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--remote-allow-origins=*','--remote-debugging-port='+debugPort,'--user-data-dir=/tmp/dhikr-smoke-'+process.pid,'--window-size=420,900','about:blank'],{stdio:'ignore'});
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
    await send('Page.navigate',{url:'http://127.0.0.1:'+port+'/?intro=1'});
    let phase=null;
    for(let i=0;i<24;i++){
      await sleep(200);
      phase=await evalJs("document.querySelector('#zn-intro')?.dataset.phase");
      if(phase==='ready')break;
    }
    assert.equal(phase,'ready','Preview reaches real animated second stage');
    await sleep(2600);
    const ready=await evalJs("({tab,ui:!!document.querySelector('#nv button'),day:DY.includes(fd(new Date())),intro:!!document.querySelector('#zn-intro'),portable:!!document.querySelector('#portableData17')})");
    assert.ok(ready.ui&&ready.day&&!ready.intro,'Home loads without losing data');
    await evalJs("document.querySelector('[data-t=\"m\"]').click()");
    await sleep(250);
    assert.equal(await evalJs("location.hash"),'#morning');
    const before=await evalJs("({count:+st.c[document.querySelector('#ls .c[data-k]').dataset.k]||0,btn:!!document.querySelector('#ls .c .dhikr-count-action')})");
    assert.ok(before.btn,'Card has a real keyboard button');
    await evalJs("document.querySelector('#ls .c .dhikr-count-action').click()");
    const after=await evalJs("+st.c[document.querySelector('#ls .c[data-k]').dataset.k]||0");
    assert.equal(after,before.count+1,'Keyboard-activatable button counts');
    await evalJs("document.querySelector('[data-t=\"o\"]').click()");
    await sleep(180);
    assert.equal(await evalJs("document.querySelector('header .pg').hidden"),true,'No fake other-adhkar progress');
    assert.equal(await evalJs("location.hash"),'#adhkar');
    await evalJs("history.back()");
    await sleep(300);
    assert.equal(await evalJs("location.hash"),'#morning','Browser back restores section URL');
    assert.equal(await evalJs("tab"),'m','Browser back restores section screen');
    await evalJs("document.querySelector('[data-t=\"s\"]').click()");
    assert.equal(await evalJs("!!document.querySelector('#portableData17')"),true,'Local backup transfer visible in settings');
    const transfer=await evalJs("({size:makeTransferFile17().size,name:makeTransferFile17().name})");
    assert.ok(transfer.size>30&&transfer.name.endsWith('.json'),'Real backup file can be generated');
    const beforeOrigin=await evalJs('performance.timeOrigin');
    await evalJs("history.replaceState({dhikr:true},'',location.pathname+'#home')");
    await send('Page.reload',{ignoreCache:true});
    let state=null;
    for(let i=0;i<35;i++){
      await sleep(240);
      state=await evalJs("({href:location.href,ready:document.readyState,intro:!!document.getElementById('zn-intro'),markup:document.getElementById('zn-intro')?.innerHTML.slice(0,90),flag:localStorage.getItem('dhikr-intro-shown-1.7'),origin:performance.timeOrigin,kind:performance.getEntriesByType('navigation')[0]?.type,search:location.search})");
      if(state.href.endsWith('/#home')&&state.ready==='complete'&&state.origin!==beforeOrigin)break;
    }
    console.log('RELOAD STATE',JSON.stringify(state));
    assert.ok(state.href.endsWith('/#home')&&state.origin!==beforeOrigin,'Real browser reload reached a new document');
    assert.equal(state.intro,false,'Normal reload skips introductory delay');
    ws.close();
    console.log('PASS: real Chrome opens the site, counts one daily open, navigation and back work, backup exports, splash shows only on request.');
  }finally{child.kill('SIGTERM');server.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1;server.close()});
