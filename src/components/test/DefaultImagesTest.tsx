'use client';

import React from 'react';
import { getAllDefaultImages, getDefaultImageByPlayerId, getDefaultImageByAccountType } from '@/lib/image-defaults';
import SafeImage from '@/components/shared/SafeImage';
import SafeImageAdvanced from '@/components/shared/SafeImageAdvanced';
import SupabaseImageHandler from '@/components/shared/SupabaseImageHandler';

export default function DefaultImagesTest() {
  const testPlayerIds = [
    'player-001',
    'player-002', 
    'player-003',
    'player-004',
    'player-005'
  ];

  const testAccountTypes = ['player', 'trainer', 'club', 'agent', 'academy'];

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold text-center mb-8">
        اختبار الصور الافتراضية الجديدة
      </h1>

      {/* عرض جميع الصور الافتراضية */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">جميع الصور الافتراضية</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {getAllDefaultImages().map((imageSrc, index) => (
            <div key={index} className="text-center space-y-2">
              <div className="w-32 h-32 mx-auto relative overflow-hidden rounded-lg border-2 border-gray-200">
                <img
                  src={imageSrc}
                  alt={`صورة افتراضية ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-sm text-gray-600">
                {imageSrc.split('/').pop()}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* اختبار SafeImage مع معرفات مختلفة */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">اختبار SafeImage مع معرفات اللاعبين</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {testPlayerIds.map((playerId) => (
            <div key={playerId} className="text-center space-y-2">
              <div className="w-24 h-24 mx-auto relative overflow-hidden rounded-full border-2 border-gray-200">
                <SafeImage
                  src="" // صورة فارغة لاختبار الـ fallback
                  alt={`لاعب ${playerId}`}
                  width={96}
                  height={96}
                  playerId={playerId}
                  className="rounded-full"
                />
              </div>
              <p className="text-sm text-gray-600">{playerId}</p>
              <p className="text-xs text-gray-500">
                {getDefaultImageByPlayerId(playerId).split('/').pop()}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* اختبار SafeImageAdvanced مع أنواع الحسابات */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">اختبار SafeImageAdvanced مع أنواع الحسابات</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {testAccountTypes.map((accountType) => (
            <div key={accountType} className="text-center space-y-2">
              <div className="w-24 h-24 mx-auto relative overflow-hidden rounded-lg border-2 border-gray-200">
                <SafeImageAdvanced
                  src="" // صورة فارغة لاختبار الـ fallback
                  alt={`${accountType}`}
                  width={96}
                  height={96}
                  playerId={`${accountType}-001`}
                  className="rounded-lg"
                />
              </div>
              <p className="text-sm text-gray-600 capitalize">{accountType}</p>
              <p className="text-xs text-gray-500">
                {getDefaultImageByAccountType(accountType).split('/').pop()}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* اختبار SupabaseImageHandler */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">اختبار SupabaseImageHandler</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {testPlayerIds.slice(0, 4).map((playerId) => (
            <div key={playerId} className="text-center space-y-2">
              <div className="w-24 h-24 mx-auto relative overflow-hidden rounded-lg border-2 border-gray-200">
                <SupabaseImageHandler
                  src="" // صورة فارغة لاختبار الـ fallback
                  alt={`لاعب ${playerId}`}
                  width={96}
                  height={96}
                  playerId={playerId}
                  bucket="avatars"
                  className="rounded-lg"
                />
              </div>
              <p className="text-sm text-gray-600">{playerId}</p>
            </div>
          ))}
        </div>
      </section>

      {/* اختبار الصور المكسورة */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">اختبار الصور المكسورة</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            'https://ekyerljzfokqimbabzxm.supabase.co/storage/v1/object/public/avatars/broken.jpg',
            'https://example.com/broken-image.jpg',
            'undefined',
            'null'
          ].map((brokenSrc, index) => (
            <div key={index} className="text-center space-y-2">
              <div className="w-24 h-24 mx-auto relative overflow-hidden rounded-lg border-2 border-gray-200">
                <SafeImage
                  src={brokenSrc}
                  alt={`صورة مكسورة ${index + 1}`}
                  width={96}
                  height={96}
                  playerId={`broken-${index}`}
                  className="rounded-lg"
                />
              </div>
              <p className="text-sm text-gray-600">صورة مكسورة {index + 1}</p>
            </div>
          ))}
        </div>
      </section>

      {/* معلومات إضافية */}
      <section className="bg-gray-50 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">معلومات الصور الافتراضية</h3>
        <ul className="space-y-1 text-sm text-gray-600">
          <li>• إجمالي الصور الافتراضية: {getAllDefaultImages().length}</li>
          <li>• الصور متاحة في: /public/images/</li>
          <li>• الصور تظهر للاعبين الذين لا يملكون صور شخصية</li>
          <li>• كل لاعب يحصل على نفس الصورة بناءً على معرفه</li>
          <li>• الصور تدعم جميع أنواع الحسابات</li>
        </ul>
      </section>
    </div>
  );
}
