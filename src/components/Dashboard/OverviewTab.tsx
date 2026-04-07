import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { DollarSign, Users, TrendingDown, TrendingUp, Wallet, Target } from 'lucide-react';
import KPICard from './KPICard';
import type { MonthlyMetrics } from '../../types';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import { C } from '../../utils/colors';

interface Props {
  data: MonthlyMetrics[];
}

export default function OverviewTab({ data }: Props) {
  if (data.length === 0) return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <p className="text-text-secondary text-sm">No data for the selected date range.</p>
      <p className="text-text-secondary text-xs mt-1">Try adjusting or resetting your filters.</p>
    </div>
  );

  const latest = data[data.length - 1];
  const prev = data.length > 1 ? data[data.length - 2] : latest;
  const mrrChange = ((latest.mrr - prev.mrr) / prev.mrr) * 100;
  const custChange = ((latest.totalCustomers - prev.totalCustomers) / prev.totalCustomers) * 100;

  return (
    <div>
      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        <KPICard title="MRR" value={formatCurrency(latest.mrr)} change={mrrChange} changeLabel="vs last mo" icon={DollarSign} accent="primary" />
        <KPICard title="ARR" value={formatCurrency(latest.arr)} icon={Target} accent="navy" />
        <KPICard title="Customers" value={latest.totalCustomers.toString()} change={custChange} changeLabel="vs last mo" icon={Users} accent="primary" />
        <KPICard title="Logo Churn" value={formatPercent(latest.logoChurnRate)} icon={TrendingDown} accent="danger" />
        <KPICard title="Net Rev Retention" value={formatPercent(latest.netRevenueRetention)} icon={TrendingUp} accent="success" />
        <KPICard title="Cash Balance" value={formatCurrency(latest.cashBalance)} icon={Wallet} accent="navy" />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* MRR Trend */}
        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-4">Monthly Recurring Revenue</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
              <YAxis tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke={C.axis} />
              <Tooltip formatter={(v) => formatCurrency(v as number)} />
              <Area type="monotone" dataKey="mrr" stroke={C.primary} fill={C.primary} fillOpacity={0.15} strokeWidth={2} name="MRR" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Customer Growth */}
        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-4">Customer Growth</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
              <YAxis tick={{ fontSize: 11 }} stroke={C.axis} />
              <Tooltip />
              <Area type="monotone" dataKey="totalCustomers" stroke={C.purple} fill={C.purple} fillOpacity={0.15} strokeWidth={2} name="Customers" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Net New MRR Breakdown */}
        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-4">Net New MRR Breakdown</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
              <YAxis tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke={C.axis} />
              <Tooltip formatter={(v) => formatCurrency(v as number)} />
              <Legend />
              <Bar dataKey="newMRR" fill={C.primary} name="New" radius={[2, 2, 0, 0]} />
              <Bar dataKey="expansionMRR" fill={C.success} name="Expansion" radius={[2, 2, 0, 0]} />
              <Bar dataKey="churnedMRR" fill={C.danger} name="Churned" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Expenses Breakdown */}
        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-4">Monthly Expenses</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
              <YAxis tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke={C.axis} />
              <Tooltip formatter={(v) => formatCurrency(v as number)} />
              <Legend />
              <Bar dataKey="payroll" stackId="a" fill={C.purple} name="Payroll" />
              <Bar dataKey="marketing" stackId="a" fill={C.primary} name="Marketing" />
              <Bar dataKey="software" stackId="a" fill={C.cyan} name="Software" />
              <Bar dataKey="other" stackId="a" fill={C.primaryLight} name="Other" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
