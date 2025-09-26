'use client';

import Image from 'next/image';
import { useState } from 'react';
import { getDefaultImageByPlayerId } from '@/lib/image-defaults';

interface SafeImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  fallbackSrc?: string;
  quality?: number;
  priority?: boolean;
  fill?: boolean;
  sizes?: string;
  style?: React.CSSProperties;
  playerId?: string; // معرف اللاعب لاختيار صورة افتراضية ثابتة
}

export default function SafeImage({
  src,
  alt,
  width,
  height,
  className = '',
  fallbackSrc,
  quality = 75,
  priority = false,
  fill = false,
  sizes,
  style,
  playerId,
  ...props
}: SafeImageProps) {
  const [imageSrc, setImageSrc] = useState(src);
  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // فحص إذا كان الرابط مكسور أو وهمي
  const isBrokenUrl = (url: string) => {
    if (!url || typeof url !== 'string') return true;
    
    // فحص الروابط الوهمية
    const invalidUrls = ['test-url.com', 'example.com', 'placeholder.com'];
    if (invalidUrls.some(invalid => url.includes(invalid))) {
      return true;
    }
    
    // فحص الروابط الفارغة أو المكسورة
    if (url.trim() === '' || url === 'undefined' || url === 'null' || url === '[object Object]') {
      return true;
    }
    
    // فحص روابط Supabase المكسورة أو غير المتاحة
    if (url.includes('supabase.co')) {
      // فحص الروابط المكسورة
      if (url.includes('/undefined/') || 
          url.includes('/null/') ||
          url.includes('profile.undefined') ||
          url.includes('profile.null')) {
        return true;
      }
      
      // فحص مشروع Supabase المحدد (ekyerljzfokqimbabzxm)
      if (url.includes('ekyerljzfokqimbabzxm.supabase.co')) {
        // هذا المشروع غير متاح حالياً
        return true;
      }
    }
    
    return false;
  };

  // التعامل مع أخطاء تحميل الصورة
  const handleError = () => {
    if (!imageError && imageSrc !== getDefaultFallback()) {
      console.warn(`فشل تحميل الصورة: ${imageSrc}`);
      setImageError(true);
      setImageSrc(getDefaultFallback());
    }
    setIsLoading(false);
  };

  // التعامل مع نجاح تحميل الصورة
  const handleLoad = () => {
    setIsLoading(false);
  };

  // تحديد الصورة الافتراضية المناسبة
  const getDefaultFallback = () => {
    if (fallbackSrc) return fallbackSrc;
    if (playerId) return getDefaultImageByPlayerId(playerId);
    return '/images/defult1.png'; // صورة افتراضية عامة
  };

  // استخدام fallback مباشرة للروابط المكسورة
  const finalSrc = isBrokenUrl(imageSrc) ? getDefaultFallback() : imageSrc;

  // خصائص الصورة المشتركة
  const imageProps = {
    src: finalSrc,
    alt,
    onError: handleError,
    onLoad: handleLoad,
    quality,
    priority,
    className: `${className} ${isLoading ? 'opacity-50' : 'opacity-100'} transition-opacity duration-300`,
    style,
    ...props
  };

  // إذا كانت fill true
  if (fill) {
    return (
      <div className="relative w-full h-full">
        <Image
          {...imageProps}
          fill
          sizes={sizes || '100vw'}
        />
        {isLoading && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse rounded" />
        )}
      </div>
    );
  }

  // إذا كانت أبعاد محددة
  if (width && height) {
    return (
      <div className="relative" style={{ width: `${width}px`, height: `${height}px` }}>
        <Image
          {...imageProps}
          width={width}
          height={height}
        />
        {isLoading && (
          <div 
            className="absolute inset-0 bg-gray-200 animate-pulse rounded"
            style={{ width: `${width}px`, height: `${height}px` }}
          />
        )}
      </div>
    );
  }

  // افتراضي
  return (
    <div className="relative">
      <Image
        {...imageProps}
        width={width || 200}
        height={height || 200}
      />
      {isLoading && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse rounded" />
      )}
    </div>
  );
} 
