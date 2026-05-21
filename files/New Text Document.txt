# Makkah Ali Recruitment CRM Documentation

## 1. نظرة عامة

هذا المشروع هو نظام CRM لتوظيف شركة مكة علي، مبني باستخدام:
- Next.js
- Tailwind CSS
- PostgreSQL
- Node.js
- Prisma
- Nodemailer

الهدف: منصة لإدارة الوظائف والمتقدمين، تتبع تأشيراتهم، جدولة المقابلات، ومتابعة حالات الطلبات مع دعم تصدير البيانات وملاحظات المتقدمين.

---

## 2. ما يحتويه النظام

### الواجهة الأمامية
- صفحة رئيسية للمنصة
- صفحة عرض الوظائف العامة
- صفحة تفاصيل وظيفة منفصلة
- واجهة لوحة تحكم إدارية
- واجهة إدارة المتقدمين (CRM)
- وضع داكن/فاتح

### الـ API
- إدارة الوظائف CRUD
- تسجيل المتقدمين مع رفع السيرة الذاتية
- بحث وتصفية المتقدمين
- تحديث حالة الطلب والتأشيرة
- إضافة ملاحظات متقدمة
- تصدير بيانات المتقدمين بصيغة CSV

### قاعدة البيانات
- جدول الوظائف (`Job`)
- جدول الطلبات/المتقدمين (`Application`)
- جدول الملاحظات (`ApplicationNote`)
- جدول المستخدمين وصلاحياتهم (`User`)

---

## 3. هيكل المجلدات

```
recruitment-platform/
├── app/
│   ├── api/
│   │   ├── applications/route.ts
│   │   ├── application-notes/route.ts
│   │   └── jobs/route.ts
│   ├── dashboard/
│   │   ├── applicants/page.tsx
│   │   ├── jobs/page.tsx
│   │   └── page.tsx
│   ├── jobs/
│   │   ├── [slug]/page.tsx
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── admin-jobs-manager.tsx
│   ├── applicant-manager.tsx
│   ├── dark-mode-toggle.tsx
│   ├── job-filters.tsx
│   ├── jobs-browser.tsx
│   └── ...
├── lib/
│   ├── mailer.ts
│   └── prisma.ts
├── prisma/
│   └── schema.prisma
├── public/
│   └── uploads/
├── .env.example
├── package.json
├── README.md
├── CRM_DOCUMENTATION.md
└── ...
```

---

## 4. نموذج البيانات (Schema)

### Job
- `title` - اسم الوظيفة
- `slug` - رابط URL فريد
- `country` - الدولة
- `category` - التخصص
- `experience` - سنوات الخبرة
- `salary` - الراتب
- `location` - الموقع
- `description` - وصف الوظيفة
- `requirements` - المتطلبات
- `responsibilities` - المسؤوليات
- `status` - حالة الوظيفة
- `postedAt` - تاريخ النشر

### Application
- `jobId` - العلاقة بالوظيفة
- `firstName`, `lastName` - اسم المتقدم
- `email`, `phone`, `whatsapp` - بيانات التواصل
- `country` - دولة المتقدم
- `cvUrl` - رابط السيرة الذاتية المرفوعة
- `message` - رسالة المتقدم
- `status` - حالة الطلب
- `visaStatus` - حالة التأشيرة
- `interviewDate` - تاريخ موعد المقابلة
- `notes` - ملاحظات المتقدم

### ApplicationNote
- `author` - اسم الموظف/المستخدم
- `content` - نص الملاحظة
- `createdAt` - تاريخ إضافة الملاحظة

### User
- `name` - اسم المستخدم
- `email` - البريد
- `role` - صلاحيات الحساب

---

## 5. تشغيل المشروع محلياً

### 5.1 تثبيت الحزم

في المجلد `recruitment-platform`:

```bash
npm install
```

### 5.2 إعداد البيئة

انسخ الملف `.env.example` إلى `.env` واملأ البيانات:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/makkahali"
NEXT_PUBLIC_BASE_URL="http://localhost:3000"
EMAIL_HOST="smtp.example.com"
EMAIL_PORT="587"
EMAIL_SECURE="false"
EMAIL_USER="you@example.com"
EMAIL_PASS="your-email-password"
EMAIL_FROM="Makkah Ali <no-reply@example.com>"
NOTIFICATION_EMAIL="hr@example.com"
```

### 5.3 إنشاء قاعدة البيانات

```bash
npx prisma db push
```

### 5.4 تشغيل المشروع

```bash
npm run dev
```

ثم افتح:

```
http://localhost:3000
```

---

## 6. كيف تعمل كل ميزة

### 6.1 إدارة الوظائف
- صفحة `/dashboard/jobs` تسمح بإضافة وظيفة جديدة
- يمكن تحديد التفاصيل الرئيسة، الحالة، الوصف، المتطلبات، والمسؤوليات
- الحذف يتم عبر API

### 6.2 عرض الوظائف
- صفحة `/jobs` تعرض جميع الوظائف
- صفحة `/jobs/[slug]` تعرض تفاصيل الوظيفة
- إمكانية التقديم عبر نموذج أو WhatsApp

### 6.3 إدارة المتقدمين CRM
- صفحة `/dashboard/applicants` تعرض قائمة المتقدمين
- البحث والتصفية حسب الحالة، التأشيرة، والكلمة المفتاحية
- عرض تفصيلي للمتقدم مع الملاحظات
- تحديث حالة الطلب وحالة التأشيرة
- جدولة موعد مقابلة
- إرسال رسالة عبر البريد أو WhatsApp مباشرة من لوحة الإدارة

### 6.4 رفع السيرة الذاتية
- عند تقديم طلب عبر النموذج، يتم حفظ الملف في `public/uploads`
- يتم حفظ الرابط في قاعدة البيانات ليظهر في لوحة المتقدم

### 6.5 تصدير Excel/CSV
- زر "تصدير Excel" في لوحة المتقدمين يولّد ملف CSV
- يمكن فتحه في Excel أو Google Sheets

### 6.6 ملاحظات المتقدمين
- يمكن إضافة ملاحظات لكل متقدم
- يتم حفظ الملاحظات في جدول `ApplicationNote`
- تُعرض قائمة الملاحظات في لوحته التفاصيل

### 6.7 دعم الايميل
- ترسل البريد فوراً عندما يقدم متقدم طلبًا
- إعداد البريد يتم من خلال `lib/mailer.ts`
- يمكن تغيير البريد المرسل إليه في `.env`

---

## 7. خطوات التوسيع والتطوير المستقبلي

### 7.1 إضافة تسجيل دخول وصلاحيات
- بناء صفحة تسجيل دخول
- استخدام JWT أو جلسة مصادقة
- حماية واجهات الإدارة حسب `UserRole`

### 7.2 تحسين التخزين
- استخدام S3 أو خدمات تخزين خارجية للسير الذاتية
- عدم حفظ الملفات في `public/uploads` في الإنتاج

### 7.3 إضافة صفحات SEO للوظائف
- إنشاء صفحات لكل دولة وفئة
- استخدام `getStaticPaths` و `getStaticProps` إن احتجنا

### 7.4 ربط CRM بمعايير شركات التوظيف
- إضافة تعقب حالة العميل داخل نظام الطلب
- تحسين التقارير والإحصائيات
- إضافة تكامل WhatsApp Business API

---

## 8. ملخص سريع

- فتح المشروع: `npm run dev`
- واجهة الوظائف: `/jobs`
- صفحة تفاصيل الوظيفة: `/jobs/[slug]`
- لوحة الإدارة العامة: `/dashboard`
- لوحة CRM المتقدمين: `/dashboard/applicants`
- API الوظائف: `/api/jobs`
- API الطلبات: `/api/applications`
- API ملاحظات المتقدمين: `/api/application-notes`

إذا أردت، أستطيع أيضاً أضيف لك ملف قصير بالعربية فقط لشرح نقاط التنفيذ للعميل أو للفريق التقني.