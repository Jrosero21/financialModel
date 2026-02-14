export interface MonthlyMetrics {
  month: string;
  date: Date;
  // Revenue
  mrr: number;
  arr: number;
  newMRR: number;
  expansionMRR: number;
  contractionMRR: number;
  churnedMRR: number;
  netNewMRR: number;
  // Customers
  totalCustomers: number;
  newCustomers: number;
  churnedCustomers: number;
  // Churn
  logoChurnRate: number;
  revenueChurnRate: number;
  netRevenueRetention: number;
  grossRevenueRetention: number;
  // Unit Economics
  ltv: number;
  cac: number;
  ltvCacRatio: number;
  arpu: number;
  // Expansion
  expansionRate: number;
  expansionRevenue: number;
  // Cash
  cashBalance: number;
  burnRate: number;
  runway: number;
  // Expenses
  totalExpenses: number;
  payroll: number;
  software: number;
  marketing: number;
  other: number;
}

export interface StripeSubscription {
  id: string;
  customerId: string;
  customerName: string;
  plan: string;
  product: string;
  status: 'active' | 'canceled' | 'past_due' | 'trialing';
  mrr: number;
  startDate: string;
  cancelDate?: string;
}

export interface MercuryTransaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'credit' | 'debit';
  category: string;
  account: string;
}

export interface FilterState {
  dateRange: { start: string; end: string };
  product: string;
  plan: string;
  source: 'all' | 'stripe' | 'mercury';
}

export type DateRangePreset = '3m' | '6m' | '12m' | 'ytd' | 'all';
