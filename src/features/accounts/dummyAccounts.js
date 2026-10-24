/**
 * Indian style dummy accounts dataset — 100 fictional records.
 * Covers multiple industries, Indian phone formatting, and example domains.
 * No real personal data used.
 */

const industries = [
  'Information Technology',
  'Healthcare',
  'Finance',
  'Retail',
  'Manufacturing',
  'Education',
  'Real Estate',
  'Logistics',
  'Telecommunications',
  'Hospitality',
];

const statuses = ['Active', 'Inactive'];

const prefixes = [
  'Astra', 'Bharat', 'Crest', 'Dhan', 'Eka', 'Fluent', 'Giga', 'Harsha',
  'Iris', 'Jiva', 'Kirana', 'Lumin', 'Mitra', 'Nexus', 'Omni', 'Prerna',
  'Quanta', 'Rashmi', 'Sutra', 'Trident', 'Ujjwal', 'Vivid', 'Waves', 'Xenon', 'Yukti', 'Zest'
];

const suffixes = [
  'Technologies', 'Solutions', 'Systems', 'Enterprises', 'Services', 'Industries', 'Consultants', 'Ventures'
];

const tlds = ['example.in', 'example.com'];

const remarks = [
  'Key enterprise client',
  'Renewal due Q1',
  'High-growth prospect',
  'Referred by partner',
  'Premium tier subscriber',
  'Pending contract review',
  'Quarterly review scheduled',
  'Long-term strategic account',
  'Trial period ending soon',
  'Escalated support ticket',
  'Onboarding in progress',
  'VIP client — handle with priority',
  'Dormant — requires re-engagement',
  'New lead converted last quarter',
  '',
  '',
  '',
];

function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function generateId(index) {
  return `acc-${String(index + 1).padStart(4, '0')}`;
}

function generatePhone(index) {
  // Generate a deterministic 10‑digit number and format as +91-XXXXXXXXXX
  const base = (index * 1234567) % 10000000000;
  const num = String(base).padStart(10, '0');
  return `+91-${num}`;
}

function generateRecord(index) {
  const prefix = prefixes[index % prefixes.length];
  const suffix = suffixes[Math.floor(index / prefixes.length) % suffixes.length];
  const accountName = `${prefix} ${suffix}`;
  const domain = `${slugify(prefix)}${slugify(suffix)}`;
  const industry = industries[index % industries.length];
  const status = statuses[index % 3 === 0 ? 1 : 0]; // ~33% Inactive
  const remark = remarks[index % remarks.length];
  const email = `contact@${domain}.${tlds[index % tlds.length]}`;
  const phone = generatePhone(index);
  const website = `https://www.${domain}.${tlds[index % tlds.length]}`;

  return {
    id: generateId(index),
    accountName,
    email,
    phone,
    website,
    industry,
    status,
    remark,
  };
}

export const dummyAccounts = Array.from({ length: 100 }, (_, i) => generateRecord(i));
