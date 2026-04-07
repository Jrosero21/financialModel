import {
  LineChart, Line, BarChart, Bar, ComposedChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { DollarSign, Target, TrendingDown, Users } from 'lucide-react';
import KPICard from './KPICard';
import type { MonthlyMetrics } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import { C } from '../../utils/colors';

interface Props {
  data: MonthlyMetrics[];
}

export default function CACTab({ data }: Props) {
  if (data.length === 0) return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <p className="text-text-secondary text-sm">No data for the selected date range.</p>
      <p className="text-text-secondary text-xs mt-1">Try adjusting or resetting your filters.</p>
    </div>
  );

  const latest = data[data.length - 1];
  const prev = data.length > 1 ? data[data.length - 2] : latest;
  const cacChange = ((latest.cac - prev.cac) / prev.cac) * 100;
  const avgCAC = data.reduce((s, d) => s + d.cac, 0) / data.length;
  const totalMarketing = data.reduce((s, d) => s + d.marketing, 0);
  const totalNewCustomers = data.reduce((s, d) => s + d.newCustomers, 0);

  // CAC Payback in months: CAC / ARPU
  const cacPayback = latest.arpu > 0 ? latest.cac / latest.arpu : 0;

  // Derived: marketing efficiency
  const efficiencyData = data.map(d => ({
    ...d,
    marketingPerCustomer: d.newCustomers > 0 ? Math.round(d.marketing / d.newCustomers) : 0,
    cacPaybackMonths: d.arpu > 0 ? Math.round((d.cac / d.arpu) * 10) / 10 : 0,
  }));

  return (
    <div>
      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KPICard title="Current CAC" value={formatCurrency(latest.cac)} change={cacChange} changeLabel="vs last mo" icon={DollarSign} accent={cacChange < 0 ? 'success' : 'danger'} invertChange />
        <KPICard title="Avg CAC (Period)" value={formatCurrency(avgCAC)} icon={Target} accent="navy" />
        <KPICard title="CAC Payback" value={`${cacPayback.toFixed(1)} mo`} icon={TrendingDown} accent={cacPayback < 12 ? 'success' : 'danger'} />
        <KPICard title="New Customers (Period)" value={totalNewCustomers.toString()} icon={Users} accent="primary" />
      </div>

      {/* CAC Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-1">Customer Acquisition Cost Trend</h3>
          <p className="text-xs text-text-secondary mb-4">Average: {formatCurrency(avgCAC)} | Lower is better</p>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
              <YAxis tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke={C.axis} />
              <Tooltip formatter={(v) => formatCurrency(v as number)} />
              <Area type="monotone" dataKey="cac" fill={C.danger} fillOpacity={0.08} stroke="none" />
              <Line type="monotone" dataKey="cac" stroke={C.danger} strokeWidth={2} dot={false} name="CAC" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-1">CAC Payback Period</h3>
          <p className="text-xs text-text-secondary mb-4">Months to recover acquisition cost | Target: &lt;12 months</p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={efficiencyData}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
              <YAxis tickFormatter={v => `${v}mo`} tick={{ fontSize: 11 }} stroke={C.axis} />
              <Tooltip formatter={(v) => `${v} months`} />
              <Bar dataKey="cacPaybackMonths" fill={C.primary} name="Payback Months" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Marketing Spend vs New Customers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-4">Marketing Spend vs New Customers</h3>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
              <YAxis yAxisId="left" tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke={C.axis} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} stroke={C.axis} />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="marketing" fill={C.purple} name="Marketing Spend" radius={[2, 2, 0, 0]} />
              <Line yAxisId="right" type="monotone" dataKey="newCustomers" stroke={C.primary} strokeWidth={2} name="New Customers" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-1">Marketing Cost Per Customer</h3>
          <p className="text-xs text-text-secondary mb-4">Total marketing: {formatCurrency(totalMarketing)}</p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={efficiencyData}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
              <YAxis tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke={C.axis} />
              <Tooltip formatter={(v) => formatCurrency(v as number)} />
              <Bar dataKey="marketingPerCustomer" fill={C.cyan} name="Cost per Customer" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* LTV vs CAC */}
      <div className="bg-white rounded-xl border border-border p-5">
        <h3 className="text-sm font-semibold text-text mb-4">LTV vs CAC Comparison</h3>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
            <YAxis tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke={C.axis} />
            <Tooltip formatter={(v) => formatCurrency(v as number)} />
            <Legend />
            <Line type="monotone" dataKey="ltv" stroke={C.primary} strokeWidth={2} dot={false} name="LTV" />
            <Line type="monotone" dataKey="cac" stroke={C.danger} strokeWidth={2} dot={false} name="CAC" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
