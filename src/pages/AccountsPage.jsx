import { useState } from 'react';
import AccountsTable from '../components/accounts/AccountsTable';
import AccountFormModal from '../components/accounts/AccountFormModal';
import { Pencil } from 'lucide-react';

export default function AccountsPage() {
  const [activeTab, setActiveTab] = useState('list'); // 'list' | 'create'
  const [formModalOpen, setFormModalOpen] = useState(false);

  function handleTabCreate() {
    setActiveTab('create');
    setFormModalOpen(true);
  }
  function handleModalClose() {
    setFormModalOpen(false);
    setActiveTab('list');
  }

  return (
    <div className="space-y-0">
      {/* ── Page-level tab bar: "Account" | "✎ Create" ── */}
      <div className="flex items-center gap-0 mb-4">
        <button
          onClick={() => setActiveTab('list')}
          className={`px-4 py-1.5 text-sm font-medium rounded-l border transition-colors
            ${activeTab === 'list'
              ? 'bg-gray-800 text-white border-gray-800'
              : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'}`}
        >
          Account
        </button>
        <button
          onClick={handleTabCreate}
          className={`flex items-center gap-1.5 px-4 py-1.5 text-sm font-medium rounded-r border-t border-b border-r transition-colors
            ${activeTab === 'create'
              ? 'bg-primary-600 text-white border-primary-600'
              : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'}`}
        >
          <Pencil size={13} />
          Create
        </button>
      </div>

      {/* ── Main card ── */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
        {/* Card header */}
        <div className="px-5 pt-4 pb-3 border-b border-gray-100">
          <h2 className="text-base font-bold text-gray-900">Account Lists</h2>
          <p className="text-xs text-gray-500 mt-0.5">Here&rsquo;s a list of your accounts.</p>
        </div>

        {/* Table */}
        <AccountsTable
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onAddNew={handleTabCreate}
        />
      </div>

      {/* Create modal triggered from tab */}
      <AccountFormModal
        account={null}
        isOpen={formModalOpen}
        onClose={handleModalClose}
      />
    </div>
  );
}
