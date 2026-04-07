import {
  AreaChart, Area, BarChart, Bar, ComposedChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { DollarSign, CreditCard, TrendingUp, Layers } from 'lucide-react';
import KPICard from './KPICard';
import type { MonthlyMetrics, StripeSubscription } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import { C } from '../../utils/colors';

interface Props {
  data: MonthlyMetrics[];
  subscriptions: StripeSubscription[];
}

export default function RevenueTab({ data, subscriptions }: Props) {
  if (data.length === 0) return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <p className="text-text-secondary text-sm">No data for the selected date range.</p>
      <p className="text-text-secondary text-xs mt-1">Try adjusting or resetting your filters.</p>
    </div>
  );

  const latest = data[data.length - 1];
  const prev = data.length > 1 ? data[data.length - 2] : latest;
  const mrrChange = ((latest.mrr - prev.mrr) / prev.mrr) * 100;
  const totalRevenue = data.reduce((s, d) => s + d.mrr, 0);

  // Plan breakdown from filtered subscriptions
  const planBreakdown = subscriptions
    .filter(s => s.status === 'active')
    .reduce((acc, s) => {
      acc[s.plan] = (acc[s.plan] || 0) + s.mrr;
      return acc;
    }, {} as Record<string, number>);

  const planData = Object.entries(planBreakdown).map(([plan, mrr]) => ({ plan, mrr }));

  // Status breakdown from filtered subscriptions
  const statusCounts = subscriptions.reduce((acc, s) => {
    acc[s.status] = (acc[s.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const totalSubs = subscriptions.length;

  return (
    <div>
      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KPICard title="MRR" value={formatCurrency(latest.mrr)} change={mrrChange} changeLabel="vs last mo" icon={DollarSign} accent="primary" />
        <KPICard title="ARR" value={formatCurrency(latest.arr)} icon={CreditCard} accent="navy" />
        <KPICard title="Net New MRR" value={formatCurrency(latest.netNewMRR)} icon={TrendingUp} accent={latest.netNewMRR > 0 ? 'success' : 'danger'} />
        <KPICard title="Total Revenue (Period)" value={formatCurrency(totalRevenue)} icon={Layers} accent="primary" />
      </div>

      {/* MRR & ARR */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-4">MRR Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
              <YAxis tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke={C.axis} />
              <Tooltip formatter={(v) => formatCurrency(v as number)} />
              <Area type="monotone" dataKey="mrr" stroke={C.primary} fill={C.primary} fillOpacity={0.15} strokeWidth={2} name="MRR" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-4">ARR Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
              <YAxis tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke={C.axis} />
              <Tooltip formatter={(v) => formatCurrency(v as number)} />
              <Area type="monotone" dataKey="arr" stroke={C.purple} fill={C.purple} fillOpacity={0.15} strokeWidth={2} name="ARR" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Revenue Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-4">MRR by Plan (Active Stripe Subs)</h3>
          {planData.length === 0 ? (
            <p className="text-sm text-text-secondary text-center py-8">No active subscriptions for the selected filters.</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={planData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
                <XAxis type="number" tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke={C.axis} />
                <YAxis type="category" dataKey="plan" tick={{ fontSize: 11 }} stroke={C.axis} width={80} />
                <Tooltip formatter={(v) => formatCurrency(v as number)} />
                <Bar dataKey="mrr" fill={C.primary} name="MRR" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-4">Subscription Status</h3>
          {totalSubs === 0 ? (
            <p className="text-sm text-text-secondary text-center py-8">No subscriptions for the selected filters.</p>
          ) : (
            <div className="space-y-4 mt-6">
              {Object.entries(statusCounts).map(([status, count]) => {
                const pct = (count / totalSubs) * 100;
                const colors: Record<string, string> = {
                  active: 'bg-success',
                  canceled: 'bg-danger',
                  past_due: 'bg-warning',
                  trialing: 'bg-primary',
                };
                return (
                  <div key={status}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="capitalize text-text">{status.replace('_', ' ')}</span>
                      <span className="text-text-secondary">{count} ({pct.toFixed(1)}%)</span>
                    </div>
                    <div className="w-full h-2 bg-offwhite rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${colors[status] || 'bg-primary'}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Net New MRR Components */}
      <div className="bg-white rounded-xl border border-border p-5">
        <h3 className="text-sm font-semibold text-text mb-4">Net New MRR Components</h3>
        <ResponsiveContainer width="100%" height={280}>
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
            <YAxis tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke={C.axis} />
            <Tooltip formatter={(v) => formatCurrency(v as number)} />
            <Legend />
            <Bar dataKey="newMRR" fill={C.primary} name="New" radius={[2, 2, 0, 0]} />
            <Bar dataKey="expansionMRR" fill={C.success} name="Expansion" radius={[2, 2, 0, 0]} />
            <Bar dataKey="churnedMRR" fill={C.danger} name="Churned" radius={[2, 2, 0, 0]} />
            <Line type="monotone" dataKey="netNewMRR" stroke={C.purple} strokeWidth={2} dot={false} name="Net New" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
