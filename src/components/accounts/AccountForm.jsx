import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { addAccount, updateAccount } from '../../features/accounts/accountsSlice';
import {
  accountValidationRules,
  INDUSTRIES,
  ACCOUNT_STATUSES,
} from '../../features/accounts/accountValidation';
import toast from 'react-hot-toast';
import { AlertCircle } from 'lucide-react';

/** Generate a simple UUID v4. */
function uuidv4() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function FieldError({ message }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-red-600">
      <AlertCircle size={12} className="flex-shrink-0" />
      {message}
    </p>
  );
}

function FormField({ label, htmlFor, required, error, children }) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="block text-xs font-semibold text-gray-600 mb-1"
      >
        {label}
        {required && <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>}
      </label>
      {children}
      <FieldError message={error?.message} />
    </div>
  );
}

const inputCls = (hasError) =>
  `w-full px-3 py-2 text-sm border rounded-lg bg-white focus:outline-none focus:ring-2 transition
  ${hasError
    ? 'border-red-400 focus:ring-red-300 focus:border-red-400'
    : 'border-gray-200 focus:ring-primary-500 focus:border-primary-500'
  }`;

/**
 * AccountForm — create or edit an account.
 * Receives optional `account` prop for edit mode.
 * Calls `onSuccess()` after successful submission.
 */
export default function AccountForm({ account, onSuccess, onCancel }) {
  const dispatch = useDispatch();
  const isEditing = Boolean(account);

  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      accountName: '',
      email: '',
      phone: '',
      website: '',
      industry: '',
      status: '',
      remark: '',
    },
    mode: 'onBlur',
  });

  // Populate form when editing
  useEffect(() => {
    if (account) {
      reset({
        accountName: account.accountName ?? '',
        email: account.email ?? '',
        phone: account.phone ?? '',
        website: account.website ?? '',
        industry: account.industry ?? '',
        status: account.status ?? '',
        remark: account.remark ?? '',
      });
    } else {
      reset();
    }
  }, [account, reset]);

  // Focus first error field on failed submission
  useEffect(() => {
    const firstError = Object.keys(errors)[0];
    if (firstError) setFocus(firstError);
  }, [errors, setFocus]);

  const onSubmit = async (data) => {
    // Normalize values
    const payload = {
      accountName: data.accountName.trim(),
      email: data.email.trim().toLowerCase(),
      phone: data.phone.trim(),
      website: data.website?.trim()
        ? data.website.startsWith('http')
          ? data.website.trim()
          : `https://${data.website.trim()}`
        : '',
      industry: data.industry,
      status: data.status,
      remark: data.remark?.trim() ?? '',
    };

    if (isEditing) {
      dispatch(updateAccount({ ...payload, id: account.id }));
      toast.success('Account updated successfully!');
    } else {
      dispatch(addAccount({ ...payload, id: uuidv4() }));
      toast.success('Account created successfully!');
    }

    onSuccess?.();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-4"
      id="account-form"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Account Name */}
        <FormField
          label="Account Name"
          htmlFor="accountName"
          required
          error={errors.accountName}
        >
          <input
            id="accountName"
            type="text"
            placeholder="e.g. Deepu Maddheshiya"
            autoComplete="organization"
            className={inputCls(!!errors.accountName)}
            {...register('accountName', accountValidationRules.accountName)}
          />
        </FormField>

        {/* Email */}
        <FormField label="Email" htmlFor="email" required error={errors.email}>
          <input
            id="email"
            type="email"
            placeholder="deepu18@example.com"
            autoComplete="email"
            className={inputCls(!!errors.email)}
            {...register('email', accountValidationRules.email)}
          />
        </FormField>

        {/* Phone */}
        <FormField label="Phone Number" htmlFor="phone" required error={errors.phone}>
          <input
            id="phone"
            type="tel"
            placeholder="+91-720-803-0455"
            autoComplete="tel"
            className={inputCls(!!errors.phone)}
            {...register('phone', accountValidationRules.phone)}
          />
        </FormField>

        {/* Website */}
        <FormField label="Website" htmlFor="website" error={errors.website}>
          <input
            id="website"
            type="url"
            placeholder="https://example.com (optional)"
            autoComplete="url"
            className={inputCls(!!errors.website)}
            {...register('website', accountValidationRules.website)}
          />
        </FormField>

        {/* Industry */}
        <FormField label="Industry" htmlFor="industry" required error={errors.industry}>
          <select
            id="industry"
            className={inputCls(!!errors.industry) + ' cursor-pointer'}
            {...register('industry', accountValidationRules.industry)}
          >
            <option value="">Select industry…</option>
            {INDUSTRIES.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </select>
        </FormField>

        {/* Status */}
        <FormField label="Account Status" htmlFor="status" required error={errors.status}>
          <select
            id="status"
            className={inputCls(!!errors.status) + ' cursor-pointer'}
            {...register('status', accountValidationRules.status)}
          >
            <option value="">Select status…</option>
            {ACCOUNT_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      {/* Remark — full width */}
      <FormField label="Remark" htmlFor="remark" error={errors.remark}>
        <textarea
          id="remark"
          rows={3}
          placeholder="Optional notes about this account…"
          className={inputCls(!!errors.remark) + ' resize-none'}
          {...register('remark', accountValidationRules.remark)}
        />
      </FormField>

      {/* Form actions */}
      <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-5 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
          id="submit-account-button"
        >
          {isSubmitting ? 'Saving…' : isEditing ? 'Update Account' : 'Create Account'}
        </button>
      </div>
    </form>
  );
}
