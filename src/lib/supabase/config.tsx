'use client';

import { createBrowserClient } from '@supabase/ssr';

// تعريف أسماء buckets التخزين في Supabase (محدثة لتتطابق مع البوكتات الفعلية)
export const STORAGE_BUCKETS = {
  PROFILE_IMAGES: 'profile-images',
  ADDITIONAL_IMAGES: 'avatars', // بوكت avatars للاعبين المستقلين
  PLAYER_AVATAR: 'avatars',
  PLAYER_ADDITIONAL_IMAGES: 'avatars',
  VIDEOS: 'videos',
  DOCUMENTS: 'documents',
  PLAYER_VIDEOS: 'videos',
  CLUB_VIDEOS: 'videos',
  ACADEMY_VIDEOS: 'videos',
  ADS: 'ads', // Bucket للإعلانات
  // بوكتات خاصة باللاعبين حسب نوع الحساب
  PLAYER_TRAINER: 'playertrainer',
  PLAYER_CLUB: 'playerclub',
  PLAYER_AGENT: 'playeragent',
  PLAYER_ACADEMY: 'playeracademy',
  // بوكتات إضافية موجودة في Supabase
  WALLET: 'wallet',
  CLUB_AVATAR: 'clubavatar',
  AGENT: 'agent',
  ACADEMY: 'academy',
  TRAINER: 'trainer'
};

// تصدير عنوان وAPI key الخاص بـ Supabase - Updated with working credentials
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ekyerljzfokqimbabzxm.supabase.co';
export const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVreWVybGp6Zm9rcWltYmFienhtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDY2NTcyODMsImV4cCI6MjA2MjIzMzI4M30.Xd6Cg8QUISHyCG-qbgo9HtWUZz6tvqAqG6KKXzuetBY';

// إنشاء عميل Supabase (مرة واحدة لكل سياق متصفح)
let supabaseInstance: ReturnType<typeof createBrowserClient> | null = null;

export const supabase = (() => {
  try {
    if (typeof window === 'undefined') {
      // Server-side: create new instance
      return createBrowserClient(supabaseUrl, supabaseAnonKey);
    }
    
    // Client-side: use singleton pattern
    if (!supabaseInstance) {
      supabaseInstance = createBrowserClient(supabaseUrl, supabaseAnonKey);
    }
    
    return supabaseInstance;
  } catch (error) {
    console.warn('Supabase client creation failed:', error);
    // Return a mock client to prevent crashes
    return null as any;
  }
})();

// دالة للحصول على عميل Supabase مع المصادقة
export const getSupabaseClient = () => supabase;

// دالة للتحقق من اتصال Supabase
export const checkSupabaseConnection = async (): Promise<boolean> => {
  try {
    // محاولة الوصول إلى API بسيط
    const response = await fetch(`${supabaseUrl}/rest/v1/`, {
      method: 'HEAD',
      headers: {
        'apikey': supabaseAnonKey,
        'Authorization': `Bearer ${supabaseAnonKey}`
      }
    });
    
    // إذا كان الرد 401 (Unauthorized) فهذا يعني أن المشروع موجود
    // إذا كان 404 (Not Found) فهذا يعني أن المشروع محذوف أو غير متاح
    return response.status === 401;
  } catch (error) {
    console.warn('Supabase connection test failed:', error);
    return false;
  }
};

// دالة للتحقق من حالة مشروع Supabase
export const checkSupabaseProjectStatus = async (): Promise<{
  isActive: boolean;
  status: 'active' | 'inactive' | 'deleted' | 'error';
  message: string;
}> => {
  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/`, {
      method: 'HEAD',
      headers: {
        'apikey': supabaseAnonKey,
        'Authorization': `Bearer ${supabaseAnonKey}`
      }
    });
    
    if (response.status === 401) {
      return {
        isActive: true,
        status: 'active',
        message: 'Supabase project is active and accessible'
      };
    } else if (response.status === 404) {
      return {
        isActive: false,
        status: 'deleted',
        message: 'Supabase project not found or deleted'
      };
    } else {
      return {
        isActive: false,
        status: 'inactive',
        message: `Supabase project returned status: ${response.status}`
      };
    }
  } catch (error) {
    return {
      isActive: false,
      status: 'error',
      message: `Connection error: ${error instanceof Error ? error.message : 'Unknown error'}`
    };
  }
};

// Types for better TypeScript support
export interface SupabaseUploadResponse {
  url?: string;
  error?: string;
  path?: string;
}

export interface StorageBucket {
  id: string;
  name: string;
  public: boolean;
}

export default {
  supabase,
  getSupabaseClient,
  checkSupabaseConnection,
  STORAGE_BUCKETS
};
