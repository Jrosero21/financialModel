import { Filter, RotateCcw } from 'lucide-react';
import type { FilterState, DateRangePreset } from '../../types';
import { productOptions, planOptions } from '../../data/mockData';

interface FilterBarProps {
  filters: FilterState;
  activePreset: DateRangePreset | null;
  onDatePreset: (preset: DateRangePreset) => void;
  onDateRange: (start: string, end: string) => void;
  onProduct: (product: string) => void;
  onPlan: (plan: string) => void;
  onSource: (source: FilterState['source']) => void;
  onReset: () => void;
}

const presets: { label: string; value: DateRangePreset }[] = [
  { label: '3M', value: '3m' },
  { label: '6M', value: '6m' },
  { label: '12M', value: '12m' },
  { label: 'YTD', value: 'ytd' },
  { label: 'All', value: 'all' },
];

export default function FilterBar({
  filters,
  activePreset,
  onDatePreset,
  onDateRange,
  onProduct,
  onPlan,
  onSource,
  onReset,
}: FilterBarProps) {
  return (
    <div className="bg-white border border-border rounded-xl p-4 mb-6">
      <div className="flex items-center gap-6 flex-wrap">
        <div className="flex items-center gap-2 text-sm font-semibold text-text">
          <Filter className="w-4 h-4 text-primary" />
          Filters
        </div>

        {/* Date Range Presets */}
        <div className="flex items-center gap-1 bg-offwhite rounded-lg p-1">
          {presets.map(p => (
            <button
              key={p.value}
              onClick={() => onDatePreset(p.value)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all border-none cursor-pointer ${
                activePreset === p.value
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-transparent text-text-secondary hover:text-text hover:bg-white'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Custom Date Range */}
        <div className="flex items-center gap-2">
          <input
            type="month"
            value={filters.dateRange.start}
            onChange={e => onDateRange(e.target.value, filters.dateRange.end)}
            className="px-3 py-1.5 text-xs border border-border rounded-lg bg-white text-text focus:outline-none focus:border-primary"
          />
          <span className="text-text-secondary text-xs">to</span>
          <input
            type="month"
            value={filters.dateRange.end}
            onChange={e => onDateRange(filters.dateRange.start, e.target.value)}
            className="px-3 py-1.5 text-xs border border-border rounded-lg bg-white text-text focus:outline-none focus:border-primary"
          />
        </div>

        {/* Product Filter */}
        <select
          value={filters.product}
          onChange={e => onProduct(e.target.value)}
          className="px-3 py-1.5 text-xs border border-border rounded-lg bg-white text-text focus:outline-none focus:border-primary cursor-pointer"
        >
          <option value="all">All Products</option>
          {productOptions.map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>

        {/* Plan Filter */}
        <select
          value={filters.plan}
          onChange={e => onPlan(e.target.value)}
          className="px-3 py-1.5 text-xs border border-border rounded-lg bg-white text-text focus:outline-none focus:border-primary cursor-pointer"
        >
          <option value="all">All Plans</option>
          {planOptions.map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>

        {/* Source Filter */}
        <select
          value={filters.source}
          onChange={e => onSource(e.target.value as FilterState['source'])}
          className="px-3 py-1.5 text-xs border border-border rounded-lg bg-white text-text focus:outline-none focus:border-primary cursor-pointer"
        >
          <option value="all">All Sources</option>
          <option value="stripe">Stripe</option>
          <option value="mercury">Mercury</option>
        </select>

        {/* Reset */}
        <button
          onClick={onReset}
          className="flex items-center gap-1 px-3 py-1.5 text-xs text-text-secondary hover:text-text bg-transparent border-none cursor-pointer transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          Reset
        </button>
      </div>
    </div>
  );
}
