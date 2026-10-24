import { useSelector } from 'react-redux';
import { selectAllAccounts } from '../features/accounts/accountSelectors';
import {
  Building2, Users, TrendingUp, Handshake,
  Activity, ArrowUpRight, CheckCircle2, XCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';

function StatCard({ label, value, icon: Icon, color, subtitle }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
        </div>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          <Icon size={20} className="text-white" />
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const accounts = useSelector(selectAllAccounts);
  const activeCount = accounts.filter((a) => a.status === 'Active').length;
  const inactiveCount = accounts.filter((a) => a.status === 'Inactive').length;

  // Industry breakdown
  const industryMap = {};
  accounts.forEach((a) => {
    industryMap[a.industry] = (industryMap[a.industry] || 0) + 1;
  });
  const topIndustries = Object.entries(industryMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const recentAccounts = [...accounts].slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-0.5">Welcome back! Here's your business overview.</p>
        </div>
        <Link
          to="/accounts"
          className="flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
        >
          View Accounts <ArrowUpRight size={15} />
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Accounts"
          value={accounts.length}
          icon={Building2}
          color="bg-primary-600"
          subtitle="All records"
        />
        <StatCard
          label="Active"
          value={activeCount}
          icon={CheckCircle2}
          color="bg-emerald-500"
          subtitle={`${Math.round((activeCount / accounts.length) * 100)}% of total`}
        />
        <StatCard
          label="Inactive"
          value={inactiveCount}
          icon={XCircle}
          color="bg-gray-400"
          subtitle="Needs re-engagement"
        />
        <StatCard
          label="Industries"
          value={Object.keys(industryMap).length}
          icon={Activity}
          color="bg-violet-500"
          subtitle="Sectors covered"
        />
      </div>

      {/* Two-column content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent accounts */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h2 className="text-sm font-semibold text-gray-800">Recent Accounts</h2>
            <Link to="/accounts" className="text-xs text-primary-600 hover:underline">View all</Link>
          </div>
          <ul className="divide-y divide-gray-50">
            {recentAccounts.map((acc) => (
              <li key={acc.id} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors">
                <div className="w-7 h-7 rounded-lg bg-primary-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-primary-700">
                    {acc.accountName.charAt(0)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{acc.accountName}</p>
                  <p className="text-xs text-gray-400 truncate">{acc.email}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${acc.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
                  {acc.status}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Industry breakdown */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="text-sm font-semibold text-gray-800">Top Industries</h2>
          </div>
          <ul className="px-5 py-3 space-y-3">
            {topIndustries.map(([industry, count]) => {
              const pct = Math.round((count / accounts.length) * 100);
              return (
                <li key={industry}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-gray-700">{industry}</span>
                    <span className="text-xs text-gray-500">{count} accounts</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary-500 rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Placeholder cards for other modules */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Contacts', icon: Users, to: '/contacts', desc: 'Manage your contact records' },
          { label: 'Leads', icon: TrendingUp, to: '/leads', desc: 'Track incoming leads' },
          { label: 'Deals', icon: Handshake, to: '/deals', desc: 'Monitor your deal pipeline' },
        ].map(({ label, icon: Icon, to, desc }) => (
          <Link
            key={to}
            to={to}
            className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-primary-200 transition-all group"
          >
            <div className="w-9 h-9 rounded-xl bg-gray-100 group-hover:bg-primary-50 flex items-center justify-center mb-3 transition-colors">
              <Icon size={18} className="text-gray-500 group-hover:text-primary-600" />
            </div>
            <p className="text-sm font-semibold text-gray-800">{label}</p>
            <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
