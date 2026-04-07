import {
  AreaChart, Area, BarChart, Bar, ComposedChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { TrendingUp, DollarSign, Zap, ArrowUpRight } from 'lucide-react';
import KPICard from './KPICard';
import type { MonthlyMetrics } from '../../types';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import { C } from '../../utils/colors';

interface Props {
  data: MonthlyMetrics[];
}

export default function ExpansionTab({ data }: Props) {
  if (data.length === 0) return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <p className="text-text-secondary text-sm">No data for the selected date range.</p>
      <p className="text-text-secondary text-xs mt-1">Try adjusting or resetting your filters.</p>
    </div>
  );

  const latest = data[data.length - 1];
  const totalExpansion = data.reduce((s, d) => s + d.expansionMRR, 0);
  const avgExpansionRate = data.reduce((s, d) => s + d.expansionRate, 0) / data.length;
  const prev = data.length > 1 ? data[data.length - 2] : latest;
  const expChange = ((latest.expansionMRR - prev.expansionMRR) / prev.expansionMRR) * 100;

  return (
    <div>
      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KPICard title="Expansion MRR" value={formatCurrency(latest.expansionMRR)} change={expChange} changeLabel="vs last mo" icon={TrendingUp} accent="success" />
        <KPICard title="Total Expansion (Period)" value={formatCurrency(totalExpansion)} icon={DollarSign} accent="primary" />
        <KPICard title="Expansion Rate" value={formatPercent(latest.expansionRate)} icon={Zap} accent="primary" />
        <KPICard title="Net Revenue Retention" value={formatPercent(latest.netRevenueRetention)} icon={ArrowUpRight} accent="success" />
      </div>

      {/* Expansion Revenue Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-4">Expansion MRR Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
              <YAxis tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke={C.axis} />
              <Tooltip formatter={(v) => formatCurrency(v as number)} />
              <Area type="monotone" dataKey="expansionMRR" stroke={C.success} fill={C.success} fillOpacity={0.15} strokeWidth={2} name="Expansion MRR" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-1">Expansion Rate</h3>
          <p className="text-xs text-text-secondary mb-4">Avg: {formatPercent(avgExpansionRate)} | Expansion as % of starting MRR</p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
              <YAxis tickFormatter={v => `${v}%`} tick={{ fontSize: 11 }} stroke={C.axis} />
              <Tooltip formatter={(v) => formatPercent(v as number)} />
              <Bar dataKey="expansionRate" fill={C.primary} name="Expansion Rate %" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Expansion vs Contraction */}
      <div className="bg-white rounded-xl border border-border p-5 mb-6">
        <h3 className="text-sm font-semibold text-text mb-4">Expansion vs Contraction MRR</h3>
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
            <YAxis tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke={C.axis} />
            <Tooltip formatter={(v) => formatCurrency(v as number)} />
            <Legend />
            <Bar dataKey="expansionMRR" fill={C.success} name="Expansion" radius={[2, 2, 0, 0]} />
            <Bar dataKey="contractionMRR" fill={C.danger} name="Contraction" radius={[2, 2, 0, 0]} />
            <Line type="monotone" dataKey="netNewMRR" stroke={C.primary} strokeWidth={2} dot={false} name="Net New MRR" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* MRR Movement Components */}
      <div className="bg-white rounded-xl border border-border p-5">
        <h3 className="text-sm font-semibold text-text mb-4">MRR Movement Components</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
            <YAxis tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke={C.axis} />
            <Tooltip formatter={(v) => formatCurrency(v as number)} />
            <Legend />
            <Bar dataKey="newMRR" fill={C.primary} name="New MRR" radius={[2, 2, 0, 0]} />
            <Bar dataKey="expansionMRR" fill={C.success} name="Expansion" radius={[2, 2, 0, 0]} />
            <Bar dataKey="contractionMRR" fill={C.warning} name="Contraction" radius={[2, 2, 0, 0]} />
            <Bar dataKey="churnedMRR" fill={C.danger} name="Churned" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
