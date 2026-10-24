import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectAllAccounts,
  filterAccounts,
  sortAccounts,
  paginateAccounts,
} from '../../features/accounts/accountSelectors';
import { deleteAccount } from '../../features/accounts/accountsSlice';
import { exportAccountsToExcel } from '../../features/accounts/accountExport';
import SortableHeader from './SortableHeader';
import EmptyState from './EmptyState';
import DeleteConfirmation from './DeleteConfirmation';
import AccountFormModal from './AccountFormModal';
import { Pencil, Trash2, Search, X, MoreHorizontal, FileSpreadsheet } from 'lucide-react';
import toast from 'react-hot-toast';

const PAGE_SIZE = 10;

/** "…" three-dot action menu per row */
function RowActions({ account, onEdit, onDelete }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        className="p-1.5 rounded text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors focus:outline-none"
        aria-label={`Actions for ${account.accountName}`}
        aria-haspopup="true"
        aria-expanded={open}
      >
        <MoreHorizontal size={16} />
      </button>
      {open && (
        <div className="absolute right-0 z-20 mt-1 w-28 bg-white border border-gray-200 rounded-lg shadow-lg py-1 text-xs">
          <button
            className="w-full flex items-center gap-2 px-3 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-700 transition-colors"
            onMouseDown={() => { setOpen(false); onEdit(account); }}
          >
            <Pencil size={12} /> Edit
          </button>
          <button
            className="w-full flex items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 transition-colors"
            onMouseDown={() => { setOpen(false); onDelete(account); }}
          >
            <Trash2 size={12} /> Delete
          </button>
        </div>
      )}
    </div>
  );
}

export default function AccountsTable({ onAddNew, activeTab, onTabChange }) {
  const dispatch    = useDispatch();
  const allAccounts = useSelector(selectAllAccounts);

  const [searchQuery, setSearchQuery] = useState('');
  const [sortKey,     setSortKey]     = useState('accountName');
  const [sortDir,     setSortDir]     = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [goToPage,    setGoToPage]    = useState('');
  const [editingAccount,  setEditingAccount]  = useState(null);
  const [formModalOpen,   setFormModalOpen]   = useState(false);
  const [deletingAccount, setDeletingAccount] = useState(null);

  const filtered  = filterAccounts(allAccounts, searchQuery);
  const sorted    = sortAccounts(filtered, sortKey, sortDir);
  const { pageData, totalPages, totalCount, safeCurrentPage } = paginateAccounts(sorted, currentPage, PAGE_SIZE);

  function handleSearch(q) { setSearchQuery(q); setCurrentPage(1); }
  function handleSort(key) {
    if (sortKey === key) setSortDir((d) => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
    setCurrentPage(1);
  }
  function handleEdit(account) { setEditingAccount(account); setFormModalOpen(true); }
  function handleDeleteClick(account) { setDeletingAccount(account); }
  function handleDeleteConfirm() {
    if (!deletingAccount) return;
    dispatch(deleteAccount(deletingAccount.id));
    toast.success(`"${deletingAccount.accountName}" deleted.`);
    setDeletingAccount(null);
    const remaining = filtered.length - 1;
    const newTotal = Math.max(1, Math.ceil(remaining / PAGE_SIZE));
    if (currentPage > newTotal) setCurrentPage(newTotal);
  }
  function handleFormClose() { setFormModalOpen(false); setEditingAccount(null); }
  function handleExport() { exportAccountsToExcel(filtered); }

  function handleGoToPage(e) {
    e.preventDefault();
    const p = parseInt(goToPage, 10);
    if (p >= 1 && p <= totalPages) { setCurrentPage(p); setGoToPage(''); }
  }

  const columns = [
    { key: 'accountName', label: 'Account Name' },
    { key: 'email',       label: 'Email' },
    { key: 'phone',       label: 'Phone No.' },
    { key: 'website',     label: 'Website' },
    { key: 'industry',    label: 'Industry' },
    { key: 'status',      label: 'Account Status' },
    { key: 'remark',      label: 'Remark' },
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">

      {/* ── Top toolbar: search + export ── */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 px-4 pt-3 pb-2">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input
            id="global-search"
            type="search"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search Here..."
            className="w-full pl-8 pr-8 py-1.5 text-xs border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 placeholder-gray-400 bg-white"
            autoComplete="off"
          />
          {searchQuery && (
            <button onClick={() => handleSearch('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600" aria-label="Clear search">
              <X size={12} />
            </button>
          )}
        </div>

        {/* View / Export button */}
        <button
          type="button"
          onClick={handleExport}
          id="export-excel-button"
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-emerald-600 rounded hover:bg-emerald-700 transition-colors"
          aria-label="Export to Excel"
        >
          <FileSpreadsheet size={13} />
          <span className="hidden sm:inline">View</span>
        </button>
      </div>

      {/* Search result banner */}
      {searchQuery && (
        <div className="px-4 py-1.5 bg-primary-50 border-y border-primary-100 text-xs text-primary-700">
          Found <strong>{totalCount}</strong> result{totalCount !== 1 ? 's' : ''} for <strong>&ldquo;{searchQuery}&rdquo;</strong>
        </div>
      )}

      {/* ── Table ── */}
      <div className="overflow-x-auto">
        <table className="min-w-full" role="grid" aria-label="Accounts table">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              {columns.map((col) => (
                <SortableHeader
                  key={col.key}
                  label={col.label}
                  sortKey={col.key}
                  currentSortKey={sortKey}
                  currentSortDir={sortDir}
                  onSort={handleSort}
                />
              ))}
              <th scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {pageData.length === 0 ? (
              <EmptyState query={searchQuery} />
            ) : (
              pageData.map((account) => (
                <tr key={account.id} className="hover:bg-gray-50 transition-colors">
                  {/* Account Name */}
                  <td className="px-4 py-2.5 text-xs text-gray-800 whitespace-nowrap font-medium">
                    {account.accountName}
                  </td>
                  {/* Email */}
                  <td className="px-4 py-2.5 text-xs text-gray-600 whitespace-nowrap">
                    {account.email}
                  </td>
                  {/* Phone */}
                  <td className="px-4 py-2.5 text-xs text-gray-600 whitespace-nowrap">
                    {account.phone}
                  </td>
                  {/* Website */}
                  <td className="px-4 py-2.5 text-xs whitespace-nowrap">
                    {account.website ? (
                      <a href={account.website} target="_blank" rel="noopener noreferrer"
                        className="text-primary-600 hover:underline">
                        {account.website.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                      </a>
                    ) : (
                      <span className="text-gray-300">n/a</span>
                    )}
                  </td>
                  {/* Industry */}
                  <td className="px-4 py-2.5 text-xs text-gray-700 whitespace-nowrap">
                    {account.industry}
                  </td>
                  {/* Account Status — shows true/false matching screenshot */}
                  <td className="px-4 py-2.5 text-xs whitespace-nowrap">
                    <span className={account.status === 'Active' ? 'text-gray-800' : 'text-gray-500'}>
                      {account.status === 'Active' ? 'true' : 'false'}
                    </span>
                  </td>
                  {/* Remark */}
                  <td className="px-4 py-2.5 text-xs text-gray-500 max-w-[160px]">
                    <span className="block truncate" title={account.remark}>
                      {account.remark || <span className="text-gray-300">—</span>}
                    </span>
                  </td>
                  {/* Actions ••• */}
                  <td className="px-4 py-2.5">
                    <RowActions account={account} onEdit={handleEdit} onDelete={handleDeleteClick} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ── Pagination: "Page 1 of 100 | Go to page: [input] [< > >>]" ── */}
      {totalCount > 0 && (
        <div className="flex flex-wrap items-center justify-end gap-3 px-4 py-2.5 border-t border-gray-100 bg-white text-xs text-gray-600">
          {/* Page info + Go to page */}
          <form onSubmit={handleGoToPage} className="flex items-center gap-2 flex-wrap">
            <span>
              Page <strong className="text-gray-800">{safeCurrentPage}</strong> of <strong className="text-gray-800">{totalPages}</strong>
            </span>
            <span className="text-gray-300">|</span>
            <span className="flex items-center gap-1.5">
              Go to page:
              <input
                type="number"
                min={1}
                max={totalPages}
                value={goToPage}
                onChange={(e) => setGoToPage(e.target.value)}
                className="w-12 px-1.5 py-0.5 border border-gray-200 rounded text-center text-xs focus:outline-none focus:ring-1 focus:ring-primary-500"
                aria-label="Go to page number"
              />
            </span>
          </form>

          {/* Nav buttons: |<  <  >  >| */}
          <div className="flex items-center gap-0.5">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={safeCurrentPage === 1}
              className="px-1.5 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              aria-label="First page"
            >
              «
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={safeCurrentPage === 1}
              className="px-1.5 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              aria-label="Previous page"
            >
              ‹
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={safeCurrentPage === totalPages}
              className="px-1.5 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              aria-label="Next page"
            >
              ›
            </button>
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={safeCurrentPage === totalPages}
              className="px-1.5 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              aria-label="Last page"
            >
              »
            </button>
          </div>
        </div>
      )}

      {/* Modals */}
      <AccountFormModal account={editingAccount} isOpen={formModalOpen} onClose={handleFormClose} />
      <DeleteConfirmation account={deletingAccount} onConfirm={handleDeleteConfirm} onCancel={() => setDeletingAccount(null)} />
    </div>
  );
}
