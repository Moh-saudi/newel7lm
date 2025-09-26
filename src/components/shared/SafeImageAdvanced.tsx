'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { getDefaultImageByPlayerId } from '@/lib/image-defaults';

interface SafeImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  style?: React.CSSProperties;
  onError?: () => void;
  fallbackSrc?: string;
  playerId?: string; // معرف اللاعب لاختيار صورة افتراضية ثابتة
}

// معرفة الروابط المكسورة المعروفة
const isBrokenImageUrl = (url: string): boolean => {
  if (!url || typeof url !== 'string') return true;
  
  // التحقق من الروابط الوهمية
  if (url.includes('test-url.com') || 
      url.includes('example.com') || 
      url.includes('placeholder.com') ||
      url.includes('fake-image') ||
      url.includes('dummy-image')) {
    return true;
  }
  
  // التحقق من روابط Supabase المكسورة أو غير المتاحة
  if (url.includes('supabase.co')) {
    const brokenPatterns = [
      '/avatars/undefined/',
      '/avatars/null/',
      '/avatars//',
      '/profile.png',
      '/profile.jpg',
      '/avatar.png',
      '/avatar.jpg',
    ];
    
    // فحص مشروع Supabase المحدد (ekyerljzfokqimbabzxm)
    if (url.includes('ekyerljzfokqimbabzxm.supabase.co')) {
      // هذا المشروع غير متاح حالياً
      return true;
    }
    
    return brokenPatterns.some(pattern => url.includes(pattern));
  }
  
  if (url.length < 10 || !url.startsWith('http')) {
    return true;
  }
  
  return false;
};

// معرفة ما إذا كان الرابط خارجي (Supabase)
const isExternalUrl = (url: string): boolean => {
  return url.includes('supabase.co') || url.includes('firebasestorage.googleapis.com') || url.startsWith('http');
};

export default function SafeImageAdvanced({
  src,
  alt,
  width = 100,
  height = 100,
  className = '',
  fill = false,
  priority = false,
  sizes,
  style,
  onError,
  fallbackSrc,
  playerId
}: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [hasError, setHasError] = useState(false);
  const [useNextImage, setUseNextImage] = useState(false);

  // تحديد الصورة الافتراضية المناسبة
  const getDefaultFallback = () => {
    if (fallbackSrc) return fallbackSrc;
    if (playerId) return getDefaultImageByPlayerId(playerId);
    return '/images/defult1.png'; // صورة افتراضية عامة
  };

  useEffect(() => {
    // إعادة تعيين الحالة عند تغيير المصدر
    setHasError(false);
    
    // فحص إذا كان الرابط مكسور
    if (isBrokenImageUrl(src)) {
      setCurrentSrc(getDefaultFallback());
      setHasError(true);
      setUseNextImage(false); // استخدم img عادي للصور الافتراضية
      return;
    }
    
    setCurrentSrc(src);
    
    // قرار استخدام Next.js Image أم img عادي
    // استخدم img عادي للروابط الخارجية (Supabase) لتجنب مشكلة الـ loader
    setUseNextImage(!isExternalUrl(src));
  }, [src, fallbackSrc, playerId]);

  const handleError = () => {
    if (!hasError && currentSrc !== getDefaultFallback()) {
      console.log(`🔧 SafeImageAdvanced: Error loading ${currentSrc}, switching to fallback`);
      setCurrentSrc(getDefaultFallback());
      setHasError(true);
      setUseNextImage(false); // استخدم img عادي للصورة الافتراضية
      onError?.();
    }
  };

  // إذا كان يجب استخدام Next.js Image للصور المحلية
  if (useNextImage && !hasError) {
    return (
      <Image
        src={currentSrc}
        alt={alt}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        fill={fill}
        priority={priority}
        sizes={sizes}
        className={className}
        style={style}
        onError={handleError}
        unoptimized={false} // تحسين للصور المحلية
      />
    );
  }

  // استخدام img عادي للروابط الخارجية والصور المكسورة
  return (
    <img
      src={currentSrc}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      className={className}
      style={fill ? { width: '100%', height: '100%', objectFit: 'cover' } : style}
      onError={handleError}
      loading={priority ? 'eager' : 'lazy'}
    />
  );
} 
