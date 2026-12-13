/* Regression checks for the real goal logic in app.js, without changing user data. */
'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const script=fs.readFileSync('app.js','utf8');
const goal=script.match(/(?:^|[,;])\s*nextMs=(s=>[^;\n]+);/m);
assert.ok(goal,'Goal function must exist');
const nextMs=vm.runInNewContext('('+goal[1]+')');
assert.equal(nextMs(0),3);
assert.equal(nextMs(1),3);
assert.equal(nextMs(2),3);
assert.equal(nextMs(3),7,'Three-day goal must automatically advance to 7');
assert.equal(nextMs(7),14,'Seven-day goal must advance to 14');
const reconcile=script.match(/function reconcileDhikrStreak\(\)\{[\s\S]*?\n\}/);
const streak=script.match(/function streak\(\)\{[^\n]+\}/);
assert.ok(reconcile&&streak,'Daily streak reconciliation must exist');
const cache=new Map();
class DateAtThreeDays extends Date {
  constructor(...a){super(...(a.length?a:['2026-12-10T12:00:00Z']))}
}
const ctx={
  Date:DateAtThreeDays,
  SG:{d:{
    '2026-12-08':{m:1},
    '2026-12-09':{e:1},
    '2026-12-10':{m:1}
  }},
  DY:[],DK:'adhkar-days',st:{d:'outdated',c:{}},C:[],
  fd:d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'),
  today:()=>new DateAtThreeDays().toDateString(),
  sd:()=>({}),ss:()=>{},
  DhikrStore:{setItem:(k,v)=>cache.set(k,v)}
};
ctx.goalDays=()=>ctx.DY;
vm.runInNewContext(reconcile[0]+';'+streak[0]+';reconcileDhikrStreak();',ctx);
assert.equal(ctx.DY.length,3,'Only three completed calendar days should be counted');
assert.equal(vm.runInNewContext('streak()',ctx),3);
assert.equal(nextMs(vm.runInNewContext('streak()',ctx)),7);
assert.equal(JSON.parse(cache.get('adhkar-days')).length,3);
console.log('PASS: daily completion markers are recovered and 3-day target advances to 7.');
