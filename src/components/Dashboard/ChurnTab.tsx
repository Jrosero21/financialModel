import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { TrendingDown, Users, DollarSign, AlertTriangle } from 'lucide-react';
import KPICard from './KPICard';
import type { MonthlyMetrics } from '../../types';
import { formatPercent, formatCurrency } from '../../utils/formatters';
import { C } from '../../utils/colors';

interface Props {
  data: MonthlyMetrics[];
}

export default function ChurnTab({ data }: Props) {
  if (data.length === 0) return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <p className="text-text-secondary text-sm">No data for the selected date range.</p>
      <p className="text-text-secondary text-xs mt-1">Try adjusting or resetting your filters.</p>
    </div>
  );

  const latest = data[data.length - 1];
  const avgLogoChurn = data.reduce((s, d) => s + d.logoChurnRate, 0) / data.length;
  const avgRevChurn = data.reduce((s, d) => s + d.revenueChurnRate, 0) / data.length;
  const totalChurnedCustomers = data.reduce((s, d) => s + d.churnedCustomers, 0);
  const totalChurnedMRR = data.reduce((s, d) => s + d.churnedMRR, 0);

  return (
    <div>
      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KPICard title="Logo Churn Rate" value={formatPercent(latest.logoChurnRate)} icon={Users} accent="danger" />
        <KPICard title="Revenue Churn Rate" value={formatPercent(latest.revenueChurnRate)} icon={DollarSign} accent="danger" />
        <KPICard title="Churned Customers (Period)" value={totalChurnedCustomers.toString()} icon={TrendingDown} accent="danger" />
        <KPICard title="Churned MRR (Period)" value={formatCurrency(totalChurnedMRR)} icon={AlertTriangle} accent="danger" />
      </div>

      {/* Logo vs Revenue Churn */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-1">Logo Churn Rate (Monthly)</h3>
          <p className="text-xs text-text-secondary mb-4">
            Avg: {formatPercent(avgLogoChurn)} | Customers lost as % of starting total
          </p>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
              <YAxis tickFormatter={v => `${v}%`} tick={{ fontSize: 11 }} stroke={C.axis} />
              <Tooltip formatter={(v) => formatPercent(v as number)} />
              <Area type="monotone" dataKey="logoChurnRate" stroke={C.danger} fill={C.danger} fillOpacity={0.1} strokeWidth={2} name="Logo Churn %" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-1">Revenue Churn Rate (Monthly)</h3>
          <p className="text-xs text-text-secondary mb-4">
            Avg: {formatPercent(avgRevChurn)} | Revenue lost as % of starting MRR
          </p>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
              <YAxis tickFormatter={v => `${v}%`} tick={{ fontSize: 11 }} stroke={C.axis} />
              <Tooltip formatter={(v) => formatPercent(v as number)} />
              <Area type="monotone" dataKey="revenueChurnRate" stroke={C.warning} fill={C.warning} fillOpacity={0.1} strokeWidth={2} name="Rev Churn %" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Retention Rates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-4">Net vs Gross Revenue Retention</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
              <YAxis tickFormatter={v => `${v}%`} tick={{ fontSize: 11 }} stroke={C.axis} domain={['auto', 'auto']} />
              <Tooltip formatter={(v) => formatPercent(v as number)} />
              <Legend />
              <Line type="monotone" dataKey="netRevenueRetention" stroke={C.primary} strokeWidth={2} dot={false} name="Net Revenue Retention" />
              <Line type="monotone" dataKey="grossRevenueRetention" stroke={C.purple} strokeWidth={2} dot={false} name="Gross Revenue Retention" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-4">Churned Customers vs New Customers</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
              <YAxis tick={{ fontSize: 11 }} stroke={C.axis} />
              <Tooltip />
              <Legend />
              <Bar dataKey="newCustomers" fill={C.success} name="New Customers" radius={[2, 2, 0, 0]} />
              <Bar dataKey="churnedCustomers" fill={C.danger} name="Churned Customers" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Churned MRR */}
      <div className="bg-white rounded-xl border border-border p-5">
        <h3 className="text-sm font-semibold text-text mb-4">Churned MRR vs Contraction MRR</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
            <YAxis tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke={C.axis} />
            <Tooltip formatter={(v) => formatCurrency(v as number)} />
            <Legend />
            <Bar dataKey="churnedMRR" fill={C.danger} name="Churned MRR" radius={[2, 2, 0, 0]} />
            <Bar dataKey="contractionMRR" fill={C.warning} name="Contraction MRR" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
