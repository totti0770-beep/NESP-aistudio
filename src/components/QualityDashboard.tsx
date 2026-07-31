import React from 'react';
import { ShieldCheck, Activity, AlertTriangle, TrendingDown, FileText, Download } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Language, translations } from '../i18n';

export function QualityDashboard({ language }: { language: Language }) {
  const t = translations[language];

  const metrics = [
    { name: t.falls, value: '12', change: '-15%', status: 'good', icon: Activity, color: 'from-emerald-500 to-teal-400' },
    { name: t.pressure_injury, value: '4', change: '-5%', status: 'good', icon: ShieldCheck, color: 'from-blue-600 to-cyan-500' },
    { name: t.med_errors, value: '2', change: '+10%', status: 'warning', icon: AlertTriangle, color: 'from-orange-500 to-amber-400' },
    { name: t.infection_rate, value: '1.2%', change: '-2%', status: 'good', icon: Activity, color: 'from-indigo-600 to-purple-500' },
  ];

  const reports = [
    { title: 'Q2 2026 Quality Report', type: t.quarterly, date: 'Jul 01, 2026', size: '2.4 MB' },
    { title: 'June Safety Summary', type: t.monthly, date: 'Jun 30, 2026', size: '1.1 MB' },
    { title: 'Infection Control 2025', type: t.annual, date: 'Jan 15, 2026', size: '5.6 MB' },
  ];

  const mortalityData = [
    { name: 'Jan', rate: 6.13 },
    { name: 'Feb', rate: 8.52 },
    { name: 'Mar', rate: 10.22 },
    { name: 'Apr', rate: 7.03 },
    { name: 'May', rate: 6.17 },
    { name: 'Jun', rate: 7.94 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">{t.quality_title}</h1>
          <p className="mt-1 text-slate-400">{t.quality_desc}</p>
        </div>
        <div>
          <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'جاري إنشاء التقرير / Generating report...' } }))} className="inline-flex items-center px-4 py-2 bg-gradient-to-tr from-blue-600 to-cyan-400 hover:from-blue-500 hover:to-cyan-300 text-white text-sm font-medium rounded-lg shadow-lg shadow-blue-500/20 transition-all gap-2">
            <Download className="w-4 h-4" />
            {t.generate_report}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, idx) => {
          const Icon = metric.icon;
          return (
            <div key={idx} className="bg-slate-900 overflow-hidden rounded-2xl border border-slate-800 relative group">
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 rounded-2xl border border-slate-800">
            <div className="px-6 py-5 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-lg leading-6 font-semibold text-white">{t.chart_vis}</h3>
            </div>
            <div className="p-6 h-80 flex items-center justify-center bg-slate-950/50 rounded-b-2xl border-dashed border-0 border-slate-800 relative overflow-hidden">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mortalityData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <Line type="monotone" dataKey="rate" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                  <CartesianGrid stroke="#1e293b" strokeDasharray="5 5" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc', borderRadius: '0.5rem' }} 
                    itemStyle={{ color: '#60a5fa' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden flex flex-col h-full">
            <div className="px-6 py-5 border-b border-slate-800 flex justify-between items-center">
              <h3 className="text-lg leading-6 font-semibold text-white">{t.reports}</h3>
              <FileText className="w-5 h-5 text-slate-500" />
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-3">
                {reports.map((report, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-slate-800 bg-slate-950/50 hover:bg-slate-800/50 transition-colors group flex items-center justify-between">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-slate-200">{report.title}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-slate-500">{report.date}</span>
                          <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                          <span className="text-xs font-medium text-emerald-400">{report.type}</span>
                        </div>
                      </div>
                    </div>
                    <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'جاري التحميل / Downloading...' } }))} className="p-2 rounded-lg text-slate-500 hover:text-blue-400 hover:bg-blue-500/10 transition-colors" title={t.download}>
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
