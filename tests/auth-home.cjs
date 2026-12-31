/* 1.0.12: local-account UX and branded home banner regression checks. */
'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const app=fs.readFileSync('app.js','utf8');
const profiles=fs.readFileSync('profile-store.js','utf8');
const css=fs.readFileSync('style.css','utf8');
const banner=fs.readFileSync('assets/home-banner.svg','utf8');
const index=fs.readFileSync('index.html','utf8');
const worker=fs.readFileSync('sw.js','utf8');

assert.ok(app.includes('data-password-toggle="profilePassword14"'),'Login can show password');
assert.ok(app.includes('data-password-toggle="profileNewPassword"'),'Signup can show password');
assert.ok(app.includes('data-password-toggle="profileNewConfirm"'),'Confirmation can show password');
assert.ok(app.includes('id="passwordMatchHint"'),'Signup has instant validation feedback');
assert.ok(app.includes('كلمتا المرور غير متطابقتين.'),'Mismatch error is present');
assert.ok(app.includes("confirm.setAttribute('aria-invalid'"),'Confirmation announces invalid input');
assert.ok(app.includes('data-auth-message role="alert"'),'Auth errors appear beside the form');
assert.ok(app.includes("const near=button.closest('.local-auth-group')"),'Submit errors are shown near controls');
assert.ok(css.includes('.password-field'),'Password inputs are styled');
assert.ok(css.includes('.password-eye'),'Password reveal button is styled');
assert.ok(app.includes('id="profileRemember14"'),'Remember-me is optional');
assert.ok(app.includes('DhikrStore.login(profile.id,!!document.getElementById('),'Login uses remember-me selection');
assert.ok(profiles.includes("sessionStorage.getItem(ACTIVE)||rawGet(ACTIVE)"),'Persistent login is restored');
assert.ok(profiles.includes("if(remember)rawSet(ACTIVE,id);else rawRemove(ACTIVE)"),'Remember-me is persisted safely');
assert.ok(profiles.includes("rawRemove(ACTIVE)}"),'Logout clears the persistent session');
assert.ok(app.includes('الإصدار ١.٠.٢١'),'Product version label matches this release');
assert.ok(!app.includes('versionNotice14'),'Old version-update pill no longer crowds home');
assert.ok(app.includes('assets/home-banner.svg'),'Home uses the dedicated banner file');
assert.ok(banner.includes('data:image/jpeg;base64,'),'Banner includes original logo directly');
assert.ok(banner.includes('وردٌ من الذكر، ونورٌ للقلب'),'Banner has the chosen brand tagline');
assert.ok(index.includes('style.css?v=1.0.21-official'),'Site busts stylesheet cache');
assert.ok(worker.includes('assets/home-banner.svg'),'Home banner is available offline');

/* Behavioral regression: live password errors and correct state changes. */
const vm=require('node:vm');
const start=app.indexOf('function updateLocalPasswordFeedback(){');
const end=app.indexOf("document.addEventListener('input',e=>{",start);
assert.ok(start>=0&&end>start,'Password feedback function is present.');
const inputPassword={value:'strongpass123'};
const inputConfirm={value:'not-the-same',attrs:{},setAttribute(k,v){this.attrs[k]=v}};
const classes={};
const hint={textContent:'',classList:{toggle:(name,val)=>{classes[name]=val}}};
const inputs={profileNewPassword:inputPassword,profileNewConfirm:inputConfirm,passwordMatchHint:hint};
const context={document:{getElementById:id=>inputs[id]}};
vm.runInNewContext(app.slice(start,end),context);
vm.runInNewContext('updateLocalPasswordFeedback()',context);
assert.equal(hint.textContent,'كلمتا المرور غير متطابقتين.');
assert.equal(inputConfirm.attrs['aria-invalid'],'true');
assert.equal(classes['password-error'],true);
inputConfirm.value='strongpass123';
vm.runInNewContext('updateLocalPasswordFeedback()',context);
assert.equal(hint.textContent,'✓ كلمتا المرور متطابقتان.');
assert.equal(inputConfirm.attrs['aria-invalid'],'false');
inputPassword.value='short';inputConfirm.value='short';
vm.runInNewContext('updateLocalPasswordFeedback()',context);
assert.equal(hint.textContent,'استخدم ٨ أحرف على الأقل.');

console.log('PASS: password reveal, inline mismatch, remembered login, branding and offline banner.');

