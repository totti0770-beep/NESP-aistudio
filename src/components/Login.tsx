import React, { useState } from 'react';
import { Building2, LogIn, KeyRound } from 'lucide-react';
import { Language } from '../i18n';

export function Login({ language, onLogin }: { language: Language, onLogin: (user: any) => void }) {
  const isAr = language === 'ar';
  const [empNumber, setEmpNumber] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!empNumber.trim()) {
      setError(isAr ? 'الرجاء إدخال الرقم الوظيفي' : 'Please enter employee number');
      return;
    }
    
    setIsLoading(true);
    try {
      const res = await fetch('/api/login/employee', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ employeeNumber: empNumber })
      });
      
      const data = await res.json();
      if (res.ok && data.success) {
        localStorage.setItem('auth_user', JSON.stringify(data.employee));
        onLogin(data.employee);
      } else {
        setError(isAr ? 'الرقم الوظيفي غير صحيح أو غير مسجل' : 'Invalid or unregistered employee number');
      }
    } catch (err) {
      setError(isAr ? 'حدث خطأ في الاتصال' : 'Connection error');
    }
    setIsLoading(false);
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4" dir={isAr ? 'rtl' : 'ltr'}>
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl flex flex-col items-center text-center">
        <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mb-6">
          <Building2 className="w-10 h-10 text-blue-500" />
        </div>
        
        <h1 className="text-3xl font-bold text-white mb-2">
          {isAr ? 'الإدارة التنفيذية للخدمات التمريضية' : 'Nursing Executive Administration'}
        </h1>
        <p className="text-slate-400 mb-8">
          {isAr ? 'تسجيل الدخول للنظام' : 'System Login'}
        </p>

        <form onSubmit={handleLogin} className="w-full space-y-4">
          <div className="text-left" dir={isAr ? 'rtl' : 'ltr'}>
            <label className="block text-sm font-medium text-slate-400 mb-2">
              {isAr ? 'الرقم الوظيفي' : 'Employee Number'}
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                <KeyRound className="w-5 h-5 text-slate-500" />
              </div>
              <input
                type="text"
                value={empNumber}
                onChange={(e) => setEmpNumber(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-white text-sm rounded-xl focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 p-3"
                placeholder={isAr ? 'أدخل الرقم الوظيفي (أو admin)' : 'Enter employee number (or admin)'}
              />
            </div>
          </div>

          {error && (
            <div className="text-rose-500 text-sm bg-rose-500/10 border border-rose-500/20 rounded-lg p-3">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white py-3.5 rounded-xl font-medium transition-colors"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>
                <LogIn className="w-5 h-5" />
                {isAr ? 'دخول' : 'Login'}
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
