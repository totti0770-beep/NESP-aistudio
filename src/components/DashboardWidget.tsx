import React from 'react';
import { TrendingDown, TrendingUp } from 'lucide-react';

interface DashboardWidgetProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
  color: string;
  trend?: string;
  trendDirection?: 'up' | 'down';
  trendLabel?: string;
  status?: 'good' | 'warning' | 'danger';
}

export function DashboardWidget({
  title,
  value,
  icon: Icon,
  color,
  trend,
  trendDirection,
  trendLabel,
  status = 'good'
}: DashboardWidgetProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'good': return 'text-emerald-400';
      case 'warning': return 'text-orange-400';
      case 'danger': return 'text-rose-400';
      default: return 'text-emerald-400';
    }
  };

  const TrendIcon = trendDirection === 'up' ? TrendingUp : TrendingDown;

  return (
    <div className="bg-slate-900/50 backdrop-blur-xl overflow-hidden rounded-2xl border border-slate-800 relative group">
      <div className="p-5">
        <div className="flex items-center">
          <div className={`flex-shrink-0 rounded-xl p-3 bg-gradient-to-tr ${color} shadow-lg`}>
            <Icon className="h-6 w-6 text-white" aria-hidden="true" />
          </div>
          <div className="ms-5 w-0 flex-1">
            <dl>
              <dt className="text-sm font-medium text-slate-400 truncate">{title}</dt>
              <dd>
                <div className="text-2xl font-bold text-white mt-1">{value}</div>
              </dd>
            </dl>
          </div>
        </div>
      </div>
      {trend && (
        <div className="bg-slate-900/50 px-5 py-3 border-t border-slate-800 flex items-center justify-between">
          <div className="text-sm flex items-center">
            <span className={`inline-flex items-center font-medium ${getStatusColor()}`}>
              <TrendIcon className="w-4 h-4 me-1" />
              {trend}
            </span>
            {trendLabel && <span className="text-slate-500 ms-2">{trendLabel}</span>}
          </div>
        </div>
      )}
    </div>
  );
}
