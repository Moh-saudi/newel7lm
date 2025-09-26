'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { getSupabaseImageUrl } from '@/lib/supabase/image-utils';
import { getDefaultImageByPlayerId } from '@/lib/image-defaults';

interface SupabaseImageHandlerProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  style?: React.CSSProperties;
  fallbackSrc?: string;
  bucket?: string;
  onError?: () => void;
  onLoad?: () => void;
  playerId?: string; // معرف اللاعب لاختيار صورة افتراضية ثابتة
}

export default function SupabaseImageHandler({
  src,
  alt,
  width = 100,
  height = 100,
  className = '',
  fill = false,
  priority = false,
  sizes,
  style,
  fallbackSrc,
  bucket = 'avatars',
  onError,
  onLoad,
  playerId
}: SupabaseImageHandlerProps) {
  const [currentSrc, setCurrentSrc] = useState<string>(src);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // دالة للتحقق من صحة الرابط
  const isValidUrl = useCallback((url: string): boolean => {
    if (!url || typeof url !== 'string') return false;
    
    // فحص الروابط الوهمية أو المكسورة
    const invalidPatterns = [
      'undefined',
      'null',
      '[object Object]',
      'test-url.com',
      'example.com',
      'placeholder.com',
      'fake-image',
      'dummy-image'
    ];
    
    if (invalidPatterns.some(pattern => url.includes(pattern))) {
      return false;
    }
    
    // فحص مشروع Supabase المحدد (ekyerljzfokqimbabzxm)
    if (url.includes('ekyerljzfokqimbabzxm.supabase.co')) {
      return false; // هذا المشروع غير متاح حالياً
    }
    
    // فحص روابط Supabase المكسورة
    if (url.includes('supabase.co')) {
      const brokenPatterns = [
        '/undefined/',
        '/null/',
        'profile.undefined',
        'profile.null'
      ];
      
      if (brokenPatterns.some(pattern => url.includes(pattern))) {
        return false;
      }
    }
    
    return url.length > 10 && url.startsWith('http');
  }, []);

  // تحديد الصورة الافتراضية المناسبة
  const getDefaultFallback = useCallback(() => {
    if (fallbackSrc) return fallbackSrc;
    if (playerId) return getDefaultImageByPlayerId(playerId);
    return '/images/defult1.png'; // صورة افتراضية عامة
  }, [fallbackSrc, playerId]);

  // دالة لمعالجة الصور من Supabase
  const processSupabaseImage = useCallback(async (imageSrc: string) => {
    if (!imageSrc) {
      setCurrentSrc(getDefaultFallback());
      setHasError(true);
      setIsLoading(false);
      return;
    }

    // إذا كان الرابط مباشر وصحيح، استخدمه مباشرة
    if (imageSrc.startsWith('http') && isValidUrl(imageSrc)) {
      setCurrentSrc(imageSrc);
      setIsLoading(false);
      return;
    }

    // إذا كان الرابط من Supabase، حاول الحصول على الرابط الصحيح
    if (!imageSrc.startsWith('http')) {
      try {
        const supabaseUrl = await getSupabaseImageUrl(imageSrc, bucket);
        if (supabaseUrl && isValidUrl(supabaseUrl)) {
          setCurrentSrc(supabaseUrl);
          setIsLoading(false);
          return;
        }
      } catch (error) {
        console.warn('Failed to get Supabase image URL:', error);
      }
    }

    // إذا فشل كل شيء، استخدم الصورة الافتراضية
    setCurrentSrc(getDefaultFallback());
    setHasError(true);
    setIsLoading(false);
  }, [bucket, getDefaultFallback, isValidUrl]);

  // تحديث الصورة عند تغيير المصدر
  useEffect(() => {
    setHasError(false);
    setIsLoading(true);
    processSupabaseImage(src);
  }, [src, processSupabaseImage]);

  // معالجة أخطاء تحميل الصورة
  const handleError = useCallback(() => {
    if (!hasError && currentSrc !== getDefaultFallback()) {
      console.warn(`Failed to load image: ${currentSrc}, switching to fallback`);
      setCurrentSrc(getDefaultFallback());
      setHasError(true);
      onError?.();
    }
    setIsLoading(false);
  }, [currentSrc, getDefaultFallback, hasError, onError]);

  // معالجة نجاح تحميل الصورة
  const handleLoad = useCallback(() => {
    setIsLoading(false);
    onLoad?.();
  }, [onLoad]);

  // إذا كان الرابط مكسور من البداية، استخدم الصورة الافتراضية مباشرة
  if (!isValidUrl(src)) {
    return (
      <div className={`relative ${className}`}>
        <Image
          src={getDefaultFallback()}
          alt={alt}
          width={fill ? undefined : width}
          height={fill ? undefined : height}
          fill={fill}
          priority={priority}
          sizes={sizes}
          className="object-cover"
          onError={handleError}
          onLoad={handleLoad}
        />
        {isLoading && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse rounded" />
        )}
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <Image
        src={currentSrc}
        alt={alt}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        fill={fill}
        priority={priority}
        sizes={sizes}
        className="object-cover"
        onError={handleError}
        onLoad={handleLoad}
        unoptimized={currentSrc.includes('supabase.co')} // تعطيل التحسين للروابط الخارجية
      />
      {isLoading && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse rounded" />
      )}
    </div>
  );
}
