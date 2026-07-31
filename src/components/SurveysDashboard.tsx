import React from 'react';
import { ClipboardList, Star, MessageSquareText, TrendingUp, CheckCircle, BarChart3 } from 'lucide-react';
import { Language, translations } from '../i18n';

export function SurveysDashboard({ language }: { language: Language }) {
  const t = translations[language];

  const metrics = [
    { name: t.patient_sat, score: '4.8/5.0', change: '+0.2', icon: Star, color: 'text-amber-400', bg: 'bg-amber-500/10' },
    { name: t.staff_sat, score: '4.2/5.0', change: '+0.5', icon: Star, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { name: t.responses, score: '1,284', change: '+12%', icon: MessageSquareText, color: 'text-blue-400', bg: 'bg-blue-500/10' },
  ];

  const activeSurveys = [
    { title: 'Q2 2026 Patient Experience', target: 'Discharged Patients', progress: 85, daysLeft: 5 },
    { title: 'Annual Nursing Staff Well-being', target: 'All Nursing Staff', progress: 42, daysLeft: 12 },
    { title: 'Post-Surgery Follow-up', target: 'Outpatients', progress: 60, daysLeft: 8 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">{t.survey_title}</h1>
          <p className="mt-1 text-slate-400">{t.survey_desc}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {metrics.map((metric, idx) => {
          const Icon = metric.icon;
          return (
            <div key={idx} className="bg-slate-900 rounded-2xl border border-slate-800 p-5 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-400">{metric.name}</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <p className="text-2xl font-bold text-white">{metric.score}</p>
                  <span className="text-xs font-medium text-emerald-400 flex items-center">
                    <TrendingUp className="w-3 h-3 mr-0.5" />
                    {metric.change}
                  </span>
                </div>
              </div>
              <div className={`p-3 rounded-xl ${metric.bg} ${metric.color}`}>
                <Icon className="h-6 w-6" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 rounded-2xl border border-slate-800 flex flex-col">
          <div className="px-6 py-5 border-b border-slate-800 flex justify-between items-center">
            <h3 className="text-lg leading-6 font-semibold text-white flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-blue-400" />
              {t.active_surveys}
            </h3>
          </div>
          <div className="p-6 space-y-6">
            {activeSurveys.map((survey, idx) => (
              <div key={idx} className="space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-white font-medium">{survey.title}</h4>
                    <p className="text-sm text-slate-400 mt-0.5">Target: {survey.target}</p>
                  </div>
                  <span className="text-xs font-medium text-slate-500 bg-slate-800 px-2 py-1 rounded">{survey.daysLeft} days left</span>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400">Response Rate</span>
                    <span className="text-blue-400 font-medium">{survey.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${survey.progress}%` }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 rounded-2xl border border-slate-800 flex flex-col">
          <div className="px-6 py-5 border-b border-slate-800 flex justify-between items-center">
            <h3 className="text-lg leading-6 font-semibold text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-purple-400" />
              {language === 'ar' ? 'التحليل السريع' : 'Quick Analysis'}
            </h3>
          </div>
          <div className="p-6 flex-1 flex flex-col justify-center items-center text-center">
            <div className="w-48 h-48 relative flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-800"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                />
                <path
                  className="text-emerald-400"
                  strokeDasharray="85, 100"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-white">85%</span>
                <span className="text-xs text-slate-400">Positive Trend</span>
              </div>
            </div>
            <div className="mt-6 flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                <span className="text-sm text-slate-300">{language === 'ar' ? 'إيجابي' : 'Positive'}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-slate-800"></div>
                <span className="text-sm text-slate-300">{language === 'ar' ? 'أخرى' : 'Other'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
