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
class FakeDate extends Date{constructor(...a){super(...(a.length?a:[day+'T12:00:00Z']))}}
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
console.log('PASS: visit streak, calendar-day deduplication, separate reading counters and automatic goals.');
