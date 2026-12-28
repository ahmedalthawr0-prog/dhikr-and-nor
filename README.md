# ذكر ونور | Dhikr & Nur — الإصدار الرسمي الأول (1.0.0)

تطبيق أذكار عربي (صباح، مساء، نوم، صلاة، وردي الخاص، مسبحة، إحصاءات وحماس) بتصميم زجاجي، يعمل بملفات ثابتة فقط (HTML/CSS/JS) بلا خادم تطبيق أو تتبع. التذكيرات الحالية تعمل أثناء تشغيل الموقع في المتصفح فقط؛ لا يوجد Push server لإيصال إشعارات مضمونة بعد الإغلاق.

**المصدر الوحيد:** هذا المستودع (فرع `main`). كل دفعة (push) إلى `main` تُنشر تلقائيًا على رابط GitHub Pages نفسه.

- دليل النقل الآمن إلى استضافة مجانية مع مستودع خاص: [دليل الاستضافة الخاصة](docs/PRIVATE-HOSTING-AR.md) (لا تغيّر خصوصية المستودع قبل إتاحة الموقع البديل).
- **الموقع الرسمي والنطاق الخاص:** [`docs/OFFICIAL-SITE-AR.md`](docs/OFFICIAL-SITE-AR.md)
- دليل الربط والتشغيل خطوة بخطوة: [`docs/SETUP-AR.md`](docs/SETUP-AR.md)
- قواعد المشروع لأي أداة ذكاء اصطناعي: [`AGENTS.md`](AGENTS.md)
- بنية الكود: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)

## تشغيل محلي
```
python3 -m http.server 8000
```
ثم افتح `http://localhost:8000` (لا تفتح index.html مباشرة من الملف، فبطاقة المشاركة تحتاج خادمًا).

## English
Static Arabic (RTL) adhkar web app. No build step. `main` is the single source of truth and auto-deploys to GitHub Pages. See `AGENTS.md` for rules for AI tools.

## الصور
الصور في `assets/` مقدَّمة من مالك المشروع؛ تأكد من حقوق استخدامها قبل النشر العام.

## معلومات المشروع
- رابط النشر المتوقع: https://ahmedalthawr0-prog.github.io/dhikr-and-nor/
- التواصل: ahmedalthawr0@gmail.com
- النشر الفعلي يتطلب صلاحية المستودع وتفعيل GitHub Pages.
