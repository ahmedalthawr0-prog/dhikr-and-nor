/* 1.6.1: eligible adhkar streak, completed-card flow and honest settings. */
'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const js=fs.readFileSync('app.js','utf8');
const css=fs.readFileSync('style.css','utf8');
const profile=fs.readFileSync('profile-store.js','utf8');

const goal=js.match(/function goalRequiredEntries\(period\)\{[^\n]+\}/);
assert.ok(goal,'Goal must have a rule for required adhkar');
const ctx={C:[
  {n:1},{n:3},{n:100,t:'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ'},
  {n:100,t:'أستغفر الله وأتوب إليه'},{only:'m',n:1},{only:'e',n:1}
]};
vm.runInNewContext(goal[0],ctx);
const m=Array.from(vm.runInNewContext("goalRequiredEntries('m')",ctx));
const e=Array.from(vm.runInNewContext("goalRequiredEntries('e')",ctx));
assert.deepEqual(m.map(x=>x.x.n),[1,3,1],'Morning keeps all required adhkar and skips only 100 repetitions');
assert.deepEqual(e.map(x=>x.x.n),[1,3,1],'Evening keeps all required adhkar and skips only 100 repetitions');
assert.ok(js.includes("function goalDays(){return DY}"),'Only the existing completion day ledger is used');
assert.ok(js.includes('goalRequiredEntries(tab).every'), 'Tap completion records day without 100 repeats');
assert.ok(js.includes("const es=goalRequiredEntries(tab)"),'Render completion uses the same standard');
assert.ok(js.includes("r.x.n!==100"),'Retroactive completion uses the same standard');

assert.ok(!js.includes('data-goal-rule="full"'),'Old goal selector removed from settings');
assert.ok(!js.includes('data-goal-rule="tasbih100"'),'100-only selector removed');
assert.ok(js.includes("data-step-mode=\"hide\""),'Hide completed mode available');
assert.ok(js.includes("data-step-mode=\"all\""),'Keep completed mode available');
assert.ok(js.includes("card.hidden=!!S.stepMode&&card.classList.contains('done')"),'Only completed cards are hidden');
assert.ok(!js.includes("card.hidden=card!==next"),'No single-card-only view');
assert.ok(css.includes('#ls .c[hidden]{display:none!important}'),'Hidden completed cards do not occupy space');
assert.ok(js.includes("S.stepHideMigrated"),'Existing users receive opt-in baseline once while retaining future changes');
assert.ok(!js.includes("id=\"test13\" type=\"button\""),'Notification test removed from local profile panel');
assert.ok(js.includes("document.querySelector('.calendar-setup')?.remove()"),'Misleading background reminders panel removed');
assert.ok(js.includes("if(delta<0||delta>2)continue"),'No late notification backlog');
assert.ok(js.includes("document.hidden"),'No browser reminder while hidden');
assert.ok(profile.includes("'adhkar-days100'"),'Previous goal history remains stored separately, not erased');

const hijriIndex=js.indexOf('function hijriPartsFor(d)');
const hijriEnd=js.indexOf('function addExtraSettings(){',hijriIndex);
assert.ok(hijriIndex>=0&&hijriEnd>hijriIndex,'Hijri calendar still available in settings');
assert.ok(js.includes('id="hijriCalendarSettings16"'), 'Calendar remains inside settings');
console.log('PASS: daily goal excludes 100s, completed card hides, profiles and honest reminder UI.');
