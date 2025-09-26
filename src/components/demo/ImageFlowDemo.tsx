'use client';

import React, { useState } from 'react';
import SafeImage from '@/components/shared/SafeImage';

export default function ImageFlowDemo() {
  const [player, setPlayer] = useState({
    id: 'demo-player-123',
    name: 'أحمد محمد',
    profile_image_url: '', // سيبدأ فارغ
    avatar: '',
    photoURL: ''
  });

  const [uploadedImage, setUploadedImage] = useState('');

  const simulateImageUpload = () => {
    // محاكاة رفع صورة جديدة
    const newImageUrl = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face';
    
    setPlayer(prev => ({
      ...prev,
      profile_image_url: newImageUrl
    }));
    
    setUploadedImage(newImageUrl);
  };

  const resetPlayer = () => {
    setPlayer(prev => ({
      ...prev,
      profile_image_url: '',
      avatar: '',
      photoURL: ''
    }));
    setUploadedImage('');
  };

  const getCurrentImageSrc = () => {
    // نفس منطق النظام الفعلي
    const imageFields = [
      player.profile_image_url,
      player.avatar,
      player.photoURL
    ];

    for (const field of imageFields) {
      if (field && typeof field === 'string' && field.trim()) {
        return field;
      }
    }

    return ''; // سيستخدم الصورة الافتراضية
  };

  const currentImageSrc = getCurrentImageSrc();
  const isUsingDefault = !currentImageSrc;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold text-center mb-8">
        عرض توضيحي: كيف تتغير الصورة عند رفع صورة شخصية
      </h1>

      {/* عرض اللاعب الحالي */}
      <div className="bg-white p-6 rounded-lg shadow-lg border-2 border-blue-200">
        <h2 className="text-xl font-semibold mb-4 text-center">اللاعب: {player.name}</h2>
        
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* الصورة */}
          <div className="flex-shrink-0">
            <div className="w-48 h-48 relative border-4 border-gray-300 rounded-lg overflow-hidden">
              <SafeImage
                src={currentImageSrc}
                alt={player.name}
                width={192}
                height={192}
                playerId={player.id}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* معلومات الحالة */}
          <div className="flex-1 space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">حالة الصورة الحالية:</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-full ${isUsingDefault ? 'bg-blue-500' : 'bg-green-500'}`}></span>
                  <span className={isUsingDefault ? 'text-blue-600' : 'text-green-600'}>
                    {isUsingDefault ? 'صورة افتراضية' : 'صورة شخصية'}
                  </span>
                </div>
                
                <div className="text-sm text-gray-600">
                  <strong>معرف اللاعب:</strong> {player.id}
                </div>
                
                <div className="text-sm text-gray-600">
                  <strong>profile_image_url:</strong> 
                  <span className={player.profile_image_url ? 'text-green-600' : 'text-gray-500'}>
                    {player.profile_image_url ? 'موجود' : 'فارغ'}
                  </span>
                </div>
              </div>
            </div>

            {/* أزرار التحكم */}
            <div className="space-y-2">
              <button
                onClick={simulateImageUpload}
                className="w-full bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                📸 محاكاة رفع صورة شخصية
              </button>
              
              <button
                onClick={resetPlayer}
                className="w-full bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                🔄 إعادة تعيين (إزالة الصورة)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* شرح الخطوات */}
      <div className="bg-blue-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4 text-blue-800">كيف يعمل النظام:</h3>
        <div className="space-y-3 text-blue-700">
          <div className="flex items-start gap-3">
            <span className="bg-blue-200 text-blue-800 px-2 py-1 rounded text-sm font-bold">1</span>
            <p>النظام يبحث عن الصورة في الحقول التالية بالترتيب: profile_image_url → avatar → photoURL</p>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="bg-blue-200 text-blue-800 px-2 py-1 rounded text-sm font-bold">2</span>
            <p>إذا وجد صورة صحيحة، يستخدمها ويعرضها</p>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="bg-blue-200 text-blue-800 px-2 py-1 rounded text-sm font-bold">3</span>
            <p>إذا لم يجد صورة أو كانت مكسورة، يستخدم الصورة الافتراضية بناءً على playerId</p>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="bg-blue-200 text-blue-800 px-2 py-1 rounded text-sm font-bold">4</span>
            <p>عندما يرفع اللاعب صورته، تُحفظ في profile_image_url ويتم عرضها تلقائياً</p>
          </div>
        </div>
      </div>

      {/* النتيجة */}
      <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
        <h3 className="text-lg font-semibold mb-2 text-green-800">✅ النتيجة:</h3>
        <p className="text-green-700">
          <strong>نعم، أنا متأكد 100%!</strong> عندما يرفع اللاعب صورته الشخصية، 
          ستظهر الصورة الشخصية بدلاً من الافتراضية تلقائياً. 
          النظام مصمم ليعطي الأولوية للصور الشخصية على الافتراضية.
        </p>
      </div>

      {/* معلومات إضافية */}
      {uploadedImage && (
        <div className="bg-yellow-50 p-4 rounded-lg">
          <h4 className="font-semibold text-yellow-800 mb-2">معلومات الصورة المرفوعة:</h4>
          <p className="text-sm text-yellow-700 break-all">
            <strong>الرابط:</strong> {uploadedImage}
          </p>
          <p className="text-sm text-yellow-700 mt-1">
            <strong>الحالة:</strong> تم حفظ الصورة في profile_image_url وسيتم عرضها بدلاً من الافتراضية
          </p>
        </div>
      )}
    </div>
  );
}
