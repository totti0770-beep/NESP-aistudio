import React from 'react';
import { Building2, Activity, Users, BedDouble, Stethoscope, Baby, HeartPulse, Search, User } from 'lucide-react';
import { Language, translations } from '../i18n';

export function DepartmentsDashboard({ language }: { language: Language }) {
  const t = translations[language];

  const departments = [
    { name: t.outpatient, capacity: 60, occupied: 45, staff: 40, head: 'Ms. Aisha Ahmed Otif', icon: Building2, color: 'from-emerald-500 to-teal-500' },
    { name: t.er, capacity: 40, occupied: 35, staff: 65, head: 'Ms. Halima Humedy', icon: Activity, color: 'from-orange-500 to-amber-500' },
    { name: t.icu, capacity: 24, occupied: 22, staff: 48, head: 'Mr. Abdullah Hassan Qaysi', icon: HeartPulse, color: 'from-red-500 to-rose-500' },
    { name: t.or, capacity: 12, occupied: 8, staff: 30, head: 'Mr. Awaji Madkhali', icon: Stethoscope, color: 'from-blue-600 to-cyan-500' },
    { name: t.adult_hematology, capacity: 20, occupied: 15, staff: 25, head: 'Ms. Mariam Okiby', icon: Users, color: 'from-indigo-500 to-purple-500' },
    { name: t.pediatric_oncology, capacity: 18, occupied: 14, staff: 22, head: 'Ms. Aisha Kolabi', icon: Baby, color: 'from-purple-500 to-pink-500' },
    { name: t.adult_solid_tumor, capacity: 25, occupied: 20, staff: 30, head: 'Ms. Ahmadia Ghalib', icon: BedDouble, color: 'from-sky-500 to-blue-500' },
    { name: t.day_surgery, capacity: 15, occupied: 10, staff: 20, head: 'Ms. Amal Alharbi', icon: Stethoscope, color: 'from-cyan-500 to-teal-500' },
    { name: t.day_infusion, capacity: 20, occupied: 12, staff: 18, head: 'Mr. Mohammed Faqihi', icon: Activity, color: 'from-fuchsia-500 to-pink-500' },
    { name: t.wound_care, capacity: 10, occupied: 5, staff: 12, head: 'Ms. Reem Mohd Alfaifi', icon: HeartPulse, color: 'from-rose-500 to-red-500' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">{t.dept_title}</h1>
          <p className="mt-1 text-slate-400">{t.dept_desc}</p>
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 start-0 pl-3 flex items-center pointer-events-none">
            <Search className={`h-4 w-4 text-slate-500 ${language === 'ar' ? 'mr-3' : ''}`} />
          </div>
          <input
            type="text"
            className={`block w-full sm:w-64 pl-10 pr-3 py-2 border border-slate-700 rounded-lg leading-5 bg-slate-900 text-slate-300 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${language === 'ar' ? 'pr-10 pl-3' : ''}`}
            placeholder={t.search_staff}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {departments.map((dept, idx) => {
          const Icon = dept.icon;
          const occupancyRate = Math.round((dept.occupied / dept.capacity) * 100);
          
          return (
            <div key={idx} className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden hover:border-slate-700 transition-colors group">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-tr ${dept.color} shadow-lg`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${occupancyRate >= 90 ? 'bg-red-500/10 text-red-400 border border-red-500/20' : occupancyRate >= 75 ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'}`}>
                    {occupancyRate}% {t.occupancy}
                  </span>
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-1">{dept.name}</h3>
                
                <div className="flex items-center text-sm text-slate-400 mb-6 gap-2">
                  <User className="w-4 h-4" />
                  <span>{t.head_nurse}: <span className="text-slate-300 font-medium">{dept.head}</span></span>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-400 flex items-center gap-1.5"><BedDouble className="w-4 h-4" /> {t.beds_available}</span>
                      <span className="text-white font-medium">{dept.capacity - dept.occupied} / {dept.capacity}</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full bg-gradient-to-r ${dept.color}`} 
                        style={{ width: `${occupancyRate}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center pt-4 border-t border-slate-800/50">
                    <span className="text-sm text-slate-400 flex items-center gap-1.5"><Users className="w-4 h-4" /> {t.total_staff}</span>
                    <span className="text-white font-medium">{dept.staff}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
