/**
 * Derived selectors for account data.
 * All filtering, sorting, and pagination is computed here — never mutating Redux state.
 */

/** Select the raw accounts list from Redux state. */
export const selectAllAccounts = (state) => state.accounts.list;

/**
 * Filter accounts by a global search query across all user-visible fields.
 * Case-insensitive, trims whitespace, supports partial matches.
 */
export function filterAccounts(accounts, query) {
  const q = query.trim().toLowerCase();
  if (!q) return accounts;
  return accounts.filter((a) => {
    const fields = [
      a.accountName,
      a.email,
      a.phone,
      a.website,
      a.industry,
      a.status,
      a.remark,
    ];
    return fields.some((f) => (f ?? '').toLowerCase().includes(q));
  });
}

/**
 * Sort accounts by a given column key and direction.
 * Returns a new array — does not mutate input.
 */
export function sortAccounts(accounts, sortKey, sortDir) {
  if (!sortKey) return accounts;

  return [...accounts].sort((a, b) => {
    const aVal = (a[sortKey] ?? '').toString().toLowerCase();
    const bVal = (b[sortKey] ?? '').toString().toLowerCase();

    if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;
    return 0;
  });
}

/**
 * Paginate a list.
 * Returns { pageData, totalPages, totalCount, safeCurrentPage }.
 */
export function paginateAccounts(accounts, currentPage, pageSize = 10) {
  const totalCount = accounts.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  // Guard against out-of-bounds page after filter/delete
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const start = (safeCurrentPage - 1) * pageSize;
  const pageData = accounts.slice(start, start + pageSize);
  return { pageData, totalPages, totalCount, safeCurrentPage };
}
