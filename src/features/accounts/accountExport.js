import * as XLSX from 'xlsx';
import toast from 'react-hot-toast';

/**
 * Export a list of accounts to a .xlsx file.
 * @param {Array} accounts - The filtered account records to export.
 */
export function exportAccountsToExcel(accounts) {
  try {
    if (accounts.length === 0) {
      toast.error('No records to export.');
      return;
    }

    // Map records to flat, human-readable rows (exclude internal id)
    const rows = accounts.map((a) => ({
      'Account Name': a.accountName,
      'Email': a.email,
      'Phone Number': a.phone,
      'Website': a.website ?? '',
      'Industry': a.industry,
      'Account Status': a.status,
      'Remark': a.remark ?? '',
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);

    // Auto-size columns
    const colWidths = Object.keys(rows[0]).map((key) => ({
      wch: Math.max(key.length, ...rows.map((r) => String(r[key] ?? '').length)) + 2,
    }));
    worksheet['!cols'] = colWidths;

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Accounts');

    // Filename with today's date
    const today = new Date().toISOString().slice(0, 10);
    XLSX.writeFile(workbook, `accounts_${today}.xlsx`);

    toast.success(`Exported ${accounts.length} record${accounts.length !== 1 ? 's' : ''} to Excel.`);
  } catch (err) {
    console.error('Excel export error:', err);
    toast.error('Export failed. Please try again.');
  }
}
