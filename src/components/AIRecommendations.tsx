import React from 'react';
import { Sparkles, AlertTriangle, TrendingUp, Info } from 'lucide-react';

export function AIRecommendations() {
  const recommendations = [
    {
      id: 1,
      type: 'critical',
      icon: AlertTriangle,
      title: 'Critical Shortage in OPD',
      desc: 'The Outpatient Department is currently running with a severe gap of 59 FTEs. This shortage may impact patient care quality and increase waiting times. Recommend immediate resource allocation.',
      color: 'text-rose-500',
      bg: 'bg-rose-500/10 border-rose-500/20'
    },
    {
      id: 2,
      type: 'warning',
      icon: TrendingUp,
      title: 'Hematology Staffing Reinforcement',
      desc: 'Hematology requires staffing reinforcement to meet the required 45.8 FTEs (current gap: 22.8). Consider opening internal transfer requests or new hiring campaigns.',
      color: 'text-amber-500',
      bg: 'bg-amber-500/10 border-amber-500/20'
    },
    {
      id: 3,
      type: 'info',
      icon: Sparkles,
      title: 'Saudization Target Exceeded',
      desc: 'The current Saudization rate is 85.94%, which is above the target. Excellent progress in nationalization efforts.',
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10 border-emerald-500/20'
    }
  ];

  return (
    <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl h-full flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">AI Insights & Recommendations</h3>
          <p className="text-xs text-slate-400">Automated analysis of workforce data</p>
        </div>
      </div>

      <div className="space-y-4 flex-1 overflow-y-auto custom-scrollbar pr-2">
        {recommendations.map(rec => (
          <div key={rec.id} className={`p-4 rounded-xl border ${rec.bg} flex gap-4`}>
            <div className={`shrink-0 ${rec.color}`}>
              <rec.icon className="w-5 h-5" />
            </div>
            <div>
              <h4 className={`text-sm font-bold mb-1 ${rec.color}`}>{rec.title}</h4>
              <p className="text-sm text-slate-300 leading-relaxed">{rec.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
