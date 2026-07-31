import React from 'react';
import { Users, FileCheck, Calendar, CheckCircle, Clock, Plus, Target, ShieldCheck, GraduationCap } from 'lucide-react';
import { Language, translations } from '../i18n';

export function GovernanceDashboard({ language }: { language: Language }) {
  const t = translations[language];

  const committees = [
    { name: t.exec_council, members: 12, meetings: 24, icon: Target, color: 'from-blue-600 to-indigo-500' },
    { name: t.quality_committee, members: 8, meetings: 12, icon: ShieldCheck, color: 'from-emerald-500 to-teal-400' },
    { name: t.prof_dev_committee, members: 10, meetings: 15, icon: GraduationCap, color: 'from-purple-500 to-pink-500' },
    { name: t.safety_committee, members: 7, meetings: 10, icon: FileCheck, color: 'from-orange-500 to-amber-400' },
  ];

  const meetings = [
    { title: 'Executive Monthly Review', committee: t.exec_council, date: 'Jul 15, 2026', time: '10:00 AM', status: 'upcoming' },
    { title: 'Q2 Quality Assessment', committee: t.quality_committee, date: 'Jul 18, 2026', time: '01:00 PM', status: 'upcoming' },
    { title: 'Safety Protocol Update', committee: t.safety_committee, date: 'Jun 28, 2026', time: '09:00 AM', status: 'completed' },
  ];

  const decisions = [
    { text: 'Approved the new patient handover protocol.', date: 'Jun 25, 2026', committee: t.exec_council },
    { text: 'Mandatory infection control training for all ICUs.', date: 'Jun 20, 2026', committee: t.quality_committee },
    { text: 'Updated nurse-to-patient ratio guidelines for ER.', date: 'Jun 15, 2026', committee: t.exec_council },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">{t.gov_title}</h1>
          <p className="mt-1 text-slate-400">{t.gov_desc}</p>
        </div>
        <div>
          <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'جاري فتح نافذة الاجتماع الجديد / Opening new meeting window...' } }))} className="inline-flex items-center px-4 py-2 bg-gradient-to-tr from-blue-600 to-cyan-400 hover:from-blue-500 hover:to-cyan-300 text-white text-sm font-medium rounded-lg shadow-lg shadow-blue-500/20 transition-all gap-2">
            <Plus className="w-4 h-4" />
            {t.new_meeting}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {committees.map((committee, idx) => {
          const Icon = committee.icon;
          return (
            <div key={idx} className="bg-slate-900 rounded-2xl border border-slate-800 p-5 relative overflow-hidden group hover:border-slate-700 transition-colors cursor-pointer">
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${committee.color} opacity-10 rounded-bl-full`}></div>
              <div className="flex items-start justify-between">
                <div className={`p-3 rounded-xl bg-gradient-to-tr ${committee.color} shadow-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-semibold text-white">{committee.name}</h3>
                <div className="mt-2 flex items-center gap-4 text-sm text-slate-400">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{committee.members} {t.members}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{committee.meetings} {t.meetings}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Meetings */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden flex flex-col h-full">
          <div className="px-6 py-5 border-b border-slate-800 flex justify-between items-center">
            <h3 className="text-lg leading-6 font-semibold text-white">{t.meetings}</h3>
            <Calendar className="w-5 h-5 text-slate-500" />
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {meetings.map((meeting, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-slate-800 bg-slate-950/50 hover:bg-slate-800/50 transition-colors group flex items-start justify-between">
                <div>
                  <h4 className="text-sm font-medium text-slate-200">{meeting.title}</h4>
                  <p className="text-xs text-slate-500 mt-1">{meeting.committee}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-slate-400">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {meeting.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {meeting.time}</span>
                  </div>
                </div>
                <div>
                  {meeting.status === 'upcoming' ? (
                    <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      {t.upcoming}
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {t.completed}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decisions */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden flex flex-col h-full">
          <div className="px-6 py-5 border-b border-slate-800 flex justify-between items-center">
            <h3 className="text-lg leading-6 font-semibold text-white">{t.decisions}</h3>
            <CheckCircle className="w-5 h-5 text-slate-500" />
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {decisions.map((decision, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-slate-800 bg-slate-950/50 hover:bg-slate-800/50 transition-colors flex items-start gap-4">
                <div className="p-2 rounded-full bg-emerald-500/10 text-emerald-400 mt-1">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm text-slate-300">{decision.text}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs font-medium text-slate-500">{decision.committee}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                    <span className="text-xs text-slate-500">{decision.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
