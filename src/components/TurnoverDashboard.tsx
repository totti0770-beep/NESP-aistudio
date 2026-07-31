import React, { useState, useEffect } from 'react';
import { ApiService } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingDown, UserMinus, FileClock } from 'lucide-react';

export function TurnoverDashboard() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    ApiService.getDashboardStats().then(setStats);
  }, []);

  if (!stats) return null;

  const data = [
    { name: 'Resignations', value: stats.resignations, color: '#ef4444' },
    { name: 'Transfers', value: stats.transfers, color: '#f59e0b' },
    { name: 'End of Service', value: stats.endOfService, color: '#3b82f6' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Turnover & Mobility</h2>
          <p className="text-slate-400">Track staff departures, transfers, and retentions</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-rose-500/20 rounded-xl flex items-center justify-center text-rose-500">
              <UserMinus className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-400">Resignations (YTD)</p>
              <h3 className="text-2xl font-bold text-white">{stats.resignations}</h3>
            </div>
          </div>
        </div>
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center text-amber-500">
              <TrendingDown className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-400">Transfers (YTD)</p>
              <h3 className="text-2xl font-bold text-white">{stats.transfers}</h3>
            </div>
          </div>
        </div>
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center text-blue-500">
              <FileClock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-400">End of Service (YTD)</p>
              <h3 className="text-2xl font-bold text-white">{stats.endOfService}</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl">
        <h3 className="text-lg font-bold text-white mb-6">Turnover Breakdown</h3>
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} />
              <YAxis stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} />
              <Tooltip cursor={{ fill: '#1e293b' }} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc', borderRadius: '0.5rem' }} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
