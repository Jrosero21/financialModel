import { useState, useMemo, useCallback } from 'react';
import type { FilterState, DateRangePreset, MonthlyMetrics } from '../types';
import { monthlyMetrics } from '../data/mockData';

const defaultFilters: FilterState = {
  dateRange: { start: '2024-01', end: '2025-12' },
  product: 'all',
  plan: 'all',
  source: 'all',
};

export function useFilters() {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  const setDateRange = useCallback((start: string, end: string) => {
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
  }, []);

  const filteredData: MonthlyMetrics[] = useMemo(() => {
    return monthlyMetrics.filter(m => {
      const monthKey = `${m.date.getFullYear()}-${String(m.date.getMonth() + 1).padStart(2, '0')}`;
      return monthKey >= filters.dateRange.start && monthKey <= filters.dateRange.end;
    });
  }, [filters.dateRange]);

  return {
    filters,
    filteredData,
    setDateRange,
    setDatePreset,
    setProduct,
    setPlan,
    setSource,
    resetFilters,
  };
}
