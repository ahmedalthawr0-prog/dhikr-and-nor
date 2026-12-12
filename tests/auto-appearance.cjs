/* Automatic day/night and theme-mode behavior regression test. */
'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const js=fs.readFileSync('app.js','utf8');
const css=fs.readFileSync('style.css','utf8');
const clockStart=js.indexOf('const autoNightAtTime=()=>');
const clockEnd=js.indexOf(';function ap(){',clockStart);
assert.ok(clockStart>=0&&clockEnd>clockStart,'Automatic time helper is present');
const clockExpr=js.slice(clockStart,clockEnd+1);
const apStart=js.indexOf('function ap(){',clockEnd);
const apEnd=js.indexOf('}ap();try{const colorMQ',apStart);
assert.ok(apStart>=0&&apEnd>apStart,'Appearance renderer is present');
const applyExpr=js.slice(apStart,apEnd+1);
function check(hour,mode,systemDark){
  class Clock extends Date{
    constructor(...args){super(...(args.length?args:[2026,11,12,hour,0,0]))}
  }
  const styles=new Map();
  const root={dataset:{},style:{
    setProperty:(key,val)=>styles.set(key,val),
    colorScheme:'light'
  }};
  const body={style:{}};
  const context={
    Date:Clock,
    document:{documentElement:root,body},
    S:{md:mode,cardStyle:'original',th:'z',fs:1,fn:'a'},
    TH:{z:{l:['#0f6b57','#d9efe8','#f6f3ec','#fffdf8'],d:['#4fc3a3','#1f3a32','#0f1714','#17221e']}},
    FN:{a:['أميري','Amiri']},
    matchMedia:()=>({matches:systemDark})
  };
  vm.runInNewContext(clockExpr+applyExpr+';ap();',context);
  return {theme:root.dataset.theme,ink:styles.get('--ink'),bg:styles.get('--bg')};
}
assert.equal(check(5,'auto',false).theme,'dark');
assert.equal(check(6,'auto',true).theme,'light');
assert.equal(check(17,'auto',true).theme,'light');
assert.equal(check(18,'auto',false).theme,'dark');
assert.equal(check(21,'system',false).theme,'light');
assert.equal(check(9,'system',true).theme,'dark');
assert.equal(check(9,'dark',false).theme,'dark');
assert.equal(check(22,'light',true).theme,'light');
for(const [tile,label] of [['o','الأذكار'],['w','وردي'],['p','إنجازي'],['t','المسبحة']]){
  assert.ok(css.includes('.tile[data-go="'+tile+'"]'),'Missing coordinated tile color for '+label);
}
assert.ok(js.includes("id='autoModeHint'"),'Automatic mode behavior is explained in settings');
assert.ok(js.includes('id=\'autoBackgroundHint\''),'Background behavior is explained in settings');
console.log('PASS: auto day/night theme, independent system setting and four coordinated cards.');
