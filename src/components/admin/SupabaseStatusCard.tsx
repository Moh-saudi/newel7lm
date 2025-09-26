'use client';

import React, { useState, useEffect } from 'react';
import { checkSupabaseProjectStatus } from '@/lib/supabase/config';

interface SupabaseStatusCardProps {
  className?: string;
}

export default function SupabaseStatusCard({ className = '' }: SupabaseStatusCardProps) {
  const [status, setStatus] = useState<{
    isActive: boolean;
    status: 'active' | 'inactive' | 'deleted' | 'error';
    message: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkStatus = async () => {
      setIsLoading(true);
      try {
        const projectStatus = await checkSupabaseProjectStatus();
        setStatus(projectStatus);
      } catch (error) {
        setStatus({
          isActive: false,
          status: 'error',
          message: 'Failed to check Supabase status'
        });
      } finally {
        setIsLoading(false);
      }
    };

    checkStatus();
  }, []);

  const getStatusColor = () => {
    if (isLoading) return 'bg-yellow-100 text-yellow-800';
    if (!status) return 'bg-gray-100 text-gray-800';
    
    switch (status.status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-yellow-100 text-yellow-800';
      case 'deleted':
        return 'bg-red-100 text-red-800';
      case 'error':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = () => {
    if (isLoading) return '⏳';
    if (!status) return '❓';
    
    switch (status.status) {
      case 'active':
        return '✅';
      case 'inactive':
        return '⚠️';
      case 'deleted':
        return '❌';
      case 'error':
        return '🚫';
      default:
        return '❓';
    }
  };

  const getStatusText = () => {
    if (isLoading) return 'جاري التحقق...';
    if (!status) return 'غير محدد';
    
    switch (status.status) {
      case 'active':
        return 'نشط';
      case 'inactive':
        return 'غير نشط';
      case 'deleted':
        return 'محذوف';
      case 'error':
        return 'خطأ في الاتصال';
      default:
        return 'غير محدد';
    }
  };

  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          حالة Supabase
        </h3>
        <span className="text-2xl">{getStatusIcon()}</span>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-600">الحالة:</span>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor()}`}>
            {getStatusText()}
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-600">المشروع:</span>
          <span className="text-sm text-gray-900 font-mono">
            ekyerljzfokqimbabzxm
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-600">الرابط:</span>
          <span className="text-sm text-gray-900 font-mono">
            ekyerljzfokqimbabzxm.supabase.co
          </span>
        </div>
        
        {status && (
          <div className="mt-4 p-3 bg-gray-50 rounded-md">
            <p className="text-sm text-gray-700">
              <strong>التفاصيل:</strong> {status.message}
            </p>
          </div>
        )}
        
        {status && !status.isActive && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-700">
              <strong>تحذير:</strong> مشروع Supabase غير متاح حالياً. 
              جميع الصور المخزنة في Supabase لن تظهر بشكل صحيح.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
