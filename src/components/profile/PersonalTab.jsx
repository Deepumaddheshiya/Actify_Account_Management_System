import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Save, AlertCircle } from 'lucide-react';

const STORAGE_KEY = 'actify_profile_personal';

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

function FieldError({ message }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-red-500">
      <AlertCircle size={11} className="flex-shrink-0" />
      {message}
    </p>
  );
}

const inputCls = (err) =>
  `w-full px-3 py-2 text-sm border rounded focus:outline-none focus:ring-1 transition placeholder-gray-400
  ${err
    ? 'border-red-400 focus:ring-red-300 bg-white'
    : 'border-gray-300 focus:ring-primary-500 focus:border-primary-400 bg-white'
  }`;

function Field({ label, id, required, error, children }) {
  return (
    <div className="flex flex-col gap-0.5">
      <label htmlFor={id} className="text-xs font-semibold text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
      <FieldError message={error?.message} />
    </div>
  );
}

const COUNTRIES = [
  'India', 'United States', 'United Kingdom', 'Canada', 'Australia',
  'Germany', 'France', 'Singapore', 'UAE', 'Other',
];

const STATES = [
  'Andhra Pradesh', 'Bihar', 'Delhi', 'Gujarat', 'Karnataka', 'Kerala',
  'Maharashtra', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh',
  'West Bengal', 'Other',
];

export default function PersonalTab() {
  const saved = loadSaved();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      firstName: saved.firstName || '',
      middleName: saved.middleName || '',
      lastName: saved.lastName || '',
      email: saved.email || '',
      phone: saved.phone || '',
      address: saved.address || '',
      pinCode: saved.pinCode || '',
      country: saved.country || '',
      state: saved.state || '',
      city: saved.city || '',
    },
    mode: 'onBlur',
  });

  const onSubmit = (data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    toast.success('Personal details saved successfully!');
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">

      {/* ── Gradient banner exactly matching screenshot ── */}
      <div
        className="px-6 py-5"
        style={{
          background: 'linear-gradient(135deg, #ec4899 0%, #a855f7 55%, #6366f1 100%)',
        }}
      >
        <h2 className="text-xl font-bold text-white leading-tight">Personal Details</h2>
        <p className="mt-1 text-sm font-medium" style={{ color: '#ffa07a' }}>
          Make changes to your Profile Account here.{' '}
          <span className="font-semibold">Click save when you&rsquo;re done.</span>
        </p>
      </div>

      {/* ── Form ── */}
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="p-6 space-y-4">

        {/* Row 1 — First Name | Middle Name | Last Name */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Field label="First Name" id="firstName" required error={errors.firstName}>
            <input
              id="firstName"
              type="text"
              placeholder="First name"
              className={inputCls(errors.firstName)}
              {...register('firstName', { required: 'First name is required.' })}
            />
          </Field>

          <Field label="Middle Name" id="middleName" error={errors.middleName}>
            <input
              id="middleName"
              type="text"
              placeholder="Middle name"
              className={inputCls(false)}
              {...register('middleName')}
            />
          </Field>

          <Field label="last Name" id="lastName" required error={errors.lastName}>
            <input
              id="lastName"
              type="text"
              placeholder="Last name"
              className={inputCls(errors.lastName)}
              {...register('lastName', { required: 'Last name is required.' })}
            />
          </Field>
        </div>

        {/* Row 2 — Email | Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Email" id="email" required error={errors.email}>
            <input
              id="email"
              type="email"
              placeholder="deepu18@gmail.com"
              className={inputCls(errors.email)}
              {...register('email', {
                required: 'Email is required.',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Enter a valid email address.',
                },
              })}
            />
          </Field>

          <Field label="Phone" id="phone" required error={errors.phone}>
            <input
              id="phone"
              type="tel"
              placeholder="7208030455"
              className={inputCls(errors.phone)}
              {...register('phone', {
                required: 'Phone is required.',
                pattern: {
                  value: /^[+]?[\d\s\-(). ]{7,20}$/,
                  message: 'Enter a valid phone number.',
                },
              })}
            />
          </Field>
        </div>

        {/* Row 3 — Address (full-width textarea) */}
        <Field label="Address" id="address" required error={errors.address}>
          <textarea
            id="address"
            rows={3}
            placeholder="Type your address here."
            className={inputCls(errors.address) + ' resize-none'}
            {...register('address', { required: 'Address is required.' })}
          />
        </Field>

        {/* Row 4 — Pin Code | Country | State | City */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Field label="Pin Code" id="pinCode" required error={errors.pinCode}>
            <input
              id="pinCode"
              type="text"
              placeholder="Pin code"
              className={inputCls(errors.pinCode)}
              {...register('pinCode', {
                required: 'Pin code is required.',
                pattern: {
                  value: /^[A-Z0-9 \-]{3,10}$/i,
                  message: 'Enter a valid pin/zip code.',
                },
              })}
            />
          </Field>

          <Field label="Country" id="country" required error={errors.country}>
            <select
              id="country"
              className={inputCls(errors.country) + ' cursor-pointer'}
              {...register('country', { required: 'Country is required.' })}
            >
              <option value="">Country</option>
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </Field>

          <Field label="State" id="state" required error={errors.state}>
            <select
              id="state"
              className={inputCls(errors.state) + ' cursor-pointer'}
              {...register('state', { required: 'State is required.' })}
            >
              <option value="">State</option>
              {STATES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </Field>

          <Field label="City" id="city" required error={errors.city}>
            <input
              id="city"
              type="text"
              placeholder="City"
              className={inputCls(errors.city)}
              {...register('city', { required: 'City is required.' })}
            />
          </Field>
        </div>

        {/* Save button */}
        <div className="flex justify-end pt-2 border-t border-gray-100">
          <button
            type="submit"
            disabled={isSubmitting}
            id="save-personal-button"
            className="flex items-center gap-2 px-6 py-2 text-sm font-semibold text-white bg-primary-600 rounded hover:bg-primary-700 disabled:opacity-60 transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
          >
            <Save size={15} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
