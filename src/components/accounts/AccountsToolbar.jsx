import { useState } from 'react';
import { Search, X, Download, Plus, RefreshCw, AlertTriangle } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { selectAllAccounts, filterAccounts } from '../../features/accounts/accountSelectors';
import { exportAccountsToExcel } from '../../features/accounts/accountExport';
import { dummyAccounts } from '../../features/accounts/dummyAccounts';
import { setAccounts } from '../../features/accounts/accountsSlice';
import toast from 'react-hot-toast';

/** Inline mini-confirm for the reset action */
function ResetConfirm({ onConfirm, onCancel }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-dialog-title"
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center flex-shrink-0">
            <AlertTriangle size={20} className="text-amber-600" />
          </div>
          <div>
            <h2 id="reset-dialog-title" className="text-sm font-semibold text-gray-900">
              Reset Account Data
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              This will replace all current records with the original 100 demo accounts. This cannot be undone.
            </p>
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <button
            onClick={onCancel}
            className="px-3 py-1.5 text-xs font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-3 py-1.5 text-xs font-medium text-white bg-amber-600 rounded-lg hover:bg-amber-700 transition-colors"
          >
            Reset Data
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AccountsToolbar({ searchQuery, onSearchChange, onAddNew }) {
  const dispatch = useDispatch();
  const allAccounts = useSelector(selectAllAccounts);
  const filtered = filterAccounts(allAccounts, searchQuery);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  function handleExport() {
    exportAccountsToExcel(filtered);
  }

  function handleResetConfirm() {
    dispatch(setAccounts(dummyAccounts));
    toast.success('Account data reset to demo dataset.');
    setShowResetConfirm(false);
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 px-4 py-4 border-b border-gray-100">
        {/* Search input */}
        <div className="relative flex-1 min-w-0">
          <label htmlFor="global-search" className="sr-only">
            Search accounts
          </label>
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
          <input
            id="global-search"
            type="search"
            placeholder="Search by name, email, phone, industry…"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-9 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent placeholder-gray-400 transition"
            autoComplete="off"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={handleExport}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            id="export-excel-button"
            aria-label="Export accounts to Excel"
          >
            <Download size={16} />
            <span className="hidden sm:inline">Export Excel</span>
          </button>

          <button
            type="button"
            onClick={() => setShowResetConfirm(true)}
            className="p-2 text-gray-500 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            aria-label="Reset to demo data"
            title="Reset to demo data"
          >
            <RefreshCw size={16} />
          </button>

          <button
            type="button"
            onClick={onAddNew}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            id="add-account-button"
            aria-label="Add new account"
          >
            <Plus size={16} />
            <span>Add Account</span>
          </button>
        </div>
      </div>

      {showResetConfirm && (
        <ResetConfirm
          onConfirm={handleResetConfirm}
          onCancel={() => setShowResetConfirm(false)}
        />
      )}
    </>
  );
}
