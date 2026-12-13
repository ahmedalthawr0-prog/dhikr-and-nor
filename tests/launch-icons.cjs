/* Launch and icon checks: no fake progress or delayed real content. */
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const splash=fs.readFileSync('splash.js','utf8');
const css=fs.readFileSync('style.css','utf8');
const index=fs.readFileSync('index.html','utf8');
const manifest=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));
const sw=fs.readFileSync('sw.js','utf8');
for(const [file,size] of [['icons/icon-192.png',192],['icons/icon-512.png',512],['icons/maskable-512.png',512],['icons/apple-touch-icon.png',512]]){
  const bytes=fs.readFileSync(file);
  assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a','Real PNG: '+file);
  assert.equal(bytes.readUInt32BE(16),size,'Width '+file);
  assert.equal(bytes.readUInt32BE(20),size,'Height '+file);
}
assert.equal(manifest.icons[0].src,'icons/icon-192.png');
assert.ok(index.includes('href="icons/icon-192.png?v=1.6.6"'));
assert.ok(index.includes('splash.js?v=1.6.6'));
assert.ok(sw.includes('dhikr-wa-nur-v1.6.6'));
assert.ok(sw.includes('assets/launch-dawn-hq.webp')&&sw.includes('assets/launch-ready-hq.webp'),'Both high-quality images cached offline');
assert.ok(css.includes('#zn-intro[data-phase="brand"]'));
assert.ok(css.includes('@media (prefers-reduced-motion:reduce)'));
assert.ok(splash.includes('swap:1700,end:3000'));
assert.ok(!splash.includes('zn-intro-message'),'Old dark scene removed');
assert.ok(splash.includes('appReady()'));
assert.ok(!splash.includes('72%'),'Never fake a loading percentage');
assert.ok(!splash.includes('localStorage'),'Intro must not touch the user\'s progress data.');
const timers=[],intervals=[];
let now=0,inserted,clicked,removed=false,stored={};
const intro={
  id:'',dataset:{},setAttribute(){},innerHTML:'',
  querySelector(){return {addEventListener:(event,fn)=>{if(event==='click')clicked=fn}}},
  querySelectorAll(){return []},
  classList:{add(x){assert.equal(x,'zn-intro-exit')}},
  remove(){removed=true}
};
const document={
  createElement:()=>intro,body:{prepend:x=>{inserted=x}},
  querySelector:sel=>sel==='#nv button'?{}:sel==='#ls'?{children:[{}]}:null
};
const context={
  document,window:{matchMedia:()=>({matches:false}),addEventListener(){}},
  sessionStorage:{getItem:k=>stored[k]||null,setItem:(k,v)=>{stored[k]=v}},
  performance:{now:()=>now},setTimeout:(fn,ms)=>{timers.push({fn,ms});return timers.length-1},
  clearTimeout:()=>{},setInterval:(fn,ms)=>{intervals.push(fn);return 1},clearInterval:()=>{}
};
vm.runInNewContext(splash,context);
assert.equal(inserted,intro);
assert.equal(intro.dataset.phase,'brand');
assert.ok(intro.innerHTML.includes('assets/launch-dawn-hq.webp?v=1.6.6'),'Dawn scene installed');
assert.ok(intro.innerHTML.includes('assets/launch-ready-hq.webp?v=1.6.6'),'Full-frame loading scene installed');
for(const file of ['assets/launch-dawn-hq.webp','assets/launch-ready-hq.webp']){
  const data=fs.readFileSync(file);
  assert.equal(data.subarray(0,4).toString(),'RIFF','Valid WebP image '+file);
  assert.equal(data.subarray(8,12).toString(),'WEBP','High-res artwork '+file);
  assert.ok(data.length>30000,'Quality artwork present '+file);
}
assert.ok(!splash.includes('localStorage'),'Opening must not mutate progress');
for(const t of timers.slice().filter(x=>x.ms<=1700).sort((a,b)=>a.ms-b.ms))t.fn();
assert.equal(intro.dataset.phase,'ready');
now=3100;intervals[0]();
assert.ok(timers.some(x=>x.ms===180),'Exit has short fade');
clicked(); // Idempotent skip must remain safe after auto exit.
console.log('PASS: icon PNGs, short 3-stage splash, readiness, skip and no progress reset.');
