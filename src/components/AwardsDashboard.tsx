import React, { useState } from 'react';
import { Award, Star, TrendingUp, Heart, Trophy, Medal, Plus, User, X, CheckCircle } from 'lucide-react';
import { Language, translations } from '../i18n';

export function AwardsDashboard({ language }: { language: Language }) {
  const t = translations[language];
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const [newNomination, setNewNomination] = useState({ nomineeName: "", department: "ICU", reason: "" });
  const [nominations, setNominations] = useState<any[]>([]);
  React.useEffect(() => {
    import("../services/api").then(m => m.ApiService.getNominations().then(setNominations));
  }, []);
  const handleNominate = async (e: React.FormEvent) => {
    e.preventDefault();
    const { ApiService } = await import("../services/api");
    const res = await ApiService.addNomination({ nomineeName: newNomination.nomineeName, department: newNomination.department, reason: newNomination.reason });
    if (res.success) {
      setIsModalOpen(false);
      setShowSuccess(true);
      ApiService.getNominations().then(setNominations);
      setNewNomination({ nomineeName: "", department: "ICU", reason: "" });
      setTimeout(() => setShowSuccess(false), 3000);
    } else {
      alert("Error adding nomination");
    }
  };

  const nurseOfTheMonth = {
    name: 'Aisha Al-Farsi',
    department: 'Intensive Care Unit (ICU)',
    reason: 'For exceptional patient care and leadership during critical situations.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300'
  };

  const recentAwards = [
    { name: 'Khaled Hassan', award: t.excellence, date: 'Jul 2026', icon: Heart, color: 'text-red-400 bg-red-500/10 border-red-500/20' },
    { name: 'Fatima Zahra', award: t.leadership, date: 'Jun 2026', icon: TrendingUp, color: 'text-purple-400 bg-purple-500/10 border-purple-500/20' },
    { name: 'Omar Youssef', award: 'Team Player', date: 'Jun 2026', icon: Star, color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20' },
    { name: 'Layla Mahmoud', award: 'Innovation Award', date: 'May 2026', icon: Award, color: 'text-blue-400 bg-blue-500/10 border-blue-500/20' },
  ];

  return (
    <div className="space-y-6 relative">
      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed bottom-4 right-4 bg-emerald-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50 animate-in slide-in-from-bottom-5">
          <CheckCircle className="w-5 h-5" />
          <span className="font-medium">{language === 'ar' ? 'تم تقديم الترشيح بنجاح!' : 'Nomination submitted successfully!'}</span>
        </div>
      )}

      {/* Nomination Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden" dir={language === 'ar' ? 'rtl' : 'ltr'}>
            <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-800/50">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-400" />
                {t.nominate}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleNominate} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  {language === 'ar' ? 'اسم الزميل' : 'Colleague Name'}
                </label>
                <input required type="text" value={newNomination.nomineeName} onChange={e => setNewNomination({...newNomination, nomineeName: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white text-sm focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder={language === 'ar' ? 'أدخل اسم الزميل' : 'Enter colleague name'} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  {language === 'ar' ? 'القسم' : 'Department'}
                </label>
                <input required type="text" value={newNomination.department} onChange={e => setNewNomination({...newNomination, department: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white text-sm focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder={language === 'ar' ? 'أدخل القسم' : 'Enter department'} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  {language === 'ar' ? 'سبب الترشيح' : 'Reason for Nomination'}
                </label>
                <textarea value={newNomination.reason} onChange={e => setNewNomination({...newNomination, reason: e.target.value})} required rows={4} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white text-sm focus:ring-blue-500 focus:border-blue-500 outline-none resize-none" placeholder={language === 'ar' ? 'اشرح لماذا يستحق هذا الزميل الترشيح...' : 'Explain why this colleague deserves the nomination...'}></textarea>
              </div>
              <div className="pt-2 flex gap-3">
                <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-2.5 rounded-lg font-medium transition-colors">
                  {language === 'ar' ? 'إرسال الترشيح' : 'Submit Nomination'}
                </button>
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 bg-slate-800 hover:bg-slate-700 text-white py-2.5 rounded-lg font-medium transition-colors border border-slate-700">
                  {language === 'ar' ? 'إلغاء' : 'Cancel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">{t.awards_title}</h1>
          <p className="mt-1 text-slate-400">{t.awards_desc}</p>
        </div>
        <div>
          <button onClick={() => setIsModalOpen(true)} className="inline-flex items-center px-4 py-2 bg-gradient-to-tr from-blue-600 to-cyan-400 hover:from-blue-500 hover:to-cyan-300 text-white text-sm font-medium rounded-lg shadow-lg shadow-blue-500/20 transition-all gap-2">
            <Plus className="w-4 h-4" />
            {t.nominate}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-400/20 to-orange-500/20 opacity-50 rounded-bl-full pointer-events-none"></div>
            <div className="px-6 py-5 border-b border-slate-800 flex justify-between items-center relative z-10">
              <h3 className="text-lg leading-6 font-semibold text-white flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-400" />
                {t.nurse_of_month}
              </h3>
            </div>
            <div className="p-6 text-center relative z-10">
              <div className="relative inline-block mb-4 group-hover:scale-105 transition-transform">
                <img src={nurseOfTheMonth.image} alt={nurseOfTheMonth.name} className="w-32 h-32 rounded-full border-4 border-amber-400/30 object-cover" />
                <div className="absolute -bottom-2 -right-2 bg-amber-400 text-slate-900 p-1.5 rounded-full shadow-lg">
                  <Star className="w-5 h-5 fill-current" />
                </div>
              </div>
              <h4 className="text-xl font-bold text-white">{nurseOfTheMonth.name}</h4>
              <p className="text-blue-400 font-medium text-sm mt-1 mb-3">{nurseOfTheMonth.department}</p>
              <p className="text-slate-400 text-sm italic">"{nurseOfTheMonth.reason}"</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-slate-900 rounded-2xl border border-slate-800 h-full flex flex-col">
            <div className="px-6 py-5 border-b border-slate-800 flex justify-between items-center">
              <h3 className="text-lg leading-6 font-semibold text-white flex items-center gap-2">
                <Medal className="w-5 h-5 text-emerald-400" />
                {t.recent_awards}
              </h3>
            </div>
            <div className="p-6 flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {recentAwards.map((award, idx) => {
                const Icon = award.icon;
                return (
                  <div key={idx} className={`p-4 rounded-xl border ${award.color.split(' ')[2]} ${award.color.split(' ')[1]} flex items-start gap-4 transition-colors hover:bg-opacity-80`}>
                    <div className={`p-2.5 rounded-lg bg-slate-900 shadow-sm ${award.color.split(' ')[0]}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">{award.name}</h4>
                      <p className={`text-sm ${award.color.split(' ')[0]} font-medium mt-0.5`}>{award.award}</p>
                      <p className="text-xs text-slate-400 mt-2">{award.date}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
