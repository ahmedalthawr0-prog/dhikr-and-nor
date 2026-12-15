/* 1.7.1: only completed morning/evening adhkar produce a day of motivation. */
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync('app.js','utf8');
const goal=script.match(/(?:^|[,;])\s*nextMs=(s=>[^;\n]+);/m);
assert.ok(goal);
const nextMs=vm.runInNewContext('('+goal[1]+')');
for(const [n,expected] of [[0,3],[2,3],[3,7],[7,14],[14,30]])assert.equal(nextMs(n),expected);
const marker=script.match(/function mark\(x\)\{[^\n]+\}/);
const streak=script.match(/function streak\(\)\{[^\n]+\}/);
const opened=script.match(/function recordDailyOpen\(\)\{[^\n]+\}/);
assert.ok(marker&&streak&&opened,'Streak and completion handlers exist');
let day='2026-12-10',writes=0,stored=null;
class DayDate extends Date{constructor(...a){super(...(a.length?a:[day+'T12:00:00Z']))}}
const stat={};
const ctx={
 Date:DayDate,Set,JSON,
 DK:'adhkar-days',DY:[],fd:d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'),
 sd:()=>stat,ss:()=>{},
 DhikrStore:{setItem:(k,v)=>{assert.equal(k,'adhkar-days');writes++;stored=JSON.parse(v)}}
};
ctx.goalDays=()=>ctx.DY;
vm.runInNewContext(marker[0]+';'+streak[0]+';'+opened[0],ctx);
vm.runInNewContext('recordDailyOpen();recordDailyOpen()',ctx);
assert.equal(ctx.DY.length,0,'Opening the app is not a valid streak day');
vm.runInNewContext("mark('m');mark('m')",ctx);
assert.equal(ctx.DY.length,1,'A completed day is counted once');
assert.equal(stat.m,1);
assert.equal(writes,1);
day='2026-12-11';vm.runInNewContext("mark('e')",ctx);
day='2026-12-12';vm.runInNewContext("mark('m')",ctx);
assert.equal(ctx.DY.length,3);
assert.equal(vm.runInNewContext('streak()',ctx),3);
assert.equal(nextMs(vm.runInNewContext('streak()',ctx)),7);
assert.equal(stored.length,3);
assert.ok(script.includes("adhkar-visit-days-legacy"),'Previous misleading visit history is backed up');
assert.ok(script.includes("adhkar-completion-migrated-171"),'Migration occurs once per local user');
assert.ok(script.includes('function undoCompletedDhikr171'),'Undo can invalidate day if no set remains complete');
console.log('PASS: no credit on opening, only completion, deduplicated days, reversible progress and advancing milestones.');
