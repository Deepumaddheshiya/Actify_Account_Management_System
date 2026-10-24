import { useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addAccount } from '../features/accounts/accountsSlice';
import { selectAllAccounts } from '../features/accounts/accountsSlice';
import { INDUSTRIES, ACCOUNT_STATUSES } from '../features/accounts/accountValidation';
import toast from 'react-hot-toast';
import {
  Upload, FileText, AlertTriangle, CheckCircle2,
  X, Download, Eye, RefreshCw,
} from 'lucide-react';

/** Generate a simple UUID v4 */
function uuidv4() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * Very lightweight CSV parser that handles quoted fields, commas inside quotes,
 * and \r\n / \n line endings — using only browser built-ins (no external lib needed).
 */
function parseCSV(text) {
  const lines = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  const rows = [];
  for (const line of lines) {
    if (!line.trim()) continue;
    const fields = [];
    let cur = '';
    let inQuote = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuote && line[i + 1] === '"') { cur += '"'; i++; }
        else inQuote = !inQuote;
      } else if (ch === ',' && !inQuote) {
        fields.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    fields.push(cur.trim());
    rows.push(fields);
  }
  return rows;
}

/** Expected CSV column headers (case-insensitive matching) */
const EXPECTED_HEADERS = ['accountname', 'email', 'phone', 'website', 'industry', 'status', 'remark'];
const DISPLAY_HEADERS  = ['Account Name', 'Email', 'Phone', 'Website', 'Industry', 'Status', 'Remark'];

/** Map a parsed row to the account data model. Returns null if critically invalid. */
function mapRow(headers, row) {
  const get = (key) => {
    const idx = headers.indexOf(key);
    return idx >= 0 ? (row[idx] ?? '').trim() : '';
  };

  const accountName = get('accountname');
  const email       = get('email');
  const phone       = get('phone');
  const website     = get('website');
  const industry    = get('industry');
  const status      = get('status');
  const remark      = get('remark');

  const errors = [];
  if (!accountName) errors.push('Account Name is required');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Valid Email required');
  if (!phone) errors.push('Phone is required');

  // Normalise industry
  const normIndustry = INDUSTRIES.find((i) => i.toLowerCase() === industry.toLowerCase()) || industry || 'Technology';
  // Normalise status
  const normStatus = ACCOUNT_STATUSES.find((s) => s.toLowerCase() === status.toLowerCase()) || 'Active';

  return {
    id: uuidv4(),
    accountName,
    email: email.toLowerCase(),
    phone,
    website: website ? (website.startsWith('http') ? website : `https://${website}`) : '',
    industry: normIndustry,
    status: normStatus,
    remark,
    _errors: errors,
    _valid: errors.length === 0,
  };
}

/** Download a sample CSV template */
function downloadTemplate() {
  const header = 'AccountName,Email,Phone,Website,Industry,Status,Remark';
  const sample = [
    'Acme Corp,contact@acme.com,+1-555-100-2000,https://acme.com,Technology,Active,Sample record',
    'Beta LLC,info@beta.io,+1-555-200-3000,https://beta.io,Finance,Inactive,Another sample',
  ].join('\n');
  const blob = new Blob([`${header}\n${sample}`], { type: 'text/csv' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = 'accounts_template.csv';
  a.click();
  URL.revokeObjectURL(url);
}

export default function AccountUploadPage() {
  const dispatch = useDispatch();
  const accounts = useSelector(selectAllAccounts);
  const fileRef = useRef(null);

  const [fileName,   setFileName]   = useState('');
  const [fileError,  setFileError]  = useState('');
  const [parsed,     setParsed]     = useState(null);  // array of mapped rows
  const [importing,  setImporting]  = useState(false);
  const [imported,   setImported]   = useState(false);

  function reset() {
    setFileName('');
    setFileError('');
    setParsed(null);
    setImported(false);
    if (fileRef.current) fileRef.current.value = '';
  }

  function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.name.endsWith('.csv') && file.type !== 'text/csv') {
      setFileError('Invalid file type. Please select a .csv file.');
      setFileName('');
      setParsed(null);
      return;
    }

    setFileError('');
    setFileName(file.name);
    setImported(false);

    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target.result;
      if (!text || !text.trim()) {
        setFileError('The file is empty.');
        setParsed(null);
        return;
      }

      const rows = parseCSV(text);
      if (rows.length < 2) {
        setFileError('The file must contain at least one header row and one data row.');
        setParsed(null);
        return;
      }

      // Normalize header row
      const rawHeaders = rows[0].map((h) => h.replace(/\s+/g, '').toLowerCase());

      // Check required headers present
      const missingHeaders = ['accountname', 'email', 'phone'].filter((h) => !rawHeaders.includes(h));
      if (missingHeaders.length > 0) {
        setFileError(`Missing required columns: ${missingHeaders.join(', ')}. Please check the template.`);
        setParsed(null);
        return;
      }

      const dataRows = rows.slice(1);
      const mapped   = dataRows.map((row) => mapRow(rawHeaders, row));
      setParsed(mapped);
    };
    reader.readAsText(file);
  }

  function handleImport() {
    if (!parsed) return;
    // Filter out duplicates and keep only valid rows
    const valid = parsed.filter((r) => {
      if (!r._valid) return false;
      const duplicate = accounts.some((acct) => acct.email.toLowerCase() === r.email.toLowerCase());
      if (duplicate) {
        r._errors.push('Duplicate email – record already exists');
        r._valid = false;
        return false;
      }
      return true;
    });
    if (valid.length === 0) {
      toast.error('No new valid records to import (all rows are invalid or duplicates).');
      return;
    }
    setImporting(true);
    valid.forEach((row) => {
      const { _errors: _e, _valid: _v, ...account } = row;
      dispatch(addAccount(account));
    });
    setTimeout(() => {
      setImporting(false);
      setImported(true);
      toast.success(`Successfully imported ${valid.length} new account${valid.length !== 1 ? 's' : ''}.`);
    }, 400);
  }

  const validCount   = parsed ? parsed.filter((r) => r._valid).length : 0;
  const invalidCount = parsed ? parsed.filter((r) => !r._valid).length : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-gray-900">Account Upload</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          Import account records from a CSV file. Preview and validate before importing.
        </p>
      </div>

      {/* Instructions card */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-5">
        <div className="flex items-start gap-4 flex-wrap sm:flex-nowrap">
          <div className="flex-1 min-w-0">
            <h2 className="text-sm font-semibold text-gray-800 mb-2">How to use</h2>
            <ol className="text-xs text-gray-600 space-y-1 list-decimal list-inside">
              <li>Download the CSV template to see the required column format.</li>
              <li>Fill in your account data — <code className="bg-gray-100 px-1 rounded">AccountName</code>, <code className="bg-gray-100 px-1 rounded">Email</code>, and <code className="bg-gray-100 px-1 rounded">Phone</code> are required.</li>
              <li>Upload your completed CSV file.</li>
              <li>Review the preview — invalid rows are highlighted in red.</li>
              <li>Click <strong>Import Valid Records</strong> to add them to your account list.</li>
            </ol>
          </div>
          <button
            type="button"
            onClick={downloadTemplate}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-primary-700 bg-primary-50 border border-primary-200 rounded-lg hover:bg-primary-100 transition-colors whitespace-nowrap flex-shrink-0"
          >
            <Download size={15} />
            Download Template
          </button>
        </div>
      </div>

      {/* Upload zone */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-5">
        <h2 className="text-sm font-semibold text-gray-800 mb-4">Select CSV File</h2>

        <label
          htmlFor="csv-file-input"
          className={`flex flex-col items-center justify-center gap-3 border-2 border-dashed rounded-xl p-10 cursor-pointer transition-colors
            ${fileError ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50 hover:border-primary-300 hover:bg-primary-50'}`}
        >
          <Upload size={32} className={fileError ? 'text-red-400' : 'text-gray-400'} />
          <div className="text-center">
            <p className="text-sm font-medium text-gray-700">
              {fileName ? fileName : 'Click to browse or drag & drop'}
            </p>
            <p className="text-xs text-gray-400 mt-1">Only .csv files are accepted</p>
          </div>
          <input
            id="csv-file-input"
            ref={fileRef}
            type="file"
            accept=".csv,text/csv"
            onChange={handleFile}
            className="sr-only"
          />
        </label>

        {fileError && (
          <div className="mt-3 flex items-start gap-2 text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            <AlertTriangle size={14} className="flex-shrink-0 mt-0.5" />
            {fileError}
          </div>
        )}

        {parsed && (
          <div className="mt-4 flex flex-wrap gap-3 items-center">
            <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              <CheckCircle2 size={13} /> {validCount} valid
            </div>
            {invalidCount > 0 && (
              <div className="flex items-center gap-1.5 text-xs font-medium text-red-600 bg-red-50 px-2.5 py-1 rounded-full border border-red-200">
                <AlertTriangle size={13} /> {invalidCount} invalid (will be skipped)
              </div>
            )}
            <button
              type="button"
              onClick={reset}
              className="ml-auto flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100 px-2.5 py-1 rounded-md transition-colors"
            >
              <RefreshCw size={12} /> Clear
            </button>
          </div>
        )}
      </div>

      {/* Preview table */}
      {parsed && parsed.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-100">
            <Eye size={15} className="text-primary-600" />
            <h2 className="text-sm font-semibold text-gray-800">
              Preview — {parsed.length} row{parsed.length !== 1 ? 's' : ''}
            </h2>
          </div>

          <div className="overflow-x-auto scrollbar-thin">
            <table className="min-w-full divide-y divide-gray-100 text-xs">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-2.5 text-left font-semibold text-gray-500 uppercase tracking-wider w-8">#</th>
                  {DISPLAY_HEADERS.map((h) => (
                    <th key={h} className="px-3 py-2.5 text-left font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                  <th className="px-3 py-2.5 text-left font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {parsed.map((row, idx) => (
                  <tr key={row.id} className={row._valid ? 'hover:bg-gray-50' : 'bg-red-50'}>
                    <td className="px-3 py-2 text-gray-400">{idx + 1}</td>
                    <td className="px-3 py-2 font-medium text-gray-800 whitespace-nowrap">{row.accountName || <span className="text-red-400 italic">empty</span>}</td>
                    <td className="px-3 py-2 text-gray-600 whitespace-nowrap">{row.email}</td>
                    <td className="px-3 py-2 text-gray-600 whitespace-nowrap">{row.phone}</td>
                    <td className="px-3 py-2 text-gray-600 whitespace-nowrap max-w-[120px] truncate" title={row.website}>{row.website}</td>
                    <td className="px-3 py-2 text-gray-600 whitespace-nowrap">{row.industry}</td>
                    <td className="px-3 py-2">
                      <span className={`px-1.5 py-0.5 rounded-full font-medium ${row.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-gray-500 max-w-[120px] truncate">{row.remark}</td>
                    <td className="px-3 py-2">
                      {row._valid ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                          <CheckCircle2 size={12} /> Valid
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-red-600 font-medium" title={row._errors.join(', ')}>
                          <AlertTriangle size={12} /> {row._errors[0]}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between gap-3 px-5 py-4 border-t border-gray-100 bg-gray-50 flex-wrap">
            <p className="text-xs text-gray-500">
              {invalidCount > 0
                ? `${invalidCount} invalid row${invalidCount > 1 ? 's' : ''} will be skipped. Only ${validCount} valid row${validCount > 1 ? 's' : ''} will be imported.`
                : `All ${validCount} rows are valid and ready to import.`}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={reset}
                className="px-3 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleImport}
                disabled={validCount === 0 || importing || imported}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
                id="import-button"
              >
                {imported ? (
                  <><CheckCircle2 size={15} /> Imported!</>
                ) : importing ? (
                  <>Importing…</>
                ) : (
                  <><Upload size={15} /> Import {validCount} Valid Record{validCount !== 1 ? 's' : ''}</>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Empty state for no file */}
      {!parsed && !fileError && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <FileText size={40} className="text-gray-300 mb-3" />
          <p className="text-sm font-medium text-gray-600">No file selected</p>
          <p className="text-xs text-gray-400 mt-1">Upload a CSV file above to preview and import accounts.</p>
        </div>
      )}
    </div>
  );
}
