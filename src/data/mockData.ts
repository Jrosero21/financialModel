import type { MonthlyMetrics, StripeSubscription, MercuryTransaction } from '../types';

function generateMonthlyData(): MonthlyMetrics[] {
  const months: MonthlyMetrics[] = [];
  const startDate = new Date(2024, 0, 1);

  let totalCustomers = 120;
  let mrr = 48000;
  let cashBalance = 850000;

  for (let i = 0; i < 24; i++) {
    const date = new Date(startDate.getFullYear(), startDate.getMonth() + i, 1);
    const monthStr = date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });

    // Simulate realistic SaaS growth
    const seasonality = 1 + 0.1 * Math.sin((i / 12) * Math.PI * 2);

    const newCustomers = Math.round((8 + Math.random() * 6) * seasonality);
    const churnedCustomers = Math.round(totalCustomers * (0.02 + Math.random() * 0.015));
    totalCustomers = totalCustomers + newCustomers - churnedCustomers;

    const arpu = mrr / Math.max(totalCustomers, 1);
    const newMRR = newCustomers * arpu * (0.8 + Math.random() * 0.4);
    const expansionMRR = mrr * (0.02 + Math.random() * 0.02);
    const contractionMRR = mrr * (0.005 + Math.random() * 0.008);
    const churnedMRR = churnedCustomers * arpu * (0.7 + Math.random() * 0.6);
    const netNewMRR = newMRR + expansionMRR - contractionMRR - churnedMRR;
    mrr = mrr + netNewMRR;

    const logoChurnRate = (churnedCustomers / (totalCustomers + churnedCustomers)) * 100;
    const revenueChurnRate = ((churnedMRR + contractionMRR) / (mrr - netNewMRR)) * 100;
    const netRevenueRetention = ((mrr - netNewMRR + expansionMRR - contractionMRR - churnedMRR) / (mrr - netNewMRR)) * 100;
    const grossRevenueRetention = ((mrr - netNewMRR - churnedMRR) / (mrr - netNewMRR)) * 100;

    const cac = 800 + Math.random() * 400;
    const ltv = arpu * (1 / (logoChurnRate / 100)) * 0.7;
    const ltvCacRatio = ltv / cac;

    const payroll = 85000 + i * 2000 + Math.random() * 5000;
    const software = 8000 + i * 300 + Math.random() * 1000;
    const marketing = 15000 + i * 500 + Math.random() * 3000;
    const other = 5000 + Math.random() * 2000;
    const totalExpenses = payroll + software + marketing + other;

    const burnRate = totalExpenses - mrr;
    cashBalance = cashBalance - burnRate;
    const runway = burnRate > 0 ? cashBalance / burnRate : 999;

    months.push({
      month: monthStr,
      date,
      mrr: Math.round(mrr),
      arr: Math.round(mrr * 12),
      newMRR: Math.round(newMRR),
      expansionMRR: Math.round(expansionMRR),
      contractionMRR: Math.round(contractionMRR),
      churnedMRR: Math.round(churnedMRR),
      netNewMRR: Math.round(netNewMRR),
      totalCustomers,
      newCustomers,
      churnedCustomers,
      logoChurnRate: Math.round(logoChurnRate * 100) / 100,
      revenueChurnRate: Math.round(revenueChurnRate * 100) / 100,
      netRevenueRetention: Math.round(netRevenueRetention * 100) / 100,
      grossRevenueRetention: Math.round(grossRevenueRetention * 100) / 100,
      ltv: Math.round(ltv),
      cac: Math.round(cac),
      ltvCacRatio: Math.round(ltvCacRatio * 100) / 100,
      arpu: Math.round(arpu),
      expansionRate: Math.round((expansionMRR / (mrr - netNewMRR)) * 10000) / 100,
      expansionRevenue: Math.round(expansionMRR),
      cashBalance: Math.round(cashBalance),
      burnRate: Math.round(burnRate),
      runway: Math.round(runway * 10) / 10,
      totalExpenses: Math.round(totalExpenses),
      payroll: Math.round(payroll),
      software: Math.round(software),
      marketing: Math.round(marketing),
      other: Math.round(other),
    });
  }

  return months;
}

const products = ['Platform Pro', 'Analytics Suite', 'API Access', 'Enterprise'];
const plans = ['Starter', 'Growth', 'Business', 'Enterprise'];
const statuses: StripeSubscription['status'][] = ['active', 'active', 'active', 'active', 'canceled', 'past_due', 'trialing'];

function generateSubscriptions(): StripeSubscription[] {
  const subs: StripeSubscription[] = [];
  const companyNames = [
    'Acme Corp', 'TechVentures', 'GlobalSync', 'DataFlow Inc', 'CloudNine Systems',
    'Nexus Digital', 'Apex Solutions', 'Vortex Labs', 'Pinnacle Tech', 'Summit AI',
    'BlueSky Analytics', 'Horizon SaaS', 'Quantum Dynamics', 'Nova Enterprises', 'Atlas Corp',
    'Zenith Partners', 'Catalyst Group', 'Ember Technologies', 'Forge Digital', 'Pulse Systems',
    'Meridian Labs', 'Stratos Inc', 'Orion Software', 'Prism Data', 'Vertex Solutions',
    'Mosaic Tech', 'Kinetic AI', 'Radiant Corp', 'Elevate SaaS', 'Luminary Group',
  ];

  for (let i = 0; i < 150; i++) {
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const product = products[Math.floor(Math.random() * products.length)];
    const plan = plans[Math.floor(Math.random() * plans.length)];
    const baseMRR = plan === 'Starter' ? 99 : plan === 'Growth' ? 299 : plan === 'Business' ? 599 : 1499;
    const mrr = baseMRR + Math.round(Math.random() * baseMRR * 0.3);

    const startMonth = Math.floor(Math.random() * 20);
    const startDate = new Date(2024, startMonth, 1 + Math.floor(Math.random() * 28));

    subs.push({
      id: `sub_${String(i + 1).padStart(4, '0')}`,
      customerId: `cus_${String(i + 1).padStart(4, '0')}`,
      customerName: companyNames[i % companyNames.length] + (i >= companyNames.length ? ` ${Math.floor(i / companyNames.length) + 1}` : ''),
      plan,
      product,
      status,
      mrr,
      startDate: startDate.toISOString().split('T')[0],
      cancelDate: status === 'canceled'
        ? new Date(startDate.getTime() + Math.random() * 180 * 86400000).toISOString().split('T')[0]
        : undefined,
    });
  }

  return subs;
}

const txCategories = ['Payroll', 'Software', 'Marketing', 'Revenue', 'Transfer', 'Office', 'Travel', 'Professional Services'];

function generateTransactions(): MercuryTransaction[] {
  const txns: MercuryTransaction[] = [];

  for (let i = 0; i < 200; i++) {
    const isCredit = Math.random() > 0.65;
    const category = isCredit ? 'Revenue' : txCategories[Math.floor(Math.random() * (txCategories.length - 1)) + 1];
    const month = Math.floor(Math.random() * 24);
    const date = new Date(2024, month, 1 + Math.floor(Math.random() * 28));

    let amount: number;
    if (isCredit) {
      amount = 5000 + Math.random() * 45000;
    } else {
      switch (category) {
        case 'Payroll': amount = -(15000 + Math.random() * 25000); break;
        case 'Software': amount = -(500 + Math.random() * 3000); break;
        case 'Marketing': amount = -(2000 + Math.random() * 10000); break;
        case 'Office': amount = -(200 + Math.random() * 2000); break;
        case 'Travel': amount = -(300 + Math.random() * 3000); break;
        case 'Professional Services': amount = -(1000 + Math.random() * 8000); break;
        default: amount = -(100 + Math.random() * 1000);
      }
    }

    txns.push({
      id: `txn_${String(i + 1).padStart(4, '0')}`,
      date: date.toISOString().split('T')[0],
      description: isCredit ? `Payment from customer` : `${category} - ${['Monthly', 'Quarterly', 'One-time'][Math.floor(Math.random() * 3)]}`,
      amount: Math.round(amount * 100) / 100,
      type: isCredit ? 'credit' : 'debit',
      category,
      account: Math.random() > 0.3 ? 'Operating' : 'Savings',
    });
  }

  return txns.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

// Generate once and export as stable data
export const monthlyMetrics: MonthlyMetrics[] = generateMonthlyData();
export const subscriptions: StripeSubscription[] = generateSubscriptions();
export const transactions: MercuryTransaction[] = generateTransactions();

export const productOptions = products;
export const planOptions = plans;
