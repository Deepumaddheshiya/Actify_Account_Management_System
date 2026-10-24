/**
 * Shared form validation rules for AccountForm (React Hook Form).
 * Kept separate so they can be reused or unit-tested independently.
 */

export const INDUSTRIES = [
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

export const ACCOUNT_STATUSES = ['Active', 'Inactive'];

export const accountValidationRules = {
  accountName: {
    required: 'Account name is required.',
    maxLength: { value: 100, message: 'Account name must be 100 characters or fewer.' },
    validate: (v) =>
      v.trim().length > 0 || 'Account name cannot be blank or whitespace only.',
  },

  email: {
    required: 'Email address is required.',
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Please enter a valid email address.',
    },
  },

  phone: {
    required: 'Phone number is required.',
    pattern: {
      // Accepts international formats: +91-720-8030-455, (555) 000-0000, 555.000.0000, etc.
      value: /^[+]?[\d\s\-(). ]{7,20}$/,
      message: 'Please enter a valid phone number (7–20 digits, may include +, -, spaces).',
    },
  },

  website: {
    validate: (v) => {
      if (!v || v.trim() === '') return true; // optional
      try {
        const url = v.startsWith('http') ? v : `https://${v}`;
        new URL(url);
        return true;
      } catch {
        return 'Please enter a valid URL (e.g., https://example.com).';
      }
    },
  },

  industry: {
    required: 'Please select an industry.',
  },

  status: {
    required: 'Please select an account status.',
  },

  remark: {
    maxLength: { value: 300, message: 'Remark must be 300 characters or fewer.' },
  },
};
