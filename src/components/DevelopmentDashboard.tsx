import React from 'react';
import { BookOpen, Award, Clock, PlayCircle, CheckCircle, TrendingUp, ChevronRight } from 'lucide-react';
import { Language, translations } from '../i18n';

export function DevelopmentDashboard({ language }: { language: Language }) {
  const t = translations[language];

  const stats = [
    { name: t.cme_hours, value: '45/50', icon: Clock, color: 'from-blue-600 to-indigo-500' },
    { name: t.certifications, value: '3', icon: Award, color: 'from-emerald-500 to-teal-400' },
    { name: t.in_progress, value: '2', icon: PlayCircle, color: 'from-orange-500 to-amber-400' },
  ];

  const myCourses = [
    { title: 'Advanced Life Support (ALS)', progress: 75, next: 'Module 4: Cardiac Arrest', date: 'Due Jul 20' },
    { title: 'Infection Control 101', progress: 30, next: 'Module 2: Hand Hygiene', date: 'Due Jul 25' },
  ];

  const availableCourses = [
    { title: 'Pediatric Emergency Care', category: 'Clinical Skills', duration: '4 Hours', cme: 4 },
    { title: 'Leadership in Nursing', category: 'Management', duration: '6 Hours', cme: 6 },
    { title: 'Neonatal Resuscitation Program', category: 'Certification', duration: '8 Hours', cme: 8 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">{t.dev_title}</h1>
          <p className="mt-1 text-slate-400">{t.dev_desc}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-slate-900 rounded-2xl border border-slate-800 p-5 flex items-center">
              <div className={`p-3 rounded-xl bg-gradient-to-tr ${stat.color} shadow-lg mr-4`}>
                <Icon className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-400">{stat.name}</p>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* My Learning */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 flex flex-col">
          <div className="px-6 py-5 border-b border-slate-800">
            <h3 className="text-lg leading-6 font-semibold text-white">{t.my_learning}</h3>
          </div>
          <div className="p-6 space-y-6 flex-1">
            {myCourses.map((course, idx) => (
              <div key={idx} className="relative">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-white font-medium">{course.title}</h4>
                    <p className="text-sm text-slate-400 mt-1">{course.next}</p>
                  </div>
                  <span className="text-xs font-medium text-slate-500 bg-slate-800 px-2 py-1 rounded">{course.date}</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2.5 mt-4 mb-1">
                  <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: `${course.progress}%` }}></div>
                </div>
                <div className="flex justify-between text-xs text-slate-400 mt-2">
                  <span>{course.progress}% {t.completed}</span>
                  <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'جاري فتح الكورس / Opening course...' } }))} className="text-blue-400 hover:text-blue-300 font-medium">{language === 'ar' ? 'متابعة' : 'Continue'}</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Available Courses */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 flex flex-col">
          <div className="px-6 py-5 border-b border-slate-800 flex justify-between items-center">
            <h3 className="text-lg leading-6 font-semibold text-white">{t.courses}</h3>
            <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'جاري تحميل المزيد / Loading more...' } }))} className="text-sm text-blue-400 hover:text-blue-300">{language === 'ar' ? 'عرض الكل' : 'View All'}</button>
          </div>
          <div className="p-4 space-y-3 flex-1 overflow-y-auto">
            {availableCourses.map((course, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-slate-800 bg-slate-950/50 hover:border-slate-700 transition-colors group flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-slate-200">{course.title}</h4>
                  <div className="flex items-center gap-3 mt-2 text-xs text-slate-400">
                    <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded">{course.category}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {course.duration}</span>
                    <span className="text-emerald-400 font-medium">+{course.cme} CME</span>
                  </div>
                </div>
                <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'جاري تسجيل الدخول للكورس / Enrolling in course...' } }))} className="p-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
