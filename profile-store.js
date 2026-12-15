/* ذكر ونور — عزل التقدم المحلي لكل ملف مستخدم، دون خادم أو بريد إلكتروني. */
(function(global){
  'use strict';
  const DATA_KEYS=new Set([
    'adhkar-days','adhkar-mem','adhkar-set','adhkar-stats','adhkar-tz',
    'adhkar-v1','adhkar-wird','adhkar-favorites-v1','adhkar-reminders',
    'adhkar-days100','adhkar-visit-days-legacy','adhkar-completion-migrated-171'
  ]);
  const ACCOUNTS='dhikr-local-accounts-v2';
  const READY='dhikr-local-scope-migrated-v2';
  const ACTIVE='dhikr-active-user-v2';
  const PREFIX='dhikr-scoped-v2:';
  const rawGet=key=>{try{return localStorage.getItem(key)}catch(_){return null}};
  const rawSet=(key,value)=>localStorage.setItem(key,String(value));
  const rawRemove=key=>localStorage.removeItem(key);
  function allAccounts(){
    try{
      const data=JSON.parse(rawGet(ACCOUNTS)||'[]');
      return Array.isArray(data)?data.filter(a=>a&&typeof a.id==='string'&&
        typeof a.name==='string'&&typeof a.hash==='string'&&typeof a.salt==='string'):[];
    }catch(_){return []}
  }
  function normalized(name){return String(name||'').trim().normalize('NFKC').toLocaleLowerCase()}
  function newId(){return 'u-'+(global.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2))}
  function activeId(){
    let id='guest';try{id=sessionStorage.getItem(ACTIVE)||rawGet(ACTIVE)||'guest'}catch(_){id=rawGet(ACTIVE)||'guest'}
    return id==='guest'||allAccounts().some(a=>a.id===id)?id:'guest';
  }
  const scoped=(id,key)=>PREFIX+id+':'+key;
  function migrate(){
    if(rawGet(READY)==='1')return;
    let owner='guest';
    try{
      const legacy=JSON.parse(rawGet('dhikr-local-profile-v1')||'null');
      if(legacy&&typeof legacy.name==='string'&&legacy.name.trim()&&
         typeof legacy.salt==='string'&&typeof legacy.hash==='string'){
        const existing=allAccounts();
        let account=existing.find(a=>normalized(a.name)===normalized(legacy.name));
        if(!account){
          account={id:newId(),name:legacy.name.trim(),salt:legacy.salt,hash:legacy.hash};
          existing.push(account);
          rawSet(ACCOUNTS,JSON.stringify(existing));
        }
        owner=account.id;
        try{
          if(sessionStorage.getItem('dhikr-local-unlocked-v1')===legacy.hash)
            sessionStorage.setItem(ACTIVE,owner);
        }catch(_){}
      }
      // Move the existing progress into its original local owner (or guest).
      // Preserve the old keys as a recovery backup; never overwrite another profile.
      for(const key of DATA_KEYS){
        const value=rawGet(key);
        if(value!==null&&rawGet(scoped(owner,key))===null)rawSet(scoped(owner,key),value);
      }
      rawSet(READY,'1');
    }catch(_){
      // If storage is unavailable, the app still opens in the browser.
    }
  }
  migrate();
  function getItem(key){
    return DATA_KEYS.has(key)?rawGet(scoped(activeId(),key)):rawGet(key);
  }
  function setItem(key,value){
    rawSet(DATA_KEYS.has(key)?scoped(activeId(),key):key,value);
  }
  function removeItem(key){
    rawRemove(DATA_KEYS.has(key)?scoped(activeId(),key):key);
  }
  function findName(name){
    return allAccounts().find(a=>normalized(a.name)===normalized(name))||null;
  }
  function addAccount(account,copyGuest){
    if(!account||!account.name||!account.salt||!account.hash)throw Error('Missing local account information');
    if(findName(account.name))throw Error('duplicate-name');
    const record={id:newId(),name:String(account.name).trim(),salt:account.salt,hash:account.hash};
    if(copyGuest){
      for(const key of DATA_KEYS){
        const value=rawGet(scoped('guest',key));
        if(value!==null)rawSet(scoped(record.id,key),value);
      }
    }
    const next=allAccounts();next.push(record);rawSet(ACCOUNTS,JSON.stringify(next));
    if(copyGuest){
      for(const key of DATA_KEYS)rawRemove(scoped('guest',key));
    }
    return record;
  }
  function login(id,remember=true){
    if(!allAccounts().some(a=>a.id===id))throw Error('unknown-profile');
    try{sessionStorage.setItem(ACTIVE,id)}catch(_){}
    if(remember)rawSet(ACTIVE,id);else rawRemove(ACTIVE);
  }
  function logout(){try{sessionStorage.removeItem(ACTIVE)}catch(_){}rawRemove(ACTIVE)}
  function removeCurrent(){
    const id=activeId();
    if(id==='guest')return false;
    const updated=allAccounts().filter(a=>a.id!==id);
    rawSet(ACCOUNTS,JSON.stringify(updated));
    logout();
    for(const key of DATA_KEYS)rawRemove(scoped(id,key));
    return true;
  }
  global.DhikrStore={
    getItem,setItem,removeItem,
    accounts:allAccounts,findName,activeId,
    currentProfile:()=>allAccounts().find(a=>a.id===activeId())||null,
    addAccount,login,logout,removeCurrent
  };
})(window);
