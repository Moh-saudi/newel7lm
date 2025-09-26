'use client';

import React, { useState } from 'react';
import SafeImage from '@/components/shared/SafeImage';
import { getDefaultImageByPlayerId } from '@/lib/image-defaults';

export default function ImageDebugger() {
  const [testPlayerId, setTestPlayerId] = useState('test-player-123');
  const [testSrc, setTestSrc] = useState('');

  const defaultImage = getDefaultImageByPlayerId(testPlayerId);

  return (
    <div className="p-6 space-y-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold">مشخص الصور - Image Debugger</h2>
      
      {/* إعدادات الاختبار */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">معرف اللاعب:</label>
          <input
            type="text"
            value={testPlayerId}
            onChange={(e) => setTestPlayerId(e.target.value)}
            className="w-full p-2 border rounded-md"
            placeholder="أدخل معرف اللاعب"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">رابط الصورة (اختياري):</label>
          <input
            type="text"
            value={testSrc}
            onChange={(e) => setTestSrc(e.target.value)}
            className="w-full p-2 border rounded-md"
            placeholder="أدخل رابط الصورة أو اتركه فارغاً للاختبار"
          />
        </div>
      </div>

      {/* عرض النتائج */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* الصورة الفعلية */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">الصورة المعروضة:</h3>
          <div className="w-48 h-48 mx-auto relative border-2 border-gray-300 rounded-lg overflow-hidden">
            <SafeImage
              src={testSrc}
              alt="صورة تجريبية"
              width={192}
              height={192}
              playerId={testPlayerId}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* معلومات التشخيص */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">معلومات التشخيص:</h3>
          
          <div className="space-y-2 text-sm">
            <div>
              <strong>معرف اللاعب:</strong> {testPlayerId}
            </div>
            <div>
              <strong>رابط الصورة المدخل:</strong> 
              <span className={testSrc ? 'text-green-600' : 'text-red-600'}>
                {testSrc || 'فارغ'}
              </span>
            </div>
            <div>
              <strong>الصورة الافتراضية المحددة:</strong> 
              <span className="text-blue-600">{defaultImage}</span>
            </div>
            <div>
              <strong>هل الرابط المدخل مكسور؟</strong> 
              <span className={!testSrc || testSrc.trim() === '' ? 'text-red-600' : 'text-green-600'}>
                {!testSrc || testSrc.trim() === '' ? 'نعم (سيستخدم الافتراضية)' : 'لا'}
              </span>
            </div>
          </div>

          {/* اختبار روابط مختلفة */}
          <div className="space-y-2">
            <h4 className="font-medium">اختبار روابط مختلفة:</h4>
            <div className="space-y-1">
              {[
                '',
                'undefined',
                'null',
                'https://ekyerljzfokqimbabzxm.supabase.co/storage/v1/object/public/avatars/broken.jpg',
                'https://example.com/test.jpg'
              ].map((testUrl, index) => (
                <button
                  key={index}
                  onClick={() => setTestSrc(testUrl)}
                  className="block w-full text-left p-2 text-xs bg-gray-100 hover:bg-gray-200 rounded"
                >
                  {testUrl || 'فارغ'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* اختبار سريع للاعبين مختلفين */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">اختبار سريع للاعبين مختلفين:</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['player-1', 'player-2', 'player-3', 'player-4'].map((playerId) => (
            <div key={playerId} className="text-center space-y-2">
              <div className="w-20 h-20 mx-auto relative border border-gray-300 rounded-lg overflow-hidden">
                <SafeImage
                  src=""
                  alt={playerId}
                  width={80}
                  height={80}
                  playerId={playerId}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs text-gray-600">{playerId}</p>
              <p className="text-xs text-gray-500">
                {getDefaultImageByPlayerId(playerId).split('/').pop()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
