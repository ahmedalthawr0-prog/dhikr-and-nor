/* 1.7.2 — One local day is credited on opening; reading completion is optional. */
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync('app.js','utf8');
const goal=script.match(/(?:^|[,;])\s*nextMs=(s=>[^;\n]+);/m);
assert.ok(goal);
const nextMs=vm.runInNewContext('('+goal[1]+')');
for(const [n,expected] of [[0,3],[2,3],[3,7],[7,14],[14,30]])assert.equal(nextMs(n),expected);
const start=script.indexOf('function recordDailyOpen(){');
const end=script.indexOf('function streak(){',start);
const streak=script.match(/function streak\(\)\{[^\n]+\}/);
assert.ok(start>0&&end>start&&streak,'Visit and streak functions exist');
let day='2026-12-10',stored=[],writes=0;
class FakeDate extends Date{constructor(...a){super(...(a.length?a:[day+'T12:00:00']))}}
const stat={};
const ctx={
 Date:FakeDate,Set,JSON,
 DK:'adhkar-days',DY:[],fd:d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'),
 sd:()=>stat,ss:()=>{},
 DhikrStore:{setItem:(k,v)=>{assert.equal(k,'adhkar-days');stored=JSON.parse(v);writes++}}
};
ctx.goalDays=()=>ctx.DY;
vm.runInNewContext(script.slice(start,end)+';'+streak[0],ctx);
vm.runInNewContext('recordDailyOpen();recordDailyOpen()',ctx);
assert.equal(ctx.DY.length,1,'Opening counts once');
assert.equal(writes,1,'Second app open cannot duplicate same date');
day='2026-12-11';vm.runInNewContext('recordDailyOpen()',ctx);
day='2026-12-12';vm.runInNewContext('recordDailyOpen()',ctx);
assert.equal(ctx.DY.length,3,'Visits on three calendar days');
assert.equal(vm.runInNewContext('streak()',ctx),3);
assert.equal(nextMs(vm.runInNewContext('streak()',ctx)),7);
assert.equal(stored.length,3);
assert.ok(script.includes('const renderBeforeVisit172=render;'),'A regular app render also checks the calendar day');
assert.ok(script.includes('if(!document.hidden)recordDailyOpen();')&&script.includes('if(fresh)showVisit175(true);'),'Visit recorded without completing adhkar');
assert.ok(!script.includes('function undoCompletedDhikr171'),'Extra undo control is removed');
const week=script.match(/function weekStrip\(\)\{[^\n]+\}/);
assert.ok(week,'Weekly strip exists');
ctx.full=d=>ctx.DY.includes(ctx.fd(d));
ctx.act=()=>100; // Even if future dates have erroneous stored activity, never mark them.
vm.runInNewContext(week[0],ctx);
function checkWeek(on,first,last,todayIndex){
  day=on;
  const html=vm.runInNewContext('weekStrip()',ctx);
  const items=[...html.matchAll(/data-date='([^']+)' class='([^']*)'/g)];
  assert.equal(items.length,7);
  assert.equal(items[0][1],first);
  assert.equal(items[6][1],last);
  assert.equal(items[todayIndex][1],on);
  for(const [i,item] of items.entries()){
    const classes=item[2].trim().split(/\s+/);
    assert.equal(classes.includes('td'),i===todayIndex);
    if(i>todayIndex)assert.equal(item[2].trim(),'','Future dates are always unmarked');
  }
  assert.ok(html.includes("dir='rtl'"),'Saturday is on the right in RTL');
}
checkWeek('2026-12-12','2026-12-12','2026-12-18',0);
assert.equal(vm.runInNewContext('streak()',ctx),3,'The week boundary does not reset consecutive days');
checkWeek('2026-12-15','2026-12-12','2026-12-18',3);
checkWeek('2026-12-18','2026-12-12','2026-12-18',6);
checkWeek('2026-12-21','2026-12-19','2026-12-25',2);
checkWeek('2026-12-31','2026-12-26','2027-01-01',5);
console.log('PASS: visit streak, calendar-day deduplication, separate reading counters and automatic goals.');
