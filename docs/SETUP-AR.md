# دليل الربط: GitHub + Claude + ChatGPT + أدوات أخرى

الفكرة: ملفات المشروع كلها في مستودع GitHub واحد (فرع `main`)، وكل أداة تعمل على هذا المستودع نفسه، وكل تعديل يصل إلى `main` يُنشر تلقائيًا على رابط الموقع نفسه.

## 1) رفع المشروع إلى GitHub (مرة واحدة)
1. أنشئ مستودعًا جديدًا باسم `dhikr-wa-nur` على github.com، **فارغًا** (دون README).
   - Pages المجاني يعمل مع المستودعات **العامة**؛ المستودع الخاص يحتاج خطة مدفوعة.
2. من جهازك، داخل مجلد المشروع بعد فك الضغط:
```
git init -b main
git add .
git commit -m "Initial import"
git remote add origin https://github.com/ahmedalthawr0-prog/dhikr-wa-nur.git
git push -u origin main
```
   (بديل بلا أوامر: Add file → Upload files، لكن ارفع المجلد `.github` أيضًا لأنه مخفي في بعض الأنظمة.)
3. في المستودع: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. افتح تبويب **Actions**، وانتظر اكتمال "Deploy to GitHub Pages". رابط الموقع:
   `https://ahmedalthawr0-prog.github.io/dhikr-and-nor/`

## أوامرك الجاهزة (حسابك: ahmedalthawr0-prog)
```
cd dhikr-wa-nur
git init -b main
git config user.name "ahmedalthawr0-prog"
git config user.email "ahmedalthawr0@gmail.com"
git add .
git commit -m "Initial import"
git remote add origin https://github.com/ahmedalthawr0-prog/dhikr-wa-nur.git
git push -u origin main
```
- رابط المستودع: https://github.com/ahmedalthawr0-prog/dhikr-wa-nur
- رابط الموقع بعد النشر: https://ahmedalthawr0-prog.github.io/dhikr-and-nor/
- **خصوصية البريد:** أي commit يحمل بريدك، وفي مستودع عام يراه الجميع. من GitHub ← Settings ← Emails فعّل «Keep my email addresses private» وانسخ عنوان no-reply الذي يعطيك إياه، واستخدمه بدل بريدك في `git config user.email`.
- **تسجيل الدخول عند `git push`:** سيطلب GitHub مصادقة. الأسهل تثبيت GitHub CLI ثم `gh auth login`، أو الدخول عبر نافذة المتصفح. لا تكتب كلمة سرك ولا أي توكن في ملفات المشروع ولا في محادثة.

## 2) مسألة "الرابط الواحد"
الرابط الحالي على claude.ai لا يمكن ربطه بـ GitHub ولا يتحدّث منه تلقائيًا. لذلك:
- اعتمد رابط GitHub Pages **وحده** رابطًا رسميًا، وتوقّف عن النشر على رابط claude.ai.
- بعد اختبار رابط Pages، لا يبقى إلا نسخة واحدة حيّة.
- إن أردت رابطًا ثابتًا باسمك: اربط نطاقًا تملكه عبر Settings → Pages → Custom domain.

## 3) Claude
- **قراءة المستودع في محادثة أو مشروع:** من علامة **+** اختر **Add from GitHub** (بعد ربط حساب GitHub من صفحة التكامل)، ثم **Sync now** لجلب آخر تعديل. هذا الربط للقراءة فقط: يقرأ الملفات ولا يكتب فيها.
- **التعديل والحفظ في GitHub:** استخدم **Claude Code**:
  - من المتصفح أو تطبيق الجوال: ادخل claude.ai/code ← صل حساب GitHub ← اختر المستودع والفرع ← اكتب المهمة. يعمل Claude على نسخة سحابية، ويدفع **فرعًا** تراجعه ثم تنشئ منه Pull Request.
  - من الجهاز: ثبّت Claude Code، ثم داخل المجلد شغّل `claude`. يقرأ ملف `CLAUDE.md` تلقائيًا (وهو يستورد `AGENTS.md`).
  - اختياري (يعمل داخل GitHub): شغّل `/install-github-app` من Claude Code، ثم اكتب `@claude` في Issue أو Pull Request. يحتاج مفتاح API (`ANTHROPIC_API_KEY`) ويُحاسَب منفصلًا.
- بعد أن يدفع Claude فرعًا: افتح Pull Request ثم **Merge** إلى `main`، فيُنشر الموقع تلقائيًا.

## 4) ChatGPT
- **القراءة:** من الإعدادات ← Plugins ← GitHub، ثم صلّ الحساب وحدّد المستودع. هذا الربط يقرأ ويحلل الكود فقط، ولا يكتب في GitHub.
- **التعديل والدفع:** استخدم **Codex** (من ChatGPT): صل حساب GitHub واختر المستودع، فيعدّل ويقترح Pull Request. ادمجه في `main` ليُنشر الموقع.
- يقرأ Codex ملف `AGENTS.md` تلقائيًا فيلتزم بقواعد المشروع نفسها.

## 5) أدوات أخرى (Cursor, VS Code + Copilot, Gemini CLI, Windsurf, Aider…)
1. `git clone https://github.com/ahmedalthawr0-prog/dhikr-wa-nur.git` وافتح المجلد في الأداة.
2. معظمها يقرأ `AGENTS.md` تلقائيًا (و Copilot يقرأ `.github/copilot-instructions.md`).
3. اطلب التعديل، ثم `git pull --rebase` ثم `git push`، أو افتح Pull Request.

## 6) قواعد العمل المشترك (لتجنب التضارب)
- ابدأ دائمًا من آخر `main` (`git pull`).
- الأفضل أن تعمل أداة واحدة في الوقت نفسه، أو كل أداة على فرعها ثم دمج عبر Pull Request.
- بعد كل دمج تحقق من تبويب Actions (علامة خضراء) ثم افتح الموقع.
- للتراجع عن تعديل خاطئ: افتح الـ Pull Request أو الـ commit ثم **Revert**.
- لا تضع مفاتيح أو كلمات سر داخل الملفات.

## 7) الاختبار قبل الدمج
```
node --check app.js && node --check splash.js
python3 -m http.server 8000
```
افتح `http://localhost:8000` وجرّب: الرئيسية، الصباح، المساء، البحث في الأذكار، وردي، المسبحة، إنجازي، الإعدادات، معاينة شاشة البداية، بطاقة المشاركة.

## 8) مشاكل شائعة
- **الموقع 404:** تأكد أن Source = GitHub Actions وأن العملية في Actions نجحت، وانتظر دقيقة.
- **الصور لا تظهر:** أسماء الملفات حساسة لحالة الأحرف على GitHub، ولا تنقل مجلد `assets`.
- **بطاقة المشاركة لا تعمل محليًا:** شغّل خادمًا محليًا كما في الخطوة 7 ولا تفتح الملف مباشرة.
- **تحديث لا يظهر:** حدّث الصفحة بقوة (Ctrl+Shift+R) أو امسح كاش المتصفح.
