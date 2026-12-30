/* 1.0.12 — native opening on every launch, artwork in preview. */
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
assert.ok(index.includes('splash.js?v=1.0.19-official'));
assert.ok(index.includes('style.css?v=1.0.19-official'));
assert.ok(sw.includes('dhikr-wa-nur-v1.0.19-official'));
assert.ok(sw.includes('assets/launch-dawn-hq.webp'),'Full-res artwork cached offline');
assert.ok(css.includes('#zn-intro .zn-intro-ready'),'Native ready screen');
assert.ok(css.includes('.zn-ready-track span'),'Animated loading indicator');
assert.ok(css.includes('@media(prefers-reduced-motion:reduce)')||css.includes('@media (prefers-reduced-motion:reduce)'));
assert.ok(splash.includes('swap:2150,end:4000'),'Four-second intro maximum before real app readiness');
assert.ok(!splash.includes('launch-ready-hq.webp'),'Screenshot containing old Android status bars is never displayed');
assert.ok(!splash.includes('72%'),'Never fake a loading percentage');
assert.ok(splash.includes('appReady()'));
assert.ok(!splash.includes("localStorage"),'No persisted first-launch gate');
assert.ok(!splash.includes('DhikrStore'),'Never modify progress');
function storage(){
  const values=new Map();
  return {getItem:k=>values.get(k)||null,setItem:(k,v)=>values.set(k,String(v))};
}
const device=storage();
function renderPreview(query){
  const timers=[],intervals=[];let inserted=null,clicked=null,now=0;
  const intro={
    dataset:{},setAttribute(){},innerHTML:'',
    querySelector(){return {addEventListener:(event,fn)=>{if(event==='click')clicked=fn}}},
    classList:{add(x){assert.equal(x,'zn-intro-exit')}},
    remove(){}
  };
  const doc={
    body:{prepend:x=>{inserted=x}},createElement:()=>intro,
    querySelector:sel=>sel==='#nv button'?{}:sel==='#ls'?{children:[{}]}:null
  };
  const ctx={
    document:doc,window:{matchMedia:()=>({matches:false}),addEventListener(){}},
    localStorage:device,location:{search:query},URLSearchParams,
    performance:{now:()=>now},setTimeout:(fn,ms)=>{timers.push({fn,ms});return timers.length-1},
    clearTimeout(){},setInterval:fn=>{intervals.push(fn);return 1},clearInterval(){}
  };
  vm.runInNewContext(splash,ctx);
  return {intro,inserted,timers,intervals,clicked,now:x=>{now=x}};
}
const first=renderPreview('');
assert.ok(first.inserted,'First launch must show splash');
assert.equal(first.intro.dataset.phase,'ready');
assert.ok(!first.intro.innerHTML.includes('assets/launch-dawn-hq.webp'),'Routine opening does not download the unused full-screen artwork');
assert.ok(renderPreview('?intro=1').intro.innerHTML.includes('assets/launch-dawn-hq.webp?v=1.7.2'),'Explicit preview includes the artwork');
assert.ok(first.intro.innerHTML.includes('zn-ready-native'));
first.timers.find(x=>x.ms===0).fn();
assert.equal(first.intro.dataset.phase,'ready');
first.now(4200);first.intervals[0]();
assert.ok(first.timers.some(x=>x.ms===200),'Fade out is short');
assert.equal(first.clicked,null,'Opening screen has no manual skip action');
assert.ok(!first.intro.innerHTML.includes('<button'),'Normal opening has no skip button');
assert.ok(!renderPreview('?intro=1').intro.innerHTML.includes('<button'),'Preview also has no skip button');
assert.equal(renderPreview('').inserted.dataset.phase,'ready','Routine reload shows native loading bar');
assert.ok(renderPreview('?intro=1').inserted,'Explicit preview must still show all phases');
console.log('PASS: icon dimensions, image cache, native animated screen, first-open behavior and preview.');

