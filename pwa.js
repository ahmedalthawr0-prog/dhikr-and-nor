/* ذكر ونور — تسجيل عامل الخدمة وتحديث النسخة بدون مسح بيانات الأذكار. */
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  const VERSION = '1.3.7';
  let refreshed = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (refreshed) return;
    try {
      const key = 'dhikr-sw-refresh-' + VERSION;
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
    } catch (_) {}
    refreshed = true;
    location.reload();
  });
  addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' });
      await registration.update();
    } catch (error) {
      // The app remains usable online even if offline caching is unavailable.
    }
  });
}
