import {
  LayoutDashboard,
  TrendingDown,
  TrendingUp,
  Users,
  DollarSign,
  CreditCard,
  Building2,
  Settings,
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'churn', label: 'Churn Analysis', icon: TrendingDown },
  { id: 'ltv', label: 'Lifetime Value', icon: Users },
  { id: 'expansion', label: 'Expansion', icon: TrendingUp },
  { id: 'cac', label: 'Acquisition Cost', icon: DollarSign },
  { id: 'revenue', label: 'Revenue', icon: CreditCard },
  { id: 'cash', label: 'Cash & Banking', icon: Building2 },
];

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <aside className="w-64 bg-navy text-white min-h-screen flex flex-col fixed left-0 top-0 z-10">
      <div className="p-6 border-b border-navy-light">
        <h1 className="text-lg font-bold text-primary-light flex items-center gap-2">
          <DollarSign className="w-6 h-6" />
          FinModel
        </h1>
        <p className="text-xs text-navy-light mt-1">Financial Dashboard</p>
      </div>

      <nav className="flex-1 py-4">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-3 px-6 py-3 text-sm transition-all text-left border-none cursor-pointer ${
                isActive
                  ? 'bg-navy-dark text-primary-light border-r-3 border-r-primary font-semibold'
                  : 'text-white/70 hover:bg-navy-dark/50 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-navy-light">
        <button className="w-full flex items-center gap-3 px-2 py-2 text-sm text-white/50 hover:text-white transition-colors bg-transparent border-none cursor-pointer">
          <Settings className="w-4 h-4" />
          Settings
        </button>
        <div className="mt-3 px-2">
          <div className="flex items-center gap-2 text-xs text-white/40">
            <div className="w-2 h-2 rounded-full bg-success" />
            Stripe Connected
          </div>
          <div className="flex items-center gap-2 text-xs text-white/40 mt-1">
            <div className="w-2 h-2 rounded-full bg-success" />
            Mercury Connected
          </div>
        </div>
      </div>
    </aside>
  );
}
