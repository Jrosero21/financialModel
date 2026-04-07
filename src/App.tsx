import { useState } from 'react';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import FilterBar from './components/Filters/FilterBar';
import OverviewTab from './components/Dashboard/OverviewTab';
import ChurnTab from './components/Dashboard/ChurnTab';
import LTVTab from './components/Dashboard/LTVTab';
import ExpansionTab from './components/Dashboard/ExpansionTab';
import CACTab from './components/Dashboard/CACTab';
import RevenueTab from './components/Dashboard/RevenueTab';
import CashTab from './components/Dashboard/CashTab';
import { useFilters } from './hooks/useFilters';

const tabConfig: Record<string, { title: string; subtitle: string }> = {
  overview: { title: 'Financial Overview', subtitle: 'Key metrics across Stripe & Mercury' },
  churn: { title: 'Churn Analysis', subtitle: 'Logo churn, revenue churn, and retention metrics' },
  ltv: { title: 'Lifetime Value', subtitle: 'LTV, CAC ratio, and ARPU analysis' },
  expansion: { title: 'Expansion Revenue', subtitle: 'Upsell, cross-sell, and net revenue retention' },
  cac: { title: 'Customer Acquisition Cost', subtitle: 'CAC trends, payback period, and marketing efficiency' },
  revenue: { title: 'Revenue Analytics', subtitle: 'MRR, ARR, plan breakdown from Stripe' },
  cash: { title: 'Cash & Banking', subtitle: 'Mercury bank balances, burn rate, and runway' },
};

function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const {
    filters,
    activePreset,
    filteredData,
    filteredSubscriptions,
    filteredTransactions,
    setDatePreset,
    setDateRange,
    setProduct,
    setPlan,
    setSource,
    resetFilters,
  } = useFilters();

  const { title, subtitle } = tabConfig[activeTab] || tabConfig.overview;

  return (
    <div className="flex min-h-screen bg-offwhite">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="flex-1 ml-64">
        <Header title={title} subtitle={subtitle} />

        <div className="sticky top-0 z-10 px-8 pt-4 pb-0 bg-offwhite">
          <FilterBar
            filters={filters}
            activePreset={activePreset}
            onDatePreset={setDatePreset}
            onDateRange={setDateRange}
            onProduct={setProduct}
            onPlan={setPlan}
            onSource={setSource}
            onReset={resetFilters}
          />
        </div>

        <main className="p-8 pt-0">
          {activeTab === 'overview' && <OverviewTab data={filteredData} />}
          {activeTab === 'churn' && <ChurnTab data={filteredData} />}
          {activeTab === 'ltv' && <LTVTab data={filteredData} />}
          {activeTab === 'expansion' && <ExpansionTab data={filteredData} />}
          {activeTab === 'cac' && <CACTab data={filteredData} />}
          {activeTab === 'revenue' && <RevenueTab data={filteredData} subscriptions={filteredSubscriptions} />}
          {activeTab === 'cash' && <CashTab data={filteredData} transactions={filteredTransactions} />}
        </main>
      </div>
    </div>
  );
}

export default App;
