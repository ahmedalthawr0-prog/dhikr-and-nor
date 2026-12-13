/* Local profile separation smoke test. No network and no personal data. */
'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const script=fs.readFileSync('profile-store.js','utf8');
function storage(initial={}){
  const values=new Map(Object.entries(initial));
  return{
    getItem:key=>values.has(key)?values.get(key):null,
    setItem:(key,value)=>values.set(key,String(value)),
    removeItem:key=>values.delete(key),
    values
  };
}
let counter=0;
function load(data,session){
  const window={crypto:{randomUUID:()=>String(++counter)}};
  vm.runInNewContext(script,{window,localStorage:data,sessionStorage:session,Date,Math});
  return window.DhikrStore;
}
const oldProgress=JSON.stringify({d:'Wed Dec 10 2026',c:{m0:1}});
const data=storage({'adhkar-v1':oldProgress});
const session=storage();
let api=load(data,session);
assert.equal(api.activeId(),'guest');
assert.equal(api.getItem('adhkar-v1'),oldProgress,'Old progress is migrated to guest without deletion.');
api.setItem('adhkar-days','["2026-12-10"]');
const alice=api.addAccount({name:'أحمد',salt:'saltA',hash:'hashA'},true);
assert.equal(api.findName('أحمد').id,alice.id);
assert.throws(()=>api.addAccount({name:'أحمد',salt:'s',hash:'h'},false),/duplicate/);
api.login(alice.id);
assert.equal(api.getItem('adhkar-v1'),oldProgress);
assert.equal(api.getItem('adhkar-days'),'["2026-12-10"]');
api.logout();
assert.equal(api.activeId(),'guest');
assert.equal(api.getItem('adhkar-v1'),null,'Guest cannot read the account progress after moving it.');
const bob=api.addAccount({name:'Bob',salt:'saltB',hash:'hashB'},false);
api.login(bob.id);
assert.equal(api.getItem('adhkar-days'),null,'Bob must not see Ahmed progress.');
api.setItem('adhkar-days','["2026-12-11"]');
api.logout();api.login(alice.id);
assert.equal(api.getItem('adhkar-days'),'["2026-12-10"]','Account data remains independent.');
api=load(data,session);
assert.equal(api.activeId(),alice.id,'Same active profile survives page reload within a session.');
assert.equal(api.getItem('adhkar-days'),'["2026-12-10"]');
// Remembered login survives an entirely new browser session on this device.
const freshSession=storage();
const reopened=load(data,freshSession);
assert.equal(reopened.activeId(),alice.id,'Remembered login persists after app restart.');
reopened.logout();
assert.equal(data.getItem('dhikr-active-user-v2'),null,'Logout clears remembered account.');
const sessionOnly=storage();
const shortLogin=load(data,sessionOnly);
shortLogin.login(alice.id,false);
assert.equal(shortLogin.activeId(),alice.id);
assert.equal(load(data,storage()).activeId(),'guest','Session-only login is not remembered across launches.');
shortLogin.logout();
const unrelated=load(storage(),storage());
assert.equal(unrelated.getItem('adhkar-days'),null,'Visitors on other devices are independent.');

const oldLogin={name:'Existing',salt:'oldSalt',hash:'oldHash'};
const legacy=storage({'dhikr-local-profile-v1':JSON.stringify(oldLogin),'adhkar-days':'["2026-12-01"]'});
const oldSession=storage({'dhikr-local-unlocked-v1':'oldHash'});
const migrated=load(legacy,oldSession);
assert.equal(migrated.currentProfile().name,'Existing');
assert.equal(migrated.getItem('adhkar-days'),'["2026-12-01"]','Old logged-in progress is recovered.');
migrated.logout();
assert.equal(migrated.getItem('adhkar-days'),null,'Legacy account progress is not displayed to guest.');
assert.equal(legacy.getItem('adhkar-days'),'["2026-12-01"]','Original data remains as recovery backup.');
console.log('PASS: migration, independent local accounts, guest mode, duplicate names, and device isolation.');
