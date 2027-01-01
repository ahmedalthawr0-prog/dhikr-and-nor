'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('language.js','utf8'),app=fs.readFileSync('app.js','utf8');
const ctx={localStorage:{getItem:k=>'en',setItem(){}},document:{documentElement:{},addEventListener(){}},Map,String};
const locale=vm.runInNewContext(src+'\nDhikrLocale',ctx);
assert.equal(locale.lang,'en');
assert.equal(locale.t('الإعدادات'),'Settings');
assert.equal(locale.t(' · كنز من كنوز الجنة.'),'· A treasure from the treasures of Paradise.');
assert.equal(locale.t('المصحف 21:83 ↗'),'Quran 21:83 ↗');
assert.equal(locale.t('مسلم 2716a ↗'),'Muslim 2716a ↗');
assert.equal(locale.t('١ من ٣'),'1 of 3');
assert.equal(locale.t('دعاء أيوب'),'Supplication of Ayyub');
assert.equal(locale.t('سُبْحَانَ اللَّهِ'),'سُبْحَانَ اللَّهِ');
assert.ok(app.includes('showVirtues:false,showSources:true'));
assert.ok(app.includes('if(!S.separateSources112)'));
assert.ok(app.includes('"m2716a"]')&&app.includes('"m2717"]'));
assert.ok(app.includes('["دعاء أيوب","أَنِّى مَسَّنِىَ ٱلضُّرُّ وَأَنتَ أَرْحَمُ ٱلرَّٰحِمِينَ","q21:83"]'));
assert.ok(fs.readFileSync('index.html','utf8').includes('language.js?v=1.0.23-official'));
assert.ok(fs.readFileSync('sw.js','utf8').includes("'language.js'"));
console.log('PASS: English UI labels, corrected citations, first-run virtues and offline language assets.');

function boot(records){
  const mem=new Map(Object.entries(records));
  const context={localStorage:{getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v),removeItem:k=>mem.delete(k)},document:{documentElement:{},addEventListener(){}},Map,String};
  return {locale:vm.runInNewContext(src+'\nDhikrLocale',context),mem};
}
const fresh=boot({});assert.equal(fresh.locale.needsLanguageChoice,true);
assert.equal(fresh.mem.get('dhikr-language-onboarding-pending'),'1');
const interrupted=boot({'dhikr-language-onboarding-pending':'1','dhikr-local-scope-migrated-v2':'1'});assert.equal(interrupted.locale.needsLanguageChoice,true);
fresh.locale.setLanguage('ar');assert.equal(fresh.mem.get('dhikr-ui-language'),'ar');assert.equal(fresh.locale.needsLanguageChoice,false);
const old=boot({'dhikr-local-scope-migrated-v2':'1'});assert.equal(old.locale.needsLanguageChoice,false);
const freshEnglish=boot({});assert.equal(freshEnglish.locale.setLanguage('en'),true);assert.equal(freshEnglish.mem.get('dhikr-ui-language'),'en');
assert.equal(boot({'dhikr-ui-language':'en'}).locale.needsLanguageChoice,false);
assert.equal(locale.t('تُقرأ أذكار المساء بعد العصر، ويجزئ بقدر الاستطاعة.'),'Read the evening adhkar after Asr, as much as you are able.');

assert.equal(locale.t('وردي'),'My Wird');
assert.equal(locale.t('مشاركة التطبيق'),'Share the app');
assert.equal(locale.t('لا توجد أقسام مطابقة'),'No matching sections');


const freshDutch=boot({});assert.equal(freshDutch.locale.setLanguage('nl'),true);
const nl=boot({'dhikr-ui-language':'nl'}).locale;
assert.equal(nl.lang,'nl');assert.equal(nl.t('الإعدادات'),'Instellingen');assert.equal(nl.t('الصباح'),'Ochtend');
assert.equal(nl.t('١ من ٣'),'1 van 3');assert.equal(nl.t('سُبْحَانَ اللَّهِ'),'سُبْحَانَ اللَّهِ');
assert.equal(nl.needsLanguageChoice,false);

const headings118=[...fs.readFileSync('read.html','utf8').matchAll(/<h[23]>([^<]+)<\/h[23]>/g)].map(m=>m[1]);
for(const h of new Set(headings118)){
  for(const label of [locale.english(h),locale.dutch(h)])assert.ok(label.trim()&&!/[ء-ي]/.test(label),h);
}
assert.equal(locale.dutch('عند الكرب'),'In tijden van nood');
assert.equal(locale.english('آية الكرسي دبر كل صلاة'),'Ayat al-Kursi after each prayer');
