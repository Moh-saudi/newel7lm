# دليل استكشاف أخطاء Supabase وإصلاحها

## المشكلة الأساسية

كان التطبيق يواجه خطأ `net::ERR_NAME_NOT_RESOLVED` عند محاولة تحميل الصور من Supabase Storage. هذا الخطأ يشير إلى أن مشروع Supabase `ekyerljzfokqimbabzxm` غير متاح أو محذوف.

## الحلول المطبقة

### 1. تحسين آلية التعامل مع الصور المكسورة

#### أ. تحديث `SafeImage.tsx`
- إضافة فحص خاص لمشروع Supabase المحدد
- تحسين آلية الـ fallback للصور المكسورة
- إضافة معالجة أفضل للأخطاء

#### ب. تحديث `SafeImageAdvanced.tsx`
- تحسين فحص الروابط المكسورة
- إضافة دعم أفضل لروابط Supabase غير المتاحة

### 2. إنشاء مكون جديد `SupabaseImageHandler.tsx`

مكون محسن للتعامل مع صور Supabase يتضمن:
- فحص حالة مشروع Supabase قبل محاولة التحميل
- معالجة ذكية للروابط المكسورة
- دعم أفضل للـ fallback
- تحسين الأداء مع التخزين المؤقت

### 3. تحسين مكتبة `image-utils.ts`

#### إضافة دوال جديدة:
- `isValidSupabaseUrl()`: للتحقق من صحة روابط Supabase
- `checkSupabaseProjectStatus()`: للتحقق من حالة مشروع Supabase
- تحسين `getSupabaseImageUrl()` ليكون async مع فحص أفضل

### 4. تحسين تكوين Supabase `config.tsx`

#### إضافة دوال جديدة:
- `checkSupabaseProjectStatus()`: للتحقق من حالة المشروع
- تحسين `checkSupabaseConnection()` مع فحص أفضل

### 5. إنشاء مكون مراقبة `SupabaseStatusCard.tsx`

مكون لإدارة لوحة التحكم يعرض:
- حالة مشروع Supabase الحالية
- تفاصيل المشروع
- تحذيرات إذا كان المشروع غير متاح

## كيفية الاستخدام

### استخدام المكون الجديد `SupabaseImageHandler`

```tsx
import SupabaseImageHandler from '@/components/shared/SupabaseImageHandler';

<SupabaseImageHandler
  src="player-id.jpg"
  alt="صورة اللاعب"
  width={100}
  height={100}
  bucket="avatars"
  fallbackSrc="/images/default-avatar.png"
/>
```

### فحص حالة Supabase

```tsx
import { checkSupabaseProjectStatus } from '@/lib/supabase/config';

const status = await checkSupabaseProjectStatus();
console.log(status);
// Output: { isActive: false, status: 'deleted', message: '...' }
```

### استخدام مكون المراقبة

```tsx
import SupabaseStatusCard from '@/components/admin/SupabaseStatusCard';

<SupabaseStatusCard />
```

## النتائج المتوقعة

### 1. حل مشكلة الأخطاء
- ✅ لن تظهر أخطاء `ERR_NAME_NOT_RESOLVED` في console
- ✅ جميع الصور المكسورة ستستخدم الصور الافتراضية
- ✅ تحسين تجربة المستخدم

### 2. تحسين الأداء
- ✅ تقليل عدد الطلبات الفاشلة
- ✅ تحسين سرعة تحميل الصفحات
- ✅ تقليل استهلاك البيانات

### 3. سهولة الصيانة
- ✅ مراقبة حالة Supabase من لوحة التحكم
- ✅ رسائل خطأ واضحة
- ✅ سهولة استكشاف الأخطاء

## الخطوات التالية

### 1. إنشاء مشروع Supabase جديد (إذا لزم الأمر)
```bash
# إنشاء مشروع جديد في Supabase
# تحديث متغيرات البيئة
NEXT_PUBLIC_SUPABASE_URL=https://new-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=new-anon-key
```

### 2. نقل البيانات (إذا لزم الأمر)
- تصدير البيانات من المشروع القديم
- استيراد البيانات إلى المشروع الجديد
- تحديث الروابط في قاعدة البيانات

### 3. اختبار شامل
- اختبار تحميل الصور
- اختبار الـ fallback
- اختبار الأداء

## ملاحظات مهمة

1. **الأمان**: لا تشارك مفاتيح API في الكود العام
2. **النسخ الاحتياطي**: احتفظ بنسخ احتياطية من البيانات
3. **المراقبة**: راقب حالة Supabase بانتظام
4. **التحديث**: حدث المكونات عند الحاجة

## الدعم

إذا واجهت مشاكل:
1. تحقق من حالة Supabase في لوحة التحكم
2. راجع رسائل الخطأ في console
3. تأكد من صحة متغيرات البيئة
4. استخدم مكون `SupabaseStatusCard` للمراقبة
