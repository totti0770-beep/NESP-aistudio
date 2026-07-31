import React, { useState, useEffect } from 'react';
import { Settings, X, Users, AlertTriangle, TrendingDown, Activity, Landmark, ShieldCheck, Award, Star } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Language, translations } from '../i18n';
import { ApiService } from '../services/api';
import { AIRecommendations } from './AIRecommendations';
import { showToast } from './ToastProvider';

import { DashboardWidget } from './DashboardWidget';
import { BedDouble, UserCog } from 'lucide-react';

export function Dashboard({ language }: { language: Language }) {
  const t = translations[language];
  const [stats, setStats] = useState<any>(null);
  
  const [isCustomizeModalOpen, setIsCustomizeModalOpen] = useState(false);
  const [visibleWidgets, setVisibleWidgets] = useState({
    kpis: true,
    operations: true,
    chart: true,
    ai: true,
    quality: true,
    awards: true
  });

  useEffect(() => {
    const loadPreferences = () => {
      const saved = localStorage.getItem("dashboardPreferences");
      if (saved) {
        try {
          setVisibleWidgets(prev => ({ ...prev, ...JSON.parse(saved) }));
        } catch (e) {}
      }
    };
    loadPreferences();
    window.addEventListener("preferences-updated", loadPreferences);
    return () => window.removeEventListener("preferences-updated", loadPreferences);
  }, []);

  const handleSavePreferences = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("dashboardPreferences", JSON.stringify(visibleWidgets));
    setIsCustomizeModalOpen(false);
    showToast(language === "ar" ? "تم حفظ التفضيلات بنجاح" : "Preferences saved successfully");
  };

  useEffect(() => {
    ApiService.getDashboardStats().then(setStats);
  }, []);

  if (!stats) return null;

  const dashboardStats = [
    { name: 'Total Workforce', value: stats.totalWorkforce, icon: Users, color: 'from-blue-600 to-cyan-500' },
    { name: 'Saudization', value: `${stats.saudizationRate}%`, icon: Landmark, color: 'from-emerald-500 to-teal-400' },
    { name: 'Total Departments', value: stats.totalDepartments, icon: Activity, color: 'from-indigo-600 to-purple-500' },
    { name: 'Overall Gap', value: `${stats.overallGap.toFixed(1)} FTEs`, icon: AlertTriangle, color: 'from-rose-500 to-orange-400' },
  ];
  const qualityMetrics = [
    { name: t.falls, value: '12', change: '-15%', status: 'good', icon: Activity, color: 'from-emerald-500 to-teal-400' },
    { name: t.pressure_injury, value: '4', change: '-5%', status: 'good', icon: ShieldCheck, color: 'from-blue-600 to-cyan-500' },
    { name: t.med_errors, value: '2', change: '+10%', status: 'warning', icon: AlertTriangle, color: 'from-orange-500 to-amber-400' },
    { name: t.infection_rate, value: '1.2%', change: '-2%', status: 'good', icon: Activity, color: 'from-indigo-600 to-purple-500' },
  ];
  const awardsMetrics = [
    { name: language === 'ar' ? 'موظف الشهر' : 'Employee of the Month', value: 'Sarah Ahmad', icon: Star, color: 'from-amber-400 to-yellow-500' },
    { name: language === 'ar' ? 'إجمالي التكريمات' : 'Total Recognitions', value: '124', icon: Award, color: 'from-blue-600 to-indigo-500' }
  ];

  return (
    <div className="space-y-6 relative">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">{t.exec_dashboard}</h1>
          <p className="mt-1 text-slate-400">{t.hospital_name}</p>
        </div>
        <div className="flex items-center gap-3">
          
          <button 
            onClick={() => {
              showToast(language === 'ar' ? 'جاري إنشاء التقرير...' : 'Generating report...');
              setTimeout(() => {
                showToast(language === 'ar' ? 'تم إنشاء التقرير بنجاح' : 'Report generated successfully');
              }, 2000);
            }}
            className="inline-flex items-center px-4 py-2 border border-slate-700 text-sm font-medium rounded-lg text-white bg-slate-800 hover:bg-slate-700 transition-colors shadow-lg"
          >
            {t.generate_report}
          </button>
        </div>
      </div>

      {visibleWidgets.kpis && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dashboardStats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="bg-slate-900/50 backdrop-blur-xl overflow-hidden rounded-2xl border border-slate-800 relative group">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className={`flex-shrink-0 rounded-xl p-3 bg-gradient-to-tr ${item.color} shadow-lg`}>
                      <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                    </div>
                    <div className="ms-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-slate-400 truncate">{item.name}</dt>
                        <dd>
                          <div className="text-2xl font-bold text-white mt-1">{item.value}</div>
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      
      {visibleWidgets.operations && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white px-1">{language === 'ar' ? 'المؤشرات التشغيلية' : 'Operational Metrics'}</h3>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <DashboardWidget
              title={language === 'ar' ? 'إشغال الأسرة' : 'Bed Occupancy'}
              value="85%"
              icon={BedDouble}
              color="from-indigo-600 to-purple-500"
              trend="+2.4%"
              trendDirection="up"
              trendLabel={language === 'ar' ? 'منذ الأسبوع الماضي' : 'vs last week'}
              status="warning"
            />
            <DashboardWidget
              title={language === 'ar' ? 'نسبة الممرضين للمرضى' : 'Nurse-to-Patient Ratio'}
              value="1:4"
              icon={UserCog}
              color="from-emerald-500 to-teal-400"
              trend="-0.2"
              trendDirection="down"
              trendLabel={language === 'ar' ? 'متوسط هذا الشهر' : 'average this month'}
              status="good"
            />
          </div>
        </div>
      )}

      {visibleWidgets.quality && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white px-1">{language === 'ar' ? 'مؤشرات الجودة والسلامة' : 'Quality & Safety Metrics'}</h3>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {qualityMetrics.map((metric, idx) => {
              const Icon = metric.icon;
              return (
                <div key={idx} className="bg-slate-900/50 backdrop-blur-xl overflow-hidden rounded-2xl border border-slate-800 relative group">
                  <div className="p-5">
                    <div className="flex items-center">
                      <div className={`flex-shrink-0 rounded-xl p-3 bg-gradient-to-tr ${metric.color} shadow-lg`}>
                        <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                      </div>
                      <div className="ms-5 w-0 flex-1">
                        <dl>
                          <dt className="text-sm font-medium text-slate-400 truncate">{metric.name}</dt>
                          <dd>
                            <div className="text-2xl font-bold text-white mt-1">{metric.value}</div>
                          </dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                  <div className="bg-slate-900/50 px-5 py-3 border-t border-slate-800 flex items-center justify-between">
                    <div className="text-sm flex items-center">
                      <span className={`inline-flex items-center font-medium ${metric.status === 'good' ? 'text-emerald-400' : 'text-orange-400'}`}>
                        <TrendingDown className="w-4 h-4 me-1" />
                        {metric.change}
                      </span>
                      <span className="text-slate-500 ms-2">{t.from_last_month}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      
      {visibleWidgets.awards && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white px-1">{language === 'ar' ? 'التقدير والجوائز' : 'Awards & Recognition'}</h3>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {awardsMetrics.map((metric, idx) => {
              const Icon = metric.icon;
              return (
                <div key={idx} className="bg-slate-900/50 backdrop-blur-xl overflow-hidden rounded-2xl border border-slate-800 relative group lg:col-span-2">
                  <div className="p-5">
                    <div className="flex items-center">
                      <div className={`flex-shrink-0 rounded-xl p-3 bg-gradient-to-tr ${metric.color} shadow-lg`}>
                        <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                      </div>
                      <div className="ms-5 w-0 flex-1">
                        <dl>
                          <dt className="text-sm font-medium text-slate-400 truncate">{metric.name}</dt>
                          <dd>
                            <div className="text-2xl font-bold text-white mt-1">{metric.value}</div>
                          </dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {visibleWidgets.chart && (
          <div className="lg:col-span-2">
            <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl h-[400px]">
              <h3 className="text-lg font-bold text-white mb-6">Staffing Overview</h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    { name: 'Saudis', value: stats.saudis, color: '#10b981' },
                    { name: 'Non-Saudis', value: stats.nonSaudis, color: '#3b82f6' },
                    { name: 'Resignations', value: stats.resignations, color: '#ef4444' },
                    { name: 'Transfers', value: stats.transfers, color: '#f59e0b' },
                  ]} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis dataKey="name" stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} />
                    <YAxis stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} />
                    <Tooltip cursor={{ fill: '#1e293b' }} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc', borderRadius: '0.5rem' }} />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                      {([
                        { name: 'Saudis', value: stats.saudis, color: '#10b981' },
                        { name: 'Non-Saudis', value: stats.nonSaudis, color: '#3b82f6' },
                        { name: 'Resignations', value: stats.resignations, color: '#ef4444' },
                        { name: 'Transfers', value: stats.transfers, color: '#f59e0b' },
                      ]).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}
        
        {visibleWidgets.ai && (
          <div className={`${visibleWidgets.chart ? 'lg:col-span-1' : 'lg:col-span-3'} h-[400px]`}>
            <AIRecommendations />
          </div>
        )}
      </div>

      
    </div>
  );
}
