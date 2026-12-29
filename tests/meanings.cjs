'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const text=fs.readFileSync('meanings.js','utf8'), app=fs.readFileSync('app.js','utf8');
const dict=vm.runInNewContext(text+'\nDhikrMeanings');
assert.ok(dict.size>=150,'Published source records are available');
assert.equal(dict.metadata.quran.en.version,'1.0.22');
assert.equal(dict.metadata.quran.nl.version,'2.0.10');
assert.equal(dict.get('سبحان الله'),'Exalted is Allah.');
assert.equal(dict.record('سبحان الله').kind,'hisn');
assert.equal(dict.record('أَنِّى مَسَّنِىَ ٱلضُّرُّ وَأَنتَ أَرْحَمُ ٱلرَّٰحِمِينَ').full,false);
assert.ok(dict.get('أَنِّى مَسَّنِىَ ٱلضُّرُّ وَأَنتَ أَرْحَمُ ٱلرَّٰحِمِينَ').includes('I have been struck by adversity'));
assert.equal(dict.get('Unknown custom text'),'','Unknown personal dhikr is not given a guessed translation');
assert.equal(dict.record('Unknown custom text','nl'),null);
assert.equal(dict.record('اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ وَأَنَا أَعْلَمُ، وَأَسْتَغْفِرُكَ لِمَا لاَ أَعْلَمُ','en').relation,'variant');
assert.equal(dict.get('اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ وَأَنَا أَعْلَمُ، وَأَسْتَغْفِرُكَ لِمَا لاَ أَعْلَمُ','en'),'','Variant source is not returned as a direct translation');
assert.ok(dict.arabicReference('اللَّهُمَّ أَكْثِرْ مَالَهُ وَوَلَدَهُ، وَبَارِكْ لَهُ فِيمَا أَعْطَيْتَهُ'));
assert.equal(dict.record('اللَّهُمَّ أَكْثِرْ مَالَهُ وَوَلَدَهُ، وَبَارِكْ لَهُ فِيمَا أَعْطَيْتَهُ','en'),null);

assert.ok(app.includes("code==='m2716a'?'2716':number"),'First audited reference displays 2716 while preserving exact link');
assert.ok(app.includes('"m2716a"]')&&app.includes('"m2717"]'),'Corrected direct links are preserved');
assert.ok(app.includes("meanings:'auto'")&&app.includes('meaningOptions102'));
assert.ok(fs.readFileSync('index.html','utf8').includes('meanings.js?v=1.0.14-official'));
assert.ok(fs.readFileSync('sw.js','utf8').includes("'meanings.js'"));
console.log('PASS: published translation records, separate visibility, corrected references and offline assets.');

const reader=fs.readFileSync('read.html','utf8');
const recitations=[...reader.matchAll(/<p class="recitation">(.*?)<\/p>/gs)].map(m=>m[1]);
const tasbih=[...app.match(/const ZL=\[(.*?)\];/s)[1].matchAll(/'([^']+)'/g)].map(m=>m[1]);
assert.equal(recitations.length+tasbih.length,210);
assert.ok([...recitations,...tasbih].every(t=>dict.arabicEvidence(t)),'Every built-in card and tasbih has a reviewed publisher link');
assert.equal(dict.arabicEvidence('unknown personal text'),null);
assert.ok(!dict.arabicEvidence('اللَّهُمَّ إِنَّا نَعُوذُ بِكَ مِنْ أَنْ نُشْرِكَ بِكَ شَيْئًا نَعْلَمُهُ، وَنَسْتَغْفِرُكَ لِمَا لَا نَعْلَمُهُ'));
assert.equal([...reader.matchAll(/class="publisher111"/g)].length,196);
console.log('PASS: all 210 built-in cards/options have publisher provenance; related wordings remain explicitly distinguished.');

assert.equal(dict.virtue('tenPeriod'),null,'Unmatched specific reward is not attributed to the publishers');
assert.equal(dict.virtue('thanks').entry,1496);
assert.equal(dict.virtue('kursi').general,true);
assert.equal(dict.virtue('weight').id,'5508');
assert.equal(dict.virtue('trust').id,'65911');
assert.ok(dict.virtue('sayyid').link.includes('hadeethenc.com'));
assert.ok(!reader.includes('class="info"')&&!reader.includes('عرض النص المنشور وسياقه'));
console.log('PASS: compact independent source links and publisher-matched virtues.');


const relations=[...recitations,...tasbih].map(t=>dict.arabicEvidence(t));
assert.equal(relations.filter(r=>r.relation==='related').length,0);
assert.equal(relations.filter(r=>r.sourceAligned===true).length,23);
assert.ok(relations.filter(r=>r.sourceAligned).every(r=>['wording','footnote','selection','dialogue'].includes(r.relation)));
console.log('PASS: 23 aligned or precisely scoped occurrences; no unreviewed alternate-wording reference.');
