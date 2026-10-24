import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, Save, X, Briefcase, AlertCircle } from 'lucide-react';

const STORAGE_KEY = 'actify_profile_experience';

function loadSaved() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
  catch { return []; }
}
function persist(records) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

const EMPLOYMENT_TYPES = ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship', 'Remote'];

function FieldError({ message }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-red-600">
      <AlertCircle size={11} /> {message}
    </p>
  );
}
const inputCls = (err) =>
  `w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 transition
  ${err ? 'border-red-400 focus:ring-red-300' : 'border-gray-200 focus:ring-primary-500 focus:border-primary-500'}`;

function Field({ label, id, required, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-gray-600 mb-1">
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
      <FieldError message={error?.message} />
    </div>
  );
}

function ExperienceForm({ initial, onSave, onCancel }) {
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    defaultValues: initial || {
      jobTitle: '', company: '', employmentType: '', location: '',
      startDate: '', endDate: '', currentlyWorking: false, description: '',
    },
    mode: 'onBlur',
  });
  const currentlyWorking = watch('currentlyWorking');
  const startDate = watch('startDate');

  const onSubmit = (data) => onSave(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 p-5 bg-gray-50 rounded-xl border border-gray-200">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Job Title" id="jobTitle" required error={errors.jobTitle}>
          <input id="jobTitle" type="text" placeholder="e.g. Full Stack developer"
            className={inputCls(errors.jobTitle)}
            {...register('jobTitle', { required: 'Job title is required.' })} />
        </Field>
        <Field label="Company Name" id="company" required error={errors.company}>
          <input id="company" type="text" placeholder="e.g. Actify"
            className={inputCls(errors.company)}
            {...register('company', { required: 'Company name is required.' })} />
        </Field>
        <Field label="Employment Type" id="employmentType" error={errors.employmentType}>
          <select id="employmentType" className={inputCls(false) + ' cursor-pointer'}
            {...register('employmentType')}>
            <option value="">Select…</option>
            {EMPLOYMENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="Location" id="location" error={errors.location}>
          <input id="location" type="text" placeholder="e.g. Mumbai, India"
            className={inputCls(false)} {...register('location')} />
        </Field>
        <Field label="Start Date" id="startDate" required error={errors.startDate}>
          <input id="startDate" type="month"
            className={inputCls(errors.startDate)}
            {...register('startDate', { required: 'Start date is required.' })} />
        </Field>

        {/* End Date — hidden when currentlyWorking */}
        <div>
          <Field label="End Date" id="endDate" error={errors.endDate}>
            <input id="endDate" type="month"
              disabled={currentlyWorking}
              className={inputCls(errors.endDate) + (currentlyWorking ? ' opacity-40 cursor-not-allowed' : '')}
              {...register('endDate', {
                validate: (v) => {
                  if (currentlyWorking) return true;
                  if (!v) return 'End date is required (or check "Currently Working Here").';
                  if (startDate && v < startDate) return 'End date must be on or after start date.';
                  return true;
                },
              })} />
          </Field>
          {/* Currently Working checkbox */}
          <label className="flex items-center gap-2 mt-2 cursor-pointer select-none">
            <input
              type="checkbox"
              id="currentlyWorking"
              className="w-4 h-4 accent-primary-600 rounded"
              {...register('currentlyWorking')}
              onChange={(e) => {
                setValue('currentlyWorking', e.target.checked);
                if (e.target.checked) setValue('endDate', '');
              }}
            />
            <span className="text-xs text-gray-600">Currently working here</span>
          </label>
        </div>
      </div>

      <Field label="Description" id="exp-description" error={errors.description}>
        <textarea id="exp-description" rows={3} placeholder="Key responsibilities and achievements…"
          className={inputCls(false) + ' resize-none'} {...register('description')} />
      </Field>

      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel}
          className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors">
          <X size={14} /> Cancel
        </button>
        <button type="submit"
          className="flex items-center gap-1.5 px-4 py-1.5 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors">
          <Save size={14} /> Save
        </button>
      </div>
    </form>
  );
}

function ExpCard({ record, index, onEdit, onDelete }) {
  const dateLabel = record.currentlyWorking
    ? `${record.startDate} — Present`
    : record.startDate && record.endDate
      ? `${record.startDate} — ${record.endDate}`
      : record.startDate || '';

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Briefcase size={18} className="text-primary-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">{record.jobTitle || 'Unnamed Role'}</p>
            <p className="text-xs text-gray-600 mt-0.5">{record.company}</p>
            <div className="flex flex-wrap gap-2 mt-1.5">
              {record.employmentType && <span className="text-[10px] bg-primary-50 text-primary-700 px-2 py-0.5 rounded-full border border-primary-200">{record.employmentType}</span>}
              {record.location && <span className="text-[10px] text-gray-500">{record.location}</span>}
              {dateLabel && <span className="text-[10px] text-gray-500">{dateLabel}</span>}
              {record.currentlyWorking && <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full">Current</span>}
            </div>
            {record.description && <p className="text-xs text-gray-400 mt-1.5 line-clamp-2">{record.description}</p>}
          </div>
        </div>
        <div className="flex gap-1 flex-shrink-0">
          <button onClick={() => onEdit(index)} className="p-1.5 rounded-lg text-gray-400 hover:text-primary-600 hover:bg-primary-50 transition-colors" aria-label="Edit">
            <Pencil size={14} />
          </button>
          <button onClick={() => onDelete(index)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors" aria-label="Delete">
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ExperienceTab() {
  const [records, setRecords] = useState(loadSaved());
  const [showForm, setShowForm] = useState(false);
  const [editIdx, setEditIdx] = useState(null);

  function save(updated) { persist(updated); setRecords(updated); }

  function handleSave(data) {
    let updated;
    if (editIdx !== null) {
      updated = records.map((r, i) => i === editIdx ? { ...r, ...data } : r);
      toast.success('Experience record updated.');
    } else {
      updated = [...records, { ...data, id: Date.now().toString() }];
      toast.success('Experience record added.');
    }
    save(updated);
    setShowForm(false);
    setEditIdx(null);
  }

  function handleEdit(idx) { setEditIdx(idx); setShowForm(true); }
  function handleDelete(idx) { save(records.filter((_, i) => i !== idx)); toast.success('Experience record removed.'); }
  function handleCancel() { setShowForm(false); setEditIdx(null); }

  return (
    <div className="space-y-4">
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm px-5 py-4 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-gray-800">Experience</h2>
          <p className="text-xs text-gray-500">Add your work experience records.</p>
        </div>
        {!showForm && (
          <button type="button" onClick={() => { setEditIdx(null); setShowForm(true); }}
            className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors shadow-sm">
            <Plus size={15} /> Add Experience
          </button>
        )}
      </div>

      {showForm && (
        <ExperienceForm
          initial={editIdx !== null ? records[editIdx] : null}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      <div className="space-y-3">
        {records.map((r, i) => (
          <ExpCard key={r.id || i} record={r} index={i} onEdit={handleEdit} onDelete={handleDelete} />
        ))}
        {records.length === 0 && !showForm && (
          <div className="text-center py-14 bg-white border border-gray-200 rounded-xl">
            <Briefcase size={36} className="text-gray-300 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-600">No experience records yet</p>
            <p className="text-xs text-gray-400 mt-1">Click "Add Experience" to add your first role.</p>
          </div>
        )}
      </div>
    </div>
  );
}
