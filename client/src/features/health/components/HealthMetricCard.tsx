import React, { ReactNode } from 'react';
import { Card } from '../../../components/ui/Card';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: ReactNode;
  trend?: string;
  trendType?: 'positive' | 'negative' | 'neutral';
}

export const HealthMetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  trend,
  trendType = 'neutral',
}) => {
  const trendColors = {
    positive: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    negative: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
    neutral: 'text-slate-400 bg-slate-500/10 border-slate-500/20',
  };

  return (
    <Card variant="glass" className="flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{title}</span>
          <div className="p-2.5 rounded-xl bg-surface-50 border border-white/5 text-primary-400">
            {icon}
          </div>
        </div>
        <div className="text-3xl font-extrabold text-white tracking-tight mb-1">{value}</div>
        {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
      </div>

      {trend && (
        <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
          <span className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${trendColors[trendType]}`}>
            {trend}
          </span>
        </div>
      )}
    </Card>
  );
};
