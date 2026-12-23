# محمد هاشم | الدعم التقني والأمن السيبراني

[زيارة الموقع](https://h76md.github.io/my-cv-site/) · [السيرة الذاتية (PDF)](Mohammed-Hashim-IT-Cybersecurity.pdf)

موقع شخصي ثابت باللغة الإنجليزية يعرض النبذة المهنية والمشاريع والمهارات والتعليم والتدريب ووسائل التواصل. يتضمن محاكاة تفاعلية لمشروع HEIM تعمل داخل المتصفح.

تستخدم [نسخة 19 ديسمبر 2026](https://github.com/h76md/my-cv-site/commit/18ef97630dabd2482baeabbf8c15d4409cdb1510) تصميمًا فستقيًا بوضعين فاتح وداكن. الخطوط محلية والأيقونات مضمّنة بصيغة SVG، فلا تحتاج الواجهة إلى تحميلهما من خدمات خارجية.

## بنية المشروع

| المسار | الاستخدام |
| --- | --- |
| [index.html](index.html) | محتوى الصفحة وروابطها وأيقوناتها وتهيئة الوضع المحفوظ عند الفتح |
| [assets/style.css](assets/style.css) | الألوان والخطوط وتخطيط الصفحة لمختلف أحجام الشاشات |
| [assets/app.js](assets/app.js) | قائمة الهاتف وتبديل الوضع ونسخ البريد ومحاكاة HEIM |
| [assets/profile.jpg](assets/profile.jpg) | الصورة الشخصية في مقدمة الصفحة وقسم التواصل |
| [assets/stack.webp](assets/stack.webp) | الرسم الرئيسي في مقدمة الصفحة |
| [Mohammed-Hashim-IT-Cybersecurity.pdf](Mohammed-Hashim-IT-Cybersecurity.pdf) | ملف السيرة الذي ينزّله زر **Download CV** من جذر المشروع |
| [profile.jpg](profile.jpg) | نسخة في الجذر لا تستخدمها الصفحة الحالية |

توجد ملفات الخطوط الأربعة مباشرة داخل مجلد `assets/` مع [تراخيصها](assets/font-licenses.txt).

- **Manrope** — [Manrope-700.woff](assets/Manrope-700.woff)
- **DM Sans** — [DMSans-400.woff](assets/DMSans-400.woff) و[DMSans-700.woff](assets/DMSans-700.woff)
- **DM Mono** — [DMMono-400.woff](assets/DMMono-400.woff)

## التشغيل محليًا

لا يحتاج الموقع إلى تثبيت حزم أو خطوة بناء. لاستعراضه باستخدام Git وPython 3، نفّذ الأوامر التالية من المجلد الذي تريد وضع المشروع فيه.

```sh
git clone https://github.com/h76md/my-cv-site.git
cd my-cv-site
python3 -m http.server 8000 --bind 127.0.0.1
```

إذا كانت لديك نسخة محلية، شغّل الأمر الأخير فقط من المجلد الذي يحتوي على `index.html`. على Windows يمكنك استخدام `py -3` بدلًا من `python3`.

افتح [المعاينة المحلية](http://127.0.0.1:8000/) في المتصفح. لإيقاف الخادم اضغط `Ctrl+C`.

## تحديث الموقع

- **المحتوى** — عدّل النصوص والمشاريع وروابط التواصل في `index.html`. عند تغيير البريد، حدّث النص الظاهر ورابط `mailto:` معًا لأن زر النسخ يقرأ النص الظاهر.
- **الصورة** — استبدل `assets/profile.jpg` لتحديث الموضعين معًا. إذا غيّرت الاسم، حدّث مسارَي `src` في الصفحة.
- **السيرة** — استبدل ملف PDF في الجذر بالاسم نفسه. إذا تغيّر الاسم، حدّث `href` و`download` في زر **Download CV** وروابط الملف في هذا الدليل.
- **التنسيق والخطوط** — عدّل `assets/style.css`. تُحسب مسارات `url()` من مكان ملف CSS، لذا يُكتب اسم الخط مباشرة، مثل `url("Manrope-700.woff")`.
- **التفاعل** — عدّل `assets/app.js` عند تغيير سلوك القائمة أو تبديل الوضع أو المحاكاة.

## النشر عبر GitHub Pages

1. لإعداد النشر من الفرع، افتح **Settings → Pages** في المستودع. ضمن **Build and deployment** اختر **Deploy from a branch**، ثم `main` والمجلد `/ (root)` واضغط **Save**. يكفي ضبط المصدر مرة واحدة.
2. اختبر التغييرات محليًا وراجعها باستخدام `git status` و`git diff`. بعد المراجعة، ارفع التغييرات المعتمدة إلى `main` أو ادمج طلب السحب فيه ليبدأ النشر تلقائيًا.
3. تابع نتيجة النشر في [سجل Actions](https://github.com/h76md/my-cv-site/actions)، ثم افتح [الموقع المنشور](https://h76md.github.io/my-cv-site/) وجرّب تنزيل السيرة وتبديل الوضع وفتح قائمة الهاتف.

إذا ظهر خطأ `404`، راجع اسم الملف وحالة الأحرف في تبويب **Network** بأدوات المطوّر. يبدأ مسار الموقع بـ `/my-cv-site/`، لذلك استخدم `assets/style.css` داخل الصفحة وتجنّب الشرطة المائلة في البداية.

[دليل النشر من GitHub](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [الرجوع إلى دليل المستودعات](https://github.com/h76md/-)
