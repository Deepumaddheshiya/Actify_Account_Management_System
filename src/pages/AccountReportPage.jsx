import { useSelector } from 'react-redux';
import { selectAllAccounts } from '../features/accounts/accountSelectors';
import {
  Building2, CheckCircle2, XCircle, Activity,
  BarChart3, PieChart, TrendingUp, Users,
} from 'lucide-react';

function StatCard({ label, value, icon: Icon, colorClass, sub }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex items-start justify-between">
      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{label}</p>
        <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
        {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
      </div>
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClass}`}>
        <Icon size={20} className="text-white" />
      </div>
    </div>
  );
}

function IndustryBar({ industry, count, total }) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  const colors = [
    'bg-primary-500', 'bg-emerald-500', 'bg-violet-500', 'bg-amber-500',
    'bg-rose-500', 'bg-cyan-500', 'bg-orange-500', 'bg-teal-500',
    'bg-indigo-500', 'bg-pink-500',
  ];
  // deterministic color from index
  return { industry, count, pct, colors };
}

export default function AccountReportPage() {
  const accounts = useSelector(selectAllAccounts);
  const total    = accounts.length;
  const active   = accounts.filter((a) => a.status === 'Active').length;
  const inactive = accounts.filter((a) => a.status === 'Inactive').length;

  // Industry breakdown — sorted descending
  const industryMap = {};
  accounts.forEach((a) => {
    industryMap[a.industry] = (industryMap[a.industry] || 0) + 1;
  });
  const industries = Object.entries(industryMap).sort((a, b) => b[1] - a[1]);

  const barColors = [
    'bg-primary-500', 'bg-emerald-500', 'bg-violet-500', 'bg-amber-500',
    'bg-rose-500', 'bg-cyan-500', 'bg-orange-500', 'bg-teal-500',
    'bg-indigo-500', 'bg-pink-500',
  ];

  // Status distribution for simple visual bar
  const activePct   = total > 0 ? Math.round((active / total) * 100) : 0;
  const inactivePct = total > 0 ? 100 - activePct : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-gray-900">Account Report</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          Live analytics derived from your account dataset. Figures update automatically when accounts change.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Accounts" value={total}    icon={Building2}    colorClass="bg-primary-600" sub="All records" />
        <StatCard label="Active"         value={active}   icon={CheckCircle2} colorClass="bg-emerald-500" sub={`${activePct}% of total`} />
        <StatCard label="Inactive"       value={inactive} icon={XCircle}      colorClass="bg-gray-400"    sub={`${inactivePct}% of total`} />
        <StatCard label="Industries"     value={industries.length} icon={Activity} colorClass="bg-violet-500" sub="Unique sectors" />
      </div>

      {/* Two columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Account Status Distribution */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-100">
            <PieChart size={16} className="text-primary-600" />
            <h2 className="text-sm font-semibold text-gray-800">Status Distribution</h2>
          </div>
          <div className="px-5 py-5 space-y-4">
            {/* Visual stacked bar */}
            <div className="h-6 rounded-full overflow-hidden flex gap-px bg-gray-100">
              {active > 0 && (
                <div
                  className="bg-emerald-500 h-full transition-all duration-500"
                  style={{ width: `${activePct}%` }}
                  title={`Active: ${activePct}%`}
                />
              )}
              {inactive > 0 && (
                <div
                  className="bg-gray-300 h-full flex-1 transition-all duration-500"
                  title={`Inactive: ${inactivePct}%`}
                />
              )}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-500 flex-shrink-0" />
                <span className="text-xs text-gray-600">Active — <strong>{active}</strong> ({activePct}%)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-gray-300 flex-shrink-0" />
                <span className="text-xs text-gray-600">Inactive — <strong>{inactive}</strong> ({inactivePct}%)</span>
              </div>
            </div>

            {/* Stat rows */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {[
                { label: 'Active Rate',   value: `${activePct}%`,   color: 'text-emerald-600' },
                { label: 'Inactive Rate', value: `${inactivePct}%`, color: 'text-gray-500' },
                { label: 'Total Records', value: total,              color: 'text-primary-700' },
                { label: 'Sectors',       value: industries.length,  color: 'text-violet-600' },
              ].map(({ label, value, color }) => (
                <div key={label} className="bg-gray-50 rounded-lg px-3 py-2">
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">{label}</p>
                  <p className={`text-lg font-bold ${color}`}>{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Industry Breakdown */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-100">
            <BarChart3 size={16} className="text-primary-600" />
            <h2 className="text-sm font-semibold text-gray-800">Industry Breakdown</h2>
          </div>
          <div className="px-5 py-4 space-y-3 max-h-72 overflow-y-auto scrollbar-thin">
            {industries.map(([industry, count], idx) => {
              const pct = total > 0 ? Math.round((count / total) * 100) : 0;
              const colorCls = barColors[idx % barColors.length];
              return (
                <div key={industry}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${colorCls} flex-shrink-0`} />
                      <span className="text-xs font-medium text-gray-700">{industry}</span>
                    </div>
                    <span className="text-xs text-gray-500 tabular-nums">{count} &bull; {pct}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${colorCls} rounded-full transition-all duration-500`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
            {industries.length === 0 && (
              <p className="text-xs text-gray-400 text-center py-8">No industry data available.</p>
            )}
          </div>
        </div>
      </div>

      {/* Top accounts table */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <TrendingUp size={16} className="text-primary-600" />
            <h2 className="text-sm font-semibold text-gray-800">All Industries Summary</h2>
          </div>
          <span className="text-xs text-gray-400">{total} total accounts</span>
        </div>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50">
              <tr>
                {['Industry', 'Count', 'Active', 'Inactive', 'Share'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {industries.map(([industry, count], idx) => {
                const activeInIndustry   = accounts.filter((a) => a.industry === industry && a.status === 'Active').length;
                const inactiveInIndustry = count - activeInIndustry;
                const pct = total > 0 ? ((count / total) * 100).toFixed(1) : '0.0';
                return (
                  <tr key={industry} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${barColors[idx % barColors.length]} flex-shrink-0`} />
                        <span className="text-sm font-medium text-gray-800">{industry}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-900">{count}</td>
                    <td className="px-4 py-3">
                      <span className="text-xs px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-full font-medium">{activeInIndustry}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full font-medium">{inactiveInIndustry}</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 tabular-nums">{pct}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
