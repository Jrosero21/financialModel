import type { LucideIcon } from 'lucide-react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
  accent?: 'primary' | 'success' | 'danger' | 'navy';
  /** For lower-is-better metrics (e.g. CAC, churn): a negative change is good */
  invertChange?: boolean;
}

export default function KPICard({ title, value, change, changeLabel, icon: Icon, accent = 'primary', invertChange = false }: KPICardProps) {
  const accentClasses = {
    primary: 'bg-primary/10 text-primary',
    success: 'bg-success/10 text-success',
    danger: 'bg-danger/10 text-danger',
    navy: 'bg-navy/10 text-navy',
  };

  return (
    <div className="bg-white rounded-xl border border-border p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs font-medium text-text-secondary uppercase tracking-wide">{title}</p>
          <p className="text-2xl font-bold text-text mt-1">{value}</p>
          {change !== undefined && (
            <div className="flex items-center gap-1 mt-2">
              {(() => {
                const isGood = invertChange ? change <= 0 : change >= 0;
                return isGood
                  ? <TrendingUp className="w-3 h-3 text-success" />
                  : <TrendingDown className="w-3 h-3 text-danger" />;
              })()}
              <span className={`text-xs font-medium ${(invertChange ? change <= 0 : change >= 0) ? 'text-success' : 'text-danger'}`}>
                {change >= 0 ? '+' : ''}{change.toFixed(1)}%
              </span>
              {changeLabel && (
                <span className="text-xs text-text-secondary ml-1">{changeLabel}</span>
              )}
            </div>
          )}
        </div>
        <div className={`p-2.5 rounded-lg ${accentClasses[accent]}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}
