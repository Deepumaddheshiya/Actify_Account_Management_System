import { AlertTriangle, X } from 'lucide-react';

/**
 * Modal dialog to confirm deletion of an account.
 * Calls onConfirm() when the user clicks Delete,
 * or onCancel() when dismissed.
 */
export default function DeleteConfirmation({ account, onConfirm, onCancel }) {
  if (!account) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-dialog-title"
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-11 h-11 rounded-full bg-red-50 flex items-center justify-center">
            <AlertTriangle size={22} className="text-red-600" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 id="delete-dialog-title" className="text-base font-semibold text-gray-900">
              Delete Account
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Are you sure you want to delete{' '}
              <span className="font-medium text-gray-800">{account.accountName}</span>?
              This action cannot be undone.
            </p>
          </div>
          <button
            onClick={onCancel}
            className="flex-shrink-0 p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
            aria-label="Close dialog"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            id="confirm-delete-button"
          >
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}
