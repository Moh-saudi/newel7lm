'use client';

import React from 'react';
import SafeImage from '@/components/shared/SafeImage';
import { getDefaultImageByPlayerId } from '@/lib/image-defaults';

export default function QuickImageTest() {
  const testPlayers = [
    { id: 'test-player-1', name: 'لاعب تجريبي 1' },
    { id: 'test-player-2', name: 'لاعب تجريبي 2' },
    { id: 'test-player-3', name: 'لاعب تجريبي 3' },
    { id: 'test-player-4', name: 'لاعب تجريبي 4' },
  ];

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-xl font-bold">اختبار سريع للصور الافتراضية</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {testPlayers.map((player) => (
          <div key={player.id} className="text-center space-y-2">
            <div className="w-24 h-24 mx-auto relative overflow-hidden rounded-lg border-2 border-gray-200">
              <SafeImage
                src="" // صورة فارغة لاختبار الـ fallback
                alt={player.name}
                width={96}
                height={96}
                playerId={player.id}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm text-gray-600">{player.name}</p>
            <p className="text-xs text-gray-500">
              الصورة: {getDefaultImageByPlayerId(player.id).split('/').pop()}
            </p>
          </div>
        ))}
      </div>
      
      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-700">
          <strong>ملاحظة:</strong> إذا ظهرت الصور أعلاه، فهذا يعني أن النظام يعمل بشكل صحيح.
          إذا لم تظهر، تحقق من وجود الملفات في /public/images/
        </p>
      </div>
    </div>
  );
}
