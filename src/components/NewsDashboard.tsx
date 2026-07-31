import React from 'react';
import { Newspaper, Plus, Eye, Calendar, User, TrendingUp, Image as ImageIcon } from 'lucide-react';
import { Language, translations } from '../i18n';

export function NewsDashboard({ language }: { language: Language }) {
  const t = translations[language];

  const newsItems = [
    {
      title: 'New Pediatric Wing Inauguration Ceremony',
      summary: 'Join us for the grand opening of the new state-of-the-art pediatric wing this Friday.',
      author: 'Admin Team',
      date: 'Jul 12, 2026',
      views: 1245,
      category: 'Hospital News',
      image: true
    },
    {
      title: 'Updated COVID-19 Safety Guidelines for Staff',
      summary: 'Please review the newly updated safety and masking guidelines effective immediately.',
      author: 'Infection Control',
      date: 'Jul 10, 2026',
      views: 890,
      category: 'Guidelines',
      image: false
    },
    {
      title: 'Nursing Staff Appreciation Week Events',
      summary: 'A schedule of events for next week to celebrate our wonderful nursing team.',
      author: 'HR Department',
      date: 'Jul 08, 2026',
      views: 1560,
      category: 'Events',
      image: true
    },
    {
      title: 'System Maintenance Scheduled for Weekend',
      summary: 'The electronic health record system will undergo maintenance on Saturday from 2 AM to 4 AM.',
      author: 'IT Services',
      date: 'Jul 05, 2026',
      views: 654,
      category: 'IT Updates',
      image: false
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">{language === 'ar' ? 'الأخبار والإعلانات' : 'News & Announcements'}</h1>
          <p className="mt-1 text-slate-400">{t.news_desc}</p>
        </div>
        <div>
          <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'جاري فتح نافذة كتابة الخبر / Opening news creation window...' } }))} className="inline-flex items-center px-4 py-2 bg-gradient-to-tr from-blue-600 to-cyan-400 hover:from-blue-500 hover:to-cyan-300 text-white text-sm font-medium rounded-lg shadow-lg shadow-blue-500/20 transition-all gap-2">
            <Plus className="w-4 h-4" />
            {t.create_news}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          {newsItems.map((news, idx) => (
            <div key={idx} className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden hover:border-slate-700 transition-colors group cursor-pointer flex flex-col sm:flex-row">
              {news.image && (
                <div className="sm:w-48 h-48 sm:h-auto bg-slate-800 relative flex-shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                    <ImageIcon className="w-8 h-8 text-slate-600" />
                  </div>
                </div>
              )}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-blue-400 bg-blue-500/10 px-2 py-1 rounded">
                      {news.category}
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {news.date}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{news.title}</h3>
                  <p className="text-slate-400 text-sm line-clamp-2">{news.summary}</p>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-800/50 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <User className="w-4 h-4" />
                    {news.author}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Eye className="w-4 h-4" />
                    {news.views} {t.views}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              {language === 'ar' ? 'الأكثر قراءة' : 'Trending News'}
            </h3>
            <div className="space-y-4">
              {newsItems.slice(0, 3).map((news, idx) => (
                <div key={idx} className="flex gap-4 group cursor-pointer">
                  <div className="text-2xl font-bold text-slate-800 group-hover:text-slate-700 transition-colors">
                    0{idx + 1}
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-slate-300 group-hover:text-blue-400 transition-colors line-clamp-2">
                      {news.title}
                    </h4>
                    <span className="text-xs text-slate-500 mt-1 block">{news.views} views</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
