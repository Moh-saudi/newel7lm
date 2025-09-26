import { supabase } from './config';

// دالة للتحقق من صحة رابط Supabase
const isValidSupabaseUrl = (url: string): boolean => {
  if (!url || typeof url !== 'string') return false;
  
  // فحص الروابط المكسورة أو الوهمية
  const invalidPatterns = [
    'undefined',
    'null',
    '[object Object]',
    'test-url.com',
    'example.com',
    'placeholder.com'
  ];
  
  if (invalidPatterns.some(pattern => url.includes(pattern))) {
    return false;
  }
  
  // فحص روابط Supabase المكسورة
  if (url.includes('supabase.co')) {
    if (url.includes('/undefined/') || 
        url.includes('/null/') ||
        url.includes('profile.undefined') ||
        url.includes('profile.null')) {
      return false;
    }
  }
  
  return true;
};

// دالة للتحقق من حالة مشروع Supabase
const checkSupabaseProjectStatus = async (): Promise<boolean> => {
  try {
    // محاولة الوصول إلى API بسيط
    const response = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/`, {
      method: 'HEAD',
      headers: {
        'apikey': process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
        'Authorization': `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''}`
      }
    });
    
    // إذا كان الرد 401 (Unauthorized) فهذا يعني أن المشروع موجود
    // إذا كان 404 (Not Found) فهذا يعني أن المشروع محذوف أو غير متاح
    return response.status === 401;
  } catch (error) {
    console.warn('Supabase project status check failed:', error);
    return false;
  }
};

export const getSupabaseImageUrl = async (path: string, bucket: string = 'avatars'): Promise<string> => {
  if (!path) {
    console.log('⚠️ Empty path provided to getSupabaseImageUrl');
    return '';
  }
  
  if (path.startsWith('http')) {
    console.log('✅ Direct URL provided:', path);
    return path;
  }
  
  try {
    // التحقق من حالة مشروع Supabase أولاً
    const isProjectActive = await checkSupabaseProjectStatus();
    if (!isProjectActive) {
      console.warn('⚠️ Supabase project is not accessible, returning empty string');
      return '';
    }
    
    const { data: { publicUrl } } = supabase.storage.from(bucket).getPublicUrl(path);
    
    if (!publicUrl) {
      console.log(`❌ No public URL generated for ${bucket}/${path}`);
      return '';
    }
    
    // التحقق من صحة الرابط
    if (!isValidSupabaseUrl(publicUrl)) {
      console.log(`❌ Invalid URL generated for ${bucket}/${path}:`, publicUrl);
      return '';
    }
    
    console.log(`🔍 Generated URL for ${bucket}/${path}:`, publicUrl);
    return publicUrl;
  } catch (error) {
    console.error(`❌ Error getting URL for ${bucket}/${path}:`, error);
    return '';
  }
};

// دالة للتحقق من وجود الصورة في Supabase
export const checkImageExists = async (path: string, bucket: string = 'avatars') => {
  if (!path) return false;
  
  try {
    const { data, error } = await supabase.storage.from(bucket).list('', {
      search: path,
      limit: 1
    });
    
    if (error) {
      console.error(`❌ Error checking image existence:`, error);
      // إذا كان الخطأ من نوع StorageUnknownError، إرجاع false بدلاً من إثارة خطأ
      if (error.message && error.message.includes('Unexpected token')) {
        console.warn(`⚠️ Storage service error for ${path}, assuming file does not exist`);
        return false;
      }
      return false;
    }
    
    const exists = data && data.some(file => file.name === path);
    console.log(`🔍 Image ${path} exists in ${bucket}:`, exists);
    return exists;
  } catch (error: any) {
    console.error(`❌ Error checking image existence:`, error);
    // إذا كان الخطأ يحتوي على HTML response، فهذا يعني مشكلة في الخادم
    if (error.message && error.message.includes('Unexpected token')) {
      console.warn(`⚠️ Storage service returned HTML error for ${path}, assuming file does not exist`);
      return false;
    }
    return false;
  }
};

// دالة جديدة لجلب صورة المستخدم من Supabase
export const getUserAvatarFromSupabase = async (userId: string, accountType: string) => {
  if (!userId) return null;
  
  try {
    console.log(`🔍 Searching for avatar for user ${userId} (${accountType})`);
    
    // جرب امتدادات مختلفة
    const extensions = ['jpg', 'jpeg', 'png', 'webp'];
    
    for (const ext of extensions) {
      const fileName = `${userId}.${ext}`;
      
      try {
        const { data: { publicUrl } } = supabase.storage.from('avatars').getPublicUrl(fileName);
        
        // تحقق من وجود الصورة مع معالجة أفضل للأخطاء
        try {
          const { data: fileExists, error } = await supabase.storage.from('avatars').list('', {
            search: fileName,
            limit: 1
          });
          
          if (error) {
            console.error(`❌ Error checking file existence for ${fileName}:`, error);
            // إذا كان الخطأ من نوع StorageUnknownError أو خطأ في الشبكة، تجاهل الملف
            if (error.message && error.message.includes('Unexpected token')) {
              console.warn(`⚠️ Skipping ${fileName} due to storage service error`);
              continue;
            }
            continue;
          }
          
          if (fileExists && fileExists.length > 0) {
            console.log(`✅ Found avatar: ${fileName}`);
            return publicUrl;
          }
        } catch (listError: any) {
          console.error(`❌ Error listing files for ${fileName}:`, listError);
          // إذا كان الخطأ يحتوي على HTML response، فهذا يعني مشكلة في الخادم
          if (listError.message && listError.message.includes('Unexpected token')) {
            console.warn(`⚠️ Storage service returned HTML error for ${fileName}, skipping`);
            continue;
          }
          continue;
        }
      } catch (error) {
        console.error(`❌ Error checking ${fileName}:`, error);
        continue;
      }
    }
    
    console.log(`❌ No avatar found for user ${userId}`);
    return null;
  } catch (error) {
    console.error(`❌ Error getting avatar for user ${userId}:`, error);
    return null;
  }
};

export const getPlayerAvatarUrl = (userData: any, user?: any) => {
  if (!userData) {
    console.log('❌ No userData provided');
    return null;
  }
  
  // استخدام user object للحصول على uid و email الصحيحين
  const uid = user?.uid || userData.uid;
  const email = user?.email || userData.email;
  const accountType = userData.accountType;
  
  console.log('🔍 getPlayerAvatarUrl - userData:', {
    email: email,
    uid: uid,
    accountType: accountType
  });
  
  // البحث في الحقول المختلفة للصورة
  const imageFields = [
    userData.profile_image_url,
    userData.profile_image,
    userData.avatar,
    userData.photoURL,
    userData.profilePicture,
    userData.image
  ];
  
  for (const field of imageFields) {
    if (field) {
      console.log('🔍 Trying field:', field);
      
      // تحقق من نوع البيانات
      let fieldValue: string;
      
      if (typeof field === 'string') {
        fieldValue = field;
      } else if (typeof field === 'object' && field !== null && 'url' in field) {
        fieldValue = field.url;
      } else {
        console.log('⚠️ Skipping field with invalid type:', typeof field);
        continue;
      }
      
      // تحقق من أن القيمة صحيحة
      if (!fieldValue || fieldValue === 'undefined' || fieldValue === 'null') {
        console.log('⚠️ Skipping invalid field value:', fieldValue);
        continue;
      }
      
      // إذا كان رابط كامل، استخدمه مباشرة
      if (fieldValue.startsWith('http')) {
        console.log('✅ Found direct URL:', fieldValue);
        return fieldValue;
      }
      
      // إذا كان مسار، استخدم getSupabaseImageUrl
      const url = getSupabaseImageUrl(fieldValue, 'avatars');
      if (url && url !== '') {
        console.log('✅ Generated Supabase URL:', url);
        return url;
      }
    }
  }
  
  // إذا لم نجد صورة، جرب البحث في bucket avatars باستخدام معرف المستخدم
  if (uid) {
    console.log('🔍 Trying to find avatar by user ID in avatars bucket');
    
    // جرب امتدادات مختلفة
    const extensions = ['jpg', 'jpeg', 'png', 'webp'];
    
    for (const ext of extensions) {
      const fileName = `${uid}.${ext}`;
      const url = getSupabaseImageUrl(fileName, 'avatars');
      
      if (url && url !== '') {
        console.log(`✅ Generated URL for ${fileName}:`, url);
        return url;
      }
    }
  }
  
  // إذا لم نجد صورة، إرجاع null للسماح بعرض الصورة الافتراضية
  console.log('❌ No player avatar found, returning null for fallback');
  return null;
}; 
