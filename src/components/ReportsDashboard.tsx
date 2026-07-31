import React from 'react';
import { FileText, Download, TrendingDown, Users, Landmark, Activity } from 'lucide-react';

export function ReportsDashboard() {
  const reports = [
    { title: 'Workforce Report', desc: 'Detailed list of all active employees and their data.', icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10 border-blue-500/20' },
    { title: 'Staffing Needs Report', desc: 'Breakdown of FTE gaps and requirements by department.', icon: Activity, color: 'text-rose-500', bg: 'bg-rose-500/10 border-rose-500/20' },
    { title: 'Saudization Report', desc: 'Saudization metrics aligned with Nitaqat regulations.', icon: Landmark, color: 'text-emerald-500', bg: 'bg-emerald-500/10 border-emerald-500/20' },
    { title: 'Turnover & Mobility Report', desc: 'Analysis of resignations, transfers, and end of service.', icon: TrendingDown, color: 'text-amber-500', bg: 'bg-amber-500/10 border-amber-500/20' },
    { title: 'Executive Dashboard Summary', desc: 'High-level KPIs for hospital leadership.', icon: FileText, color: 'text-purple-500', bg: 'bg-purple-500/10 border-purple-500/20' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Reports & Analytics</h2>
          <p className="text-slate-400">Generate, view, and export standard workforce reports</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map((report, idx) => (
          <div key={idx} className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl flex flex-col h-full hover:bg-slate-800/50 transition-colors">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${report.bg} ${report.color} mb-4`}>
              <report.icon className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">{report.title}</h3>
            <p className="text-slate-400 text-sm mb-6 flex-1">{report.desc}</p>
            
            <div className="flex gap-3 mt-auto">
              <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'جاري فتح التقرير / Opening report...' } }))} className="flex-1 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-slate-700 flex items-center justify-center gap-2">
                <FileText className="w-4 h-4" /> View
              </button>
              <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'جاري تصدير التقرير / Exporting report...' } }))} className="flex-1 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20">
                <Download className="w-4 h-4" /> Excel
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
