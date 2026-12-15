/* 1.7.0: A streak day means app opened, never completed adhkar. */
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync('app.js','utf8');
const goal=script.match(/(?:^|[,;])\s*nextMs=(s=>[^;\n]+);/m);
assert.ok(goal,'Goal function must exist');
const nextMs=vm.runInNewContext('('+goal[1]+')');
for(const [n,expected] of [[0,3],[1,3],[2,3],[3,7],[7,14],[14,30]])assert.equal(nextMs(n),expected);
const start=script.indexOf('function recordDailyOpen(){');
const end=script.indexOf('recordDailyOpen();function streak(){',start);
assert.ok(start>0&&end>start,'Open day recorder must exist');
const recorder=script.slice(start,end);
const streak=script.match(/function streak\(\)\{[^\n]+\}/);
assert.ok(streak);
let day='2026-12-10',saved=[],writeCount=0;
class FakeDate extends Date{
  constructor(...a){super(...(a.length?a:[day+'T12:00:00Z']))}
}
const ctx={
 Date:FakeDate,Set,JSON,
 DK:'adhkar-days',DY:[],
 fd:d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'),
 DhikrStore:{setItem:(k,v)=>{assert.equal(k,'adhkar-days');saved=JSON.parse(v);writeCount++}}
};
ctx.goalDays=()=>ctx.DY;
vm.runInNewContext(recorder+';'+streak[0],ctx);
vm.runInNewContext('recordDailyOpen();recordDailyOpen()',ctx);
assert.equal(ctx.DY.length,1,'Twice opening in one day must count once');
assert.equal(writeCount,1,'Second app open must not write duplicate');
day='2026-12-11';vm.runInNewContext('recordDailyOpen()',ctx);
day='2026-12-12';vm.runInNewContext('recordDailyOpen()',ctx);
assert.equal(ctx.DY.length,3,'Three calendar visits');
assert.equal(vm.runInNewContext('streak()',ctx),3);
assert.equal(nextMs(vm.runInNewContext('streak()',ctx)),7);
assert.equal(saved.length,3);
assert.ok(!script.includes('if(day[period]!==1)'),'Reading a morning/evening set cannot add a day');
assert.ok(!script.includes("const k=fd(new Date());if(!DY.includes(k))"),'Completion render cannot credit a day');
assert.ok(script.includes("افتَح")||script.includes('افتح التطبيق كل يوم'),'Open-day hint');
console.log('PASS: visit streak, daily deduplication, historic goal milestones and no reading-based credit.');
