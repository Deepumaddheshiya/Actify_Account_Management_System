import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';

/**
 * Table column header with sort-direction indicator.
 * Matches the reference screenshot style with border separators.
 */
export default function SortableHeader({
  label, sortKey, currentSortKey, currentSortDir, onSort,
}) {
  const isActive = currentSortKey === sortKey;

  return (
    <th
      scope="col"
      className="px-4 py-3 text-left text-xs font-semibold text-gray-600 bg-gray-50 border-b border-gray-200 whitespace-nowrap select-none"
    >
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className={`inline-flex items-center gap-1 group transition-colors
          ${isActive ? 'text-primary-700' : 'text-gray-600 hover:text-gray-900'}`}
        aria-label={`Sort by ${label}${isActive
          ? (currentSortDir === 'asc' ? ', ascending' : ', descending')
          : ''}`}
      >
        {/* Separator pip matching screenshot */}
        <span className="text-gray-300 mr-1 font-normal">|</span>
        <span>{label}</span>
        <span className="flex-shrink-0 ml-0.5">
          {isActive ? (
            currentSortDir === 'asc'
              ? <ChevronUp   size={13} className="text-primary-600" />
              : <ChevronDown size={13} className="text-primary-600" />
          ) : (
            <ChevronsUpDown size={13} className="text-gray-300 group-hover:text-gray-400" />
          )}
        </span>
      </button>
    </th>
  );
}
