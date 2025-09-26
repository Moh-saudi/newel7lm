'use client';

import React, { useState } from 'react';
import SafeImage from '@/components/shared/SafeImage';

export default function ImagePriorityTest() {
  const [testCases, setTestCases] = useState([
    {
      id: 'player-1',
      name: 'لاعب بدون صورة',
      profile_image_url: '',
      avatar: '',
      photoURL: '',
      expected: 'صورة افتراضية'
    },
    {
      id: 'player-2', 
      name: 'لاعب مع صورة شخصية',
      profile_image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      avatar: '',
      photoURL: '',
      expected: 'صورة شخصية'
    },
    {
      id: 'player-3',
      name: 'لاعب مع صورة في avatar',
      profile_image_url: '',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      photoURL: '',
      expected: 'صورة من avatar'
    },
    {
      id: 'player-4',
      name: 'لاعب مع صورة في photoURL',
      profile_image_url: '',
      avatar: '',
      photoURL: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      expected: 'صورة من photoURL'
    },
    {
      id: 'player-5',
      name: 'لاعب مع صورة مكسورة',
      profile_image_url: 'https://broken-image-url.com/image.jpg',
      avatar: '',
      photoURL: '',
      expected: 'صورة افتراضية (بعد فشل المكسورة)'
    }
  ]);

  const getImageSrc = (player: any) => {
    // نفس منطق getPlayerImage في PlayersSearchPage
    const imageFields = [
      player.profile_image_url,
      player.avatar,
      player.photoURL,
      player.profilePicture,
      player.image,
      player.photo,
      player.picture,
      player.profile_picture,
      player.profilePhoto
    ];

    for (const field of imageFields) {
      if (field && typeof field === 'string' && field.trim()) {
        return field;
      }
      if (field && typeof field === 'object' && field.url) {
        return field.url;
      }
    }

    return ''; // سيستخدم الصورة الافتراضية
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-center mb-8">
        اختبار أولوية الصور - Image Priority Test
      </h1>

      <div className="bg-blue-50 p-4 rounded-lg mb-6">
        <h2 className="text-lg font-semibold mb-2">كيف يعمل النظام:</h2>
        <ol className="list-decimal list-inside space-y-1 text-sm">
          <li>يبحث عن الصورة في الحقول التالية بالترتيب: profile_image_url → avatar → photoURL → profilePicture → image → photo → picture → profile_picture → profilePhoto</li>
          <li>إذا وجد صورة صحيحة، يستخدمها</li>
          <li>إذا لم يجد صورة أو كانت مكسورة، يستخدم الصورة الافتراضية بناءً على playerId</li>
          <li>عندما يرفع اللاعب صورته، تُحفظ في أحد هذه الحقول ويتم عرضها تلقائياً</li>
        </ol>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testCases.map((player, index) => {
          const imageSrc = getImageSrc(player);
          
          return (
            <div key={player.id} className="bg-white p-4 rounded-lg shadow-md border">
              <h3 className="font-semibold mb-2">{player.name}</h3>
              
              <div className="w-32 h-32 mx-auto mb-3 relative border-2 border-gray-200 rounded-lg overflow-hidden">
                <SafeImage
                  src={imageSrc}
                  alt={player.name}
                  width={128}
                  height={128}
                  playerId={player.id}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-2 text-sm">
                <div>
                  <strong>المتوقع:</strong> 
                  <span className="text-blue-600 ml-1">{player.expected}</span>
                </div>
                
                <div>
                  <strong>profile_image_url:</strong>
                  <span className={player.profile_image_url ? 'text-green-600' : 'text-gray-500'}>
                    {player.profile_image_url ? 'موجود' : 'فارغ'}
                  </span>
                </div>
                
                <div>
                  <strong>avatar:</strong>
                  <span className={player.avatar ? 'text-green-600' : 'text-gray-500'}>
                    {player.avatar ? 'موجود' : 'فارغ'}
                  </span>
                </div>
                
                <div>
                  <strong>photoURL:</strong>
                  <span className={player.photoURL ? 'text-green-600' : 'text-gray-500'}>
                    {player.photoURL ? 'موجود' : 'فارغ'}
                  </span>
                </div>

                <div>
                  <strong>الصورة المستخدمة:</strong>
                  <span className="text-purple-600">
                    {imageSrc ? 'صورة شخصية' : 'صورة افتراضية'}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-green-50 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-2 text-green-800">✅ النتيجة المتوقعة:</h3>
        <p className="text-green-700">
          عندما يرفع اللاعب صورته الشخصية، ستظهر الصورة الشخصية بدلاً من الافتراضية تلقائياً.
          النظام يبحث في جميع الحقول المحتملة للصور ويستخدم أول صورة صحيحة يجدها.
        </p>
      </div>

      <div className="bg-yellow-50 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-2 text-yellow-800">⚠️ ملاحظة مهمة:</h3>
        <p className="text-yellow-700">
          إذا كانت الصورة الشخصية مكسورة أو غير متاحة، سيعود النظام تلقائياً للصورة الافتراضية.
          هذا يضمن عدم وجود صور فارغة أو مكسورة في التطبيق.
        </p>
      </div>
    </div>
  );
}
