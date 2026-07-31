import React from 'react';
import { Book, FileText, Search, Download, File, FolderOpen, Clock, CheckCircle, AlertCircle, Bookmark } from 'lucide-react';
import { Language, translations } from '../i18n';

export function PoliciesDashboard({ language }: { language: Language }) {
  const t = translations[language];

  const categories = [
    { name: t.procedures, count: 145, icon: FileText, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { name: t.forms, count: 86, icon: File, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { name: t.guidelines, count: 52, icon: Book, color: 'text-purple-400', bg: 'bg-purple-500/10' },
  ];

  const recentDocuments = [
    { title: 'Infection Control Standard Precautions', version: 'v3.2', category: t.guidelines, date: 'Jul 10, 2026', status: 'approved' },
    { title: 'Patient Admission Assessment Form', version: 'v2.1', category: t.forms, date: 'Jul 08, 2026', status: 'approved' },
    { title: 'Medication Administration Protocol', version: 'v4.0', category: t.procedures, date: 'Jul 05, 2026', status: 'review' },
    { title: 'Emergency Cart Checklist', version: 'v1.5', category: t.forms, date: 'Jul 01, 2026', status: 'approved' },
    { title: 'Fall Risk Assessment Policy', version: 'v2.0', category: t.procedures, date: 'Jun 28, 2026', status: 'approved' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">{language === 'ar' ? 'السياسات والنماذج' : 'Policies & Forms'}</h1>
          <p className="mt-1 text-slate-400">{t.policies_desc}</p>
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 start-0 pl-3 flex items-center pointer-events-none">
            <Search className={`h-4 w-4 text-slate-500 ${language === 'ar' ? 'mr-3' : ''}`} />
          </div>
          <input
            type="text"
            className={`block w-full sm:w-64 pl-10 pr-3 py-2 border border-slate-700 rounded-lg leading-5 bg-slate-900 text-slate-300 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${language === 'ar' ? 'pr-10 pl-3' : ''}`}
            placeholder={t.search_policies}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {categories.map((category, idx) => {
          const Icon = category.icon;
          return (
            <div key={idx} className="bg-slate-900 rounded-2xl border border-slate-800 p-5 flex items-center hover:border-slate-700 transition-colors cursor-pointer group">
              <div className={`p-3 rounded-xl ${category.bg} ${category.color} shadow-sm mr-4 group-hover:scale-110 transition-transform`}>
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-400">{category.name}</p>
                <p className="text-2xl font-bold text-white mt-1">{category.count}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <h3 className="text-lg leading-6 font-semibold text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-400" />
            {t.newly_added}
          </h3>
        </div>
        <div className="divide-y divide-slate-800/50">
          {recentDocuments.map((doc, idx) => (
            <div key={idx} className="p-6 hover:bg-slate-800/30 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 group">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-slate-800 text-slate-400 group-hover:text-blue-400 group-hover:bg-blue-500/10 transition-colors mt-1 sm:mt-0">
                  {doc.category === t.forms ? <File className="w-5 h-5" /> : doc.category === t.procedures ? <FileText className="w-5 h-5" /> : <Book className="w-5 h-5" />}
                </div>
                <div>
                  <h4 className="text-white font-medium text-base group-hover:text-blue-400 transition-colors">{doc.title}</h4>
                  <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-slate-400">
                    <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-xs">{doc.category}</span>
                    <span className="flex items-center gap-1"><FolderOpen className="w-3.5 h-3.5" /> {t.version}: {doc.version}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {doc.date}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 sm:flex-col sm:items-end">
                {doc.status === 'approved' ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <CheckCircle className="w-3.5 h-3.5" />
                    {t.status_approved}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {t.status_review}
                  </span>
                )}
                <div className="flex gap-2">
                  <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'تم الحفظ في المفضلة / Saved to bookmarks' } }))} className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-slate-800 transition-colors" title="Bookmark">
                    <Bookmark className="w-4 h-4" />
                  </button>
                  <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'جاري التحميل / Downloading...' } }))} className="p-1.5 rounded-lg text-slate-500 hover:text-blue-400 hover:bg-blue-500/10 transition-colors" title="Download">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 border-t border-slate-800 bg-slate-950/30 text-center">
          <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'جاري تحميل المزيد / Loading more...' } }))} className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors">
            {language === 'ar' ? 'عرض جميع المستندات' : 'View all documents'}
          </button>
        </div>
      </div>
    </div>
  );
}
