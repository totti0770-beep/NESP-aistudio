import React, { useState, useEffect } from 'react';
import { ApiService, Department } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine, Legend } from 'recharts';
import { AlertCircle, TrendingDown, Users, CheckCircle } from 'lucide-react';

export function StaffingDashboard() {
  const [departments, setDepartments] = useState<Department[]>([]);

  useEffect(() => {
    ApiService.getDepartments().then(setDepartments);
  }, []);

  const chartData = [...departments].sort((a, b) => a.gap - b.gap).map(d => ({
    name: d.name,
    Current: d.currentStaff,
    Required: d.requiredStaff,
    Gap: d.gap
  }));

  const getStatusColor = (gap: number) => {
    if (gap <= -20) return 'text-rose-500';
    if (gap < 0) return 'text-amber-500';
    return 'text-emerald-500';
  };

  const getStatusBg = (gap: number) => {
    if (gap <= -20) return 'bg-rose-500/10 border-rose-500/20';
    if (gap < 0) return 'bg-amber-500/10 border-amber-500/20';
    return 'bg-emerald-500/10 border-emerald-500/20';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Staffing Planning & Gap Analysis</h2>
          <p className="text-slate-400">Monitor current staffing vs required FTEs across all departments</p>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-rose-500/20 rounded-xl flex items-center justify-center text-rose-500">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-400">Critical Shortages</p>
              <h3 className="text-2xl font-bold text-white">{departments.filter(d => d.gap <= -20).length} Depts</h3>
            </div>
          </div>
        </div>
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center text-amber-500">
              <TrendingDown className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-400">Total Staffing Gap</p>
              <h3 className="text-2xl font-bold text-white">{departments.reduce((acc, curr) => acc + curr.gap, 0).toFixed(1)} FTEs</h3>
            </div>
          </div>
        </div>
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-500">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-400">Healthy Departments</p>
              <h3 className="text-2xl font-bold text-white">{departments.filter(d => d.gap >= 0).length} Depts</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl">
        <h3 className="text-lg font-bold text-white mb-6">Staffing Gap Analysis</h3>
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" angle={-45} textAnchor="end" tick={{ fill: '#64748b', fontSize: 12 }} />
              <YAxis stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} />
              <Tooltip cursor={{ fill: '#1e293b' }} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc', borderRadius: '0.5rem' }} />
              <Legend verticalAlign="top" height={36}/>
              <ReferenceLine y={0} stroke="#475569" />
              <Bar dataKey="Current" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Required" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Gap" fill="#ef4444" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.Gap < -20 ? '#ef4444' : entry.Gap < 0 ? '#f59e0b' : '#10b981'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Details Table */}
      <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="px-6 py-4 font-medium">Department</th>
                <th className="px-6 py-4 font-medium text-center">Current Staff</th>
                <th className="px-6 py-4 font-medium text-center">Required Staff</th>
                <th className="px-6 py-4 font-medium text-center">Gap / Variance</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {[...departments].sort((a, b) => a.gap - b.gap).map((dept) => (
                <tr key={dept.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-200">{dept.name}</td>
                  <td className="px-6 py-4 text-center">{dept.currentStaff}</td>
                  <td className="px-6 py-4 text-center">{dept.requiredStaff}</td>
                  <td className={`px-6 py-4 text-center font-bold ${getStatusColor(dept.gap)}`}>{dept.gap}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusBg(dept.gap)} ${getStatusColor(dept.gap)}`}>
                      {dept.gap <= -20 ? 'Critical' : dept.gap < 0 ? 'Warning' : 'Normal'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
