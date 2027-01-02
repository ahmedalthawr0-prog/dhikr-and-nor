/* 1.7.2: general dhikr benefits with separate evidence, accessible card counting and daily-open streak. */
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const js=fs.readFileSync('app.js','utf8'),css=fs.readFileSync('style.css','utf8');
const profile=fs.readFileSync('profile-store.js','utf8');
const goal=js.match(/function goalRequiredEntries\(period\)\{.*?\}(?=const fd=)/);
assert.ok(goal);
const ctx={C:[{n:1},{n:3},{n:100},{only:'m',n:1},{only:'e',n:1},{only:'legacy-hidden',n:1}]};
vm.runInNewContext(goal[0],ctx);
assert.deepEqual(Array.from(vm.runInNewContext("goalRequiredEntries('m')",ctx)).map(x=>x.x.n),[1,3,100,1]);
assert.ok(js.includes('function mark(x){'),'Reading completion records remain available separately');
assert.ok(js.includes('recordDailyOpen()'),'Each visit records one date even without reading');
assert.ok(js.includes('function migrateCompletionDays171()'),'Visit-based old records are migrated without deletion');
assert.ok(js.includes("adhkar-visit-days-legacy"),'Previous dates saved');
assert.ok(profile.includes("'adhkar-completion-migrated-171'"),'Per-account migration flags');
assert.ok(js.includes("S.stepHideAll103")&&js.includes("stepMode:true"),'Hide completed cards by default across all sections');
assert.ok(js.includes("card.classList.add('dhikr-card-hiding')"),'Optional hide animates');
assert.ok(css.includes('#ls .c[hidden]{display:none!important}'));
assert.ok(!js.includes("button.textContent='تسجيل الذكر +١'"),'Extra +1 button not added to cards');
assert.ok(js.includes("card.setAttribute('aria-keyshortcuts','Enter Space')"),'Card remains keyboard countable');
assert.ok(js.includes("NAV_SVG17"));
assert.ok(js.includes("pushAppRoute17()"));
assert.ok(js.includes("window.addEventListener('popstate',routeFromHash17)"));
assert.ok(js.includes("route==='wardi'?'wird'"),'Mis-typed link alias handled');
assert.ok(js.includes("function searchCategories106")&&js.includes("function searchCategoryMarkup106"),'Morning and evening searchable as category tiles');
assert.ok(!js.includes('function undoCompletedDhikr171'),'Extra undo feature removed');
assert.ok(!js.includes('dhikr-undo171'),'No completed-card undo injected');
assert.ok(!js.includes('data-tasbih-change171')&&js.includes('data-tasbih-reset171'));
assert.ok(js.includes("data-act=\"wremove:"),'Confirm Wird deletion in-app');
assert.ok(js.includes("function parseLocalBackup171"),'Import validation before writes');
assert.ok(js.includes("function applyLocalBackup171"),'Restore with rollback');
assert.ok(js.includes("function hijriDayDetails171"),'Calendar day details');
assert.ok(js.includes('id="hijriYear171"'), 'Calendar year dropdown');
assert.ok(js.includes('data-hijri-today'), 'Today button');
assert.ok(js.includes('data-hijri-date'), 'Keyboard and screen reader accessible calendar days');
assert.ok(js.includes('hijriOccasion171'), 'Eids, Arafah, Ramadan, Ashura, white days');
assert.ok(js.includes("العدد '+ar(x.n)+' هنا هدف تحفيزي"),'Pre-existing voluntary count notes remain unchanged');
assert.ok(js.includes('الفوائد')&&!js.includes('data-s="showSources:t"'),'Benefits section exists in settings');
assert.ok(js.includes('sourceLink175')&&!js.includes('virtueSources174'));
assert.ok(js.includes('m2710a')&&js.includes('b6313'));
assert.ok(!js.includes('يُحتسب اليوم عند إتمام أذكار الصباح أو المساء'),'Old completion-based description removed');
assert.ok(js.includes("مختارات من أذكار النوم"),'Corrected selected-sleep heading');
assert.ok(!js.includes('هذه مختارات من الأذكار، وليست حصرًا'),'No separate collection warning');
assert.ok(!js.includes('أيام الحماس لا تشترط إكمال أذكار المئة'),'Misleading goal explanation removed');
assert.ok(!css.includes('.dhikr-source-note')&&!js.includes('dhikr-source-note'),'Editorial notes are not rendered');
assert.ok(js.includes("document.querySelector('.calendar-setup')?.remove()"),'Misleading background reminders removed');
assert.ok(js.includes('document.hidden'),'Reminders are not falsely claimed while app is closed');
console.log('PASS: benefits separated from proofs, keyboard-card count, daily-open goals, backups and Hijri calendar.');


// 1.0.23: one data-backed Hijri engine for the header, selected dates and month grid.
// It works even when a browser's Intl calendar is missing, Gregorian-only or uses erroneous era labels.
const start123=js.indexOf('// Local Umm al-Qura calendar data');
const end123=js.indexOf('\nupdateHijriHeader123();',start123);
assert.ok(start123>=0&&end123>start123);
const dateCtx={DhikrLocale:{lang:'en',locale:(ar,en,nl)=>dateCtx.DhikrLocale.lang==='ar'?ar:dateCtx.DhikrLocale.lang==='nl'?nl:en},Intl:{DateTimeFormat(){throw Error('Intl not supported')}},Date,document:{getElementById:()=>null}};
vm.createContext(dateCtx);
vm.runInContext(js.slice(start123,end123),dateCtx);
const known=vm.runInContext("hijriDateLabel123(new Date(2027,0,1,12))",dateCtx);
assert.equal(known,'23 Rajab 1448 AH');
dateCtx.DhikrLocale.lang='ar';assert.equal(vm.runInContext("hijriDateLabel123(new Date(2027,0,1,12))",dateCtx),'٢٣ رجب ١٤٤٨ هـ');
dateCtx.DhikrLocale.lang='nl';assert.equal(vm.runInContext("hijriDateLabel123(new Date(2027,0,1,12))",dateCtx),known);
// Do not make deployment depend on unpublished future calendar revisions in a different ICU release.
const snapshot123=vm.runInContext('hijriLengths123',dateCtx);
assert.equal(require('node:crypto').createHash('sha256').update(snapshot123).digest('hex'),'67a4a1984f495def06499b1829cf2911fe36013ecbb17dc4f939c1c20c3263dc');
const utcFormatter=process.versions.icu==='78.3'?new Intl.DateTimeFormat('en',{calendar:'islamic-umalqura',numberingSystem:'latn',timeZone:'UTC',year:'numeric',month:'numeric',day:'numeric'}):null;
if(utcFormatter)assert.equal(utcFormatter.resolvedOptions().calendar,'islamic-umalqura');
const parts123=vm.runInContext('hijriPartsFor',dateCtx);
const dateFromOrdinal123=vm.runInContext('hijriDateFromOrdinal123',dateCtx);
const monthStart123=vm.runInContext('hijriMonthStart123',dateCtx);
const first123=vm.runInContext('hijriStart123',dateCtx),last123=vm.runInContext('hijriEnd123',dateCtx);
assert.equal(first123,3611);assert.equal(last123,39402);
for(let day=first123;day<last123;day++){
  const p=parts123(dateFromOrdinal123(day));
  assert.ok(p.day>=1&&p.day<=30);assert.equal(monthStart123(p.year,p.month)+p.day-1,day);
  if(utcFormatter){const q=Object.fromEntries(utcFormatter.formatToParts(new Date(day*86400000)).map(x=>[x.type,Number(x.value)]));assert.deepEqual([p.year,p.month,p.day],[q.year,q.month,q.day],'Offline date agrees with Umm al-Qura: '+day)}
}
for(const day of [first123-1,first123,last123-1,last123,last123+1]){
  const p=parts123(dateFromOrdinal123(day));assert.ok(p.day>=1&&p.day<=30);assert.equal(monthStart123(p.year,p.month)+p.day-1,day);
}
console.log('PASS: 35,791 offline Umm al-Qura days'+(utcFormatter?' checked against ICU 78.3':' checked against the pinned snapshot')+', Arabic/English/Dutch labels and continuous fallback.');
