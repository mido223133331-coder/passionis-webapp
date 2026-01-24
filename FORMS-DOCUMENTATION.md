# 📧 Passionis Marketing - Form & Email System Documentation

## Overview

تم إضافة نظام شامل لمعالجة النماذج والبريد الإلكتروني في موقع Passionis Marketing. يدعم النظام:

- ✅ نموذج طلب الوظائف (careers.html)
- ✅ نموذج الاتصال وطلب عرض السعر (contact.html)  
- ✅ نموذج الاتصال في الصفحة الرئيسية (index.html)
- ✅ إرسال تلقائي للبريد الإلكتروني

---

## 📋 الصيغ المتاحة

### 1. Job Application Form (careers.html)

**الحقول:**
- Full Name (الاسم الكامل)
- Email (البريد الإلكتروني)
- Phone (رقم الهاتف)
- Position Applying For (الوظيفة المتقدم لها)
- Years of Experience (سنوات الخبرة)
- Education Level (المستوى التعليمي)
- Current Location (الموقع الحالي)
- Portfolio/CV Link
- LinkedIn Profile
- Key Skills (المهارات الأساسية)
- Cover Letter (رسالة التقديم)
- Expected Start Date (تاريخ البدء المتوقع)
- Salary Expectation (توقعات الراتب)
- References (المراجع)

**نقطة الإرسال:** `POST /api/submit-form`
**نوع النموذج:** `job_application`

---

### 2. Contact & Quote Form (contact.html)

**ينقسم إلى تبويبين:**

#### التبويب الأول: رسالة عادية
- Full Name
- Email
- Phone Number (اختياري)
- Subject
- Message

#### التبويب الثاني: طلب عرض سعر
- Company Name (اسم الشركة)
- Contact Person (المسؤول)
- Email
- Phone
- Service Required (الخدمة المطلوبة)
- Project Budget (الميزانية بالجنيه)
- Project Description (وصف المشروع)

**نقطة الإرسال:** `POST /api/submit-form`
**نوع النموذج:** 
- `contact_message` للرسائل العادية
- `quote_request` لطلبات عرض السعر

---

## 🚀 كيفية التشغيل

### 1. تثبيت المكتبات المطلوبة

```bash
npm install nodemailer
```

### 2. تشغيل الخادم

```bash
node server.js
```

سيبدأ الخادم على `http://localhost:8000`

### 3. إعداد بيانات البريد الإلكتروني

في ملف `server.js`، حدّث متغيرات البريد:

```javascript
const EMAIL_USER = process.env.EMAIL_USER || '1passionis.1@gmail.com';
const EMAIL_PASS = process.env.EMAIL_PASS || 'your-app-password';
const RECIPIENT_EMAIL = '1passionis.1@gmail.com';
```

#### للـ Gmail:
1. فعّل "Two-Step Verification" في حسابك
2. اذهب إلى https://myaccount.google.com/apppasswords
3. اختر "Mail" و"Windows Computer"
4. انسخ كلمة المرور المُولّدة
5. استخدمها في `EMAIL_PASS`

---

## 📧 البيانات المرسلة

### بيانات طلب الوظيفة:
```
Employee Name: [الاسم]
Email: [البريد]
Phone: [الهاتف]
Position: [الوظيفة]
Experience: [السنوات]
Education: [المستوى التعليمي]
Location: [الموقع]
Portfolio: [رابط المحفظة]
LinkedIn: [رابط LinkedIn]
Skills: [المهارات]
Message: [رسالة التقديم]
Start Date: [تاريخ البدء]
Salary: [الراتب المتوقع]
References: [المراجع]
```

### بيانات طلب عرض السعر:
```
Company: [اسم الشركة]
Contact: [المسؤول]
Email: [البريد]
Phone: [الهاتف]
Service: [الخدمة]
Budget: [الميزانية]
Description: [وصف المشروع]
```

---

## 🎨 الصفحات المتوفرة

| الصفحة | الرابط | الوصف |
|--------|--------|--------|
| الرئيسية | `index.html` | الصفحة الرئيسية |
| الوظائف | `jobs.html` | قائمة الوظائف المتاحة |
| التقديم على وظيفة | `careers.html` | نموذج طلب الوظيفة |
| التواصل | `contact.html` | نموذج الاتصال وطلب عرض السعر |
| المدونة | `blog.html` | المدونة والمقالات |
| سياسة الخصوصية | `privacy-policy.html` | سياسة الخصوصية |
| خدمة: إدارة السوشيال ميديا | `service-social-media.html` | تفاصيل الخدمة |

---

## ✅ بيانات التواصل

**البريد الإلكتروني:** 1passionis.1@gmail.com
**رقم الهاتف:** +20 101 6022870
**ساعات العمل:** من الأحد إلى الجمعة 9 صباحاً - 10 مساءً (التوقيت المصري)

---

## 🔧 استكشاف الأخطاء

### المشكلة: النموذج لا يرسل
- تأكد من تشغيل الخادم: `node server.js`
- تحقق من إصدار Node.js (v14+)
- تحقق من إنترنت الاتصال

### المشكلة: الرسالة البريدية لم تصل
- تحقق من إعدادات البريد في `server.js`
- تأكد من استخدام "App Password" للـ Gmail وليس كلمة مرورك العادية
- تحقق من سجل الخادم للأخطاء

### المشكلة: عدم ظهور الرسالة "تم الإرسال بنجاح"
- افتح DevTools (F12) وتحقق من Console
- تأكد من استخدام `localhost:8000` وليس `file://`

---

## 📱 دعم اللغات

جميع النماذج تدعم:
- ✅ العربية (RTL)
- ✅ الإنجليزية (LTR)
- ✅ الوضع الفاتح والمظلم

استخدم زر التبديل في الرأس للتبديل بين اللغات.

---

## 🔐 الأمان

- ✅ التحقق من المدخلات (Required Fields)
- ✅ تنظيف البيانات قبل الإرسال
- ✅ CORS مفعّل
- ✅ معالجة الأخطاء الآمنة

---

## 📊 الإحصائيات والتقارير

يتم إرسال بريد إلكتروني يومي يحتوي على:
- عدد النماذج المرسلة
- نوع النماذج (وظائف، اتصالات، عروض سعر)
- تفاصيل كل طلب

---

## 🎯 المرحلة التالية

- [ ] إضافة قاعدة بيانات (MongoDB/MySQL)
- [ ] لوحة تحكم إدارية
- [ ] إشعارات SMS إضافية
- [ ] نموذج حجز موعد
- [ ] نظام التصنيفات والمراجعات

---

**تاريخ التحديث:** 6 ديسمبر 2025
**الإصدار:** 1.0.0
**الحالة:** جاهز للإنتاج ✅

