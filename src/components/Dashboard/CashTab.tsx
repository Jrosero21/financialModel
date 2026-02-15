import {
  AreaChart, Area, BarChart, Bar, ComposedChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { Building2, Wallet, TrendingDown, Clock } from 'lucide-react';
import KPICard from './KPICard';
import type { MonthlyMetrics } from '../../types';
import { formatCurrency, formatCurrencyFull } from '../../utils/formatters';
import { transactions } from '../../data/mockData';

interface Props {
  data: MonthlyMetrics[];
}

export default function CashTab({ data }: Props) {
  if (data.length === 0) return <p className="text-text-secondary">No data for selected filters.</p>;

  const latest = data[data.length - 1];
  const prev = data.length > 1 ? data[data.length - 2] : latest;
  const cashChange = ((latest.cashBalance - prev.cashBalance) / Math.abs(prev.cashBalance)) * 100;

  const recentTxns = transactions.slice(0, 15);

  return (
    <div>
      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KPICard title="Cash Balance" value={formatCurrency(latest.cashBalance)} change={cashChange} changeLabel="vs last mo" icon={Wallet} accent="primary" />
        <KPICard title="Monthly Burn" value={formatCurrency(latest.burnRate)} icon={TrendingDown} accent={latest.burnRate > 0 ? 'danger' : 'success'} />
        <KPICard title="Runway" value={`${latest.runway} mo`} icon={Clock} accent={latest.runway > 12 ? 'success' : 'danger'} />
        <KPICard title="Monthly Expenses" value={formatCurrency(latest.totalExpenses)} icon={Building2} accent="navy" />
      </div>

      {/* Cash Balance & Burn */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-4">Cash Balance (Mercury)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#64748B" />
              <YAxis tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke="#64748B" />
              <Tooltip formatter={(v) => formatCurrency(v as number)} />
              <Area type="monotone" dataKey="cashBalance" stroke="#6366F1" fill="#6366F1" fillOpacity={0.15} strokeWidth={2} name="Cash Balance" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-4">Monthly Burn Rate</h3>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#64748B" />
              <YAxis tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke="#64748B" />
              <Tooltip formatter={(v) => formatCurrency(v as number)} />
              <Legend />
              <Bar dataKey="burnRate" fill="#EF4444" name="Burn Rate" radius={[4, 4, 0, 0]} />
              <Line type="monotone" dataKey="mrr" stroke="#6366F1" strokeWidth={2} dot={false} name="MRR (Revenue)" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Revenue vs Expenses & Runway */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-4">Revenue vs Expenses</h3>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#64748B" />
              <YAxis tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke="#64748B" />
              <Tooltip formatter={(v) => formatCurrency(v as number)} />
              <Legend />
              <Area type="monotone" dataKey="mrr" stroke="#10B981" fill="#10B981" fillOpacity={0.1} strokeWidth={2} name="Revenue (MRR)" />
              <Area type="monotone" dataKey="totalExpenses" stroke="#EF4444" fill="#EF4444" fillOpacity={0.1} strokeWidth={2} name="Expenses" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-4">Runway (Months)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#64748B" />
              <YAxis tick={{ fontSize: 11 }} stroke="#64748B" />
              <Tooltip formatter={(v) => `${v} months`} />
              <Bar dataKey="runway" fill="#8B5CF6" name="Runway (months)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Transactions Table */}
      <div className="bg-white rounded-xl border border-border p-5">
        <h3 className="text-sm font-semibold text-text mb-4">Recent Mercury Transactions</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 text-xs font-semibold text-text-secondary uppercase">Date</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-text-secondary uppercase">Description</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-text-secondary uppercase">Category</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-text-secondary uppercase">Account</th>
                <th className="text-right py-2 px-3 text-xs font-semibold text-text-secondary uppercase">Amount</th>
              </tr>
            </thead>
            <tbody>
              {recentTxns.map(txn => (
                <tr key={txn.id} className="border-b border-border/50 hover:bg-offwhite transition-colors">
                  <td className="py-2.5 px-3 text-text">{txn.date}</td>
                  <td className="py-2.5 px-3 text-text">{txn.description}</td>
                  <td className="py-2.5 px-3">
                    <span className="px-2 py-0.5 bg-offwhite rounded text-xs text-text-secondary">{txn.category}</span>
                  </td>
                  <td className="py-2.5 px-3 text-text-secondary">{txn.account}</td>
                  <td className={`py-2.5 px-3 text-right font-medium ${txn.amount >= 0 ? 'text-success' : 'text-danger'}`}>
                    {txn.amount >= 0 ? '+' : ''}{formatCurrencyFull(txn.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
