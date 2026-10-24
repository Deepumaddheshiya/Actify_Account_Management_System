import { SearchX } from 'lucide-react';

export default function EmptyState({ query }) {
  return (
    <tr>
      <td colSpan={8} className="py-20 text-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center">
            <SearchX size={28} className="text-gray-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-700">
              {query ? `No results for "${query}"` : 'No accounts found'}
            </p>
            <p className="text-xs text-gray-400 mt-1">
              {query
                ? 'Try adjusting your search or clearing the filter.'
                : 'Add a new account to get started.'}
            </p>
          </div>
        </div>
      </td>
    </tr>
  );
}
