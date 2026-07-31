import React, { useState, useEffect } from 'react';
import { ApiService } from '../services/api';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Users, Landmark } from 'lucide-react';

export function SaudizationDashboard() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    ApiService.getDashboardStats().then(setStats);
  }, []);

  if (!stats) return null;

  const data = [
    { name: 'Saudi', value: stats.saudis, color: '#10b981' },
    { name: 'Non-Saudi', value: stats.nonSaudis, color: '#3b82f6' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Saudization (Nitaqat)</h2>
          <p className="text-slate-400">Monitor Saudization percentages and workforce distribution</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1 space-y-6">
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-slate-400">Saudization Rate</h3>
              <Landmark className="w-5 h-5 text-emerald-500" />
            </div>
            <div className="text-3xl font-bold text-white">{stats.saudizationRate}%</div>
            <div className="mt-2 text-sm text-emerald-400">Above Target (85%)</div>
          </div>
          
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-slate-400">Total Workforce</h3>
              <Users className="w-5 h-5 text-blue-500" />
            </div>
            <div className="text-3xl font-bold text-white">{stats.totalWorkforce}</div>
            <div className="mt-2 text-sm text-slate-400">Active Employees</div>
          </div>
        </div>

        <div className="md:col-span-3 bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-white mb-6">Workforce Distribution</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc', borderRadius: '0.5rem' }}
                />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
