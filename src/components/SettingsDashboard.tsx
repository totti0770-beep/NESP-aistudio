import React, { useState, useEffect } from 'react';
import { User, Bell, Palette, Shield, Save, Database, Key, LayoutDashboard } from 'lucide-react';
import { Language, translations } from '../i18n';
import { ExcelImport } from './ExcelImport';
import { AccessManagement } from './AccessManagement';

export function SettingsDashboard({ language }: { language: Language }) {
  const t = translations[language];
  const [activeTab, setActiveTab] = useState('security');

  const [visibleWidgets, setVisibleWidgets] = useState({
    kpis: true,
    chart: true,
    quality: true,
    awards: true,
    ai: true
  });

  useEffect(() => {
    const saved = localStorage.getItem("dashboardPreferences");
    if (saved) {
      try {
        setVisibleWidgets(prev => ({ ...prev, ...JSON.parse(saved) }));
      } catch (e) {}
    }
  }, []);

  const handleSaveSettings = () => {
    if (activeTab === 'dashboard') {
      localStorage.setItem("dashboardPreferences", JSON.stringify(visibleWidgets));
      // Dispatch a custom event so the Dashboard can immediately re-read preferences if it mounts or listens
      window.dispatchEvent(new CustomEvent("preferences-updated"));
    }
    window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: language === 'ar' ? 'تم حفظ الإعدادات بنجاح' : 'Settings saved successfully' } }));
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">{t.settings_title}</h1>
          <p className="mt-1 text-slate-400">{t.settings_desc}</p>
        </div>
        <div>
          <button onClick={handleSaveSettings} className="inline-flex items-center px-4 py-2 bg-gradient-to-tr from-blue-600 to-cyan-400 hover:from-blue-500 hover:to-cyan-300 text-white text-sm font-medium rounded-lg shadow-lg shadow-blue-500/20 transition-all gap-2">
            <Save className="w-4 h-4" />
            {t.save_changes}
          </button>
        </div>
      </div>

      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden flex flex-col md:flex-row">
        {/* Settings Navigation */}
        <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-slate-800 p-4 flex md:flex-col gap-2 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium whitespace-nowrap transition-colors ${activeTab === 'profile' ? 'bg-blue-500/10 text-blue-400' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}`}
          >
            <User className="w-5 h-5" />
            {t.profile}
          </button>
          
          <button 
            onClick={() => setActiveTab('security')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium whitespace-nowrap transition-colors ${activeTab === 'security' ? 'bg-blue-500/10 text-blue-400' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}`}
          >
            <Shield className="w-5 h-5" />
            {t.security}
          </button>

          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium whitespace-nowrap transition-colors ${activeTab === 'dashboard' ? 'bg-blue-500/10 text-blue-400' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}`}
          >
            <LayoutDashboard className="w-5 h-5" />
            {language === 'ar' ? 'تخصيص اللوحة' : 'Dashboard'}
          </button>

          <button 
            onClick={() => setActiveTab('import')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium whitespace-nowrap transition-colors ${activeTab === 'import' ? 'bg-blue-500/10 text-blue-400' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}`}
          >
            <Database className="w-5 h-5" />
            {language === 'ar' ? 'استيراد البيانات' : 'Import Data'}
          </button>

          <button 
            onClick={() => setActiveTab('notifications')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium whitespace-nowrap transition-colors ${activeTab === 'notifications' ? 'bg-blue-500/10 text-blue-400' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}`}
          >
            <Bell className="w-5 h-5" />
            {t.notifications}
          </button>
          <button 
            onClick={() => setActiveTab('appearance')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium whitespace-nowrap transition-colors ${activeTab === 'appearance' ? 'bg-blue-500/10 text-blue-400' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}`}
          >
            <Palette className="w-5 h-5" />
            {t.appearance}
          </button>
        </div>

        {/* Settings Content */}
        <div className="flex-1 p-6 md:p-8">
          {activeTab === 'profile' && (
            <>
              <h3 className="text-xl font-semibold text-white mb-6">{t.profile}</h3>
              
              <div className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center">
                    <User className="w-8 h-8 text-slate-500" />
                  </div>
                  <div>
                    <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'سيتم توفير هذه الخاصية قريباً / This feature will be available soon' } }))} className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-lg transition-colors">
                      {language === 'ar' ? 'تغيير الصورة' : 'Change Avatar'}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">{language === 'ar' ? 'الاسم الأول' : 'First Name'}</label>
                    <input type="text" defaultValue="John" className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">{language === 'ar' ? 'اسم العائلة' : 'Last Name'}</label>
                    <input type="text" defaultValue="Doe" className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">{language === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}</label>
                    <input type="email" defaultValue="john.doe@hospital.com" className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">{language === 'ar' ? 'القسم' : 'Department'}</label>
                    <select className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500">
                      <option>Intensive Care Unit (ICU)</option>
                      <option>Emergency Room (ER)</option>
                      <option>Pediatrics</option>
                    </select>
                  </div>
                </div>
                
                <div className="space-y-2 pt-4">
                  <label className="text-sm font-medium text-slate-400">{language === 'ar' ? 'نبذة' : 'Bio'}</label>
                  <textarea rows={4} className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500" defaultValue="Senior Staff Nurse with 8 years of experience in critical care."></textarea>
                </div>
              </div>
            </>
          )}

                    {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-white mb-6">
                {language === 'ar' ? 'تخصيص اللوحة' : 'Customize Dashboard'}
              </h3>
              
              <div className="space-y-4">
                <label className="flex items-center gap-3 p-4 rounded-lg border border-slate-800 hover:bg-slate-800/50 cursor-pointer transition-colors">
                  <input 
                    type="checkbox" 
                    checked={visibleWidgets.kpis} 
                    onChange={(e) => setVisibleWidgets(prev => ({ ...prev, kpis: e.target.checked }))}
                    className="w-5 h-5 rounded bg-slate-900 border-slate-700 text-blue-600 focus:ring-blue-600 focus:ring-offset-slate-900" 
                  />
                  <div>
                    <span className="block text-sm font-medium text-slate-200">
                      {language === 'ar' ? 'مؤشرات الأداء الرئيسية' : 'KPIs (Top Cards)'}
                    </span>
                    <span className="block text-xs text-slate-500 mt-1">
                      {language === 'ar' ? 'عرض إحصائيات القوى العاملة ونسبة السعودة' : 'Show workforce stats and Saudization rate'}
                    </span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-4 rounded-lg border border-slate-800 hover:bg-slate-800/50 cursor-pointer transition-colors">
                  <input 
                    type="checkbox" 
                    checked={visibleWidgets.chart} 
                    onChange={(e) => setVisibleWidgets(prev => ({ ...prev, chart: e.target.checked }))}
                    className="w-5 h-5 rounded bg-slate-900 border-slate-700 text-blue-600 focus:ring-blue-600 focus:ring-offset-slate-900" 
                  />
                  <div>
                    <span className="block text-sm font-medium text-slate-200">
                      {language === 'ar' ? 'رسم بياني للموظفين' : 'Staffing Chart'}
                    </span>
                    <span className="block text-xs text-slate-500 mt-1">
                      {language === 'ar' ? 'عرض الرسم البياني الخاص بتوزيع الموظفين' : 'Show the chart detailing staff distribution'}
                    </span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-4 rounded-lg border border-slate-800 hover:bg-slate-800/50 cursor-pointer transition-colors">
                  <input 
                    type="checkbox" 
                    checked={visibleWidgets.quality} 
                    onChange={(e) => setVisibleWidgets(prev => ({ ...prev, quality: e.target.checked }))}
                    className="w-5 h-5 rounded bg-slate-900 border-slate-700 text-blue-600 focus:ring-blue-600 focus:ring-offset-slate-900" 
                  />
                  <div>
                    <span className="block text-sm font-medium text-slate-200">
                      {language === 'ar' ? 'مؤشرات الجودة والسلامة' : 'Quality & Safety Metrics'}
                    </span>
                    <span className="block text-xs text-slate-500 mt-1">
                      {language === 'ar' ? 'عرض مؤشرات الجودة ومقاييس سلامة المرضى' : 'Show quality indicators and patient safety metrics'}
                    </span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-4 rounded-lg border border-slate-800 hover:bg-slate-800/50 cursor-pointer transition-colors">
                  <input 
                    type="checkbox" 
                    checked={visibleWidgets.ai} 
                    onChange={(e) => setVisibleWidgets(prev => ({ ...prev, ai: e.target.checked }))}
                    className="w-5 h-5 rounded bg-slate-900 border-slate-700 text-blue-600 focus:ring-blue-600 focus:ring-offset-slate-900" 
                  />
                  <div>
                    <span className="block text-sm font-medium text-slate-200">
                      {language === 'ar' ? 'توصيات الذكاء الاصطناعي' : 'AI Recommendations'}
                    </span>
                    <span className="block text-xs text-slate-500 mt-1">
                      {language === 'ar' ? 'عرض التوصيات المدعومة بالذكاء الاصطناعي' : 'Show AI-powered insights and recommendations'}
                    </span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-4 rounded-lg border border-slate-800 hover:bg-slate-800/50 cursor-pointer transition-colors">
                  <input 
                    type="checkbox" 
                    checked={visibleWidgets.awards} 
                    onChange={(e) => setVisibleWidgets(prev => ({ ...prev, awards: e.target.checked }))}
                    className="w-5 h-5 rounded bg-slate-900 border-slate-700 text-blue-600 focus:ring-blue-600 focus:ring-offset-slate-900" 
                  />
                  <div>
                    <span className="block text-sm font-medium text-slate-200">
                      {language === 'ar' ? 'التقدير والجوائز' : 'Awards & Recognition'}
                    </span>
                    <span className="block text-xs text-slate-500 mt-1">
                      {language === 'ar' ? 'عرض ملخص التقدير والجوائز' : 'Show awards and recognition summary'}
                    </span>
                  </div>
                </label>

              </div>
            </div>
          )}

          {activeTab === 'import' && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-white mb-6">
                {language === 'ar' ? 'استيراد بيانات من Excel' : 'Upload Excel Data'}
              </h3>
              <ExcelImport />
            </div>
          )}

          {activeTab === 'security' && (
            <AccessManagement language={language} />
          )}

          {(activeTab === 'notifications' || activeTab === 'appearance') && (
            <div className="flex items-center justify-center h-64 text-slate-500">
              {language === 'ar' ? 'هذا القسم قيد التطوير' : 'This section is under development'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
