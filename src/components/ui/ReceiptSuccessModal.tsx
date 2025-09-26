'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Clock, X, Sparkles, Gift, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ReceiptSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  receiptUrl?: string;
  amount?: number;
  currency?: string;
  playerCount?: number;
}

export default function ReceiptSuccessModal({
  isOpen,
  onClose,
  receiptUrl,
  amount,
  currency,
  playerCount
}: ReceiptSuccessModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 50 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header with close button */}
          <div className="relative p-6 pb-0">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
              title="إغلاق"
              aria-label="إغلاق النافذة"
            >
              <X className="w-6 h-6 text-gray-500" />
            </button>
          </div>

          {/* Main Content */}
          <div className="px-8 pb-8 text-center">
            {/* Success Icon with Animation */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="relative mx-auto w-32 h-32 mb-6"
            >
              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full opacity-20 animate-pulse"></div>
              
              {/* Main Icon */}
              <div className="relative w-full h-full bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg">
                <CheckCircle className="w-16 h-16 text-white" />
              </div>
              
              {/* Sparkles Animation */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute -top-2 -right-2"
              >
                <Sparkles className="w-8 h-8 text-yellow-400" />
              </motion.div>
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-3xl font-bold text-gray-900 mb-4"
            >
              🎉 تم رفع الإيصال بنجاح!
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-gray-600 mb-6"
            >
              شكراً لك على دفع رسوم اللاعبين
            </motion.p>

            {/* Payment Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 mb-6 border border-blue-100"
            >
              <div className="flex items-center justify-center gap-2 mb-3">
                <Gift className="w-6 h-6 text-blue-600" />
                <span className="text-lg font-semibold text-blue-900">تفاصيل الدفع</span>
              </div>
              
              <div className="space-y-2 text-gray-700">
                {amount && currency && (
                  <div className="flex justify-between items-center">
                    <span>المبلغ المدفوع:</span>
                    <span className="font-bold text-green-600">
                      {amount} {currency}
                    </span>
                  </div>
                )}
                
                {playerCount && (
                  <div className="flex justify-between items-center">
                    <span>عدد اللاعبين:</span>
                    <span className="font-bold text-blue-600">
                      {playerCount} لاعب
                    </span>
                  </div>
                )}
                
                <div className="flex justify-between items-center">
                  <span>تاريخ الدفع:</span>
                  <span className="font-bold">
                    {new Date().toLocaleDateString('ar-SA')}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Activation Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl p-6 mb-6 border border-orange-100"
            >
              <div className="flex items-center justify-center gap-2 mb-3">
                <Clock className="w-6 h-6 text-orange-600" />
                <span className="text-lg font-semibold text-orange-900">متى سيتم التفعيل؟</span>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">
                  خلال 24 ساعة القادمة
                </div>
                <p className="text-gray-600">
                  سيتم مراجعة الإيصال وتفعيل حسابات اللاعبين في أقرب وقت ممكن
                </p>
              </div>
            </motion.div>

            {/* What Happens Next */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 mb-6 border border-purple-100"
            >
              <div className="flex items-center justify-center gap-2 mb-4">
                <Star className="w-6 h-6 text-purple-600" />
                <span className="text-lg font-semibold text-purple-900">ما يحدث بعد ذلك؟</span>
              </div>
              
              <div className="space-y-3 text-right">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-sm">
                    1
                  </div>
                  <span className="text-gray-700">مراجعة الإيصال من قبل فريقنا</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-sm">
                    2
                  </div>
                  <span className="text-gray-700">تفعيل حسابات اللاعبين</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-sm">
                    3
                  </div>
                  <span className="text-gray-700">إرسال إشعارات للاعبين</span>
                </div>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex gap-4 justify-center"
            >
              <Button
                onClick={onClose}
                className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                ✅ فهمت، شكراً لك
              </Button>
            </motion.div>

            {/* Footer Message */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="text-sm text-gray-500 mt-4"
            >
              إذا كان لديك أي استفسارات، لا تتردد في التواصل معنا
            </motion.p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
