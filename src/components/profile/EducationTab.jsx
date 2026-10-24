import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, Save, X, GraduationCap, AlertCircle } from 'lucide-react';

const STORAGE_KEY = 'actify_profile_education';

function loadSaved() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
  catch { return []; }
}
function persist(records) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

const QUALIFICATIONS = ['Diploma', "Bachelor's", "Master's", 'PhD', 'Post-Doctorate', 'Other'];
const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 60 }, (_, i) => CURRENT_YEAR - i);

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

function EducationForm({ initial, onSave, onCancel }) {
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    defaultValues: initial || {
      qualification: '', degree: '', institution: '', specialization: '',
      startYear: '', endYear: '', grade: '', description: '',
    },
    mode: 'onBlur',
  });
  const startYear = watch('startYear');

  const onSubmit = (data) => onSave(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 p-5 bg-gray-50 rounded-xl border border-gray-200">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Highest Qualification" id="qualification" required error={errors.qualification}>
          <select id="qualification" className={inputCls(errors.qualification) + ' cursor-pointer'}
            {...register('qualification', { required: 'Qualification is required.' })}>
            <option value="">Select…</option>
            {QUALIFICATIONS.map((q) => <option key={q} value={q}>{q}</option>)}
          </select>
        </Field>
        <Field label="Degree / Course" id="degree" required error={errors.degree}>
          <input id="degree" type="text" placeholder="e.g. Bacholer of Technolofy"
            className={inputCls(errors.degree)}
            {...register('degree', { required: 'Degree / Course is required.' })} />
        </Field>
        <Field label="Institution Name" id="institution" required error={errors.institution}>
          <input id="institution" type="text" placeholder="University / College name"
            className={inputCls(errors.institution)}
            {...register('institution', { required: 'Institution name is required.' })} />
        </Field>
        <Field label="Specialization" id="specialization" error={errors.specialization}>
          <input id="specialization" type="text" placeholder="e.g. Computer Engineering"
            className={inputCls(false)} {...register('specialization')} />
        </Field>
        <Field label="Start Year" id="startYear" required error={errors.startYear}>
          <select id="startYear" className={inputCls(errors.startYear) + ' cursor-pointer'}
            {...register('startYear', { required: 'Start year is required.' })}>
            <option value="">Select…</option>
            {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </Field>
        <Field label="End Year" id="endYear" required error={errors.endYear}>
          <select id="endYear" className={inputCls(errors.endYear) + ' cursor-pointer'}
            {...register('endYear', {
              required: 'End year is required.',
              validate: (v) => !startYear || !v || Number(v) >= Number(startYear) || 'End year must be ≥ start year.',
            })}>
            <option value="">Select…</option>
            {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </Field>
        <Field label="Grade / CGPA / Percentage" id="grade" error={errors.grade}>
          <input id="grade" type="text" placeholder="e.g. 8.5 CGPA or 85%"
            className={inputCls(false)} {...register('grade')} />
        </Field>
      </div>
      <Field label="Description" id="edu-description" error={errors.description}>
        <textarea id="edu-description" rows={2} placeholder="Any additional details about your education…"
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

function EduCard({ record, index, onEdit, onDelete }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-violet-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <GraduationCap size={18} className="text-violet-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">{record.degree || 'Unnamed Degree'}</p>
            <p className="text-xs text-gray-600 mt-0.5">{record.institution}</p>
            <div className="flex flex-wrap gap-2 mt-1.5">
              {record.qualification && <span className="text-[10px] bg-violet-50 text-violet-700 px-2 py-0.5 rounded-full border border-violet-200">{record.qualification}</span>}
              {record.specialization && <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{record.specialization}</span>}
              {(record.startYear || record.endYear) && <span className="text-[10px] text-gray-500">{record.startYear} – {record.endYear}</span>}
              {record.grade && <span className="text-[10px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full">{record.grade}</span>}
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

export default function EducationTab() {
  const [records, setRecords] = useState(loadSaved());
  const [showForm, setShowForm] = useState(false);
  const [editIdx, setEditIdx] = useState(null);

  function save(updated) {
    persist(updated);
    setRecords(updated);
  }

  function handleSave(data) {
    let updated;
    if (editIdx !== null) {
      updated = records.map((r, i) => i === editIdx ? { ...r, ...data } : r);
      toast.success('Education record updated.');
    } else {
      updated = [...records, { ...data, id: Date.now().toString() }];
      toast.success('Education record added.');
    }
    save(updated);
    setShowForm(false);
    setEditIdx(null);
  }

  function handleEdit(idx) {
    setEditIdx(idx);
    setShowForm(true);
  }

  function handleDelete(idx) {
    const updated = records.filter((_, i) => i !== idx);
    save(updated);
    toast.success('Education record removed.');
  }

  function handleCancel() {
    setShowForm(false);
    setEditIdx(null);
  }

  return (
    <div className="space-y-4">
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm px-5 py-4 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-gray-800">Education</h2>
          <p className="text-xs text-gray-500">Add your educational qualifications.</p>
        </div>
        {!showForm && (
          <button
            type="button"
            onClick={() => { setEditIdx(null); setShowForm(true); }}
            className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors shadow-sm"
          >
            <Plus size={15} /> Add Education
          </button>
        )}
      </div>

      {showForm && (
        <EducationForm
          initial={editIdx !== null ? records[editIdx] : null}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      <div className="space-y-3">
        {records.map((r, i) => (
          <EduCard key={r.id || i} record={r} index={i} onEdit={handleEdit} onDelete={handleDelete} />
        ))}
        {records.length === 0 && !showForm && (
          <div className="text-center py-14 bg-white border border-gray-200 rounded-xl">
            <GraduationCap size={36} className="text-gray-300 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-600">No education records yet</p>
            <p className="text-xs text-gray-400 mt-1">Click "Add Education" to add your first record.</p>
          </div>
        )}
      </div>
    </div>
  );
}
