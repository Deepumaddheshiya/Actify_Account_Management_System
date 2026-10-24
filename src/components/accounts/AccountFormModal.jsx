import { X } from 'lucide-react';
import AccountForm from './AccountForm';

/**
 * Modal wrapper that slides in a panel to host AccountForm.
 * Supports both create and edit modes based on presence of `account` prop.
 */
export default function AccountFormModal({ account, isOpen, onClose }) {
  if (!isOpen) return null;

  const isEditing = Boolean(account);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-end sm:justify-center p-0 sm:p-4 bg-black/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="form-modal-title"
      onClick={(e) => {
        // Close when clicking backdrop
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative bg-white w-full sm:w-full sm:max-w-2xl h-full sm:h-auto sm:max-h-[90vh] rounded-none sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Modal header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white sticky top-0 z-10">
          <div>
            <h2 id="form-modal-title" className="text-base font-semibold text-gray-900">
              {isEditing ? 'Edit Account' : 'Add New Account'}
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              {isEditing
                ? `Editing: ${account.accountName}`
                : 'Fill in the details to create a new account record.'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
            aria-label="Close form"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          <AccountForm
            account={isEditing ? account : null}
            onSuccess={onClose}
            onCancel={onClose}
          />
        </div>
      </div>
    </div>
  );
}
