import {
  LineChart, Line, BarChart, Bar, ComposedChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { Users, DollarSign, Target, TrendingUp } from 'lucide-react';
import KPICard from './KPICard';
import type { MonthlyMetrics } from '../../types';
import { formatCurrency } from '../../utils/formatters';

interface Props {
  data: MonthlyMetrics[];
}

export default function LTVTab({ data }: Props) {
  if (data.length === 0) return <p className="text-text-secondary">No data for selected filters.</p>;

  const latest = data[data.length - 1];
  const prev = data.length > 1 ? data[data.length - 2] : latest;
  const ltvChange = ((latest.ltv - prev.ltv) / prev.ltv) * 100;
  const avgLTV = data.reduce((s, d) => s + d.ltv, 0) / data.length;

  return (
    <div>
      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KPICard title="Current LTV" value={formatCurrency(latest.ltv)} change={ltvChange} changeLabel="vs last mo" icon={Users} accent="primary" />
        <KPICard title="Current CAC" value={formatCurrency(latest.cac)} icon={DollarSign} accent="navy" />
        <KPICard title="LTV:CAC Ratio" value={`${latest.ltvCacRatio}x`} icon={Target} accent={latest.ltvCacRatio >= 3 ? 'success' : 'danger'} />
        <KPICard title="ARPU" value={formatCurrency(latest.arpu)} icon={TrendingUp} accent="primary" />
      </div>

      {/* LTV Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-1">Lifetime Value Trend</h3>
          <p className="text-xs text-text-secondary mb-4">Average LTV: {formatCurrency(avgLTV)}</p>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#64748B" />
              <YAxis tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke="#64748B" />
              <Tooltip formatter={(v) => formatCurrency(v as number)} />
              <Area type="monotone" dataKey="ltv" fill="#6366F1" fillOpacity={0.1} stroke="none" />
              <Line type="monotone" dataKey="ltv" stroke="#6366F1" strokeWidth={2} dot={false} name="LTV" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-1">LTV:CAC Ratio</h3>
          <p className="text-xs text-text-secondary mb-4">Target: 3x+ | Below 3x indicates poor unit economics</p>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#64748B" />
              <YAxis tickFormatter={v => `${v}x`} tick={{ fontSize: 11 }} stroke="#64748B" />
              <Tooltip formatter={(v) => `${v}x`} />
              <Bar dataKey="ltvCacRatio" fill="#6366F1" name="LTV:CAC" radius={[4, 4, 0, 0]} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* LTV vs CAC */}
      <div className="bg-white rounded-xl border border-border p-5 mb-6">
        <h3 className="text-sm font-semibold text-text mb-4">LTV vs CAC Over Time</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#64748B" />
            <YAxis tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke="#64748B" />
            <Tooltip formatter={(v) => formatCurrency(v as number)} />
            <Legend />
            <Line type="monotone" dataKey="ltv" stroke="#6366F1" strokeWidth={2} dot={false} name="LTV" />
            <Line type="monotone" dataKey="cac" stroke="#EF4444" strokeWidth={2} dot={false} name="CAC" />
            <Line type="monotone" dataKey="arpu" stroke="#8B5CF6" strokeWidth={2} dot={false} name="ARPU" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* ARPU Trend */}
      <div className="bg-white rounded-xl border border-border p-5">
        <h3 className="text-sm font-semibold text-text mb-4">Average Revenue Per User (ARPU)</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#64748B" />
            <YAxis tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke="#64748B" />
            <Tooltip formatter={(v) => formatCurrency(v as number)} />
            <Bar dataKey="arpu" fill="#8B5CF6" name="ARPU" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
