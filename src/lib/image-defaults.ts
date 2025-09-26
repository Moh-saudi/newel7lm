// قائمة الصور الافتراضية للاعبين
export const DEFAULT_PLAYER_IMAGES = [
  '/images/defult1.png',
  '/images/defult2.png', 
  '/images/defult3.png',
  '/images/defult4.png'
];

// دالة للحصول على صورة افتراضية عشوائية
export const getRandomDefaultImage = (): string => {
  const randomIndex = Math.floor(Math.random() * DEFAULT_PLAYER_IMAGES.length);
  return DEFAULT_PLAYER_IMAGES[randomIndex];
};

// دالة للحصول على صورة افتراضية بناءً على معرف اللاعب (لضمان الثبات)
export const getDefaultImageByPlayerId = (playerId: string): string => {
  if (!playerId) return DEFAULT_PLAYER_IMAGES[0];
  
  // استخدام hash بسيط لضمان نفس الصورة لنفس اللاعب
  let hash = 0;
  for (let i = 0; i < playerId.length; i++) {
    const char = playerId.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // تحويل إلى 32-bit integer
  }
  
  const index = Math.abs(hash) % DEFAULT_PLAYER_IMAGES.length;
  return DEFAULT_PLAYER_IMAGES[index];
};

// دالة للحصول على صورة افتراضية بناءً على نوع الحساب
export const getDefaultImageByAccountType = (accountType: string): string => {
  const typeMap: { [key: string]: string } = {
    'player': '/images/defult1.png',
    'trainer': '/images/defult2.png',
    'club': '/images/defult3.png',
    'agent': '/images/defult4.png',
    'academy': '/images/defult1.png'
  };
  
  return typeMap[accountType] || DEFAULT_PLAYER_IMAGES[0];
};

// دالة للتحقق من أن الصورة هي صورة افتراضية
export const isDefaultImage = (imageUrl: string): boolean => {
  return DEFAULT_PLAYER_IMAGES.includes(imageUrl);
};

// دالة للحصول على جميع الصور الافتراضية
export const getAllDefaultImages = (): string[] => {
  return [...DEFAULT_PLAYER_IMAGES];
};
