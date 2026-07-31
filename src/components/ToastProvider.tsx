import React, { useState, useEffect } from 'react';
import { Info } from 'lucide-react';

export const showToast = (message: string) => {
  window.dispatchEvent(new CustomEvent('show-toast', { detail: { message } }));
};

export function ToastProvider() {
  const [toast, setToast] = useState<{message: string, id: number} | null>(null);

  useEffect(() => {
    const handleToast = (e: any) => {
      const id = Date.now();
      setToast({ message: e.detail.message, id });
      setTimeout(() => {
        setToast((current) => current?.id === id ? null : current);
      }, 3000);
    };
    
    window.addEventListener('show-toast', handleToast);
    return () => window.removeEventListener('show-toast', handleToast);
  }, []);

  if (!toast) return null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-slate-800 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 z-[9999] animate-in fade-in slide-in-from-bottom-5 border border-slate-700">
      <Info className="w-5 h-5 text-blue-400" />
      <span className="font-medium text-sm">{toast.message}</span>
    </div>
  );
}
