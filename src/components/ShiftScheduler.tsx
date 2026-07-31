import React, { useState } from 'react';
import { Calendar, Clock, Plus, User, Search, MapPin, MoreVertical, ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { Language, translations } from '../i18n';

const INITIAL_SCHEDULE_EN = [
  { id: 1, nurse: 'Sarah Jenkins', role: 'Charge Nurse', shift: 0, ward: 'ICU Unit A', avatar: 'SJ' },
  { id: 2, nurse: 'Michael Chang', role: 'Registered Nurse', shift: 0, ward: 'ICU Unit A', avatar: 'MC' },
  { id: 3, nurse: 'Aisha Patel', role: 'Specialist', shift: 1, ward: 'Emergency Dept', avatar: 'AP' },
  { id: 4, nurse: 'David Osei', role: 'Registered Nurse', shift: 2, ward: 'General Surgery', avatar: 'DO' },
  { id: 5, nurse: 'Emma Wilson', role: 'Charge Nurse', shift: 0, ward: 'Emergency Dept', avatar: 'EW' },
  { id: 6, nurse: 'James Thorne', role: 'Registered Nurse', shift: 1, ward: 'ICU Unit A', avatar: 'JT' },
];

const INITIAL_SCHEDULE_AR = [
  { id: 1, nurse: 'سارة جينكينز', role: 'مسؤول التمريض', shift: 0, ward: 'العناية المركزة أ', avatar: 'SJ' },
  { id: 2, nurse: 'مايكل تشانغ', role: 'ممرض مسجل', shift: 0, ward: 'العناية المركزة أ', avatar: 'MC' },
  { id: 3, nurse: 'عائشة باتيل', role: 'أخصائي', shift: 1, ward: 'قسم الطوارئ', avatar: 'AP' },
  { id: 4, nurse: 'ديفيد أوسي', role: 'ممرض مسجل', shift: 2, ward: 'الجراحة العامة', avatar: 'DO' },
  { id: 5, nurse: 'إيما ويلسون', role: 'مسؤول التمريض', shift: 0, ward: 'قسم الطوارئ', avatar: 'EW' },
  { id: 6, nurse: 'جيمس ثورن', role: 'ممرض مسجل', shift: 1, ward: 'العناية المركزة أ', avatar: 'JT' },
];

export function ShiftScheduler({ language }: { language: Language }) {
  const t = translations[language];
  const SHIFTS = language === 'ar' 
    ? ['الصباح (07:00 - 15:30)', 'المساء (15:00 - 23:30)', 'الليل (23:00 - 07:30)']
    : ['Morning (07:00 - 15:30)', 'Evening (15:00 - 23:30)', 'Night (23:00 - 07:30)'];
  const WARDS = language === 'ar' 
    ? ['العناية المركزة أ', 'قسم الطوارئ', 'جناح الولادة', 'الجراحة العامة']
    : ['ICU Unit A', 'Emergency Dept', 'Maternity Ward', 'General Surgery'];

  const [selectedWard, setSelectedWard] = useState<string>(WARDS[0]);
  const [searchQuery, setSearchQuery] = useState('');

  const schedule = language === 'ar' ? INITIAL_SCHEDULE_AR : INITIAL_SCHEDULE_EN;
  
  // Update selected ward if language changes and the currently selected ward is not in the new language array
  React.useEffect(() => {
    if (!WARDS.includes(selectedWard)) {
      setSelectedWard(WARDS[0]);
    }
  }, [language]);

  const filteredSchedule = schedule.filter(
    (item) => item.ward === selectedWard && item.nurse.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">{t.scheduler_title}</h1>
          <p className="mt-1 text-slate-400">{t.scheduler_desc}</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'سيتم توفير هذه الخاصية قريباً / This feature will be available soon' } }))} className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-lg border border-slate-700 transition-colors flex items-center gap-2">
            <Filter className="w-4 h-4" />
            {t.filters}
          </button>
          <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'سيتم توفير هذه الخاصية قريباً / This feature will be available soon' } }))} className="px-4 py-2 bg-gradient-to-tr from-blue-600 to-cyan-400 hover:from-blue-500 hover:to-cyan-300 text-white text-sm font-medium rounded-lg shadow-lg shadow-blue-500/20 transition-all flex items-center gap-2">
            <Plus className="w-4 h-4" />
            {t.assign_staff}
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Ward Selection & Calendar */}
        <div className="w-full lg:w-80 flex flex-col gap-6 shrink-0">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white">{t.date}</h2>
              <div className="flex gap-1">
                <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'سيتم توفير هذه الخاصية قريباً / This feature will be available soon' } }))} className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
                  <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
                </button>
                <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'سيتم توفير هذه الخاصية قريباً / This feature will be available soon' } }))} className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
                  <ChevronRight className="w-5 h-5 rtl:rotate-180" />
                </button>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-400 mb-6">
              <Calendar className="w-5 h-5 shrink-0" />
              <span className="font-medium">{language === 'ar' ? 'اليوم، 13 يوليو' : 'Today, Jul 13'}</span>
            </div>

            <h2 className="text-lg font-semibold text-white mb-4">{t.wards}</h2>
            <div className="space-y-2">
              {WARDS.map((ward) => (
                <button
                  key={ward}
                  onClick={() => setSelectedWard(ward)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all ${
                    selectedWard === ward
                      ? 'bg-slate-800 border-slate-700 text-white'
                      : 'bg-transparent border-transparent text-slate-400 hover:bg-slate-800/50 hover:text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <MapPin className={`w-4 h-4 ${selectedWard === ward ? 'text-blue-400' : ''}`} />
                    <span className="font-medium text-sm">{ward}</span>
                  </div>
                  {selectedWard === ward && (
                    <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Schedule View */}
        <div className="flex-1 flex flex-col gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl flex flex-col overflow-hidden">
            <div className="p-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/50">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                {selectedWard} - {t.coverage}
              </h2>
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 absolute start-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  placeholder={t.search_staff}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-sm rounded-lg ps-9 pe-4 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors placeholder:text-slate-600"
                />
              </div>
            </div>

            <div className="p-6 grid grid-cols-1 xl:grid-cols-3 gap-6">
              {SHIFTS.map((shiftName, shiftIndex) => {
                const shiftStaff = filteredSchedule.filter((s) => s.shift === shiftIndex);
                
                return (
                  <div key={shiftName} className="flex flex-col h-full bg-slate-950 rounded-xl border border-slate-800/60 overflow-hidden">
                    <div className="p-4 border-b border-slate-800/60 bg-slate-900/40">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="w-4 h-4 text-blue-400" />
                        <h3 className="text-sm font-bold text-slate-200">{shiftName.split(' ')[0]}</h3>
                      </div>
                      <p className="text-xs text-slate-500 font-mono">{shiftName.split(' ').slice(1).join(' ')}</p>
                    </div>
                    
                    <div className="p-4 flex-1 flex flex-col gap-3">
                      {shiftStaff.length > 0 ? (
                        shiftStaff.map((staff) => (
                          <div key={staff.id} className="group p-3 bg-slate-900 border border-slate-800 rounded-lg hover:border-slate-700 transition-colors flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 border border-slate-600 flex items-center justify-center text-xs font-bold text-slate-300">
                                {staff.avatar}
                              </div>
                              <div>
                                <p className="text-sm font-medium text-slate-200">{staff.nurse}</p>
                                <p className="text-xs text-slate-500">{staff.role}</p>
                              </div>
                            </div>
                            <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'سيتم توفير هذه الخاصية قريباً / This feature will be available soon' } }))} className="text-slate-600 hover:text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity">
                              <MoreVertical className="w-4 h-4" />
                            </button>
                          </div>
                        ))
                      ) : (
                        <div className="flex-1 flex flex-col items-center justify-center py-8 text-slate-600">
                          <User className="w-8 h-8 mb-2 opacity-50" />
                          <p className="text-xs font-medium">{t.no_staff}</p>
                        </div>
                      )}
                    </div>
                    
                    <div className="p-3 border-t border-slate-800/60 bg-slate-900/20">
                      <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'سيتم توفير هذه الخاصية قريباً / This feature will be available soon' } }))} className="w-full py-1.5 flex items-center justify-center gap-2 text-xs font-medium text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-md transition-colors">
                        <Plus className="w-3 h-3" />
                        {t.add_to_shift}
                      </button>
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
