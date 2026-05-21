# 📖 شركة مكة علي - دليل المشروع
# Makkah Ali Company - Project Documentation

---

## 🎯 نبذة عن المشروع
**About the Project**

موقع احترافي لشركة مكة علي المتخصصة في إلحاق العمالة المصرية بفرص عمل عالمية. الموقع مكتوب بطريقة منظمة وسهلة التعديل حتى يتمكن أي شخص (حتى غير المطورين المحترفين) من إضافة وحذف وتعديل المحتوى بسهولة.

A professional website for Makkah Ali Company specialized in placing Egyptian workers in global job opportunities. The site is organized and easy to edit so anyone (even non-professional developers) can easily add, delete, and modify content.

---

## 📁 هيكل المشروع
**Project Structure**

```
project/
├── index.html                 # الصفحة الرئيسية
├── assets/
│   ├── css/
│   │   ├── variables.css      # المتغيرات والألوان
│   │   ├── global.css         # الأنماط العامة
│   │   ├── navbar.css         # شريط التنقل
│   │   ├── hero.css           # قسم الترحيب
│   │   ├── services.css       # قسم الخدمات
│   │   ├── stats.css          # قسم الإحصائيات
│   │   ├── jobs.css           # قسم الوظائف
│   │   ├── gallery.css        # قسم المعرض
│   │   ├── testimonials.css   # قسم التقييمات
│   │   ├── cta.css            # قسم استدعاء الإجراء
│   │   ├── footer.css         # التذييل
│   │   ├── modal.css          # نافذ النماذج
│   │   └── animations.css     # الحركات والمؤثرات
│   ├── js/
│   │   ├── translations.js    # الترجمات (AR/EN)
│   │   ├── navbar.js          # وظائف شريط التنقل
│   │   ├── hero.js            # وظائف قسم الترحيب
│   │   ├── reveal.js          # حركات الكشف عند التمرير
│   │   ├── stats.js           # أرقام متحركة
│   │   ├── jobs.js            # وظائف الوظائف
│   │   ├── modal.js           # معالجة النماذج
│   │   └── main.js            # الملف الرئيسي
│   ├── lang/
│   │   ├── ar.json            # الترجمات العربية (اختياري)
│   │   └── en.json            # الترجمات الإنجليزية (اختياري)
│   └── images/
│       └── (صور الموقع)
├── README.md                  # هذا الملف
└── .gitignore

```

---

## 🚀 كيفية البدء
**Getting Started**

### 1️⃣ تشغيل الموقع محلياً
**Running the website locally**

```bash
# خيار 1: استخدام Python
python -m http.server 8000

# خيار 2: استخدام Live Server (إذا كان لديك)
# live-server .

# ثم افتح المتصفح وذهب إلى:
# http://localhost:8000
```

---

## ✏️ كيفية تعديل المحتوى
**How to Edit Content**

### تغيير النصوص والترجمات
**Changing Text and Translations**

جميع النصوص موجودة في ملف واحد `assets/js/translations.js`. 

All texts are in one file: `assets/js/translations.js`

**مثال:**
```javascript
const translations = {
  ar: {
    heroTitle: 'فرص عمل عالمية للمهنيين المصريين', // اسم الموقع
    heroDesc: 'شركتنا متخصصة...', // الوصف
    // ... النصوص الأخرى
  },
  en: {
    heroTitle: 'Global Job Opportunities...',
    // ... English translations
  }
};
```

**للتعديل:**
1. افتح `assets/js/translations.js`
2. ابحث عن النص المراد تعديله
3. غيّر القيمة بين الأقواس المزدوجة
4. احفظ الملف

---

### إضافة وظيفة جديدة
**Adding a New Job**

1. افتح `index.html`
2. ابحث عن قسم `<!-- ===== JOBS SECTION ===== -->`
3. انسخ بطاقة وظيفة موجودة والصقها:

```html
<div class="job-card">
  <div class="job-header">
    <h3 data-job="اسم الوظيفة">اسم الوظيفة</h3>
    <span class="job-country">الدولة 🇸🇦</span>
  </div>
  <div class="job-details">
    <p><strong>الراتب:</strong> النطاق السعري</p>
    <p><strong>الخبرة:</strong> سنوات الخبرة</p>
    <p><strong>المسؤوليات:</strong> الوصف</p>
  </div>
  <button class="btn btn-apply" onclick="openApplyModal(this)">قدم طلبك</button>
</div>
```

---

### تغيير الألوان والمظهر
**Changing Colors and Appearance**

جميع الألوان معرّفة في `assets/css/variables.css`:

```css
:root {
  --primary: #C17A2A;        /* اللون الذهبي الرئيسي */
  --primary-dark: #8B5A1A;   /* اللون الغامق */
  --primary-light: #E8A44A;  /* اللون الفاتح */
  /* ... الألوان الأخرى */
}
```

غيّر القيم السادسة عشرية (Hex Colors) للألوان التي تريد تغييرها.

---

### إضافة صور
**Adding Images**

1. ضع الصور في مجلد `assets/images/`
2. في `index.html`، استبدل العناصر النائبة:

```html
<!-- بدلاً من هذا: -->
<div class="gallery-placeholder">📸 الصورة 1</div>

<!-- ضع هذا: -->
<img src="assets/images/photo-1.jpg" alt="وصف الصورة">
```

---

## 🔗 إضافة روابط خارجية
**Adding External Links**

### تغيير رقم واتس آب
**Changing WhatsApp Number**

ابحث عن جميع أماكن رقم الهاتف وغيّره:

```html
<!-- غيّر هذا -->
<a href="https://wa.me/201001234567" target="_blank">
```

استبدل `201001234567` برقمك.

---

## 📝 كيفية إضافة صفحات جديدة
**Adding New Pages**

1. انسخ `index.html` وسمه `about.html` أو `contact.html`
2. عدّل المحتوى حسب الحاجة
3. أضف رابط في الـ navbar:

```html
<ul class="nav-links">
  <li><a href="about.html">عن الشركة</a></li>
  <!-- صفحة جديدة -->
  <li><a href="team.html">فريقنا</a></li>
</ul>
```

---

## 🎨 تخصيص الموقع
**Customizing the Site**

### تغيير اسم الشركة
**Changing Company Name**

1. في `index.html`، غيّر `<title>`:
```html
<title>شركة مكة علي لإلحاق العمالة بالخارج</title>
```

2. في `translations.js`، حدّث جميع المراجع إلى اسم الشركة

### تغيير الخطوط
**Changing Fonts**

في `index.html`، غيّر رابط الخطوط:

```html
<link href="https://fonts.googleapis.com/css2?family=YourFont&display=swap" rel="stylesheet">
```

---

## 🔧 حل المشاكل الشائعة
**Troubleshooting**

### المشكلة: النصوص لا تتغير عند الضغط على زر اللغة
**Problem: Text doesn't change when switching language**

✅ الحل:
- تأكد من وجود نفس المفاتيح في كلا اللغتين في `translations.js`
- امسح ذاكرة التخزين المؤقت (Ctrl+Shift+Delete)

### المشكلة: الموقع لا يظهر بشكل صحيح
**Problem: Site doesn't display correctly**

✅ الحل:
- تأكد من أن جميع ملفات CSS و JS محملة
- افتح أدوات المطور (F12) واتحقق من الأخطاء
- جرب متصفح مختلف

### المشكلة: النموذج لا يعمل
**Problem: Form doesn't work**

✅ الحل:
- تأكد من أن جميع ملفات JS محملة بالترتيب الصحيح
- افتح console (F12) وتحقق من الأخطاء
- تأكد من أن id الحقول صحيح

---

## 📱 تحسين للجوال
**Mobile Optimization**

الموقع متجاوب (Responsive) بشكل افتراضي. إذا أردت تحسينات إضافية:

1. افتح `assets/css/global.css`
2. ابحث عن `@media (max-width: 768px)`
3. عدّل الأنماط حسب الحاجة

---

## 🌐 نشر الموقع
**Publishing the Website**

### الخيار 1: نيتليفاي (Netlify) - الأسهل
1. انسخ جميع الملفات
2. اذهب إلى [Netlify](https://netlify.com)
3. اسحب المجلد
4. تم! الموقع يعمل الآن

### الخيار 2: Vercel
1. اذهب إلى [Vercel](https://vercel.com)
2. ربط مع GitHub
3. انشر المشروع

### الخيار 3: استضافة تقليدية
1. استأجر استضافة
2. استخدم FTP لتحميل الملفات
3. عدّل DNS إشارة النطاق

---

## 📞 معلومات التواصل
**Contact Information**

**Company Details:**
- الاسم: شركة مكة علي
- الترخيص: رقم 1405
- الموقع: المريوطية، اللبيني، فيصل
- الهاتف: +201001234567
- البريد: info@makkahali.com
- ساعات العمل: السبت - الخميس: 9 ص - 6 م

---

## ✅ قائمة المتطلبات الأساسية
**Basic Requirements Checklist**

- ✅ HTML منظم وواضح
- ✅ CSS منفصل ومنظم
- ✅ JavaScript معياري وموثق
- ✅ ملف ترجمات واحد مركزي
- ✅ تعليقات واضحة في الكود
- ✅ موقع متجاوب (Responsive)
- ✅ سرعة تحميل سريعة
- ✅ متوافق مع المتصفحات القديمة
- ✅ معايير SEO الأساسية

---

## 🚨 ملاحظات هامة
**Important Notes**

1. **لا تحذف الأقسام الضرورية** - قد تؤدي إلى كسر الموقع
2. **احفظ نسخة احتياطية** قبل إجراء تعديلات كبيرة
3. **اختبر التعديلات** على الهاتف والكمبيوتر
4. **حدّث البيانات** بانتظام (أسعار الوظائف، الأرقام، إلخ)
5. **مراقبة الأخطاء** باستخدام أدوات المطور

---

## 📚 موارد إضافية
**Additional Resources**

- [MDN Web Docs](https://developer.mozilla.org)
- [CSS Tricks](https://css-tricks.com)
- [JavaScript.info](https://javascript.info)
- [Google Fonts](https://fonts.google.com)
- [W3C Standards](https://www.w3.org)

---

## 📄 الترخيص
**License**

هذا المشروع مملوك لشركة مكة علي. 

This project is owned by Makkah Ali Company.

---

## ✨ ملاحظة أخيرة
**Final Note**

تم تنظيم هذا الموقع بعناية ليكون سهل الصيانة والتحديث. إذا واجهت أي مشكلة أو كنت تحتاج إلى تحسينات، لا تتردد في التواصل مع فريق التطوير.

This website has been carefully organized to be easy to maintain and update. If you encounter any issues or need improvements, don't hesitate to contact the development team.

**جزاكم الله خيراً** 🙏

---

**تاريخ التحديث الأخير:** 2024
**Last Updated:** 2024
