import { useState, useMemo, useCallback } from 'react';
import type { FilterState, DateRangePreset, MonthlyMetrics, StripeSubscription, MercuryTransaction } from '../types';
import { monthlyMetrics, subscriptions, transactions, DATA_START_DATE } from '../data/mockData';

const defaultFilters: FilterState = {
  dateRange: { start: DATA_START_DATE, end: '2025-12' },
  product: 'all',
  plan: 'all',
  source: 'all',
};

export function useFilters() {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [activePreset, setActivePreset] = useState<DateRangePreset | null>('all');

  const setDateRange = useCallback((start: string, end: string) => {
    setActivePreset(null); // manual date change deselects any preset
    setFilters(prev => ({ ...prev, dateRange: { start, end } }));
  }, []);

  const setDatePreset = useCallback((preset: DateRangePreset) => {
    const now = new Date();
    let start: Date;

    switch (preset) {
      case '3m':
        start = new Date(now.getFullYear(), now.getMonth() - 3, 1);
        break;
      case '6m':
        start = new Date(now.getFullYear(), now.getMonth() - 6, 1);
        break;
      case '12m':
        start = new Date(now.getFullYear(), now.getMonth() - 12, 1);
        break;
      case 'ytd':
        start = new Date(now.getFullYear(), 0, 1);
        break;
      case 'all':
      default:
        start = new Date(2024, 0, 1);
    }

    const startStr = `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, '0')}`;
    const endStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    setActivePreset(preset);
    setFilters(prev => ({ ...prev, dateRange: { start: startStr, end: endStr } }));
  }, []);

  const setProduct = useCallback((product: string) => {
    setFilters(prev => ({ ...prev, product }));
  }, []);

  const setPlan = useCallback((plan: string) => {
    setFilters(prev => ({ ...prev, plan }));
  }, []);

  const setSource = useCallback((source: FilterState['source']) => {
    setFilters(prev => ({ ...prev, source }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(defaultFilters);
    setActivePreset('all');
  }, []);

  // MonthlyMetrics is pre-aggregated; only date range applies here.
  // Product and plan filters apply to subscriptions; source applies to both.
  const filteredData: MonthlyMetrics[] = useMemo(() => {
    return monthlyMetrics.filter(m => {
      const monthKey = `${m.date.getFullYear()}-${String(m.date.getMonth() + 1).padStart(2, '0')}`;
      return monthKey >= filters.dateRange.start && monthKey <= filters.dateRange.end;
    });
  }, [filters.dateRange]);

  // Stripe subscriptions filtered by date window, product, plan, and source.
  // source='mercury' hides Stripe data entirely.
  const filteredSubscriptions: StripeSubscription[] = useMemo(() => {
    if (filters.source === 'mercury') return [];
    return subscriptions.filter(s => {
      const subMonth = s.startDate.slice(0, 7);
      if (subMonth > filters.dateRange.end) return false;
      if (filters.product !== 'all' && s.product !== filters.product) return false;
      if (filters.plan !== 'all' && s.plan !== filters.plan) return false;
      return true;
    });
  }, [filters]);

  // Mercury transactions filtered by date window and source.
  // source='stripe' hides Mercury data entirely.
  const filteredTransactions: MercuryTransaction[] = useMemo(() => {
    if (filters.source === 'stripe') return [];
    return transactions.filter(t => {
      const txMonth = t.date.slice(0, 7);
      return txMonth >= filters.dateRange.start && txMonth <= filters.dateRange.end;
    });
  }, [filters.dateRange, filters.source]);

  return {
    filters,
    activePreset,
    filteredData,
    filteredSubscriptions,
    filteredTransactions,
    setDateRange,
    setDatePreset,
    setProduct,
    setPlan,
    setSource,
    resetFilters,
  };
}
