/* تسجيل عامل الخدمة للعمل بدون إنترنت وإمكانية تثبيت التطبيق. التعليمات في AGENTS.md */
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})})}
