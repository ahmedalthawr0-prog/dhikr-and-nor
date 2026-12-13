/* 1.6.0: goal and Hijri/calendar/reading regression checks. */
'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const script=fs.readFileSync('app.js','utf8');
const css=fs.readFileSync('style.css','utf8');
const profile=fs.readFileSync('profile-store.js','utf8');
const from=script.indexOf('function classifyGoalDhikr(');
const to=script.indexOf('function viewP(){',from);
assert.ok(from>=0&&to>from,'Counter helpers are present.');
const counterFunctions=script.slice(from,to);
const day={tas:0,ist:0},saved=new Map(),DY100=[];
class Clock extends Date{
  constructor(...a){super(...(a.length?a:[2026,11,13,12]))}
}
const ctx={
  Date:Clock,
  sd:()=>day,ss:()=>{},
  DY100,DK100:'adhkar-days100',
  fd:d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'),
  DhikrStore:{setItem:(k,v)=>saved.set(k,v)},
  Math
};
vm.runInNewContext(counterFunctions,ctx);
const classify=v=>vm.runInNewContext('classifyGoalDhikr('+JSON.stringify({t:v})+')',ctx);
assert.equal(classify('سُبْحَانَ اللَّهِ وَبِحَمْدِهِ'),'tas');
assert.equal(classify('أستغفر الله وأتوب إليه'),'ist');
assert.equal(classify('الحمد لله'),'');
assert.equal(classify('سبحان الله وبحمده: عدد خلقه'),'','Longer supplications are not counted as simple dhikr.');
for(let i=0;i<70;i++)vm.runInNewContext("recordGoalRepeat({t:'سبحان الله'})",ctx);
for(let i=0;i<29;i++)vm.runInNewContext("recordGoalRepeat({t:'أستغفر الله'})",ctx);
assert.equal(day.tas+day.ist,99);
assert.equal(ctx.DY100.length,0);
vm.runInNewContext("recordGoalRepeat({t:'أستغفر الله'})",ctx);
assert.equal(day.tas+day.ist,100);
assert.equal(ctx.DY100.length,1);
assert.deepEqual(JSON.parse(saved.get('adhkar-days100')),['2026-12-13']);
vm.runInNewContext("recordGoalRepeat({t:'أستغفر الله'})",ctx);
assert.equal(ctx.DY100.length,1,'Day is not counted twice.');
assert.ok(profile.includes("'adhkar-days100'"),'Per-user daily goal key is scoped.');
const select=script.match(/function goalDays\(\)\{[^}]+\}/);
assert.ok(select);
const goalctx={S:{goalRule:'tasbih100'},DY:['old'],DY100:['new']};
vm.runInNewContext(select[0],goalctx);
assert.deepEqual(Array.from(vm.runInNewContext('goalDays()',goalctx)),['new']);
goalctx.S.goalRule='full';
assert.deepEqual(Array.from(vm.runInNewContext('goalDays()',goalctx)),['old']);
assert.ok(script.includes("data-step-mode=\"one\""),'One-by-one option exists.');
assert.ok(script.includes("function applyStepCards()"),'One-by-one renderer exists.');
assert.ok(css.includes('#ls .c[hidden]{display:none!important}'),'Completed card can be hidden.');
assert.ok(script.includes("data-goal-rule=\"full\""),'Full morning/evening goal option exists.');
assert.ok(script.includes("data-goal-rule=\"tasbih100\""),'100-dhikr goal option exists.');
const hFrom=script.indexOf('function hijriPartsFor(d)');
const hTo=script.indexOf('function goalRuleLabel()',hFrom);
assert.ok(hFrom>=0&&hTo>hFrom,'Hijri month logic is present.');
const hctx={Date:Clock,Intl,Math,ar:n=>String(n)};
vm.runInNewContext(script.slice(hFrom,hTo),hctx);
const cal=vm.runInNewContext('hijriCalendarMarkup(0)',hctx);
assert.ok(cal.includes('hijri-grid')||cal.includes('غير مدعوم'),'Month view or a clear fallback exists.');
assert.ok(script.includes('id="hijriCalendarSettings16"'),'Hijri display is in settings.');
assert.ok(script.includes('RRULE:FREQ=DAILY'),'Recurring calendar reminders remain available.');
assert.ok(script.includes('BEGIN:VALARM'),'Calendar reminders have alarms.');
console.log('PASS: 100 tasbih/istighfar daily goal, separate modes, sequential cards, Hijri view and calendar alarms.');
