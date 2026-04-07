import {
  AreaChart, Area, BarChart, Bar, ComposedChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { Building2, Wallet, TrendingDown, Clock } from 'lucide-react';
import KPICard from './KPICard';
import type { MonthlyMetrics, MercuryTransaction } from '../../types';
import { formatCurrency, formatCurrencyFull } from '../../utils/formatters';
import { C } from '../../utils/colors';

interface Props {
  data: MonthlyMetrics[];
  transactions: MercuryTransaction[];
}

export default function CashTab({ data, transactions }: Props) {
  if (data.length === 0) return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <p className="text-text-secondary text-sm">No data for the selected date range.</p>
      <p className="text-text-secondary text-xs mt-1">Try adjusting or resetting your filters.</p>
    </div>
  );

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
              <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
              <YAxis tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke={C.axis} />
              <Tooltip formatter={(v) => formatCurrency(v as number)} />
              <Area type="monotone" dataKey="cashBalance" stroke={C.primary} fill={C.primary} fillOpacity={0.15} strokeWidth={2} name="Cash Balance" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-4">Monthly Burn Rate</h3>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
              <YAxis tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke={C.axis} />
              <Tooltip formatter={(v) => formatCurrency(v as number)} />
              <Legend />
              <Bar dataKey="burnRate" fill={C.danger} name="Burn Rate" radius={[4, 4, 0, 0]} />
              <Line type="monotone" dataKey="mrr" stroke={C.primary} strokeWidth={2} dot={false} name="MRR (Revenue)" />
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
              <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
              <YAxis tickFormatter={v => formatCurrency(v)} tick={{ fontSize: 11 }} stroke={C.axis} />
              <Tooltip formatter={(v) => formatCurrency(v as number)} />
              <Legend />
              <Area type="monotone" dataKey="mrr" stroke={C.success} fill={C.success} fillOpacity={0.1} strokeWidth={2} name="Revenue (MRR)" />
              <Area type="monotone" dataKey="totalExpenses" stroke={C.danger} fill={C.danger} fillOpacity={0.1} strokeWidth={2} name="Expenses" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-text mb-4">Runway (Months)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={C.axis} />
              <YAxis tick={{ fontSize: 11 }} stroke={C.axis} />
              <Tooltip formatter={(v) => `${v} months`} />
              <Bar dataKey="runway" fill={C.purple} name="Runway (months)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Transactions Table */}
      <div className="bg-white rounded-xl border border-border p-5">
        <h3 className="text-sm font-semibold text-text mb-4">Recent Mercury Transactions</h3>
        {recentTxns.length === 0 ? (
          <p className="text-sm text-text-secondary text-center py-8">No transactions for the selected filters.</p>
        ) : (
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
        )}
      </div>
    </div>
  );
}
